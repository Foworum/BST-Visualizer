import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { createRequire } from "node:module";
import { getTreeStateAtStep } from "../src/utils/treeStateReplay.js";

const require = createRequire(import.meta.url);
const app = require("../../backend/src/app.js");
let server;
let baseUrl;

before(async () => {
    server = app.listen(0, "127.0.0.1");
    await once(server, "listening");
    baseUrl = "http://127.0.0.1:" + server.address().port + "/api/bst";
});

after(async () => {
    if (server?.listening) {
        await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    }
});

async function post(operation, body) {
    const response = await fetch(baseUrl + "/" + operation, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    assert.equal(response.status, 200);
    const result = await response.json();
    assert.equal(result.success, true);
    return result;
}

async function makeTree(values) {
    let root = null;
    for (const value of values) root = (await post("insert", { root, value })).root;
    return root;
}

test("insert replays the old tree until the insertion step", async () => {
    const root = await makeTree([8, 3]);
    const result = await post("insert", { root, value: 5 });
    const stateAt = (index) => getTreeStateAtStep(result.initialRoot, result.steps, index);
    assert.deepEqual(stateAt(-1), root);
    assert.deepEqual(stateAt(result.steps.length - 2), root);
    assert.deepEqual(stateAt(result.steps.length - 1), result.root);
    assert.deepEqual(stateAt(0), root);
});

test("deleting a two-child node can be replayed backward", async () => {
    const root = await makeTree([20, 10, 30, 25, 27, 40]);
    const result = await post("delete", { root, value: 20 });
    const stateAt = (index) => getTreeStateAtStep(result.initialRoot, result.steps, index);
    const deleteIndex = result.steps.findIndex((step) => step.type === "delete");
    const replaceIndex = result.steps.findIndex((step) => step.type === "replace");
    assert.ok(deleteIndex >= 0 && replaceIndex > deleteIndex);
    assert.deepEqual(stateAt(deleteIndex), root);
    assert.equal(stateAt(replaceIndex).value, 25);
    assert.equal(stateAt(replaceIndex).right.left.value, 27);
    assert.deepEqual(stateAt(replaceIndex), result.root);
    assert.deepEqual(stateAt(deleteIndex), root);
});

test("removing the last node replays a null root", async () => {
    const root = await makeTree([8]);
    const result = await post("delete", { root, value: 8 });
    assert.equal(getTreeStateAtStep(result.initialRoot, result.steps, result.steps.length - 1), null);
    assert.deepEqual(getTreeStateAtStep(result.initialRoot, result.steps, 0), root);
});

test("search and traversal retain the tree and preserve visit order", async () => {
    const root = await makeTree([8, 3, 10]);
    const search = await post("search", { root, value: 3 });
    assert.equal(search.steps.at(-1).type, "found");
    const traversal = await post("inorder", { root });
    assert.deepEqual(traversal.steps.map((step) => step.data), [3, 8, 10]);
    for (let index = -1; index < traversal.steps.length; index++) {
        assert.deepEqual(getTreeStateAtStep(traversal.initialRoot, traversal.steps, index), root);
    }
});

test("API rejects malformed and unordered trees with 400", async () => {
    for (const root of [
        { value: 8, left: null },
        { value: "8", left: null, right: null },
        { value: 8, left: { value: 10, left: null, right: null }, right: null },
        { value: 8, left: { value: 3, left: null, right: { value: 9, left: null, right: null } }, right: null },
        { value: 8, left: null, right: { value: 8, left: null, right: null } },
    ]) {
        const response = await fetch(baseUrl + "/insert", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ root, value: 5 }),
        });
        assert.equal(response.status, 400);
        assert.equal((await response.json()).success, false);
    }
});

test("build creates a fresh tree with replayable inserts and skips duplicates", async () => {
    const result = await post("build", { values: [8, 3, 10, 3, 5] });
    assert.equal(result.operation, "build");
    assert.deepEqual(result.data, { inserted: 4, duplicates: 1 });
    assert.equal(result.initialRoot, null);
    assert.equal(getTreeStateAtStep(result.initialRoot, result.steps, 0).value, 8);
    assert.deepEqual(getTreeStateAtStep(result.initialRoot, result.steps, result.steps.length - 1), result.root);
    assert.equal(result.root.left.right.value, 5);
});

test("build rejects empty, nonnumeric and oversized lists", async () => {
    for (const values of [[], ["8"], Array(101).fill(1)]) {
        const response = await fetch(baseUrl + "/build", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ values }),
        });
        assert.equal(response.status, 400);
    }
});

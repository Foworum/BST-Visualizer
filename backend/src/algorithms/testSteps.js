const test = require("node:test");
const assert = require("node:assert/strict");
const BinarySearchTree = require("./BinarySearchTree");

function makeTree(values) {
    const tree = new BinarySearchTree();
    for (const value of values) tree.insert(value);
    return tree;
}

function replay(result) {
    let root = result.initialRoot;
    for (const step of result.steps) {
        assert.equal(typeof step.type, "string");
        assert.equal(typeof step.data, "number");
        assert.equal(typeof step.message, "string");
        if (Object.prototype.hasOwnProperty.call(step, "root")) root = step.root;
    }
    assert.deepEqual(root, result.root);
}

test("insert snapshots replay from the old tree to the new tree", () => {
    const tree = makeTree([8, 3]);
    const result = tree.insert(5);
    assert.deepEqual(result.steps.map((step) => step.type), ["visit", "compare", "go-left", "visit", "compare", "insert"]);
    assert.equal(result.initialRoot.left.right, null);
    assert.equal(result.steps.at(-1).root.left.right.value, 5);
    tree.insert(6);
    assert.equal(result.steps.at(-1).root.left.right.right, null);
    replay(result);
    replay(tree.insert(5));
});

test("search and traversals identify nodes in playback order", () => {
    const tree = makeTree([8, 3, 10, 1, 6]);
    const found = tree.search(6);
    assert.deepEqual(found.steps.filter((step) => step.type === "visit").map((step) => step.data), [8, 3, 6]);
    assert.equal(found.steps.at(-1).type, "found");
    assert.equal(tree.search(7).steps.at(-1).type, "not-found");
    for (const [result, values] of [
        [tree.inorderTraversal(), [1, 3, 6, 8, 10]],
        [tree.preorderTraversal(), [8, 3, 1, 6, 10]],
        [tree.postorderTraversal(), [1, 6, 3, 10, 8]],
    ]) {
        assert.deepEqual(result.steps.map((step) => step.data), values);
        assert.deepEqual(result.data.values, values);
        replay(result);
    }
    replay(found);
});

test("delete highlights the target before removing it, including the last node", () => {
    for (const [values, target] of [
        [[8], 8],
        [[8, 3], 8],
        [[8, 3, 1], 3],
        [[8, 3, 10], 3],
    ]) {
        const tree = makeTree(values);
        const result = tree.delete(target);
        assert.equal(result.steps.at(-2).type, "delete");
        assert.equal(result.steps.at(-1).type, "remove");
        assert.equal(result.steps.at(-1).data, target);
        replay(result);
    }
});

test("two-child deletion records the successor path and a valid replacement", () => {
    for (const values of [[10, 5, 15, 20], [20, 10, 30, 25, 27, 40]]) {
        const tree = makeTree(values);
        const result = tree.delete(values[0]);
        const replacement = result.steps.at(-1);
        assert.equal(replacement.type, "replace");
        assert.equal(replacement.data, values.includes(25) ? 25 : 15);
        assert.equal(replacement.root.value, replacement.data);
        assert.ok(result.steps.some((step) => step.type === "successor-found"));
        assert.equal(result.initialRoot.value, values[0]);
        replay(result);
    }
    replay(makeTree([8, 3]).delete(99));
    replay(new BinarySearchTree().delete(1));
});

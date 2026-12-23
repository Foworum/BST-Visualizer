import test from "node:test";
import assert from "node:assert/strict";
import { getNodeDetails, parseTreeValues, randomTreeValues } from "../src/utils/treeInteraction.js";

test("parses lists and rejects invalid values", () => {
    assert.deepEqual(parseTreeValues("8, -3 10; 2.5"), [8, -3, 10, 2.5]);
    assert.equal(parseTreeValues(""), null);
    assert.equal(parseTreeValues("8, hello"), null);
    assert.equal(parseTreeValues(Array(101).fill(1).join(",")), null);
});

test("random values are unique and respect the requested count", () => {
    const values = randomTreeValues(100, () => 0.5);
    assert.equal(values.length, 100);
    assert.equal(new Set(values).size, 100);
    assert.ok(values.every((value) => value >= 1 && value <= 999));
    assert.equal(randomTreeValues(101), null);
});

test("reports node relationships and subtree metrics", () => {
    const root = {
        value: 8,
        left: { value: 3, left: null, right: { value: 5, left: null, right: null } },
        right: null,
    };
    assert.deepEqual(getNodeDetails(root, 3), {
        value: 3, parent: 8, left: null, right: 5, depth: 1, height: 1, size: 2,
    });
    assert.equal(getNodeDetails(root, 99), null);
});

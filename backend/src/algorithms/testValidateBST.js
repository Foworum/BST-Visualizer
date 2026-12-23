const test = require("node:test");
const assert = require("node:assert/strict");
const validateBST = require("./validateBST");

const node = (value, left = null, right = null) => ({ value, left, right });

test("accepts an empty tree and a valid BST", () => {
    assert.equal(validateBST(null), true);
    assert.equal(validateBST(node(8, node(3, node(1), node(6)), node(10))), true);
});

test("rejects invalid structure and non-finite values", () => {
    for (const root of [undefined, 8, [], {}, { value: 8, left: null }, node("8"), node(NaN), node(Infinity)]) {
        assert.equal(validateBST(root), false);
    }
});

test("rejects duplicates and violations of ancestor bounds", () => {
    assert.equal(validateBST(node(8, node(8))), false);
    assert.equal(validateBST(node(8, node(3, null, node(9)), node(10))), false);
    assert.equal(validateBST(node(8, null, node(12, node(7)))), false);
});

test("rejects cyclic and shared nodes", () => {
    const cyclic = node(8);
    cyclic.left = cyclic;
    assert.equal(validateBST(cyclic), false);
    const shared = node(3);
    assert.equal(validateBST(node(8, shared, shared)), false);
});

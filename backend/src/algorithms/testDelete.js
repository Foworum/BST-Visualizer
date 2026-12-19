const test = require("node:test");
const assert = require("node:assert/strict");
const BinarySearchTree = require("./BinarySearchTree");

function makeTree(values) {
    const tree = new BinarySearchTree();
    for (const value of values) {
        tree.insert(value);
    }
    return tree;
}

function inorder(tree) {
    return tree.inorderTraversal().data.values;
}

test("deletes a leaf", () => {
    const tree = makeTree([10, 5, 15]);

    const result = tree.delete(5);

    assert.equal(result.success, true);
    assert.equal(result.data.deleted, true);
    assert.deepEqual(inorder(tree), [10, 15]);
    assert.equal(tree.root.left, null);
});

test("deletes a node with one child", () => {
    const tree = makeTree([10, 5, 7]);

    const result = tree.delete(5);

    assert.equal(result.data.deleted, true);
    assert.deepEqual(inorder(tree), [7, 10]);
    assert.equal(tree.root.left.value, 7);
});

test("deletes the root when it has one child", () => {
    const tree = makeTree([10, 5]);

    const result = tree.delete(10);

    assert.equal(result.data.deleted, true);
    assert.equal(tree.root.value, 5);
    assert.deepEqual(inorder(tree), [5]);
});

test("deletes a two-child root when its successor has a right child", () => {
    const tree = makeTree([10, 5, 15, 20]);

    const result = tree.delete(10);

    assert.equal(result.data.deleted, true);
    assert.equal(tree.root.value, 15);
    assert.equal(tree.root.right.value, 20);
    assert.deepEqual(inorder(tree), [5, 15, 20]);
});

test("deletes a two-child node with a deeper successor", () => {
    const tree = makeTree([20, 10, 30, 25, 27, 40]);

    const result = tree.delete(20);

    assert.equal(result.data.deleted, true);
    assert.equal(tree.root.value, 25);
    assert.equal(tree.root.right.left.value, 27);
    assert.deepEqual(inorder(tree), [10, 25, 27, 30, 40]);
});

test("keeps the tree unchanged when the value is missing", () => {
    const tree = makeTree([10, 5, 15]);
    const rootBefore = tree.root;

    const result = tree.delete(99);

    assert.equal(result.success, true);
    assert.equal(result.data.deleted, false);
    assert.equal(tree.root, rootBefore);
    assert.deepEqual(inorder(tree), [5, 10, 15]);
});

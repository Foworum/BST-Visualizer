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

test("insertWithSteps inserts the root and reports success", () => {
    const tree = new BinarySearchTree();

    const result = tree.insert(8);

    assert.equal(result.success, true);
    assert.equal(result.data.inserted, true);
    assert.equal(result.data.value, 8);
    assert.equal(tree.root.value, 8);
    assert.ok(result.steps.length > 0);
});

test("insertWithSteps inserts values in the correct positions", () => {
    const tree = makeTree([8]);

    const leftResult = tree.insert(3);
    const rightResult = tree.insert(10);

    assert.equal(leftResult.data.inserted, true);
    assert.equal(rightResult.data.inserted, true);
    assert.equal(tree.root.left.value, 3);
    assert.equal(tree.root.right.value, 10);
});

test("insertWithSteps rejects a duplicate without changing the tree", () => {
    const tree = makeTree([8, 3, 10]);

    const result = tree.insert(3);

    assert.equal(result.success, true);
    assert.equal(result.data.inserted, false);
    assert.deepEqual(tree.inorderTraversal().data.values, [3, 8, 10]);
});

test("searchWithSteps finds a value and reports a missing value", () => {
    const tree = makeTree([8, 3, 10, 1, 6]);

    const found = tree.search(6);
    const missing = tree.search(7);

    assert.equal(found.success, true);
    assert.equal(found.data.found, true);
    assert.equal(found.data.value, 6);
    assert.ok(found.steps.length > 0);

    assert.equal(missing.success, true);
    assert.equal(missing.data.found, false);
    assert.equal(missing.data.value, null);
    assert.ok(missing.steps.length > 0);
});

test("searchWithSteps handles an empty tree", () => {
    const tree = new BinarySearchTree();

    const result = tree.search(7);

    assert.equal(result.success, true);
    assert.equal(result.data.found, false);
    assert.equal(result.data.value, null);
    assert.equal(result.steps.length, 1);
});

test("inorderTraversal returns values in sorted order", () => {
    const tree = makeTree([8, 3, 10, 1, 6, 14, 4, 7, 13]);

    const result = tree.inorderTraversal();

    assert.equal(result.success, true);
    assert.deepEqual(result.data.values, [1, 3, 4, 6, 7, 8, 10, 13, 14]);
    assert.equal(result.steps.length, result.data.values.length);
});

test("preorderTraversal visits root before its subtrees", () => {
    const tree = makeTree([8, 3, 10, 1, 6, 14, 4, 7, 13]);

    const result = tree.preorderTraversal();

    assert.equal(result.success, true);
    assert.deepEqual(result.data.values, [8, 3, 1, 6, 4, 7, 10, 14, 13]);
    assert.equal(result.steps.length, result.data.values.length);
});

test("postorderTraversal visits subtrees before the root", () => {
    const tree = makeTree([8, 3, 10, 1, 6, 14, 4, 7, 13]);

    const result = tree.postorderTraversal();

    assert.equal(result.success, true);
    assert.deepEqual(result.data.values, [1, 4, 7, 6, 3, 13, 14, 10, 8]);
    assert.equal(result.steps.length, result.data.values.length);
});

test("all traversals return empty results for an empty tree", () => {
    const tree = new BinarySearchTree();

    for (const traversal of [
        tree.inorderTraversal(),
        tree.preorderTraversal(),
        tree.postorderTraversal(),
    ]) {
        assert.equal(traversal.success, true);
        assert.deepEqual(traversal.data.values, []);
        assert.deepEqual(traversal.steps, []);
    }
});

test("findMinWithSteps and findMaxWithSteps return the extremes", () => {
    const tree = makeTree([8, 3, 10, 1, 6, 14, 4, 7, 13]);

    const min = tree.findMin();
    const max = tree.findMax();

    assert.equal(min.success, true);
    assert.equal(min.data.found, true);
    assert.equal(min.data.value, 1);
    assert.ok(min.steps.length > 0);

    assert.equal(max.success, true);
    assert.equal(max.data.found, true);
    assert.equal(max.data.value, 14);
    assert.ok(max.steps.length > 0);
});

test("findMinWithSteps and findMaxWithSteps handle an empty tree", () => {
    const tree = new BinarySearchTree();

    const min = tree.findMin();
    const max = tree.findMax();

    assert.equal(min.success, true);
    assert.equal(min.data.found, false);
    assert.equal(min.data.value, null);
    assert.deepEqual(min.steps, []);

    assert.equal(max.success, true);
    assert.equal(max.data.found, false);
    assert.equal(max.data.value, null);
    assert.deepEqual(max.steps, []);
});

const BinarySearchTree = require('../algorithms/BinarySearchTree');

const BSTService = {
    execute(root, operation, value) {
        const bst = new BinarySearchTree();
        bst.loadFromJSON(root);
        const operations = {
            insert: () => bst.insert(value),
            search: () => bst.search(value),
            delete: () => bst.delete(value),
            inorder: () => bst.inorderTraversal(),
            preorder: () => bst.preorderTraversal(),
            postorder: () => bst.postorderTraversal(),
            findMin: () => bst.findMin(),
            findMax: () => bst.findMax(),
        }
        const executeOperation = operations[operation];
        if (!executeOperation) {
            throw new Error(`Operation "${operation}" is not supported.`);
        }
        return executeOperation();
    },
};

module.exports = BSTService;
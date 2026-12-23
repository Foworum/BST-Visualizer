const BinarySearchTree = require('../algorithms/BinarySearchTree');

const BSTService = {
    build(values) {
        const bst = new BinarySearchTree();
        const steps = [];
        let inserted = 0;
        let root = null;
        for (const value of values) {
            const result = bst.insert(value);
            steps.push(...result.steps);
            if (result.data.inserted) inserted++;
            root = result.root;
        }
        return {
            success: true,
            operation: 'build',
            data: { inserted, duplicates: values.length - inserted },
            initialRoot: null,
            steps,
            root,
        };
    },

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

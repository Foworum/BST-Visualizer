import api from './api';

const BSTService = {
    build(_root, values) {
        return api.post('/bst/build', { values });
    },
    insert(root, value) {
        return api.post('/bst/insert', { root, value });
    },
    search(root, value) {
        return api.post('/bst/search', { root, value });
    },
    delete(root, value) {
        return api.post('/bst/delete', { root, value });
    },
    inorderTraversal(root) {
        return api.post('/bst/inorder', { root });
    },
    preorderTraversal(root) {
        return api.post('/bst/preorder', { root });
    },
    postorderTraversal(root) {
        return api.post('/bst/postorder', { root });
    },
    findMin(root) {
        return api.post('/bst/find-min', { root });
    },
    findMax(root) {
        return api.post('/bst/find-max', { root });
    },
};

export default BSTService;

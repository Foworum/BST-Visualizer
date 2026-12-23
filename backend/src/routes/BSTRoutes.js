const express = require('express');
const router = express.Router();
const BSTController = require('../controllers/BSTController');

router.post('/build', BSTController.build);
router.post('/insert', BSTController.insert);
router.post('/search', BSTController.search);
router.post('/delete', BSTController.delete);

router.post('/inorder', BSTController.inorder);
router.post('/preorder', BSTController.preorder);
router.post('/postorder', BSTController.postorder);

router.post('/find-min', BSTController.findMin);
router.post('/find-max', BSTController.findMax);

module.exports = router;

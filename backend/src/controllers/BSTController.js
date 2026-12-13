const BSTService = require('../services/BSTService');

function runTreeOperation(req, res, operation, { requiresValue = false } = {}) {
    try {
        const body = req.body;

        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            return res.status(400).json({
                success: false,
                message: 'Dữ liệu gửi lên không hợp lệ.',
            });
        }

        if (!Object.prototype.hasOwnProperty.call(body, 'root')) {
            return res.status(400).json({
                success: false,
                message: 'Dữ liệu cây không hợp lệ.',
            });
        }

        if (requiresValue && !Number.isFinite(body.value)) {
            return res.status(400).json({
                success: false,
                message: 'Giá trị phải là một số hợp lệ.',
            });
        }

        const result = BSTService.execute(
            body.root,
            operation,
            body.value
        );

        return res.status(200).json(result);

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi khi xử lý thao tác trên cây.',
            error: error.message
        });
    }
}

const BSTController = {
    insert(req, res) {
        return runTreeOperation(req, res, 'insert', {
            requiresValue: true,
        });
    },

    search(req, res) {
        return runTreeOperation(req, res, 'search', {
            requiresValue: true,
        });
    },

    delete(req, res) {
        return runTreeOperation(req, res, 'delete', {
            requiresValue: true,
        });
    },

    inorder(req, res) {
        return runTreeOperation(req, res, 'inorder');
    },

    preorder(req, res) {
        return runTreeOperation(req, res, 'preorder');
    },

    postorder(req, res) {
        return runTreeOperation(req, res, 'postorder');
    },

    findMin(req, res) {
        return runTreeOperation(req, res, 'findMin');
    },

    findMax(req, res) {
        return runTreeOperation(req, res, 'findMax');
    },
};

module.exports = BSTController;

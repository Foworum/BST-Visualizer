const Node = require("./Node");
const createStep = require("./Step");

class BinarySearchTree {
    constructor() {
        this.root = null;
    }

    buildFromJSON(data) {
        if (data === null) {
            return null;
        }
        const node = new Node(data.value);
        node.left = this.buildFromJSON(data.left);
        node.right = this.buildFromJSON(data.right);
        return node;
    }

    loadFromJSON(data) {
        this.root = this.buildFromJSON(data);
    }

    

    _createResponse(operation, data, steps = []) {
        return {
            success: true,
            operation,
            data,
            steps,
            root: this.root,
        };
    }

    insert(value) {
        const steps = [];

        if (this.root === null) {
            this.root = new Node(value);
            steps.push(createStep("insert", value, `Chèn node ${value} làm gốc của cây`));
            return this._createResponse("insert", { value, inserted: true }, steps);
        }

        let current = this.root;
        while (true) {
            steps.push(createStep("visit", current.value, `Đang thăm node ${current.value}`));
            steps.push(createStep("compare", current.value, `So sánh ${value} với ${current.value}`));

            if (value === current.value) {
                steps.push(createStep("duplicate", current.value, `Node ${value} đã tồn tại trong cây`));
                return this._createResponse("insert", { value, inserted: false }, steps);
            }

            if (value < current.value) {
                if (current.left === null) {
                    current.left = new Node(value);
                    steps.push(createStep("insert", value, `Chèn node ${value} vào bên trái của node ${current.value}`));
                    return this._createResponse("insert", { value, inserted: true }, steps);
                }
                steps.push(createStep("go-left", current.value, `Đi sang trái từ node ${current.value}`));
                current = current.left;
            } else {
                if (current.right === null) {
                    current.right = new Node(value);
                    steps.push(createStep("insert", value, `Chèn node ${value} vào bên phải của node ${current.value}`));
                    return this._createResponse("insert", { value, inserted: true }, steps);
                }
                steps.push(createStep("go-right", current.value, `Đi sang phải từ node ${current.value}`));
                current = current.right;
            }
        }
    }

    createTraversalSteps(node, steps, result) {
        result.push(node.value);
        steps.push(createStep("traverse", node.value, `Đang duyệt node ${node.value}`));
    }

    inorderTraversal() {
        const steps = [];
        const result = [];
        const traverse = (node) => {
            if (node === null) return;
            traverse(node.left);
            this.createTraversalSteps(node, steps, result);
            traverse(node.right);
        };
        traverse(this.root);
        return this._createResponse("inorder", { values: result }, steps);
    }

    preorderTraversal() {
        const steps = [];
        const result = [];
        const traverse = (node) => {
            if (node === null) return;
            this.createTraversalSteps(node, steps, result);
            traverse(node.left);
            traverse(node.right);
        };
        traverse(this.root);
        return this._createResponse("preorder", { values: result }, steps);
    }

    postorderTraversal() {
        const steps = [];
        const result = [];
        const traverse = (node) => {
            if (node === null) return;
            traverse(node.left);
            traverse(node.right);
            this.createTraversalSteps(node, steps, result);
        };
        traverse(this.root);
        return this._createResponse("postorder", { values: result }, steps);
    }

    search(value) {
        const steps = [];
        let current = this.root;

        while (current !== null) {
            steps.push(createStep("visit", current.value, `Đang thăm node ${current.value}`));
            steps.push(createStep("compare", current.value, `So sánh ${value} với ${current.value}`));

            if (value === current.value) {
                steps.push(createStep("found", current.value, `Tìm thấy node ${current.value}`));
                return this._createResponse("search", { query: value, found: true, value: current.value }, steps);
            }

            if (value < current.value) {
                steps.push(createStep("go-left", current.value, `Đi sang trái từ node ${current.value}`));
                current = current.left;
            } else {
                steps.push(createStep("go-right", current.value, `Đi sang phải từ node ${current.value}`));
                current = current.right;
            }
        }

        steps.push(createStep("not-found", value, `Không tìm thấy node ${value} trong cây`));
        return this._createResponse("search", { query: value, found: false, value: null }, steps);
    }

    findMin(node = this.root) {
        const steps = [];
        let current = node;

        while (current !== null && current.left !== null) {
            steps.push(createStep("visit", current.value, `Đang thăm node ${current.value}`));
            current = current.left;
        }

        const found = current !== null;
        if (found) {
            steps.push(createStep("found", current.value, `Tìm thấy node nhỏ nhất ${current.value}`));
        }
        return this._createResponse("find-min", { found, value: found ? current.value : null }, steps);
    }

    findMax(node = this.root) {
        const steps = [];
        let current = node;

        while (current !== null && current.right !== null) {
            steps.push(createStep("visit", current.value, `Đang thăm node ${current.value}`));
            current = current.right;
        }

        const found = current !== null;
        if (found) {
            steps.push(createStep("found", current.value, `Tìm thấy node lớn nhất ${current.value}`));
        }
        return this._createResponse("find-max", { found, value: found ? current.value : null }, steps);
    }

    delete(value) {
        const steps = [];
        let deleted = false;

        const deleteNode = (node, target) => {
            if (node === null) {
                steps.push(createStep("not-found", target, `Không tìm thấy node ${target} trong cây`));
                return null;
            }

            steps.push(createStep("visit", node.value, `Đang thăm node ${node.value}`));
            if (target < node.value) {
                steps.push(createStep("go-left", node.value, `Đi sang trái từ node ${node.value}`));
                node.left = deleteNode(node.left, target);
                return node;
            }
            if (target > node.value) {
                steps.push(createStep("go-right", node.value, `Đi sang phải từ node ${node.value}`));
                node.right = deleteNode(node.right, target);
                return node;
            }

            deleted = true;
            if (node.left === null && node.right === null) {
                steps.push(createStep("delete", node.value, `Xóa node lá ${node.value}`));
                return null;
            }
            if (node.left === null) {
                steps.push(createStep("delete", node.value, `Xóa node ${node.value}, thay thế bằng con phải`));
                return node.right;
            }
            if (node.right === null) {
                steps.push(createStep("delete", node.value, `Xóa node ${node.value}, thay thế bằng con trái`));
                return node.left;
            }

            steps.push(createStep("delete", node.value, `Xóa node ${node.value}, tìm node nhỏ nhất trong cây con phải để thay thế`));
            let minNode = node.right;
            while (minNode.left !== null) {
                steps.push(createStep("visit", minNode.value, `Đang thăm node ${minNode.value} để tìm node nhỏ nhất trong cây con phải`));
                minNode = minNode.left;
            }

            steps.push(createStep("found", minNode.value, `Tìm thấy node nhỏ nhất ${minNode.value} trong cây con phải`));
            const oldValue = node.value;
            node.value = minNode.value;
            steps.push(createStep("replace", oldValue, `Thay thế node ${oldValue} bằng node ${minNode.value}`));
            node.right = deleteNode(node.right, minNode.value);
            return node;
        };

        this.root = deleteNode(this.root, value);
        return this._createResponse("delete", { value, deleted }, steps);
    }
}

module.exports = BinarySearchTree;
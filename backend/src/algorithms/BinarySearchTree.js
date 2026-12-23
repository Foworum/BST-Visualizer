const Node = require("./Node");
const createStep = require("./Step");

class BinarySearchTree {
    constructor() {
        this.root = null;
    }

    buildFromJSON(data) {
        if (data === null) return null;
        const node = new Node(data.value);
        node.left = this.buildFromJSON(data.left);
        node.right = this.buildFromJSON(data.right);
        return node;
    }

    loadFromJSON(data) {
        this.root = this.buildFromJSON(data);
    }

    // Copy the tree so later mutations cannot change earlier steps.
    _snapshot(node) {
        if (node === null) return null;
        return {
            value: node.value,
            left: this._snapshot(node.left),
            right: this._snapshot(node.right),
        };
    }

    _createResponse(operation, data, steps = [], initialRoot = this._snapshot(this.root)) {
        return {
            success: true,
            operation,
            data,
            initialRoot,
            steps,
            root: this._snapshot(this.root),
        };
    }

    insert(value) {
        const steps = [];
        const initialRoot = this._snapshot(this.root);
        if (this.root === null) {
            this.root = new Node(value);
            steps.push(createStep("insert", value, "Chèn node " + value + " làm gốc của cây", this._snapshot(this.root)));
            return this._createResponse("insert", { value, inserted: true }, steps, initialRoot);
        }

        let current = this.root;
        while (true) {
            steps.push(createStep("visit", current.value, "Đang thăm node " + current.value));
            steps.push(createStep("compare", current.value, "So sánh " + value + " với " + current.value));
            if (value === current.value) {
                steps.push(createStep("duplicate", current.value, "Node " + value + " đã tồn tại trong cây"));
                return this._createResponse("insert", { value, inserted: false }, steps, initialRoot);
            }

            const side = value < current.value ? "left" : "right";
            const direction = side === "left" ? "trái" : "phải";
            if (current[side] === null) {
                current[side] = new Node(value);
                steps.push(createStep(
                    "insert", value,
                    "Chèn node " + value + " vào bên " + direction + " của node " + current.value,
                    this._snapshot(this.root)
                ));
                return this._createResponse("insert", { value, inserted: true }, steps, initialRoot);
            }
            steps.push(createStep("go-" + side, current.value, "Đi sang " + direction + " từ node " + current.value));
            current = current[side];
        }
    }

    _traversal(order) {
        const steps = [];
        const values = [];
        const visit = (node) => {
            values.push(node.value);
            steps.push(createStep("traverse", node.value, "Đang duyệt node " + node.value));
        };
        const traverse = (node) => {
            if (node === null) return;
            if (order === "preorder") visit(node);
            traverse(node.left);
            if (order === "inorder") visit(node);
            traverse(node.right);
            if (order === "postorder") visit(node);
        };
        traverse(this.root);
        return this._createResponse(order, { values }, steps);
    }

    inorderTraversal() {
        return this._traversal("inorder");
    }

    preorderTraversal() {
        return this._traversal("preorder");
    }

    postorderTraversal() {
        return this._traversal("postorder");
    }

    search(value) {
        const steps = [];
        let current = this.root;
        while (current !== null) {
            steps.push(createStep("visit", current.value, "Đang thăm node " + current.value));
            steps.push(createStep("compare", current.value, "So sánh " + value + " với " + current.value));
            if (value === current.value) {
                steps.push(createStep("found", current.value, "Tìm thấy node " + current.value));
                return this._createResponse("search", { query: value, found: true, value: current.value }, steps);
            }
            const side = value < current.value ? "left" : "right";
            const direction = side === "left" ? "trái" : "phải";
            steps.push(createStep("go-" + side, current.value, "Đi sang " + direction + " từ node " + current.value));
            current = current[side];
        }
        steps.push(createStep("not-found", value, "Không tìm thấy node " + value + " trong cây"));
        return this._createResponse("search", { query: value, found: false, value: null }, steps);
    }

    _findExtreme(side, operation) {
        const steps = [];
        let current = this.root;
        while (current !== null && current[side] !== null) {
            steps.push(createStep("visit", current.value, "Đang thăm node " + current.value));
            current = current[side];
        }
        const found = current !== null;
        if (found) {
            const label = side === "left" ? "nhỏ nhất" : "lớn nhất";
            steps.push(createStep("found", current.value, "Tìm thấy node " + label + " " + current.value));
        }
        return this._createResponse(operation, { found, value: found ? current.value : null }, steps);
    }

    findMin() {
        return this._findExtreme("left", "find-min");
    }

    findMax() {
        return this._findExtreme("right", "find-max");
    }

    delete(value) {
        const steps = [];
        const initialRoot = this._snapshot(this.root);
        let current = this.root;
        let parent = null;
        let side = null;

        while (current !== null) {
            steps.push(createStep("visit", current.value, "Đang thăm node " + current.value));
            steps.push(createStep("compare", current.value, "So sánh " + value + " với " + current.value));
            if (value === current.value) break;
            side = value < current.value ? "left" : "right";
            const direction = side === "left" ? "trái" : "phải";
            steps.push(createStep("go-" + side, current.value, "Đi sang " + direction + " từ node " + current.value));
            parent = current;
            current = current[side];
        }

        if (current === null) {
            steps.push(createStep("not-found", value, "Không tìm thấy node " + value + " trong cây"));
            return this._createResponse("delete", { value, deleted: false }, steps, initialRoot);
        }

        // Highlight the target while it is still present in the tree.
        steps.push(createStep("delete", value, "Chuẩn bị xóa node " + value));
        if (current.left === null || current.right === null) {
            const replacement = current.left || current.right;
            if (parent === null) this.root = replacement;
            else parent[side] = replacement;
            steps.push(createStep("remove", value, "Đã xóa node " + value, this._snapshot(this.root)));
        } else {
            steps.push(createStep("find-successor", value, "Tìm node nhỏ nhất trong cây con phải"));
            let successorParent = current;
            let successorSide = "right";
            let successor = current.right;
            while (true) {
                steps.push(createStep("visit-successor", successor.value, "Đang thăm node " + successor.value + " để tìm node thay thế"));
                if (successor.left === null) break;
                successorParent = successor;
                successorSide = "left";
                successor = successor.left;
            }
            const replacementValue = successor.value;
            steps.push(createStep("successor-found", replacementValue, "Tìm thấy node thay thế " + replacementValue));
            // Replace the target and detach its successor in one structural step.
            current.value = replacementValue;
            successorParent[successorSide] = successor.right;
            steps.push(createStep(
                "replace", replacementValue,
                "Thay node " + value + " bằng node " + replacementValue + " và xóa node ở vị trí cũ",
                this._snapshot(this.root)
            ));
        }
        return this._createResponse("delete", { value, deleted: true }, steps, initialRoot);
    }
}

module.exports = BinarySearchTree;

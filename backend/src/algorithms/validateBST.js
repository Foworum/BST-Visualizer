// Validate the complete tree against the bounds inherited from every ancestor.
function validateBST(root) {
    if (root === null) return true;

    const pending = [{ node: root, min: -Infinity, max: Infinity }];
    const seen = new WeakSet();
    const has = (node, key) => Object.prototype.hasOwnProperty.call(node, key);

    while (pending.length > 0) {
        const { node, min, max } = pending.pop();
        if (node === null) continue;
        if (typeof node !== "object" || Array.isArray(node) || seen.has(node)) return false;
        if (!has(node, "value") || !has(node, "left") || !has(node, "right")) return false;
        if (!Number.isFinite(node.value) || node.value <= min || node.value >= max) return false;

        seen.add(node);
        pending.push({ node: node.left, min, max: node.value });
        pending.push({ node: node.right, min: node.value, max });
    }
    return true;
}

module.exports = validateBST;

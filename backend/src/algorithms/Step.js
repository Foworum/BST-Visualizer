function createStep(type, data, message, root) {
    const step = { type, data, message };
    // A null root is a valid snapshot after removing the last node.
    if (root !== undefined) step.root = root;
    return step;
}

module.exports = createStep;

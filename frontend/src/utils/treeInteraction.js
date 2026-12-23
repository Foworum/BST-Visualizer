export const MAX_BUILD_VALUES = 100;

export function parseTreeValues(input) {
    const parts = input.trim().split(/[\s,;]+/).filter(Boolean);
    const values = parts.map(Number);
    if (values.length < 1 || values.length > MAX_BUILD_VALUES || !values.every(Number.isFinite)) {
        return null;
    }
    return values;
}

export function randomTreeValues(count, random = Math.random) {
    if (!Number.isInteger(count) || count < 1 || count > MAX_BUILD_VALUES) return null;
    const pool = Array.from({ length: 999 }, (_, index) => index + 1);
    for (let index = 0; index < count; index++) {
        const choice = index + Math.floor(random() * (pool.length - index));
        [pool[index], pool[choice]] = [pool[choice], pool[index]];
    }
    return pool.slice(0, count);
}

export function getNodeDetails(root, value) {
    let node = root;
    let parent = null;
    let depth = 0;
    while (node && node.value !== value) {
        parent = node;
        node = value < node.value ? node.left : node.right;
        depth++;
    }
    if (!node) return null;

    let size = 0;
    let height = 0;
    const pending = [{ node, level: 0 }];
    while (pending.length) {
        const { node: current, level } = pending.pop();
        size++;
        height = Math.max(height, level);
        if (current.left) pending.push({ node: current.left, level: level + 1 });
        if (current.right) pending.push({ node: current.right, level: level + 1 });
    }
    return {
        value: node.value,
        parent: parent?.value ?? null,
        left: node.left?.value ?? null,
        right: node.right?.value ?? null,
        depth,
        height,
        size,
    };
}

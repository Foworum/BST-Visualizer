export const NODE_RADIUS = 22;
const GAP = 80;
const LEVEL_GAP = 90;
const PADDING = 50;

function arrange(node) {
    if (!node) return null;
    const left = arrange(node.left);
    const right = arrange(node.right);
    let leftOffset = -GAP / 2;
    let rightOffset = GAP / 2;
    if (left && right) {
        let separation = GAP;
        for (let depth = 0; depth < Math.min(left.max.length, right.min.length); depth++) {
            separation = Math.max(separation, left.max[depth] - right.min[depth] + GAP);
        }
        leftOffset = -separation / 2;
        rightOffset = separation / 2;
    }
    const min = [0];
    const max = [0];
    for (const [child, offset] of [[left, leftOffset], [right, rightOffset]]) {
        if (!child) continue;
        for (let depth = 0; depth < child.min.length; depth++) {
            const level = depth + 1;
            min[level] = Math.min(min[level] ?? Infinity, child.min[depth] + offset);
            max[level] = Math.max(max[level] ?? -Infinity, child.max[depth] + offset);
        }
    }
    return { value: node.value, left, right, leftOffset, rightOffset, min, max };
}

export function calculateTreeLayout(root) {
    const tree = arrange(root);
    if (!tree) return { nodes: [], edges: [], width: 0, height: 0 };
    const extent = Math.max(...tree.min.map(Math.abs), ...tree.max.map(Math.abs));
    const center = extent + PADDING;
    const nodes = [];
    const edges = [];
    function position(branch, x, depth, id) {
        const current = { id, value: branch.value, x, y: PADDING + depth * LEVEL_GAP };
        nodes.push(current);
        for (const [child, offset, side] of [
            [branch.left, branch.leftOffset, "left"],
            [branch.right, branch.rightOffset, "right"],
        ]) {
            if (!child) continue;
            const next = position(child, x + offset, depth + 1, id + "-" + side);
            edges.push({ id: id + "-" + side, x1: x, y1: current.y, x2: next.x, y2: next.y });
        }
        return current;
    }
    position(tree, center, 0, "root");
    return { nodes, edges, width: center * 2, height: PADDING * 2 + (tree.min.length - 1) * LEVEL_GAP };
}

export const NODE_RADIUS = 22;
const LEVEL_GAP = 90;
const MIN_GAP = 80;
const PADDING = 50;

// Lay out each subtree around its root, keeping their contours apart.
function arrange(node) {
    if (!node) return null;
    const left = arrange(node.left);
    const right = arrange(node.right);
    let leftOffset = left ? -MIN_GAP / 2 : 0;
    let rightOffset = right ? MIN_GAP / 2 : 0;

    if (left && right) {
        let separation = MIN_GAP;
        for (let depth = 0; depth < Math.min(left.rightContour.length, right.leftContour.length); depth++) {
            separation = Math.max(separation, left.rightContour[depth] - right.leftContour[depth] + MIN_GAP);
        }
        leftOffset = -separation / 2;
        rightOffset = separation / 2;
    }

    const leftContour = [0];
    const rightContour = [0];
    for (const [child, offset] of [[left, leftOffset], [right, rightOffset]]) {
        if (!child) continue;
        for (let depth = 0; depth < child.leftContour.length; depth++) {
            const level = depth + 1;
            const min = child.leftContour[depth] + offset;
            const max = child.rightContour[depth] + offset;
            leftContour[level] = Math.min(leftContour[level] ?? Infinity, min);
            rightContour[level] = Math.max(rightContour[level] ?? -Infinity, max);
        }
    }
    return { value: node.value, left, right, leftOffset, rightOffset, leftContour, rightContour };
}

export function calculateTreeLayout(root) {
    const tree = arrange(root);
    if (!tree) return { nodes: [], edges: [], width: 0, height: 0 };

    // Give both sides equal space so the root remains at the canvas center.
    const extent = Math.max(...tree.leftContour.map(Math.abs), ...tree.rightContour.map(Math.abs));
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
            const childNode = position(child, x + offset, depth + 1, id + "-" + side);
            edges.push({
                id: id + "-" + side,
                x1: current.x, y1: current.y,
                x2: childNode.x, y2: childNode.y,
            });
        }
        return current;
    }
    position(tree, center, 0, "root");
    return {
        nodes,
        edges,
        width: center * 2,
        height: PADDING * 2 + (tree.leftContour.length - 1) * LEVEL_GAP,
    };
}

import TreeNode from "./TreeNode"
import TreeEdge from "./TreeEdge"
import "../../styles/TreeCanvas.css"

const NODE_RADIUS = 22;
const HORIZONTAL_GAP = 80;
const LEVEL_GAP = 90;
const PADDING = 50;

// Tinh toa do cho cac node va duong noi
function calculateLayout(root) {
    const nodes = [];
    const edges = [];
    let index = 0;
    function traverse(node, depth = 0, path = 'root') {
        if (!node) return null;
        const left = traverse(node.left, depth + 1, `${path}-left`);
        const currentNode = {
            id: path,
            value: node.value,
            x: PADDING + index * HORIZONTAL_GAP,
            y: PADDING + depth * LEVEL_GAP,
        };
        index++;
        nodes.push(currentNode);
        const right = traverse(node.right, depth + 1, `${path}-right`);
        for (const child of [left, right]) {
            if (child) {
                edges.push({
                    id: `${currentNode.id}-${child.id}`,
                    x1: currentNode.x,
                    y1: currentNode.y,
                    x2: child.x,
                    y2: child.y,
                });
            }
        }
        return currentNode;
    }
    traverse(root);
    return { nodes, edges };
}

function TreeCanvas({ root, step, selectedValue, onSelectNode }) {
    if (!root) {
        return (
            <div className="tree-empty">
                <p>BST is empty.</p>
                <p>Insert a value to create your tree.</p>
            </div>
        );
    }
    const { nodes, edges } = calculateLayout(root);
    const maxX = Math.max(...nodes.map((node) => node.x));
    const maxY = Math.max(...nodes.map((node) => node.y));
    const canvasWidth = maxX + PADDING;
    const canvasHeight = maxY + PADDING;
    const statusMap = {
        found: "found",
        insert: "found",
        deleted: "deleted",
        delete: "deleted",
        traverse: "visited",
        visit: "active",
        compare: "active",
        "go-left": "active",
        "go-right": "active",
        replace: "found",
        "find-successor": "active",
        "visit-successor": "active",
        "successor-found": "found",
    };
    const currentStatus = (node) => {
    if (!step || step.data !== node.value) {
        return "default";
    }

    return statusMap[step.type] || "active";
};
    return (
        <div className="tree-canvas">
            <svg
                width={canvasWidth}
                height={canvasHeight}
                viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
                role="group"
                aria-label="Binary search tree"
            >
                {/* Ve cac duong noi */}
                {edges.map((edge) => (
                    <TreeEdge
                        key={edge.id}
                        x1={edge.x1}
                        y1={edge.y1}
                        x2={edge.x2}
                        y2={edge.y2}
                    />
                ))}
                {/* Ve cac node */}
                {nodes.map((node)=> (
                    <TreeNode
                        key={node.id}
                        x={node.x}
                        y={node.y}
                        value={node.value}
                        radius={NODE_RADIUS}
                        selected={selectedValue === node.value}
                        onSelect={onSelectNode}
                        status={currentStatus(node)}
                    />
                ))}
            </svg>
        </div>
    )
}

export default TreeCanvas;

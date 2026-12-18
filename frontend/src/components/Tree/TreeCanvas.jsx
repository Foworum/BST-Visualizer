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
    function traverse(node, depth = 0, parent = null) {
        if (!node) return;
        // Duyet cay con trai
        traverse(node.left, depth + 1, node);
        // Gan toa do cho node hien tai
        const currentNode = {
            id: index,
            value: node.value,
            x: PADDING + index * HORIZONTAL_GAP,
            y: PADDING + depth * LEVEL_GAP,
        };
        index++;
        nodes.push(currentNode);
        // Tao duong noi voi node cha
        if (parent) {
            edges.push({
                id:'${parent.id}-${currentNode.id}',
                x1: parent.x,
                y1: parent.y,
                x2: currentNode.x,
                y2: currentNode.y,
            });
        }
        // Duyet cay con phai
        traverse(node.right, depth + 1, currentNode);
    }
    traverse(root);
    return { nodes, edges };
}

function TreeCanvas({ root }) {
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
    return (
        <div className="tree-canvas">
            <svg
                width={canvasWidth}
                height={canvasHeight}
                viewBox={'0 0 ${canvasWidth} ${canvasHeight}'}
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
                    />
                ))}
            </svg>
        </div>
    )
}

export default TreeCanvas;
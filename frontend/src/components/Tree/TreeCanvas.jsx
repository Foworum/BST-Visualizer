import { useLayoutEffect, useMemo, useRef } from "react";
import TreeNode from "./TreeNode"
import TreeEdge from "./TreeEdge"
import { calculateTreeLayout, NODE_RADIUS } from "../../utils/treeLayout";
import "../../styles/TreeCanvas.css"

function TreeCanvas({ root, step, selectedValue, onSelectNode }) {
    const canvasRef = useRef(null);
    const { nodes, edges, width: canvasWidth, height: canvasHeight } = useMemo(
        () => calculateTreeLayout(root), [root]
    );
    useLayoutEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) canvas.scrollLeft = (canvas.scrollWidth - canvas.clientWidth) / 2;
    }, [canvasWidth]);

    if (!root) {
        return (
            <div className="tree-empty">
                <p>BST is empty.</p>
                <p>Insert a value to create your tree.</p>
            </div>
        );
    }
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
        <div className="tree-canvas" ref={canvasRef}>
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

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import TreeNode from "./TreeNode";
import TreeEdge from "./TreeEdge";
import { calculateTreeLayout, NODE_RADIUS } from "../../utils/treeLayout";

const STATUS = {
    visit: "active", compare: "active", "go-left": "active", "go-right": "active",
    found: "found", insert: "found", delete: "deleted", remove: "deleted", traverse: "visited",
    replace: "found", "find-successor": "active", "visit-successor": "active",
    "successor-found": "found", duplicate: "found",
};
const clampZoom = (value) => Math.max(0.001, Math.min(2, value));

function TreeCanvas({ root, step, selectedValue, onSelectNode }) {
    const viewport = useRef(null);
    const [zoom, setZoom] = useState(1);
    const layout = useMemo(() => calculateTreeLayout(root), [root]);
    useLayoutEffect(() => {
        const element = viewport.current;
        if (element) element.scrollLeft = (element.scrollWidth - element.clientWidth) / 2;
    }, [layout.width, zoom]);

    const fit = () => {
        const element = viewport.current;
        if (!element || !layout.width || !layout.height) return;
        const width = Math.max(1, element.clientWidth - 32);
        const height = Math.max(1, element.clientHeight - 32);
        setZoom(Math.min(1, width / layout.width, height / layout.height));
        element.scrollTop = 0;
    };
    const center = () => {
        const element = viewport.current;
        if (element) {
            element.scrollLeft = (element.scrollWidth - element.clientWidth) / 2;
            element.scrollTop = 0;
        }
    };

    return (
        <div className="tree-viewer">
            <div className="tree-toolbar" aria-label="Điều khiển vùng cây">
                <span className="tree-toolbar-label">Thu phóng</span>
                <button type="button" onClick={() => setZoom((value) => clampZoom(value / 1.25))} disabled={!root || zoom <= 0.001} aria-label="Thu nhỏ">−</button>
                <output>{Number((zoom * 100).toFixed(1))}%</output>
                <button type="button" onClick={() => setZoom((value) => clampZoom(value * 1.25))} disabled={!root || zoom >= 2} aria-label="Phóng to">+</button>
                <button type="button" onClick={fit} disabled={!root}>Vừa khung</button>
                <button type="button" onClick={center} disabled={!root}>Về gốc</button>
                <button type="button" onClick={() => setZoom(1)} disabled={!root}>100%</button>
            </div>
            <div className="tree-viewport" ref={viewport} tabIndex={root ? 0 : undefined} aria-label="Vùng hiển thị cây">
                {root ? (
                    <svg
                        width={layout.width * zoom} height={layout.height * zoom}
                        viewBox={`0 0 ${layout.width} ${layout.height}`}
                        role="group" aria-label="Cây tìm kiếm nhị phân"
                    >
                        {layout.edges.map((edge) => <TreeEdge key={edge.id} {...edge} />)}
                        {layout.nodes.map((node) => (
                            <TreeNode
                                key={node.id} x={node.x} y={node.y} value={node.value} radius={NODE_RADIUS}
                                selected={selectedValue === node.value} onSelect={onSelectNode}
                                status={step?.data === node.value ? (STATUS[step.type] || "active") : "default"}
                            />
                        ))}
                    </svg>
                ) : (
                    <div className="tree-empty">
                        <span className="empty-symbol" aria-hidden="true">◇</span>
                        <strong>Cây đang trống</strong>
                        <p>Nhập một giá trị và chọn Chèn để bắt đầu.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default TreeCanvas;

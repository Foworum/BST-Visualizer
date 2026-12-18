function TreeNode({
    x,
    y,
    value,
    status = "default",
    radius = 22,
}) {
    const getNodeColor = () => {
        switch (status) {
            case "active":
                return "#F59E0B";
            case "found":
                return "#22C55E";
            case "deleted":
                return "#EF4444";
            case "visited":
                return "#3B82F6";
            default:
                return "#64748B";
        }
    };
    return (
        <g className="tree-node">
            <circle
                cx={x}
                cy={y}
                r={radius}
                fill={getNodeColor()}
                stroke="#1E293B"
                strokeWidth="2"
            />
            <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#FFFFFF"
                fontsize="14"
                fontWeight="600"
            >
            </text>
        </g>
    );
}

export default TreeNode;
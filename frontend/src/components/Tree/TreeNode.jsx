function TreeNode({
    x,
    y,
    value,
    status = "default",
    radius = 22,
    selected = false,
    onSelect,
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
        <g
            className="tree-node"
            role="button"
            tabIndex={0}
            aria-label={`Node ${value}`}
            aria-pressed={selected}
            onClick={() => onSelect(value)}
            onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(value);
                }
            }}
        >
            <circle
                cx={x}
                cy={y}
                r={radius}
                fill={getNodeColor()}
                stroke={selected ? "#7C3AED" : "#1E293B"}
                strokeWidth={selected ? 4 : 2}
            />
            <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#FFFFFF"
                fontSize="14"
                fontWeight="600"
            >
                {value}
            </text>
        </g>
    );
}

export default TreeNode;

function TreeEdge({
    x1,
    y1,
    x2,
    y2,
    status = "default",
}) {
    const getEdgeColor = () => {
        switch (status) {
            case "active":
                return "#F59E0B";
            case "visited":
                return "#3B82F6";
            default:
                return "#94A3B8";
        }
    };
    return (
        <line 
            x1={x1}
            x2={x2}
            y1={y1}
            y2={y2}
            stroke={getEdgeColor()}
            strokeWidth="2"
            strokeLinecap="round"   
        />
    );
}

export default TreeEdge;
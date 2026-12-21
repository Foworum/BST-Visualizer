import { getNodeDetails } from "../../utils/treeInteraction";
import "../../styles/TreeDetails.css";

function TreeDetails({ root, selectedValue }) {
    const node = selectedValue === null ? null : getNodeDetails(root, selectedValue);
    return (
        <section className="node-inspector" aria-labelledby="node-inspector-title">
            <header className="node-inspector-header">
                <div>
                    <p className="node-inspector-eyebrow">Chi tiết cây</p>
                    <h2 id="node-inspector-title">Thông tin node</h2>
                </div>
                {node && <span className="node-inspector-badge">Đã chọn</span>}
            </header>
            {node ? (
                <>
                    <div className="node-inspector-value">
                        <span>Giá trị node</span>
                        <strong>{node.value}</strong>
                        <div className="node-inspector-tags">
                            {node.parent === null && <span>Node gốc</span>}
                            {node.left === null && node.right === null && <span>Node lá</span>}
                        </div>
                    </div>
                    <div className="node-inspector-group">
                        <h3>Quan hệ</h3>
                        <dl className="node-inspector-grid">
                            {[
                                ["Node cha", node.parent],
                                ["Con trái", node.left],
                                ["Con phải", node.right],
                            ].map(([label, value]) => (
                                <div className={`node-inspector-item${value === null ? " is-empty" : ""}`} key={label}>
                                    <dt>{label}</dt>
                                    <dd>{value ?? "Không có"}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <div className="node-inspector-group">
                        <h3>Chỉ số cây con</h3>
                        <dl className="node-inspector-grid">
                            {[
                                ["Độ sâu", node.depth],
                                ["Chiều cao (cạnh)", node.height],
                                ["Số node", node.size],
                            ].map(([label, value]) => (
                                <div className="node-inspector-item" key={label}>
                                    <dt>{label}</dt>
                                    <dd>{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </>
            ) : (
                <div className="node-inspector-empty">
                    <svg viewBox="0 0 48 40" width="48" height="40" aria-hidden="true">
                        <path d="M24 10 10 30M24 10l14 20" fill="none" stroke="currentColor" strokeWidth="2" />
                        <circle cx="24" cy="9" r="6" fill="currentColor" />
                        <circle cx="10" cy="30" r="6" fill="currentColor" />
                        <circle cx="38" cy="30" r="6" fill="currentColor" />
                    </svg>
                    <p>Chọn một node trên cây để xem thông tin.</p>
                </div>
            )}
        </section>
    );
}

export default TreeDetails;

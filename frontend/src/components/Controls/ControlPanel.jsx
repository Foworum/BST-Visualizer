import { useState } from "react";

function ControlPanel({
    insert,
    search,
    deleteNode,
    inorderTraversal,
    preorderTraversal,
    postorderTraversal,
    findMin,
    findMax,
    reset,
    loading,
}) {
    const [value, setValue] = useState("");

    const handleValueOperation = async (operation) => {
        if (value.trim() === "") {
            return;
        }
        const number = Number(value);
        if (!Number.isFinite(number)) {
            return;
        }
        const result = await operation(number);
        if (result) setValue("");
    };
    return (
        <div className="control-panel">
            <h2>BST Controls</h2>
            <div className="value-input">
                <input
                    type="number"
                    aria-label="Giá trị node"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={(event) => {
                        if (event.key === "Enter" && !loading) handleValueOperation(insert);
                    }}
                    placeholder="Nhập giá trị..."
                    disabled={loading}
                />
                <button onClick={() => handleValueOperation(insert)} disabled={loading}>
                    Chèn
                </button>
                <button onClick={() => handleValueOperation(search)} disabled={loading}>
                    Tìm kiếm
                </button>
                <button onClick={() => handleValueOperation(deleteNode)} disabled={loading}>
                    Xóa
                </button>
            </div>
            <div className="traversal-controls">
                    <button onClick={inorderTraversal} disabled={loading}>
                    Duyệt In-order
                </button>
                <button onClick={preorderTraversal} disabled={loading}>
                    Duyệt Pre-order
                </button>
                <button onClick={postorderTraversal} disabled={loading}>
                    Duyệt Post-order
                </button>
            </div>
            <div className="min-max-controls">
                <button onClick={findMin} disabled={loading}>
                    Tìm Min
                </button>
                <button onClick={findMax} disabled={loading}>
                    Tìm Max
                </button>
            </div>
            <div className="reset-control">
                <button onClick={reset} disabled={loading}>
                    Đặt lại
                </button>
            </div>
        </div>
    );
}

export default ControlPanel;

import { useState } from "react";
import { MAX_BUILD_VALUES, parseTreeValues, randomTreeValues } from "../../utils/treeInteraction";

function TreeSetupControls({ buildTree, loading }) {
    const [input, setInput] = useState("");
    const [count, setCount] = useState("10");
    const [error, setError] = useState("");

    const buildFromInput = async (event) => {
        event.preventDefault();
        const values = parseTreeValues(input);
        if (!values) {
            setError("Nhập từ 1 đến 100 số hợp lệ, cách nhau bằng dấu phẩy hoặc khoảng trắng.");
            return;
        }
        setError("");
        await buildTree(values);
    };

    const buildRandom = async (event) => {
        event.preventDefault();
        const values = randomTreeValues(Number(count));
        if (!values) {
            setError("Số node phải là số nguyên từ 1 đến 100.");
            return;
        }
        setError("");
        await buildTree(values);
    };

    return (
        <div className="tree-setup">
            <h2>Tạo cây mới</h2>
            <p>Cây mới sẽ thay thế cây hiện tại. Giá trị trùng được bỏ qua.</p>
            <form onSubmit={buildFromInput}>
                <label htmlFor="tree-values">Danh sách giá trị</label>
                <div className="button-group">
                    <input
                        id="tree-values"
                        value={input}
                        onChange={(event) => setInput(event.target.value)}
                        placeholder="Ví dụ: 8, 3, 10, 1, 6"
                        disabled={loading}
                    />
                    <button disabled={loading}>Tạo từ danh sách</button>
                </div>
            </form>
            <form onSubmit={buildRandom}>
                <label htmlFor="random-count">Số node ngẫu nhiên</label>
                <div className="button-group">
                    <input
                        id="random-count"
                        type="number"
                        min="1"
                        max={MAX_BUILD_VALUES}
                        step="1"
                        value={count}
                        onChange={(event) => setCount(event.target.value)}
                        disabled={loading}
                    />
                    <button disabled={loading}>Tạo ngẫu nhiên</button>
                </div>
            </form>
            {error && <p className="error-message" role="alert">{error}</p>}
        </div>
    );
}

export default TreeSetupControls;

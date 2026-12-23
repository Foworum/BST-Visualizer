import useBST from "./hooks/useBST";
import TreeCanvas from "./components/Tree/TreeCanvas";
import ControlPanel from "./components/Controls/ControlPanel";
import AnimationControls from "./components/Controls/AnimationControls";
import "./App.css";

function App() {
    const bst = useBST();
    const step = bst.steps[bst.currentStep];
    const result = bst.result;
    return (
        <div className="app">
            <header className="app-header">
                <div>
                    <p className="app-eyebrow">Cấu trúc dữ liệu</p>
                    <h1>BST Visualizer</h1>
                    <p className="app-subtitle">Khám phá cây tìm kiếm nhị phân theo từng bước.</p>
                </div>
                <div className={"app-status" + (bst.loading ? " is-loading" : "")} role="status">
                    <span className="status-dot" />
                    {bst.loading ? "Đang xử lý" : "Sẵn sàng"}
                </div>
            </header>

            {bst.error && (
                <div className="error-banner" role="alert">
                    <div><strong>Không thể thực hiện thao tác</strong><p>{bst.error}</p></div>
                    <button type="button" onClick={bst.clearError} aria-label="Đóng thông báo lỗi">Đóng</button>
                </div>
            )}

            <main className="app-layout">
                <aside className="panel controls-panel">
                    <ControlPanel
                        insert={bst.insert} search={bst.search} deleteNode={bst.deleteNode}
                        inorderTraversal={bst.inorderTraversal} preorderTraversal={bst.preorderTraversal}
                        postorderTraversal={bst.postorderTraversal} findMin={bst.findMin}
                        findMax={bst.findMax} reset={bst.reset} loading={bst.loading}
                    />
                </aside>
                <div className="workspace">
                    <section className="panel tree-panel" aria-busy={bst.loading}>
                        <div className="panel-heading">
                            <div><p className="section-label">Trực quan hóa</p><h2>Cây BST</h2></div>
                        </div>
                        <div className="tree-stage">
                            <TreeCanvas root={bst.root} step={step} />
                            {bst.loading && (
                                <div className="loading-overlay" role="status">
                                    <span className="spinner" /> Đang cập nhật cây...
                                </div>
                            )}
                        </div>
                    </section>
                    <section className="panel playback-panel">
                        <AnimationControls
                            steps={bst.steps} currentStep={bst.currentStep} nextStep={bst.nextStep}
                            previousStep={bst.previousStep} restartSteps={bst.restartSteps} loading={bst.loading}
                        />
                        <p className="step-message" aria-live="polite">
                            {step?.message || "Chọn Play hoặc Next để xem từng bước."}
                        </p>
                    </section>
                    {result && (
                        <section className="panel result-panel" aria-live="polite">
                            <h2>Kết quả thao tác</h2>
                            <p>{formatResult(result)}</p>
                        </section>
                    )}
                </div>
            </main>
        </div>
    );
}

function formatResult({ operation, data }) {
    if (operation === "insert") return data.inserted ? `Đã chèn ${data.value}.` : `${data.value} đã có trong cây.`;
    if (operation === "search") return data.found ? `Tìm thấy ${data.value}.` : `Không tìm thấy ${data.query}.`;
    if (operation === "delete") return data.deleted ? `Đã xóa ${data.value}.` : `Không tìm thấy ${data.value} để xóa.`;
    if (data.values) return data.values.length ? data.values.join(", ") : "Cây rỗng.";
    if (operation === "find-min" || operation === "find-max") {
        return data.found ? `${operation === "find-min" ? "Nhỏ nhất" : "Lớn nhất"}: ${data.value}.` : "Cây rỗng.";
    }
    return "Thao tác hoàn tất.";
}

export default App;

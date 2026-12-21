function OperationResult({ result }) {
    if (!result) return null;
    const { operation, data } = result;
    let content;
    switch (operation) {
        case "build":
            content = `Đã chèn ${data.inserted} node, bỏ qua ${data.duplicates} giá trị trùng.`;
            break;
        case "insert":
            content = data.inserted ? `Đã chèn ${data.value}.` : `${data.value} đã có trong cây.`;
            break;
        case "search":
            content = data.found ? `Tìm thấy ${data.value}.` : `Không tìm thấy ${data.query}.`;
            break;
        case "delete":
            content = data.deleted ? `Đã xóa ${data.value}.` : `Không tìm thấy ${data.value} để xóa.`;
            break;
        case "inorder":
        case "preorder":
        case "postorder":
            content = data.values.length ? data.values.join(", ") : "Cây rỗng.";
            break;
        case "find-min":
        case "find-max":
            content = data.found ? `Giá trị ${operation === "find-min" ? "nhỏ nhất" : "lớn nhất"} là ${data.value}.` : "Cây rỗng.";
            break;
        default:
            return null;
    }
    return (
        <section className="info-panel" aria-live="polite">
            <h2>Kết quả thao tác</h2>
            <p>{content}</p>
        </section>
    );
}

export default OperationResult;

import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
    const [message, setMessage] = useState("Đang kết nối...");
    const [status, setStatus] = useState("loading");

    useEffect(() => {
        api.get("/health")
            .then((response) => {
                setMessage(response.data.message);
                setStatus("success");
            })
            .catch((error) => {
                console.error(error);
                setMessage("Không thể kết nối Backend!");
                setStatus("error");
            });
    }, []);

    return (
        <div style={{ padding: "30px" }}>
            <h1>BST Visualizer</h1>
            <h2>Kiểm tra kết nối Frontend - Backend</h2>

            <p>Trạng thái: {status}</p>
            <p>{message}</p>
        </div>
    );
}

export default App;
const express = require("express");
const cors = require("cors");
const app = express();
const bstRoutes = require("./routes/BSTRoutes");

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("BST Visualizer is running!");
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "BST Visualizer Backend is running"
    });
});

app.use("/api/bst", bstRoutes);

module.exports = app;
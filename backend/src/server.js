require("dotenv").config();
const app = require("./app");

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Backend is running at http://localhost:${PORT}`);
});
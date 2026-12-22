const express = require("express");

const app = express();
const PORT = 3001;

// Serve files inside public folder
app.use(express.static("public"));

// Sample data
const notices = [
    { id: 1, title: "Library hours extended" },
    { id: 2, title: "Enrollment reminder" },
    { id: 3, title: "Programming contest" }
];

// Health check
app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

// Notices list
app.get("/api/notices", (req, res) => {
    res.json(notices);
});

app.listen(PORT, () => {
    console.log(`Running at http://localhost:${PORT}`);
});
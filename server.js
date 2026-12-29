const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.disable("x-powered-by");

app.get("/api/health", (req, res) => {
    res.set("Cache-Control", "no-store");
    res.json({
        project: "HAEROX",
        status: "healthy",
        backend: "Node.js",
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`HAEROX backend running on port ${PORT}`);
});

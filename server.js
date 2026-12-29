const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

app.disable("x-powered-by");

app.use((req, res, next) => {
    res.set("X-Content-Type-Options", "nosniff");
    res.set("Referrer-Policy", "strict-origin-when-cross-origin");
    res.set("X-Frame-Options", "SAMEORIGIN");
    next();
});

app.get("/api/health", (req, res) => {
    res.set("Cache-Control", "no-store");
    res.json({
        project: "HAEROX",
        status: "healthy",
        backend: "Node.js",
        timestamp: new Date().toISOString()
    });
});

for (const folder of ["css", "js", "images"]) {
    app.use("/" + folder, express.static(
        path.join(ROOT, folder),
        {
            dotfiles: "deny",
            index: false,
            maxAge: "1h"
        }
    ));
}

const publicFiles = [
    "index.html",
    "about.html",
    "services.html",
    "portfolio.html",
    "contact.html",
    "branding-agency-delhi-ncr.html",
    "creative-agency-costs-india.html",
    "privacy.html",
    "terms.html",
    "favicon.ico",
    "robots.txt",
    "sitemap.xml",
    "llms.txt"
];

app.get("/", (req, res) => {
    res.sendFile(path.join(ROOT, "index.html"));
});

for (const file of publicFiles) {
    app.get("/" + file, (req, res) => {
        res.sendFile(path.join(ROOT, file));
    });
}

app.use("/api", (req, res) => {
    res.status(404).json({ error: "Not found" });
});

app.use((req, res) => {
    res.status(404).sendFile(path.join(ROOT, "404.html"));
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`HAEROX backend running on port ${PORT}`);
});
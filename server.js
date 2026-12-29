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
    "blog.html",
    "premium-website-design.html",
    "why-packaging-design-matters.html",
    "social-media-design-for-brands.html",
    "logo-redesign-guide.html",
    "about.html",
    "services.html",
    "digital-marketing.html",
    "portfolio.html",
    "contact.html",
    "branding-agency-delhi-ncr.html",
    "creative-agency-costs-india.html",
    "privacy.html",
    "terms.html",
    "favicon.ico",
    "robots.txt",
    "sitemap.xml",
    "llms.txt",
    "brand-management.html",
    "creative-production.html",
    "ai-automation.html"
];

app.get("/", (req, res) => {
    res.sendFile(path.join(ROOT, "index.html"));
});


// Legacy service URL redirects
app.get("/brand-strategy.html", (req, res) => {
    res.redirect(301, "/brand-management.html");
});

app.get("/creative-design.html", (req, res) => {
    res.redirect(301, "/brand-management.html");
});

app.get("/content-creative.html", (req, res) => {
    res.redirect(301, "/creative-production.html");
});

app.get("/web-development.html", (req, res) => {
    res.redirect(301, "/brand-management.html");
});

app.get("/ecommerce.html", (req, res) => {
    res.redirect(301, "/services.html");
});
for (const file of publicFiles) {
    app.get("/" + file, (req, res) => {
        res.sendFile(path.join(ROOT, file));
    });
}

app.get("/blog", (req, res) => {
    res.redirect(302, "/blog.html");
});

const { checkDatabase } = require("./backend/database");

let databaseHealthCache = null;
let databaseHealthExpires = 0;
let databaseHealthPending = null;

app.get("/api/health/database", async (req, res) => {
    res.set("Cache-Control", "no-store");

    if (Date.now() >= databaseHealthExpires) {
        if (!databaseHealthPending) {
            databaseHealthPending = (async () => {
                try {
                    const result = await checkDatabase();

                    databaseHealthCache = {
                        project: "HAEROX",
                        status: result.schemaReady
                            ? "healthy"
                            : "degraded",
                        database: result
                    };
                } catch (error) {
                    console.error(
                        "Database health check failed:",
                        error.code || "DB_ERROR"
                    );

                    databaseHealthCache = {
                        project: "HAEROX",
                        status: "unavailable"
                    };
                } finally {
                    databaseHealthExpires = Date.now() + 30000;
                    databaseHealthPending = null;
                }
            })();
        }

        await databaseHealthPending;
    }

    res.status(
        databaseHealthCache.status === "healthy" ? 200 : 503
    ).json(databaseHealthCache);
});


app.use("/api", (req, res) => {
    res.status(404).json({ error: "Not found" });
});

app.use((req, res) => {
    res.status(404).sendFile(path.join(ROOT, "404.html"));
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`HAEROX backend running on port ${PORT}`);
});
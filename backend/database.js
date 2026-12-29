const mysql = require("mysql2/promise");

let pool;

const expectedTables = [
    "admins",
    "audit_logs",
    "categories",
    "login_attempts",
    "media",
    "post_tags",
    "posts",
    "settings",
    "tags"
];

function getPool() {
    if (pool) return pool;

    const required = [
        "DB_HOST",
        "DB_PORT",
        "DB_NAME",
        "DB_USER",
        "DB_PASSWORD"
    ];

    const missing = required.filter(
        key => !process.env[key]
    );

    if (missing.length) {
        const error = new Error("Database configuration incomplete");
        error.code = "DB_CONFIG_MISSING";
        throw error;
    }

    const port = Number(process.env.DB_PORT);

    if (!Number.isInteger(port) || port < 1 || port > 65535) {
        const error = new Error("Invalid database port");
        error.code = "DB_CONFIG_INVALID";
        throw error;
    }

    pool = mysql.createPool({
        host: process.env.DB_HOST,
        port,
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        charset: "utf8mb4",
        waitForConnections: true,
        connectionLimit: 5,
        queueLimit: 10,
        connectTimeout: 10000,
        multipleStatements: false,
        enableKeepAlive: true
    });

    return pool;
}

async function checkDatabase() {
    const db = getPool();

    await db.query({
        sql: "SELECT 1 AS connected",
        timeout: 5000
    });

    const [rows] = await db.query({
        sql: `
            SELECT TABLE_NAME AS table_name
            FROM information_schema.TABLES
            WHERE TABLE_SCHEMA = DATABASE()
            AND TABLE_TYPE = 'BASE TABLE'
        `,
        timeout: 5000
    });

    const tables = new Set(
        rows.map(row => row.table_name)
    );

    const verified = expectedTables.filter(
        table => tables.has(table)
    );

    return {
        connected: true,
        schemaReady: verified.length === expectedTables.length,
        expectedTables: expectedTables.length,
        verifiedTables: verified.length
    };
}

module.exports = {
    getPool,
    checkDatabase
};
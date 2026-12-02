"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pg_1 = require("pg");
const pool = new pg_1.Pool({
    connectionString: process.env.DATABASE_URL,
});
pool.on("connect", (client) => {
    console.log("📊 Database connected");
});
pool.on("error", (err) => {
    console.error("❌ Database error", err);
    process.exit(-1);
});
exports.default = pool;
//# sourceMappingURL=db.js.map
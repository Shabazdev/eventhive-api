"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMiddleware = void 0;
const appError_1 = require("../utils/appError");
const errorMiddleware = (err, req, res, next) => {
    console.error("❌ Error details:", err);
    console.error("❌ Error stack:", err.stack);
    if (err instanceof appError_1.AppError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
    }
    if (err.name === "ValidationError") {
        const errors = Object.values(err.errors).map((e) => ({
            field: e.path,
            message: e.message,
        }));
        return res.status(400).json({
            success: false,
            message: "Validation Error",
            errors,
        });
    }
    if (err.code === "23505") {
        // PostgreSQL unique violation
        return res.status(409).json({
            success: false,
            message: "Duplicate entry. The email or identifier already exists.",
        });
    }
    // Development: send stack trace; in production, just message
    const message = process.env.NODE_ENV !== "development" ? "Internal Server Error" : err.message;
    res.status(500).json({
        success: false,
        message,
    });
};
exports.errorMiddleware = errorMiddleware;
//# sourceMappingURL=error.middleware.js.map
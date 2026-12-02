"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const db_1 = __importDefault(require("../../config/db"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const appError_1 = require("../../utils/appError");
const registerUser = async (name, email, password, role) => {
    // Check if user already exists
    const existingUser = await db_1.default.query("SELECT * FROM users WHERE email = $1", [email]);
    if (existingUser.rows.length > 0) {
        throw new appError_1.AppError("Email already registered", 409);
    }
    const normalizedRole = role || "attendee";
    if (normalizedRole !== "attendee" && normalizedRole !== "organizer") {
        throw new appError_1.AppError("Invalid role. Must be 'attendee' or 'organizer'", 400);
    }
    const saltRounds = 10;
    const hashedPassword = await bcrypt_1.default.hash(password, saltRounds);
    const result = await db_1.default.query("INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role, created_at, updated_at", [name, email, hashedPassword, normalizedRole]);
    const user = result.rows[0];
    // Generate JWT token
    const token = jsonwebtoken_1.default.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
    return { user, token };
};
exports.registerUser = registerUser;
const loginUser = async (email, password) => {
    const result = await db_1.default.query("SELECT * FROM users WHERE email = $1", [email]);
    const user = result.rows[0];
    if (!user) {
        throw new appError_1.AppError("Invalid email or password", 401);
    }
    const validPassword = await bcrypt_1.default.compare(password, user.password);
    if (!validPassword) {
        throw new appError_1.AppError("Invalid email or password", 401);
    }
    const token = jsonwebtoken_1.default.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
    return { user, token };
};
exports.loginUser = loginUser;
//# sourceMappingURL=service.js.map
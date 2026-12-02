"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JWT_EXPIRES_IN = exports.JWT_SECRET = exports.DATABASE_URL = exports.PORT = exports.ENV = void 0;
exports.ENV = process.env.NODE_ENV || "development";
exports.PORT = process.env.PORT || "3000";
exports.DATABASE_URL = process.env.DATABASE_URL;
exports.JWT_SECRET = process.env.JWT_SECRET || "default-secret-key";
exports.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";
//# sourceMappingURL=env.js.map
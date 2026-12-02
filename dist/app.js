"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const route_1 = __importDefault(require("./modules/event/route"));
const route_2 = __importDefault(require("./modules/booking/route"));
const route_3 = __importDefault(require("./modules/auth/route"));
const error_middleware_1 = require("./middleware/error.middleware");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/api/v1/auth", route_3.default);
app.use("/api/v1/events", route_1.default);
app.use("/api/v1/bookings", route_2.default);
// Type assertion to bypass the strict type checking for error middleware
app.use(error_middleware_1.errorMiddleware);
exports.default = app;
//# sourceMappingURL=app.js.map
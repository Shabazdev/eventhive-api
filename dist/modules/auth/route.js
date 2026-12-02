"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controller_1 = require("./controller");
const router = (0, express_1.Router)();
router.post("/signup", controller_1.signup);
router.post("/login", controller_1.login);
exports.default = router;
//# sourceMappingURL=route.js.map
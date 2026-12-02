"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controller_1 = require("./controller");
const router = (0, express_1.Router)();
router.post("/", controller_1.createBookingCtrl);
router.get("/", controller_1.getUserBookingsCtrl);
router.patch("/:id/cancel", controller_1.cancelBookingCtrl);
exports.default = router;
//# sourceMappingURL=route.js.map
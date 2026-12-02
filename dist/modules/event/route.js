"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controller_1 = require("./controller");
const router = (0, express_1.Router)();
router.post("/", controller_1.createEventCtrl);
router.get("/", controller_1.getAllEventsCtrl);
router.get("/:id", controller_1.getEventByIdCtrl);
router.patch("/:id", controller_1.updateEventCtrl);
router.delete("/:id", controller_1.deleteEventCtrl);
exports.default = router;
//# sourceMappingURL=route.js.map
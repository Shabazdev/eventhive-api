import { Router } from "express";
import { createBookingCtrl, getUserBookingsCtrl, cancelBookingCtrl } from "./controller";

const router = Router();

router.post("/", createBookingCtrl as any);
router.get("/", getUserBookingsCtrl as any);
router.patch("/:id/cancel", cancelBookingCtrl as any);

export default router;
import { Router } from "express";
import {
  createEventCtrl,
  getAllEventsCtrl,
  getEventByIdCtrl,
  updateEventCtrl,
  deleteEventCtrl,
} from "./controller";

const router = Router();

router.post("/", createEventCtrl as any);
router.get("/", getAllEventsCtrl as any);
router.get("/:id", getEventByIdCtrl as any);
router.patch("/:id", updateEventCtrl as any);
router.delete("/:id", deleteEventCtrl as any);

export default router;
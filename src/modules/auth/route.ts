import { Router } from "express";
import { signup, login } from "./controller";

const router = Router();

router.post("/signup", signup as any);
router.post("/login", login as any);

export default router;
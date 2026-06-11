import { Router } from "express";
import { createChannel } from "../controllers/channels.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", authMiddleware, createChannel);

export default router;

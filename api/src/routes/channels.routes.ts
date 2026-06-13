import { Router } from "express";
import { createChannel, getQrCode } from "../controllers/channels.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", authMiddleware, createChannel);
router.get("/channels/:id/qrcode", authMiddleware, getQrCode);

export default router;

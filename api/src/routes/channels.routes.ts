import { Router } from "express";
import {
  createChannel,
  getQrCode,
  getStatus,
} from "../controllers/channels.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", authMiddleware, createChannel);
router.get("/:id/qrcode", authMiddleware, getQrCode);
router.get("/:id/status", authMiddleware, getStatus);

export default router;

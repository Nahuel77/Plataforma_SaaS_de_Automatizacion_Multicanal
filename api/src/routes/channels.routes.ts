import { Router } from "express";
import {
  createChannel,
  deleteChannel,
  disconnect,
  getQrCode,
  getStatus,
  message,
} from "../controllers/channels.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", authMiddleware, createChannel);
router.get("/:id/qrcode", authMiddleware, getQrCode);
router.get("/:id/status", authMiddleware, getStatus);
router.post("/:id/message", authMiddleware, message);
router.post("/:id/disconnect", authMiddleware, disconnect);
router.delete("/:id", authMiddleware, deleteChannel);

export default router;

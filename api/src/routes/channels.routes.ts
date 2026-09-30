import { Router } from "express";
import {
  deleteChannel,
  disconnect,
  getChannelById,
  getQrCode,
  getStatus,
  message,
} from "../controllers/channels.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.get("/:id/qrcode", authMiddleware, getQrCode);
router.get("/:id/status", authMiddleware, getStatus);
router.post("/:id/disconnect", authMiddleware, disconnect);
router.get("/:id/getbyid", authMiddleware, getChannelById);
router.post("/:id/message", authMiddleware, message);
router.delete("/:id", authMiddleware, deleteChannel);

export default router;

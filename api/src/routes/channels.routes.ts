import { Router } from "express";
import { getQrCode, getStatus } from "../controllers/channels.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.get("/:id/qrcode", authMiddleware, getQrCode);
router.get("/:id/status", authMiddleware, getStatus);
// router.post("/:id/message", authMiddleware, message);
// router.post("/:id/disconnect", authMiddleware, disconnect);
// router.delete("/:id", authMiddleware, deleteChannel);

export default router;

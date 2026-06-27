import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  createBusiness,
  getBusiness,
  getBusinessById,
  getChannelsByBusiness,
} from "../controllers/business.controller";
import { createChannel } from "../controllers/channels.controller";

const router = Router();

router.get("/", authMiddleware, getBusiness);
router.post("/", authMiddleware, createBusiness);
router.get("/:id", authMiddleware, getBusinessById);
router.post("/:businessId/channels", authMiddleware, createChannel);
router.get("/:businessId/channels", authMiddleware, getChannelsByBusiness);

export default router;

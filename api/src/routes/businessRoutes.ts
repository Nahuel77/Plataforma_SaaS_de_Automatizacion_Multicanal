import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  createBusiness,
  deleteBusiness,
  editBusiness,
  getBusiness,
  getBusinessById,
} from "../controllers/business.controller";
import {
  createChannel,
  getChannelsByBusiness,
} from "../controllers/channels.controller";

const router = Router();

router.get("/", authMiddleware, getBusiness);
router.post("/", authMiddleware, createBusiness);
router.get("/:id", authMiddleware, getBusinessById);
router.post("/:businessId/channels", authMiddleware, createChannel);
router.get("/:businessId/channels", authMiddleware, getChannelsByBusiness);
router.patch("/:id", authMiddleware, editBusiness);
router.delete("/:id", authMiddleware, deleteBusiness);

export default router;

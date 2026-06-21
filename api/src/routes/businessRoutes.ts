import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  createBusiness,
  getBusiness,
  getBusinessById,
} from "../controllers/business.controller";

const router = Router();

router.get("/get", authMiddleware, getBusiness);
router.post("/create", authMiddleware, createBusiness);
router.get("/:id", authMiddleware, getBusinessById);

export default router;

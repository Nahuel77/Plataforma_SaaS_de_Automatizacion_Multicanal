import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  createBusiness,
  getBusiness,
} from "../controllers/business.controller";

const router = Router();

router.get("/get", authMiddleware, getBusiness);
router.post("/create", authMiddleware, createBusiness);

export default router;

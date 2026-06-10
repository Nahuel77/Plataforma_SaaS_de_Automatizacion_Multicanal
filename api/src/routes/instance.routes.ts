import { Router } from "express";
import {
  createInstance,
  getInstances,
  getInstanceById,
  updateInstanceStatus,
  deleteInstanceController,
} from "../controllers/instance.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", authMiddleware, createInstance);
router.get("/", authMiddleware, getInstances);
router.get("/:id", authMiddleware, getInstanceById);
router.patch("/:id/status", authMiddleware, updateInstanceStatus);
router.delete("/:id", authMiddleware, deleteInstanceController);

export default router;

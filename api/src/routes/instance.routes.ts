import { Router } from "express";
import {
  createInstance,
  getInstances,
  getInstanceById,
  updateInstanceStatus,
  deleteInstanceController,
} from "../controllers/instance.controller";

const router = Router();

router.post("/", createInstance);
router.get("/", getInstances);
router.get("/:id", getInstanceById);
router.patch("/:id/status", updateInstanceStatus);
router.delete("/:id", deleteInstanceController);

export default router;

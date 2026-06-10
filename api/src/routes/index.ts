import { Router } from "express";

import healthRoutes from "./health.routes";
import instanceRoutes from "./instance.routes";
import authRoutes from "./auth.routes";
import usersRoutes from "./users.routes";

const router = Router();

router.use("/health", healthRoutes);
router.use("/instances", instanceRoutes);
router.use("/auth", authRoutes);
router.use("/users", usersRoutes);
// router.use("/connections");
// router.use("/webhooks");
// router.use("/automations");
// router.use("/conversations");
// router.use("billing");
// router.use("/workspaces");

export default router;

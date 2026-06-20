import { Router } from "express";
import {
  // changePassword,
  deleteUser,
  getCurrentUser,
  // patchUserInfo,
} from "../controllers/users.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.get("/me", authMiddleware, getCurrentUser);
// router.patch("/me", patchUserInfo);
// router.patch("/me/password", changePassword);
router.delete("/me", authMiddleware, deleteUser);

export default router;

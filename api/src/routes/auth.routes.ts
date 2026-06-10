import { Router } from "express";
import {
  forgotPassword,
  login,
  // logout,
  // refresh,
  register,
  resetPassword,
} from "../controllers/auth.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/register", register);
router.post("/login", login);
// router.post("/logout", authMiddleware, logout);
// router.post("/refresh", authMiddleware, refresh);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

export default router;

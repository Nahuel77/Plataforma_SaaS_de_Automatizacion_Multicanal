import { Router } from "express";
import {
  // changePassword,
  deleteUser,
  getUserInfo,
  // patchUserInfo,
} from "../controllers/users.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.get("/me", authMiddleware, getUserInfo);
// router.patch("/me", patchUserInfo);
// router.patch("/me/password", changePassword);
router.delete("/me", authMiddleware, deleteUser);

export default router;

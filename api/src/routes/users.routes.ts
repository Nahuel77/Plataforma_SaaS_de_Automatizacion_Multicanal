import { Router } from "express";
import {
  changePassword,
  deleteUser,
  getUserInfo,
  patchUserInfo,
} from "../controllers/users.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.get("/me", authMiddleware, getUserInfo);
// router.patch("/me", patchUserInfo); mirar que info puede cambiar el usuario
// router.patch("/me/password", changePassword); manejado por auth actualmente
// no es igual recuperar pass sin logear a cambiar cuando ya se esta logeado.
router.delete("/me", authMiddleware, deleteUser);

export default router;

import { NextFunction, Request, Response } from "express";
import { jwtService } from "../services/jwt.service";

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "Token not provided",
      });
    }

    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Invalid token format",
      });
    }

    const token = authHeader.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({
        message: "Token missing",
      });
    }

    const payload = jwtService.verifyToken(token);

    req.user = {
      userId: payload.userId,
    };
    console.log("antes del next authMiddleware");
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
}

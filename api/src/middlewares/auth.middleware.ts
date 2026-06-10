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

    const [scheme, token] = authHeader.split(" ");

    if (scheme !== "Bearer" || !token) {
      return res.status(401).json({
        message: "Invalid token format",
      });
    }

    const payload = jwtService.verifyToken(token);

    req.user = payload as any;

    next();
  } catch {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
}

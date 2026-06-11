import jwt from "jsonwebtoken";
import { JwtPayload } from "../types/jwt-payload";

export class JwtService {
  generateToken(payload: JwtPayload) {
    return jwt.sign(payload, process.env.JWT_SECRET!, {
      expiresIn: "7d",
    });
  }

  verifyToken(token: string): JwtPayload {
    return jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
  }
}

export const jwtService = new JwtService();

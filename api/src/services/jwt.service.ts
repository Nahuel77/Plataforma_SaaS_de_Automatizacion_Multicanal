import jwt from "jsonwebtoken";

class JwtService {
  generateToken(payload: object) {
    return jwt.sign(payload, process.env.JWT_SECRET!, {
      expiresIn: "7d",
    });
  }

  verifyToken(token: string) {
    return jwt.verify(token, process.env.JWT_SECRET!);
  }
}

export const jwtService = new JwtService();

import { Request, Response } from "express";
import { authService } from "../services/auth.service";
import { loginSchema, registerSchema } from "../validations/auth.schemas";

export async function register(req: Request, res: Response) {
  console.log("BODY:", req.body);
  const parsed = registerSchema.safeParse(req.body);
  console.log("PARSED:", parsed);

  if (!parsed.success) {
    return res.status(400).json(parsed.error.flatten);
  }

  const result = await authService.register(parsed.data);
  return res.status(201).json(result);
}

export async function login(req: Request, res: Response) {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json(parsed.error.flatten);
  }

  const result = await authService.login(parsed.data);
  return res.status(200).json(result);
}

// METODOS FUTUROS. No para MVP
// export async function logout(req: Request, res: Response) {
//   const result = "logout";
//   return res.status(201).json(result);
// }

// export async function refresh(req: Request, res: Response) {
//   const result = "refresh";
//   return res.status(201).json(result);
// }

export async function forgotPassword(req: Request, res: Response) {
  const result = "forgot password";
  return res.status(200).json(result);
}

// Considerar anular, cambio por changePassword en users
export async function resetPassword(req: Request, res: Response) {
  const result = "reset password";
  return res.status(200).json(result);
}

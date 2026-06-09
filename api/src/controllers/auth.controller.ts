import { Request, Response } from "express";

export async function register(req: Request, res: Response) {
  const result = "registrar";
  return res.status(201).json(result);
}

export async function login(req: Request, res: Response) {
  const result = "login";
  return res.status(201).json(result);
}

export async function logout(req: Request, res: Response) {
  const result = "logout";
  return res.status(201).json(result);
}

export async function refresh(req: Request, res: Response) {
  const result = "refresh";
  return res.status(201).json(result);
}

export async function forgotPassword(req: Request, res: Response) {
  const result = "forgot password";
  return res.status(201).json(result);
}

export async function resetPassword(req: Request, res: Response) {
  const result = "reset password";
  return res.status(201).json(result);
}

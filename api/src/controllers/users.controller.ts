import { Request, Response } from "express";

export async function getUserInfo(req: Request, res: Response) {
  const result = "Mi info";
  return res.status(201).json(result);
}

export async function patchUserInfo(req: Request, res: Response) {
  const result = "Actualized";
  return res.status(201).json(result);
}

export async function changePassword(req: Request, res: Response) {
  const result = "Password changed";
  return res.status(201).json(result);
}

export async function deleteUser(req: Request, res: Response) {
  const result = "Deleted";
  return res.status(201).json(result);
}

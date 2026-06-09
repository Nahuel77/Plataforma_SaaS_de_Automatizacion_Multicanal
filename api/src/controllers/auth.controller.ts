import { Request, Response } from "express";

export async function register(req: Request, res: Response) {
  const result = "registrar";
  return res.status(201).json(result);
}

export async function login(req: Request, res: Response) {}

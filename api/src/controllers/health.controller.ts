import { HealthService } from "../services/health.service";
import { Request, Response } from "express";

const healthService = new HealthService();

export async function getHealth(_req: Request, res: Response) {
  const result = await healthService.check();

  return res.json(result);
}

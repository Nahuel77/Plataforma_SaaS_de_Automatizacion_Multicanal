import { Request, Response } from "express";

export async function evolutionWebhook(req: Request, res: Response) {
  console.log(req.body);

  return res.sendStatus(200);
}

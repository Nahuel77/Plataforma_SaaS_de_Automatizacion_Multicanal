import { Request, Response } from "express";

export async function evolutionWebhook(req: Request, res: Response) {
  const event = req.body.event;

  if (event !== "messages.upsert") {
    return res.sendStatus(200);
  }

  const text = req.body.data?.message?.conversation;

  const sender = req.body.sender;

  console.log("MESSAGE:", text);
  console.log("SENDER:", sender);

  return res.sendStatus(200);
}

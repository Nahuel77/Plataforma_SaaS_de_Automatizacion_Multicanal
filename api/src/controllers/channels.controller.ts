import { Request, Response } from "express";
import { channelService } from "../services/channel.service";
import { createChannelSchema } from "../validations/channel.schemas";

export async function createChannel(req: Request, res: Response) {
  const parsed = createChannelSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json(parsed.error.flatten());
  }

  const result = await channelService.createChannel(parsed.data);

  return res.status(201).json(result);
}

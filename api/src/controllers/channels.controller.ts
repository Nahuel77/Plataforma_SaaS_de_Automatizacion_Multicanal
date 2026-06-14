import { Request, Response } from "express";
import { channelService } from "../services/channel.service";
import { createChannelSchema } from "../validations/channel.schemas";
import { messageSchema } from "../validations/message.schemas";

export async function createChannel(req: Request, res: Response) {
  console.log(req.body);
  const parsed = createChannelSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json(parsed.error.flatten());
  }

  const result = await channelService.createChannel(parsed.data);

  return res.status(201).json(result);
}

export async function getQrCode(req: Request, res: Response) {
  const channelId = String(req.params.id);

  if (!channelId) {
    return res.status(400).json({
      message: "Channel id is required",
    });
  }
  const result = await channelService.getQrCode(channelId);

  return res.json(result);
}

export async function getStatus(req: Request, res: Response) {
  const id = req.params.id as string;

  const result = await channelService.getStatus(id);

  return res.json(result);
}

export async function message(req: Request, res: Response) {
  const parsed = messageSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: parsed.error.format(),
    });
  }

  const channelId = req.params.id as string;

  const result = await channelService.sendMessage(channelId, parsed.data);

  return res.json(result);
}

export async function disconnect(req: Request, res: Response) {
  const channelId = req.params.id as string;

  const result = await channelService.disconnect(channelId);

  return res.json(result);
}

export async function deleteChannel(req: Request, res: Response) {
  try {
    const result = await channelService.deleteChannel(req.params.id as string);

    return res.json(result);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Failed to delete channel",
    });
  }
}

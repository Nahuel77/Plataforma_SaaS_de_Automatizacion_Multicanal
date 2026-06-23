import { Request, Response } from "express";
import { channelService } from "../services/channel/channel.service";
import { createChannelSchema } from "../validations/channel.schemas";
import { messageSchema } from "../validations/message.schemas";
import { string } from "zod";

export async function createChannel(req: Request, res: Response) {
  const parsed = createChannelSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json(parsed.error.flatten());
  }

  const businessId = req.params.businessId;

  if (!businessId) {
    return res.status(400).json({
      message: "Business id is required",
    });
  }

  if (!businessId || Array.isArray(businessId)) {
    return res.status(400).json({
      message: "Business id is required",
    });
  }

  try {
    const result = await channelService.createChannel(parsed.data, businessId);

    return res.status(201).json(result);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to create channel",
    });
  }
}

// export async function getQrCode(req: Request, res: Response) {
//   const channelId = req.params.id;

//   if (!channelId) {
//     return res.status(400).json({
//       message: "Channel id is required",
//     });
//   }

//   try {
//     const result = await channelService.getQrCode(channelId);

//     return res.json(result);
//   } catch (error) {
//     console.error(error);

//     return res.status(500).json({
//       message: "Failed to get QR Code",
//     });
//   }
// }

// export async function getStatus(req: Request, res: Response) {
//   const channelId = req.params.id;

//   if (!channelId) {
//     return res.status(400).json({
//       message: "Channel id is required",
//     });
//   }

//   try {
//     const result = await channelService.getStatus(channelId);

//     return res.json(result);
//   } catch (error) {
//     console.error(error);

//     return res.status(500).json({
//       message: "Failed to get channel status",
//     });
//   }
// }

// export async function message(req: Request, res: Response) {
//   const parsed = messageSchema.safeParse(req.body);

//   if (!parsed.success) {
//     return res.status(400).json({
//       error: parsed.error.format(),
//     });
//   }

//   const channelId = req.params.id;

//   if (!channelId) {
//     return res.status(400).json({
//       message: "Channel id is required",
//     });
//   }

//   try {
//     const result = await channelService.sendMessage(channelId, parsed.data);

//     return res.json(result);
//   } catch (error) {
//     console.error(error);

//     return res.status(500).json({
//       message: "Failed to send message",
//     });
//   }
// }

// export async function disconnect(req: Request, res: Response) {
//   const channelId = req.params.id;

//   if (!channelId) {
//     return res.status(400).json({
//       message: "Channel id is required",
//     });
//   }

//   try {
//     const result = await channelService.disconnect(channelId);

//     return res.json(result);
//   } catch (error) {
//     console.error(error);

//     return res.status(500).json({
//       message: "Failed to disconnect channel",
//     });
//   }
// }

// export async function deleteChannel(req: Request, res: Response) {
//   const channelId = req.params.id;

//   if (!channelId) {
//     return res.status(400).json({
//       message: "Channel id is required",
//     });
//   }

//   try {
//     const result = await channelService.deleteChannel(channelId);

//     return res.json(result);
//   } catch (error) {
//     console.error(error);

//     return res.status(500).json({
//       message: "Failed to delete channel",
//     });
//   }
// }

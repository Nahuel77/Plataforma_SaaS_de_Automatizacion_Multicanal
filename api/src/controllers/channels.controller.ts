import { Request, Response } from "express";
import { channelService } from "../services/channel/channel.service";
import { createChannelSchema } from "../validations/channel.schemas";
import { businessService } from "../services/business.service";

export async function createChannel(req: Request, res: Response) {
  const parsed = createChannelSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Validation error",
      errors: parsed.error.issues.map((err) => ({
        path: err.path,
        message: err.message,
      })),
    });
  }

  const businessId = req.params.businessId;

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

export async function getQrCode(req: Request, res: Response) {
  const channelId = req.params.id;

  if (!channelId || Array.isArray(channelId)) {
    return res.status(400).json({
      message: "Invalid business id",
    });
  }

  try {
    const result = await channelService.getQrCode(channelId);

    return res.json(result);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to get QR Code",
    });
  }
}

export async function getStatus(req: Request, res: Response) {
  const channelId = req.params.id;

  if (!channelId || Array.isArray(channelId)) {
    return res.status(400).json({
      message: "Invalid channel id",
    });
  }

  try {
    const result = await channelService.getStatus(channelId);

    return res.json(result);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to get channel status",
    });
  }
}

export async function getChannelsByBusiness(req: Request, res: Response) {
  try {
    const { businessId } = req.params;

    if (!businessId || Array.isArray(businessId)) {
      return res.status(400).json({
        message: "Invalid channel id",
      });
    }

    const channels = await channelService.getManyByBusinessId(businessId);

    return res.status(200).json(channels);
  } catch (err) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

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

export async function disconnect(req: Request, res: Response) {
  const channelId = req.params.id;

  if (!channelId || Array.isArray(channelId)) {
    return res.status(400).json({
      message: "Channel id is required",
    });
  }

  try {
    const result = await channelService.disconnect(channelId);

    return res.json(result);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to disconnect channel",
    });
  }
}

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

export async function getChannelById(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (!id || Array.isArray(id)) {
      return res.status(400).json({
        message: "Channel id is required",
      });
    }

    const channel = await channelService.getChannelById(id);

    return res.status(200).json(channel);
  } catch (err) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

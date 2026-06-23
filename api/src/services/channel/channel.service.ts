import { channelRepository } from "../../repositories/channel.repository";
import { CreateChannelInput } from "../../validations/channel.schemas";
import { instagramProviderService } from "../providers/instagram/instagram.provider.service";
import { whatsappProviderService } from "../providers/whatsapp/whatsapp.provider.service";

export class ChannelService {
  async createChannel(data: CreateChannelInput, businessId: string) {
    // 1. crear canal base
    const channel = await channelRepository.create({
      businessId,
      type: data.type,
      status: "CREATING",
    });

    try {
      switch (data.type) {
        case "WHATSAPP": {
          const result = await whatsappProviderService.create(channel.id);

          await channelRepository.update(channel.id, {
            status: "ACTIVE",
          });

          return result;
        }

        case "INSTAGRAM": {
          const result = await instagramProviderService.create(channel.id);

          await channelRepository.update(channel.id, {
            status: "ACTIVE",
          });

          return result;
        }

        default:
          throw new Error("Unsupported channel type");
      }
    } catch (error) {
      await channelRepository.update(channel.id, {
        status: "ERROR",
      });

      throw error;
    }
  }

  async deleteChannel(channelId: string) {
    const channel = await channelRepository.findById(channelId);

    if (!channel) throw new Error("Channel not found");

    switch (channel.type) {
      case "WHATSAPP":
        await whatsappProviderService.delete(channelId);
        break;

      case "INSTAGRAM":
        await instagramProviderService.delete(channelId);
        break;
    }

    await channelRepository.delete(channelId);

    return { success: true };
  }
}

export const channelService = new ChannelService();

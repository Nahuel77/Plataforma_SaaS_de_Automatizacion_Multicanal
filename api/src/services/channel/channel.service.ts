import { channel } from "diagnostics_channel";
import { channelRepository } from "../../repositories/channel.repository";
import { CreateChannelInput } from "../../validations/channel.schemas";
import { instagramProviderService } from "../providers/instagram/instagram.provider.service";
import { whatsappProviderService } from "../providers/whatsapp/whatsapp.provider.service";
import { ChannelStatus, ChannelType } from "@prisma/client";
import { messageDTO } from "../../validations/message.schemas";

export class ChannelService {
  async createChannel(data: CreateChannelInput, businessId: string) {
    // 1. crear canal base
    const channel = await channelRepository.create({
      businessId,
      name: data.name,
      type: data.type,
      status: ChannelStatus.CREATING,
    });

    try {
      switch (data.type) {
        case "WHATSAPP": {
          const result = await whatsappProviderService.create(channel.id);

          await channelRepository.update(channel.id, {
            status: ChannelStatus.PENDING_CONNECTION,
          });
          return result;
        }

        case "INSTAGRAM": {
          const result = await instagramProviderService.create(channel.id);

          await channelRepository.update(channel.id, {
            status: ChannelStatus.ACTIVE,
          });

          return result;
        }

        default:
          throw new Error("Unsupported channel type");
      }
    } catch (error) {
      await channelRepository.update(channel.id, {
        status: ChannelStatus.ERROR,
      });

      throw error;
    }
  }

  async deleteChannel(channelId: string) {
    const channel = await channelRepository.findById(channelId);

    if (!channel) {
      throw new Error("Channel not found");
    }

    switch (channel.type) {
      case "WHATSAPP":
        await whatsappProviderService.delete(channelId);
        break;

      case "INSTAGRAM":
        await instagramProviderService.delete(channelId);
        break;

      default:
        throw new Error("Unsupported channel type");
    }

    await channelRepository.update(channelId, {
      status: ChannelStatus.DISABLED,
    });

    return { success: true };
  }

  async getQrCode(channelId: string) {
    const channel = await channelRepository.findById(channelId);

    if (!channel) {
      throw new Error("Channel not found");
    }

    switch (channel.type) {
      case "WHATSAPP":
        return whatsappProviderService.getQrCode(channelId);

      case "INSTAGRAM":
        throw new Error("Instagram QR is not supported");

      default:
        throw new Error("Unsupported channel type");
    }
  }

  async getStatus(channelId: string) {
    const channel = await channelRepository.findById(channelId);

    if (!channel) {
      throw new Error("Channel not found");
    }

    switch (channel.type) {
      case "WHATSAPP":
        return whatsappProviderService.getStatus(channelId);

      case "INSTAGRAM":
        throw new Error("Instagram provider not implemented");
        // return instagramProviderService.getStatus(channelId);
        return;
      default:
        throw new Error("Unsupported channel type");
    }
  }

  async getManyByBusinessId(businessId: string) {
    return channelRepository.findManyByBusinessId(businessId);
  }

  async getChannelById(channelId: string) {
    return channelRepository.findById(channelId);
  }

  async sendMessage(channelId: string, data: messageDTO) {
    const channel = await channelRepository.findById(channelId);

    if (!channel) {
      throw new Error("Channel not found");
    }

    switch (channel.type) {
      case "WHATSAPP":
        return whatsappProviderService.sendMessage(
          channelId,
          data.to,
          data.message,
        );

      case "INSTAGRAM":
        return; //instagramProviderService.sendMessage(channelId, data);

      default:
        throw new Error("Unsupported channel type");
    }
  }

  async disconnect(channelId: string) {
    const channel = await channelRepository.findById(channelId);

    if (!channel) {
      throw new Error("Channel not found");
    }

    switch (channel.type) {
      case "WHATSAPP":
        return whatsappProviderService.disconnect(channelId);

      case "INSTAGRAM":
        return instagramProviderService.disconnect(channelId);

      default:
        throw new Error("Unsupported channel type");
    }
  }

  async deleteManyByBusinessId(businessId: string) {
    const channels = await channelRepository.findManyByBusinessId(businessId);

    for (const channel of channels) {
      switch (channel.type) {
        case ChannelType.WHATSAPP:
          await whatsappProviderService.delete(channel.id);
          break;

        // case ChannelType.INSTAGRAM:
        //   await instagramProviderService.delete(channel.id);
        //   break;

        default:
          throw new Error(`Unsupported channel type: ${channel.type}`);
      }
    }

    await channelRepository.deleteManyByBusinessId(businessId);
  }
}

export const channelService = new ChannelService();

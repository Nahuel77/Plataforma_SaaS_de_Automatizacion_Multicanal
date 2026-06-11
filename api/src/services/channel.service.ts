import { channelRepository } from "../repositories/channel.repository";
import { CreateChannelInput } from "../validations/channel.schemas";

export class ChannelService {
  async createChannel(data: CreateChannelInput) {
    return channelRepository.create({
      instanceId: data.instanceId,
      type: data.type,
      status: "PENDING",
      externalId: null,
    });
  }
}

export const channelService = new ChannelService();

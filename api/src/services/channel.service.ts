import crypto from "crypto";
import { channelRepository } from "../repositories/channel.repository";
import { CreateChannelInput } from "../validations/channel.schemas";
import { evolutionService } from "./evolution.service";

export class ChannelService {
  async createChannel(data: CreateChannelInput) {
    const evolutionInstanceName = `channel-${crypto.randomUUID()}`;
    const evolutionInstance = await evolutionService.createInstance(
      evolutionInstanceName,
    );
    return channelRepository.create({
      instanceId: data.instanceId,
      type: data.type,
      status: "CONNECTING",
      externalId: evolutionInstance.instance.instanceId,
    });
  }

  async getQrCode(channelId: string) {
    const channel = await channelRepository.findById(channelId);

    if (!channel) {
      throw new Error("Channel not found");
    }

    if (!channel.externalName) {
      throw new Error("Channel has no external name");
    }

    return evolutionService.getQrCode(channel.externalName);
  }
}

export const channelService = new ChannelService();

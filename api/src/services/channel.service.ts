import crypto from "crypto";
import { channelRepository } from "../repositories/channel.repository";
import { CreateChannelInput } from "../validations/channel.schemas";
import { evolutionService } from "./evolution.service";
import { messageDTO } from "../validations/message.schemas";

export class ChannelService {
  async createChannel(data: CreateChannelInput) {
    const evolutionInstanceName = `channel-${crypto.randomUUID()}`;

    const evolutionInstance = await evolutionService.createInstance(
      evolutionInstanceName,
    );

    try {
      await evolutionService.setWebhook(
        evolutionInstanceName,
        `${process.env.API_URL}/webhooks/evolution`,
      );

      return channelRepository.create({
        instanceId: data.instanceId,
        type: data.type,
        status: "CONNECTING",
        externalId: evolutionInstance.instance.instanceId,
        externalName: evolutionInstance.instance.instanceName,
      });
    } catch (error) {
      await evolutionService.deleteInstance(evolutionInstanceName);

      throw error;
    }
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

  async getStatus(channelId: string) {
    const channel = await channelRepository.findById(channelId);

    if (!channel) {
      throw new Error("Channel not found");
    }

    const instances = await evolutionService.fetchInstances(
      channel.externalName!,
    );

    const instance = instances[0];

    if (!instance) {
      throw new Error("Evolution instance not found");
    }

    return {
      connected: instance.connectionStatus === "open",
      status: instance.connectionStatus,
      number: instance.number,
      profileName: instance.profileName,
    };
  }

  async sendMessage(channelId: string, data: messageDTO) {
    const channel = await channelRepository.findById(channelId);

    if (!channel) {
      throw new Error("Channel not found");
    }

    if (!channel.externalName) {
      throw new Error("Channel has no Evolution instance");
    }

    return evolutionService.sendMessage(
      channel.externalName,
      data.to,
      data.message,
    );
  }

  async disconnect(channelId: string) {
    const channel = await channelRepository.findById(channelId);

    if (!channel) {
      throw new Error("Channel not found");
    }

    if (!channel.externalName) {
      throw new Error("Channel has no Evolution instance");
    }

    const result = await evolutionService.logout(channel.externalName);

    await channelRepository.update(channel.id, {
      status: "DISCONNECTED",
    });

    return result;
  }

  async deleteChannel(channelId: string) {
    const channel = await channelRepository.findById(channelId);

    if (!channel) {
      throw new Error("Channel not found");
    }

    if (channel.externalName) {
      await evolutionService.deleteInstance(channel.externalName);
    }

    await channelRepository.delete(channelId);

    return {
      success: true,
    };
  }
}

export const channelService = new ChannelService();

import crypto from "crypto";
import { evolutionService } from "../../evolution.service";
import { whatsappInstanceRepository } from "../../../repositories/whatsapp-instance.repository";
import { ChannelStatus, WhatsAppInstanceStatus } from "@prisma/client";
import { channelRepository } from "../../../repositories/channel.repository";

export class WhatsAppProviderService {
  async create(channelId: string) {
    const instanceName = `channel-${crypto.randomUUID()}`;

    const evolutionInstance =
      await evolutionService.createInstance(instanceName);

    // await evolutionService.setWebhook(
    //   instanceName,
    //   `${process.env.API_URL}/webhooks/evolution`,
    // );

    const webhookUrl = `${process.env.API_URL}/webhooks/evolution`;
    const result = await evolutionService.setWebhook(instanceName, webhookUrl);

    console.dir(result, { depth: null });

    await whatsappInstanceRepository.create({
      channelId,
      name: instanceName,
      accessToken: evolutionInstance.instance.accessToken,
      status: WhatsAppInstanceStatus.CREATED,
    });

    return {
      channelId,
      instanceName,
    };
  }

  async delete(channelId: string) {
    const instance =
      await whatsappInstanceRepository.findByChannelId(channelId);

    if (!instance) return;

    await evolutionService.deleteInstance(instance.name);

    await whatsappInstanceRepository.deleteByChannelId(channelId);
  }

  async getQrCode(channelId: string) {
    const instance =
      await whatsappInstanceRepository.findByChannelId(channelId);

    if (!instance) {
      throw new Error("WhatsApp instance not found");
    }

    return evolutionService.getQrCode(instance.name);
  }

  async getStatus(channelId: string) {
    const instance =
      await whatsappInstanceRepository.findByChannelId(channelId);

    if (!instance) {
      throw new Error("WhatsApp instance not found");
    }

    const instances = await evolutionService.fetchInstances(instance.name);

    const evolutionInstance = instances[0];

    if (!evolutionInstance) {
      throw new Error("Evolution instance not found");
    }

    if (evolutionInstance.connectionStatus === "open") {
      await channelRepository.update(channelId, {
        status: ChannelStatus.ACTIVE,
      });
    }

    return {
      connected: evolutionInstance.connectionStatus === "open",
      status: evolutionInstance.connectionStatus,
      number: evolutionInstance.number,
      profileName: evolutionInstance.profileName,
    };
  }

  async sendMessage(channelId: string, to: string, message: string) {
    const instance =
      await whatsappInstanceRepository.findByChannelId(channelId);

    if (!instance) {
      throw new Error("WhatsApp instance not found");
    }

    return evolutionService.sendMessage(instance.name, to, message);
  }

  async disconnect(channelId: string) {
    const instance =
      await whatsappInstanceRepository.findByChannelId(channelId);

    if (!instance) {
      throw new Error("WhatsApp instance not found");
    }

    const result = await evolutionService.logout(instance.name);

    await whatsappInstanceRepository.updateByChannelId(channelId, {
      status: WhatsAppInstanceStatus.DISCONNECTED,
    });

    return result;
  }
}

export const whatsappProviderService = new WhatsAppProviderService();

import crypto from "crypto";
import { evolutionService } from "../../evolution.service";
import { whatsappInstanceRepository } from "../../../repositories/whatsapp-instance.repository";

export class WhatsAppProviderService {
  async create(channelId: string) {
    const instanceName = `channel-${crypto.randomUUID()}`;

    const evolutionInstance =
      await evolutionService.createInstance(instanceName);

    await evolutionService.setWebhook(
      instanceName,
      `${process.env.API_URL}/webhooks/evolution`,
    );

    await whatsappInstanceRepository.create({
      channelId,
      name: instanceName,
      accessToken: evolutionInstance.instance.accessToken,
      status: "CONNECTED",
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
}

export const whatsappProviderService = new WhatsAppProviderService();

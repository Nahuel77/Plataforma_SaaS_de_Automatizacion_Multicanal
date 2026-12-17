import { whatsappInstanceRepository } from "../repositories/whatsapp-instance.repository";
import { evolutionMessageParser } from "./evolution.message.parser";
import { botService } from "../bot/bot.service";

export class EvolutionWebhookService {

    async handle(payload: any): Promise<void> {

        const event = payload?.event;

        switch (event) {

            case "messages.upsert":
                await this.handleMessage(payload.data);
                break;

            case "connection.update":
                break;

            case "qrcode.updated":
                break;

            default:
                break;
        }
    }

    private async handleMessage(data: any): Promise<void> {

        if (data?.key?.fromMe) {
            return;
        }

        const instance =
            await whatsappInstanceRepository.findByProviderInstanceId(
                data.instanceId
            );

        if (!instance) {
            console.error(
                "WhatsApp instance not found:",
                data.instanceId
            );

            return;
        }

        const message =
            evolutionMessageParser.parse(
                data,
                instance.channel.businessId,
                instance.channelId
            );

        await botService.processMessage(message);
    }
}

export const evolutionWebhookService =
    new EvolutionWebhookService();
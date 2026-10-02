import { whatsappInstanceRepository } from "../repositories/whatsapp-instance.repository";
import { evolutionMessageParser } from "./evolution.message.parser";
import { botService } from "../bot/bot.service";

export class EvolutionWebhookService {

    async handle(payload: any): Promise<void> {

        const event = payload?.event;
        console.log("WEBHOOK EVENT:", payload?.event);
        console.log("WEBHOOK INSTANCE:", payload?.instance);
        console.log("WEBHOOK DATA INSTANCE ID:", payload?.data?.instanceId);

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
        console.log("========== HANDLE MESSAGE ==========");
        console.log("FROM ME:", data?.key?.fromMe);
        console.log("TEXT:", data?.message?.conversation);
        console.log("INSTANCE ID:", data?.instanceId);

        if (data?.key?.fromMe) {
            return;
        }

        console.log("BUSCANDO INSTANCIA EN DB...");

        const instance =
            await whatsappInstanceRepository.findByProviderInstanceId(
                data.instanceId
            );

        console.log("BUSQUEDA DB TERMINADA");
        console.log("DATABASE INSTANCE:", instance);

        if (!instance) {
            console.error(
                "WhatsApp instance not found:",
                data.instanceId
            );

            return;
        }

        console.log("PARSEANDO MENSAJE...");

        const message =
            evolutionMessageParser.parse(
                data,
                instance.channel.businessId,
                instance.channelId
            );

        console.log("PARSED MESSAGE:", message);

        console.log("LLAMANDO BOT SERVICE...");

        await botService.processMessage(message);
        console.log("BOT PROCESSING FINISHED");
    }
}

export const evolutionWebhookService =
    new EvolutionWebhookService();
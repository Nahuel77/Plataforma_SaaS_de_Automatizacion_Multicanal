import { IncomingMessage } from "../bot/types/bot.types";

export class EvolutionMessageParser {

    parse(data: any, businessId: string, channelId: string): IncomingMessage {

        if (!data?.key) {
            throw new Error("Invalid Evolution message data");
        }

        if (!data?.message?.conversation) {
            throw new Error("Unsupported Evolution message type");
        }

        return {
            businessId,
            channelId,
            conversationId: data.key.remoteJid,
            senderId: data.key.remoteJid,
            messageId: data.key.id,
            text: data.message.conversation,
            timestamp: new Date(
                data.messageTimestamp * 1000
            ),
        };
    }
}

export const evolutionMessageParser =
    new EvolutionMessageParser();
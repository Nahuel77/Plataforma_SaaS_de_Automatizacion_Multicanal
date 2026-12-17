import { ChannelService } from "../../services/channel/channel.service";
import {
    ActionResult,
    BotAction,
    IncomingMessage,
} from "../types/bot.types";


export class ActionService {

    constructor(
        private channelService: ChannelService
    ) {}

    async execute(
        actions: BotAction[],
        message: IncomingMessage
    ): Promise<ActionResult> {

        for (const action of actions) {

            await this.executeAction(
                action,
                message
            );
        }

        return {};
    }


    private async executeAction(
        action: BotAction,
        message: IncomingMessage
    ): Promise<void> {

        switch (action.type) {

            case "SEND_GREETING":

                await this.channelService.sendMessage(
                message.channelId,
                {
                    to: message.senderId,
                    message: "Olá! Como posso ajudar?"
                }
            );

            break;

            case "SEND_MENU":

            await this.channelService.sendMessage(
                message.channelId,
                {
                    to: message.senderId,
                    message:
                        "Olá! Como posso ajudar?\n\n" +
                        "1 - Ver preços\n" +
                        "2 - Horários\n" +
                        "3 - Endereço\n" +
                        "4 - Agendamento\n" +
                        "5 - Falar com atendente"
                }
            );

            break;

            case "GET_SERVICE_PRICE":

                console.log(
                    "Consultar preço:",
                    action.data
                );

                break;

            case "GET_BUSINESS_HOURS":

                console.log(
                    "Consultar horário do negócio"
                );

                break;


            case "SEND_LOCATION":

                console.log(
                    "Enviar localização"
                );

                break;


            case "START_BOOKING":

                console.log(
                    "Iniciar agendamento"
                );

                break;


            case "SET_DATE":

                console.log(
                    "Definir data:",
                    action.data
                );

                break;


            case "SET_TIME":

                console.log(
                    "Definir horário:",
                    action.data
                );

                break;


            case "CONFIRM_ACTION":

                console.log(
                    "Confirmar ação"
                );

                break;


            case "CANCEL_ACTION":

                console.log(
                    "Cancelar ação"
                );

                break;


            case "TRANSFER_TO_HUMAN":

                console.log(
                    "Transferir para humano"
                );

                break;


            case "UNKNOWN_MESSAGE":

                await this.channelService.sendMessage(
                message.channelId,
                {
                    to: message.senderId,
                    message: "Message default, testeando bot, pls ignore"
                }
            );

                break;
        }
    }
}
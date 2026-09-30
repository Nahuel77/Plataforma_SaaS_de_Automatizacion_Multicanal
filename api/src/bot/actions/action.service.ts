import {
    ActionResult,
    BotAction,
    IncomingMessage,
} from "../types/bot.types";


export class ActionService {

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

                console.log(
                    "Enviar saudação para:",
                    message.senderId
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

                console.log(
                    "Mensagem desconhecida"
                );

                break;
        }
    }
}
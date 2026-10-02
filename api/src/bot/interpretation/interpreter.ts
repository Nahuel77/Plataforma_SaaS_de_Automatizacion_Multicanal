import { NormalizedMessage, ConversationContext } from "../types/bot.types";

export type IntentType =
    | "GREETING"
    | "PRICE"
    | "HOURS"
    | "LOCATION"
    | "BOOKING"
    | "PROVIDE_DATE"
    | "PROVIDE_TIME"
    | "CONFIRM"
    | "CANCEL"
    | "HUMAN"
    | "UNKNOWN"
    | "MENU";


export type Intent = {
    type: IntentType;

    entities: Record<string, unknown>;
};


export type Interpretation = {
    intents: Intent[];
};


export class MessageInterpreter {

    interpret(
        message: NormalizedMessage,
        context: ConversationContext
    ): Interpretation {

        const intents: Intent[] = [];

        const text = message.normalized;

        /*
         * Menu
         */

        if (
            text === "menu" ||
            text === "menu principal"
        ) {
            intents.push({
                type: "MENU",
                entities: {},
            });
        }

        /*
         * Context-dependent interpretation
         */

        if (context.state === "WAITING_DATE") {

            if (
                text.includes("hoje") ||
                text.includes("amanha") ||
                text.includes("segunda") ||
                text.includes("terca") ||
                text.includes("quarta") ||
                text.includes("quinta") ||
                text.includes("sexta") ||
                text.includes("sabado") ||
                text.includes("domingo")
            ) {
                intents.push({
                    type: "PROVIDE_DATE",
                    entities: {
                        date: text,
                    },
                });

                return {
                    intents,
                };
            }
        }


        /*
         * Greeting
         */

        if (
            text.includes("oi") ||
            text.includes("ola") ||
            text.includes("bom dia") ||
            text.includes("boa tarde") ||
            text.includes("boa noite")
        ) {
            intents.push({
                type: "GREETING",
                entities: {},
            });
        }


        /*
         * Price
         */

        if (
            text.includes("preco") ||
            text.includes("quanto custa") ||
            text.includes("valor") ||
            text.includes("quanto e")
        ) {
            intents.push({
                type: "PRICE",
                entities: {},
            });
        }


        /*
         * Opening hours
         */

        if (
            text.includes("horario") ||
            text.includes("abre") ||
            text.includes("aberto") ||
            text.includes("fecha")
        ) {
            intents.push({
                type: "HOURS",
                entities: {},
            });
        }


        /*
         * Location
         */

        if (
            text.includes("endereco") ||
            text.includes("onde fica") ||
            text.includes("localizacao") ||
            text.includes("como chegar")
        ) {
            intents.push({
                type: "LOCATION",
                entities: {},
            });
        }


        /*
         * Booking
         */

        if (
            text.includes("agendar") ||
            text.includes("marcar") ||
            text.includes("agendamento") ||
            text.includes("horario") ||
            text.includes("reserva")
        ) {
            intents.push({
                type: "BOOKING",
                entities: {},
            });
        }


        /*
         * Human operator
         */

        if (
            text.includes("atendente") ||
            text.includes("pessoa") ||
            text.includes("humano") ||
            text.includes("atendimento")
        ) {
            intents.push({
                type: "HUMAN",
                entities: {},
            });
        }


        /*
         * Confirmation
         */

        if (
            text === "sim" ||
            text === "ss" ||
            text === "confirmo" ||
            text === "confirmado"
        ) {
            intents.push({
                type: "CONFIRM",
                entities: {},
            });
        }


        /*
         * Cancellation
         */

        if (
            text === "nao" ||
            text.includes("cancelar") ||
            text.includes("cancela")
        ) {
            intents.push({
                type: "CANCEL",
                entities: {},
            });
        }


        /*
         * Unknown
         */

        if (intents.length === 0) {
            intents.push({
                type: "UNKNOWN",
                entities: {},
            });
        }


        return {
            intents,
        };
    }
}
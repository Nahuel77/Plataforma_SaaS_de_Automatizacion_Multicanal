import { channelService } from "../services/channel/channel.service";
import { ActionService } from "./actions/action.service";
import { ContextService } from "./conversation/context.service";
import { MessageInterpreter } from "./interpretation/interpreter";
import { MessageNormalizer } from "./normalization/normalizer";
import { BotPlanner } from "./planning/planner";
import {
    IncomingMessage,
} from "./types/bot.types";


export class BotService {

    constructor(
        private normalizer: MessageNormalizer,
        private contextService: ContextService,
        private interpreter: MessageInterpreter,
        private planner: BotPlanner,
        private actionService: ActionService
    ) {}

    async processMessage(
        message: IncomingMessage
    ): Promise<void> {

        // 1. Normalizar mensaje

        const normalized =
            this.normalizer.normalize(
                message.text
            );

        // 2. Obtener contexto

        const context =
            await this.contextService.getContext(
                message.conversationId
            );

        // 3. Interpretar mensaje

        const interpretation =
            this.interpreter.interpret(
                normalized,
                context
            );

        // 4. Crear plan de acciones
        
        const plan =
            this.planner.createPlan(
                interpretation
            );

        // 5. Ejecutar acciones

        const result =
            await this.actionService.execute(
                plan,
                message
            );

        // 6. Actualizar contexto

        if (result.context) {

            this.contextService.updateContext(
                message.conversationId,
                result.context
            );
        }
    }
}

const actionService = new ActionService(channelService);

export const botService = new BotService(
    new MessageNormalizer(),
    new ContextService(),
    new MessageInterpreter(),
    new BotPlanner(),
    actionService
);
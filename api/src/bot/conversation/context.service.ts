import {
    ConversationContext,
    ConversationState,
} from "../types/bot.types";

export class ContextService {
    private contexts = new Map<string, ConversationContext>();

    async getContext(
        conversationId: string
    ): Promise<ConversationContext> {
        const context = this.contexts.get(conversationId);
        if (context) {
            return context;
        }

        const newContext: ConversationContext = {
            state: "IDLE",
            data: {},
            updatedAt: new Date(),
        };

        this.contexts.set(conversationId, newContext);

        return newContext;
    }

    async updateContext(
        conversationId: string,
        changes: Partial<ConversationContext>
    ): Promise<ConversationContext> {
        const current = await this.getContext(conversationId);
        const updated: ConversationContext = {
            ...current,
            ...changes,
            updatedAt: new Date(),
        }; this.contexts.set(conversationId, updated);
        return updated;
    }

    async setState(
        conversationId: string,
        state: ConversationState
    ): Promise<ConversationContext> {
        return this.updateContext(conversationId, { state, });
    }

    async setData(
        conversationId: string,
        data: Record<string, unknown>
    ): Promise<ConversationContext> {
        const current = await this.getContext(conversationId); return this.updateContext(conversationId, { data: { ...current.data, ...data, }, });
    }

    async clearContext(
        conversationId: string
    ): Promise<void> {
        this.contexts.delete(conversationId);
    }
}

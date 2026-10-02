export interface IncomingMessage {
    businessId: string;
    channelId: string;
    conversationId: string;
    senderId: string;
    messageId: string;
    text: string;
    timestamp: Date;
}

export type ConversationState =
    | "IDLE"
    | "WAITING_SERVICE"
    | "WAITING_DATE"
    | "WAITING_TIME"
    | "WAITING_CONFIRMATION"
    | "WAITING_HUMAN";

export interface ConversationContext {
    state: ConversationState;
    data: Record<string, unknown>;
    updatedAt: Date;
}

export interface NormalizedMessage {
    original: string;
    normalized: string;
    tokens: string[];
}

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


export interface Intent {
    type: IntentType;
    entities: Record<string, unknown>;
}


export interface Interpretation {
    intents: Intent[];
}


export type BotActionType =
    | "SEND_GREETING"
    | "SEND_MENU"
    | "GET_SERVICE_PRICE"
    | "GET_BUSINESS_HOURS"
    | "SEND_LOCATION"
    | "START_BOOKING"
    | "SET_DATE"
    | "SET_TIME"
    | "CONFIRM_ACTION"
    | "CANCEL_ACTION"
    | "TRANSFER_TO_HUMAN"
    | "UNKNOWN_MESSAGE";


export interface BotAction {
    type: BotActionType;
    data?: Record<string, unknown>;
}

export interface ActionResult {
    context?: Partial<ConversationContext>;
}
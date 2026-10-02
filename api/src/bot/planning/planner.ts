import { Interpretation, Intent, BotAction } from "../types/bot.types";
export class BotPlanner {
  createPlan(interpretation: Interpretation): BotAction[] {
    const actions: BotAction[] = [];
    for (const intent of interpretation.intents) {
      const intentActions = this.planIntent(intent);
      actions.push(...intentActions);
    }
    return actions;
  }
  private planIntent(intent: Intent): BotAction[] {
    switch (intent.type) {
      case "MENU":
    return [{ type: "SEND_MENU" }];
      case "GREETING":
        return [{ type: "SEND_GREETING" }];
      case "PRICE":
        return [{ type: "GET_SERVICE_PRICE", data: intent.entities }];
      case "HOURS":
        return [{ type: "GET_BUSINESS_HOURS" }];
      case "LOCATION":
        return [{ type: "SEND_LOCATION" }];
      case "BOOKING":
        return [{ type: "START_BOOKING" }];
      case "PROVIDE_DATE":
        return [{ type: "SET_DATE", data: intent.entities }];
      case "PROVIDE_TIME":
        return [{ type: "SET_TIME", data: intent.entities }];
      case "CONFIRM":
        return [{ type: "CONFIRM_ACTION" }];
      case "CANCEL":
        return [{ type: "CANCEL_ACTION" }];
      case "HUMAN":
        return [{ type: "TRANSFER_TO_HUMAN" }];
      case "UNKNOWN":
        return [{ type: "UNKNOWN_MESSAGE" }];
      default:
        return [];
    }
  }
}

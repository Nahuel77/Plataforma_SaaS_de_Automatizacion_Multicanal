import { Request, Response } from "express";
import { evolutionWebhookService } from "./evolution.webhook.service";

export async function evolutionWebhook(
    req: Request,
    res: Response
) {
    try {
        await evolutionWebhookService.handle(
            req.body
        );
        return res.sendStatus(200);

    } catch (error) {
        console.error(
            "Evolution webhook error:",
            error
        );
        return res.sendStatus(500);
    }
}
import { Router } from "express";
import { evolutionWebhook } from "../evolution/evolution.webhook.controller";

const router = Router();

router.post("/evolution", evolutionWebhook);

export default router;

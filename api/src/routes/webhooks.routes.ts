import { Router } from "express";
import { evolutionWebhook } from "../controllers/webhook.controller";

const router = Router();

router.post("/evolution", evolutionWebhook);

export default router;

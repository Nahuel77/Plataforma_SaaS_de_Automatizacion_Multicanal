import { z } from "zod";

export const createChannelSchema = z.object({
  instanceId: z.uuid(),
  type: z.enum(["WHATSAPP", "INSTAGRAM"]),
});

export type CreateChannelInput = z.infer<typeof createChannelSchema>;

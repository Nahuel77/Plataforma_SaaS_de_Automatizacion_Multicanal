import { z } from "zod";

export const createChannelSchema = z.object({
  type: z.enum(["WHATSAPP", "INSTAGRAM"]),
});

export type CreateChannelInput = z.infer<typeof createChannelSchema>;

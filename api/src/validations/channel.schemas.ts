import { z } from "zod";

export const createChannelSchema = z.object({
  name: z.string(),
  type: z.enum(["WHATSAPP", "INSTAGRAM"]),
});

export type CreateChannelInput = z.infer<typeof createChannelSchema>;

import { z } from "zod";

export const messageSchema = z.object({
  to: z.string(),
  message: z.string(),
});

export type messageDTO = z.infer<typeof messageSchema>;

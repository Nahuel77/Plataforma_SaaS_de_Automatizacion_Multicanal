import { z } from "zod";

export const businessSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  city: z.string(),
  address: z.string(),
  businessHour: z.string(),
});

export type CreateBusinessDTO = z.infer<typeof businessSchema>;

export type CreateBusinessRepositoryDTO = CreateBusinessDTO & {
  userId: string;
};

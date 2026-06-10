import { z } from "zod";

export const updateUserSchema = z.object({
  name: z.string().min(2).optional(),
  mainPhone: z.string().min(8).optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8).max(72),
});

export type UpdateUserDTO = z.infer<typeof updateUserSchema>;
export type ChangePasswordDTO = z.infer<typeof changePasswordSchema>;

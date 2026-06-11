import { Request, Response } from "express";
import { userService } from "../services/users.service";
// import { updateUserSchema } from "../validations/users.schemas";

export async function getUserInfo(req: Request, res: Response) {
  const result = await userService.getUserInfo(req.user?.userId);

  return res.json(result);
}

//Sin service aun

// export async function patchUserInfo(req: Request, res: Response) {
//   const parsed = updateUserSchema.safeParse(req.body);

//   if (!parsed.success) {
//     return res.status(400).json(parsed.error.flatten);
//   }

//   const result = await userService.(parsed.data);
//   return res.status(200).json(result);
// }

// export async function changePassword(req: Request, res: Response) {
//   const result = "Password changed";
//   return res.status(200).json(result);
// }

export async function deleteUser(req: Request, res: Response) {
  await userService.deleteUser(req.user?.userId);

  return res.status(204).send();
}

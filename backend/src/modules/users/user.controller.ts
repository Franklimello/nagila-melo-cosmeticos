import type { Request, Response } from "express";

import { updateProfileSchema } from "@/modules/users/user.schema";
import { userService } from "@/modules/users/user.service";

export async function updateMyProfile(req: Request, res: Response) {
  const input = updateProfileSchema.parse(req.body);
  const updated = await userService.updateProfile(req.user!._id.toString(), input);

  res.status(200).json({ data: userService.toDTO(updated) });
}

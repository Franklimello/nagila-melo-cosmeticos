import { Router } from "express";

import { requireAuth } from "@/middleware/auth.middleware";
import { loadUser } from "@/middleware/authorize.middleware";
import { updateMyProfile } from "@/modules/users/user.controller";

export const userRouter = Router();

userRouter.use(requireAuth, loadUser);

userRouter.patch("/me", updateMyProfile);

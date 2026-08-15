import { Router } from "express";

import { requireAuth } from "@/middleware/auth.middleware";
import { loadUser, requireRole } from "@/middleware/authorize.middleware";
import { userService } from "@/modules/users/user.service";

export const adminRouter = Router();

// Minimal proof that the admin authorization boundary works end to end
// (ROADMAP.md Fase 3 exit criterion). Real admin functionality (dashboard,
// product/order/customer management) is built in Fase 9.
adminRouter.use(requireAuth, loadUser, requireRole("ADMIN"));

adminRouter.get("/ping", (req, res) => {
  res.status(200).json({ data: { ok: true, admin: userService.toDTO(req.user!).email } });
});

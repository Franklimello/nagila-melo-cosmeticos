import { Router } from "express";
import rateLimit from "express-rate-limit";

import { loadUser } from "@/middleware/authorize.middleware";
import { requireAuth } from "@/middleware/auth.middleware";
import { userService } from "@/modules/users/user.service";

export const authRouter = Router();

// Stricter limiter for the auth-critical path (SEC-005 / ROADMAP Fase 3 "rate
// limiting em pontos críticos").
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 60,
  standardHeaders: true,
  legacyHeaders: false,
});

// The only "login"/"signup" endpoint: verifies the Google/Firebase ID token
// and returns the internal profile, creating it on first sight.
authRouter.get("/me", authLimiter, requireAuth, loadUser, (req, res) => {
  res.status(200).json({ data: userService.toDTO(req.user!) });
});

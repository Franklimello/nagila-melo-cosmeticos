import { Router } from "express";

import { optionalAuth } from "@/middleware/auth.middleware";
import { optionalUser } from "@/middleware/authorize.middleware";
import { getCheckoutSummary } from "@/modules/checkout/checkout.controller";

export const checkoutRouter = Router();

// Permite checkout tanto para usuário autenticado (carregando do banco) quanto para visitante
checkoutRouter.use(optionalAuth, optionalUser);

checkoutRouter.post("/summary", getCheckoutSummary);

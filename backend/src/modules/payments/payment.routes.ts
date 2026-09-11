import { Router } from "express";
import { optionalAuth } from "@/middleware/auth.middleware";
import { optionalUser } from "@/middleware/authorize.middleware";
import {
  createCardPayment,
  createPixPayment,
  getPayment,
  handleWebhook,
} from "./payment.controller";

export const paymentRouter = Router();

// Rota de webhook para gateways (pública, autenticada por assinatura no header)
paymentRouter.post("/webhook", handleWebhook);

// Rotas de pagamentos acessíveis tanto por visitantes quanto por usuários logados
paymentRouter.post("/pix", optionalAuth, optionalUser, createPixPayment);
paymentRouter.post("/card", optionalAuth, optionalUser, createCardPayment);
paymentRouter.get("/:id", optionalAuth, optionalUser, getPayment);

import type { Request, Response } from "express";
import {
  createCardPaymentSchema,
  createPixPaymentSchema,
  paymentIdParamSchema,
} from "./payment.schema";
import { paymentService } from "./payment.service";

export async function createPixPayment(req: Request, res: Response): Promise<void> {
  const input = createPixPaymentSchema.parse(req.body);
  const userId = req.user?._id;
  const payment = await paymentService.createPixPayment(userId, input);
  res.status(201).json({ data: payment });
}

export async function createCardPayment(req: Request, res: Response): Promise<void> {
  const input = createCardPaymentSchema.parse(req.body);
  const userId = req.user?._id;
  const payment = await paymentService.createCardPayment(userId, input);
  res.status(201).json({ data: payment });
}

export async function getPayment(req: Request, res: Response): Promise<void> {
  const { id } = paymentIdParamSchema.parse(req.params);
  const userId = req.user?._id;
  const payment = await paymentService.getPaymentById(id, userId);
  res.status(200).json({ data: payment });
}

export async function handleWebhook(req: Request, res: Response): Promise<void> {
  const payment = await paymentService.processWebhook(req.headers, req.body, req.body);
  res.status(200).json({ received: true, data: payment });
}

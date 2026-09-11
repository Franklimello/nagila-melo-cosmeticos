import type { Request, Response } from "express";

import { checkoutSummarySchema } from "@/modules/checkout/checkout.schema";
import { checkoutService } from "@/modules/checkout/checkout.service";

export async function getCheckoutSummary(req: Request, res: Response) {
  const input = checkoutSummarySchema.parse(req.body);
  const userId = req.user?._id;
  const summary = await checkoutService.getCheckoutSummary(userId, input);

  res.status(200).json({ data: summary });
}

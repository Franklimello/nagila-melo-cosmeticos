import type { Request, Response } from "express";

import { calculateShippingSchema } from "@/modules/shipping/shipping.schema";
import { shippingService } from "@/modules/shipping/shipping.service";

export async function calculateShippingRates(req: Request, res: Response) {
  const input = calculateShippingSchema.parse(req.body);
  const options = await shippingService.calculateRates(input);

  res.status(200).json({ data: { options } });
}

import { Router } from "express";

import { calculateShippingRates } from "@/modules/shipping/shipping.controller";

export const shippingRouter = Router();

// Endpoint público para cálculo de frete (utilizável no carrinho e no checkout)
shippingRouter.post("/calculate", calculateShippingRates);

import cors from "cors";
import express, { type Express } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import pinoHttp from "pino-http";

import { env } from "@/config/env";
import { logger } from "@/config/logger";
import { errorHandler, notFoundHandler } from "@/middleware/error-handler.middleware";
import { addressRouter } from "@/modules/addresses/address.routes";
import { adminRouter } from "@/modules/admin/admin.routes";
import { authRouter } from "@/modules/auth/auth.routes";
import { brandAdminRouter } from "@/modules/brands/brand.admin.routes";
import { brandRouter } from "@/modules/brands/brand.routes";
import { cartRouter } from "@/modules/cart/cart.routes";
import { checkoutRouter } from "@/modules/checkout/checkout.routes";
import { categoryAdminRouter } from "@/modules/categories/category.admin.routes";
import { categoryRouter } from "@/modules/categories/category.routes";
import { paymentRouter } from "@/modules/payments/payment.routes";
import { shippingRouter } from "@/modules/shipping/shipping.routes";
import { mediaAdminRouter } from "@/modules/media/media.routes";
import { productAdminRouter } from "@/modules/products/product.admin.routes";
import { productRouter } from "@/modules/products/product.routes";
import { userRouter } from "@/modules/users/user.routes";
import { healthRouter } from "@/shared/health.route";

export function createApp(): Express {
  const app = express();

  app.disable("x-powered-by");

  app.use(helmet());
  app.use(
    cors({
      origin: env.CORS_ORIGIN.split(",").map((origin) => origin.trim()),
      credentials: true,
    }),
  );
  app.use(express.json());
  app.use(pinoHttp({ logger, autoLogging: env.NODE_ENV !== "test" }));

  // Generic baseline limiter (SEC-005). Sensitive endpoints (auth, checkout, webhooks)
  // get stricter, endpoint-specific limits when those modules are implemented.
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 300,
      standardHeaders: true,
      legacyHeaders: false,
    }),
  );

  app.use("/api", healthRouter);
  app.use("/api/auth", authRouter);
  app.use("/api/users", userRouter);
  app.use("/api/addresses", addressRouter);
  app.use("/api/brands", brandRouter);
  app.use("/api/categories", categoryRouter);
  app.use("/api/products", productRouter);
  app.use("/api/cart", cartRouter);
  app.use("/api/shipping", shippingRouter);
  app.use("/api/checkout", checkoutRouter);
  app.use("/api/payments", paymentRouter);
  app.use("/api/admin", adminRouter);
  app.use("/api/admin/brands", brandAdminRouter);
  app.use("/api/admin/categories", categoryAdminRouter);
  app.use("/api/admin/products", productAdminRouter);
  app.use("/api/admin/media", mediaAdminRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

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
  app.use("/api/admin", adminRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

import pino from "pino";

import { env } from "@/config/env";

// Structured logging (OBS-001). Never log tokens, secrets or full payment payloads.
export const logger = pino({
  level: env.NODE_ENV === "test" ? "silent" : env.NODE_ENV === "production" ? "info" : "debug",
  redact: ["req.headers.authorization", "*.password", "*.token", "*.secret", "*.cvv", "*.cardNumber"],
  transport:
    env.NODE_ENV === "development"
      ? { target: "pino-pretty", options: { colorize: true, translateTime: "HH:MM:ss" } }
      : undefined,
});

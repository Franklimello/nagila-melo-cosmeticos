import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

import { logger } from "@/config/logger";
import { AppError } from "@/shared/errors";

interface ErrorResponseBody {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

// Centralized error handler (ARCHITECTURE.md §20). Never leak stack traces to the client.
export function errorHandler(
  error: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (error instanceof AppError) {
    const body: ErrorResponseBody = {
      error: { code: error.code, message: error.message, details: error.details },
    };
    res.status(error.statusCode).json(body);
    return;
  }

  if (error instanceof ZodError) {
    const body: ErrorResponseBody = {
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid request data",
        details: error.flatten(),
      },
    };
    res.status(400).json(body);
    return;
  }

  logger.error({ msg: "Unhandled error", err: error, path: req.path, method: req.method });

  const body: ErrorResponseBody = {
    error: { code: "INTERNAL_ERROR", message: "Unexpected error. Please try again." },
  };
  res.status(500).json(body);
}

export function notFoundHandler(req: Request, res: Response) {
  const body: ErrorResponseBody = {
    error: { code: "NOT_FOUND", message: `Route not found: ${req.method} ${req.path}` },
  };
  res.status(404).json(body);
}

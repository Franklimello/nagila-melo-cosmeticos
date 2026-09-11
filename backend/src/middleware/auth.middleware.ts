import type { NextFunction, Request, Response } from "express";

import { verifyFirebaseIdToken } from "@/integrations/firebase/admin";
import { AppError } from "@/shared/errors";

declare module "express-serve-static-core" {
  interface Request {
    firebaseUser?: {
      uid: string;
      email: string | null;
      name: string | null;
      picture: string | null;
    };
  }
}

// Verifies the Firebase ID token on the Authorization header.
// This only establishes identity; role/permission checks belong to a separate authorization step.
export async function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    next(new AppError("UNAUTHORIZED", "Missing or invalid Authorization header", 401));
    return;
  }

  const idToken = header.slice("Bearer ".length).trim();

  try {
    req.firebaseUser = await verifyFirebaseIdToken(idToken);
    next();
  } catch {
    next(new AppError("UNAUTHORIZED", "Invalid or expired token", 401));
  }
}

export async function optionalAuth(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    next();
    return;
  }

  const idToken = header.slice("Bearer ".length).trim();

  try {
    req.firebaseUser = await verifyFirebaseIdToken(idToken);
  } catch {
    // Ignore token errors when auth is optional
  }

  next();
}

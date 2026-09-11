import type { NextFunction, Request, Response } from "express";

import { userService, type UserWithId } from "@/modules/users/user.service";
import type { UserRole } from "@/modules/users/user.types";
import { AppError } from "@/shared/errors";

declare module "express-serve-static-core" {
  interface Request {
    user?: UserWithId;
  }
}

// Resolves (and lazily creates) the internal user for the verified Firebase
// identity. Must run after requireAuth. This is the only place a MongoDB user
// record is created — never trust a client-submitted user id anywhere else.
export async function loadUser(req: Request, _res: Response, next: NextFunction) {
  if (!req.firebaseUser) {
    next(new AppError("UNAUTHORIZED", "Authentication required", 401));
    return;
  }

  try {
    const user = await userService.findOrCreateFromFirebaseUser(req.firebaseUser);

    if (user.status === "BLOCKED") {
      next(new AppError("ACCOUNT_BLOCKED", "This account has been blocked.", 403));
      return;
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
}

export async function optionalUser(req: Request, _res: Response, next: NextFunction) {
  if (!req.firebaseUser) {
    next();
    return;
  }

  try {
    const user = await userService.findOrCreateFromFirebaseUser(req.firebaseUser);
    if (user.status !== "BLOCKED") {
      req.user = user;
    }
  } catch {
    // Ignore error when user resolution is optional
  }

  next();
}

// Authentication (who you are) is separate from authorization (what you can do).
// Role is always read from the internal user record, never from the client.
export function requireRole(...roles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      next(new AppError("UNAUTHORIZED", "Authentication required", 401));
      return;
    }

    if (!roles.includes(req.user.role as UserRole)) {
      next(new AppError("FORBIDDEN", "You do not have permission to access this resource.", 403));
      return;
    }

    next();
  };
}

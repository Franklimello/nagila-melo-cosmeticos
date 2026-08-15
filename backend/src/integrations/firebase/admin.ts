import { type App, cert, getApps, initializeApp } from "firebase-admin/app";
import { type Auth, getAuth } from "firebase-admin/auth";

import { env } from "@/config/env";
import { logger } from "@/config/logger";

let app: App | null = null;

function getFirebaseAdminApp(): App {
  if (app) {
    return app;
  }

  if (getApps().length > 0) {
    app = getApps()[0]!;
    return app;
  }

  if (!env.FIREBASE_PROJECT_ID || !env.FIREBASE_CLIENT_EMAIL || !env.FIREBASE_PRIVATE_KEY) {
    throw new Error(
      "Firebase Admin is not configured. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY.",
    );
  }

  app = initializeApp({
    credential: cert({
      projectId: env.FIREBASE_PROJECT_ID,
      clientEmail: env.FIREBASE_CLIENT_EMAIL,
      // Environment variables store literal "\n" sequences; convert them back to newlines.
      privateKey: env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
    }),
  });

  return app;
}

function getFirebaseAdminAuth(): Auth {
  return getAuth(getFirebaseAdminApp());
}

export interface VerifiedFirebaseUser {
  uid: string;
  email: string | null;
  name: string | null;
  picture: string | null;
}

// Verifies a Google Sign-In ID token issued by Firebase (see docs/TECH-STACK.md §6).
// Never trust a raw uid/email sent by the client as proof of identity — always verify the token.
export async function verifyFirebaseIdToken(idToken: string): Promise<VerifiedFirebaseUser> {
  try {
    const decoded = await getFirebaseAdminAuth().verifyIdToken(idToken);

    return {
      uid: decoded.uid,
      email: decoded.email ?? null,
      name: (decoded.name as string | undefined) ?? null,
      picture: (decoded.picture as string | undefined) ?? null,
    };
  } catch (error) {
    logger.warn({ msg: "Firebase ID token verification failed", error });
    throw new Error("INVALID_TOKEN", { cause: error });
  }
}

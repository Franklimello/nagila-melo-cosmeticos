"use client";

import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import * as React from "react";

import {
  getFirebaseAuth,
  isFirebaseConfigured,
  signInWithGoogle,
  signOutUser,
} from "@/lib/firebase";
import { userService } from "@/services/user.service";
import type { UserDTO } from "@/types/user";

interface AuthContextValue {
  firebaseUser: FirebaseUser | null;
  user: UserDTO | null;
  loading: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextValue | undefined>(undefined);

// Google Sign-In is the only auth method (docs/TECH-STACK.md §6). Firebase owns
// identity; the internal profile (role, cpf, phone...) always comes from the
// backend via GET /api/auth/me — never trust anything read directly off the
// Firebase user for authorization or business data.
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = React.useState<FirebaseUser | null>(null);
  const [user, setUser] = React.useState<UserDTO | null>(null);
  const [loading, setLoading] = React.useState(() => isFirebaseConfigured());

  const refreshUser = React.useCallback(async () => {
    try {
      setUser(await userService.getMe());
    } catch {
      setUser(null);
    }
  }, []);

  React.useEffect(() => {
    const auth = getFirebaseAuth();

    if (!auth) {
      if (isFirebaseConfigured()) {
        Promise.resolve().then(() => setLoading(false));
      }
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (nextFirebaseUser) => {
      setFirebaseUser(nextFirebaseUser);

      if (nextFirebaseUser) {
        await refreshUser();
      } else {
        setUser(null);
      }

      setLoading(false);
    });

    return unsubscribe;
  }, [refreshUser]);

  const signIn = React.useCallback(async () => {
    await signInWithGoogle();
  }, []);

  const signOut = React.useCallback(async () => {
    await signOutUser();
    setUser(null);
  }, []);

  const value = React.useMemo(
    () => ({ firebaseUser, user, loading, signIn, signOut, refreshUser }),
    [firebaseUser, user, loading, signIn, signOut, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = React.useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

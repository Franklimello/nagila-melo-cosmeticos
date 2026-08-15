"use client";

import { usePathname, useRouter } from "next/navigation";
import * as React from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";

// Client-side guard for UX only — the real protection is every backend
// endpoint requiring a valid token (requireAuth/loadUser). See docs/ARCHITECTURE.md §22.
//
// The account nav itself (Meus pedidos / Meus dados / Endereços / Favoritos)
// lives inside app/conta/page.tsx as a single tabbed page — this layout only
// owns the auth guard and its loading fallback.
export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  React.useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [loading, user, pathname, router]);

  if (loading || !user) {
    return (
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 px-4 py-10 md:px-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col px-4 py-10 md:px-6">{children}</div>
  );
}

"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";

import { AdminNav } from "@/components/admin/admin-nav";
import { ErrorState } from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";

// Client-side gate for UX only. The real authorization boundary is the
// backend's requireRole("ADMIN") on every /api/admin/* endpoint — see
// backend/src/middleware/authorize.middleware.ts. Never trust this alone.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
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
      <div className="mx-auto flex w-full max-w-(--breakpoint-xl) flex-col gap-4 px-4 py-10 md:px-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full rounded-card" />
      </div>
    );
  }

  if (user.role !== "ADMIN") {
    return (
      <div className="mx-auto flex w-full max-w-(--breakpoint-xl) flex-1 items-center justify-center px-4 py-16">
        <ErrorState kind="forbidden" title="Acesso restrito" description="Esta área é exclusiva para administradores." />
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-(--breakpoint-xl) flex-col gap-6 px-4 py-6 md:px-6">
      <AdminNav />
      {children}
    </div>
  );
}

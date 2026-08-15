"use client";

import { PackageIcon } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";
import { Heading } from "@/components/ui/typography";

// Order history depends on the Orders module (docs/ROADMAP.md Fase 8, not
// started yet) — there's no backend endpoint to call here. Per
// docs/DEVELOPMENT-RULES.md, a real flow with no backing feature gets an
// honest empty state, never fabricated data.
export function OrdersTab() {
  return (
    <div className="flex flex-col gap-6">
      <Heading as="h1" size="h2">
        Meus pedidos
      </Heading>

      <EmptyState
        icon={PackageIcon}
        title="Você ainda não tem pedidos"
        description="Assim que você fizer sua primeira compra, o histórico de pedidos aparecerá aqui."
      />
    </div>
  );
}

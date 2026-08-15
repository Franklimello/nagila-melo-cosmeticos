"use client";

import { HeartIcon } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";
import { Heading } from "@/components/ui/typography";

// No wishlist/favorites feature exists in the backend or docs/ROADMAP.md yet.
// Per docs/DEVELOPMENT-RULES.md, a real flow with no backing feature gets an
// honest empty state, never fabricated data.
export function WishlistTab() {
  return (
    <div className="flex flex-col gap-6">
      <Heading as="h1" size="h2">
        Favoritos
      </Heading>

      <EmptyState
        icon={HeartIcon}
        title="Você ainda não tem favoritos"
        description="Produtos que você marcar como favoritos vão aparecer aqui."
      />
    </div>
  );
}

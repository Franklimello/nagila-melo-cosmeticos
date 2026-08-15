"use client";

import * as React from "react";
import { MinusIcon, PlusIcon, ShoppingBagIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

interface ProductDetailActionsProps {
  stock: number;
}

// The Cart module (docs/ROADMAP.md Fase 5) doesn't exist yet, so there's
// nothing real to add this product to. Quantity is harmless local UI state,
// but the CTA is honest about not being wired up yet rather than faking a
// success state — same principle as OrdersTab/WishlistTab in app/conta.
function ProductDetailActions({ stock }: ProductDetailActionsProps) {
  const [quantity, setQuantity] = React.useState(1);
  const outOfStock = stock <= 0;

  function handleAddToCart() {
    toast.info("O carrinho ainda não está disponível. Em breve você poderá comprar por aqui.");
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="flex items-center border border-border">
        <button
          type="button"
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          disabled={outOfStock || quantity <= 1}
          aria-label="Diminuir quantidade"
          className="flex size-11 items-center justify-center text-foreground outline-none transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
        >
          <MinusIcon className="size-4" />
        </button>
        <span className="flex w-10 items-center justify-center text-body-sm font-medium" aria-live="polite">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => setQuantity((q) => Math.min(Math.max(stock, 1), q + 1))}
          disabled={outOfStock || quantity >= stock}
          aria-label="Aumentar quantidade"
          className="flex size-11 items-center justify-center text-foreground outline-none transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
        >
          <PlusIcon className="size-4" />
        </button>
      </div>

      <Button size="lg" className="flex-1" disabled={outOfStock} onClick={handleAddToCart}>
        <ShoppingBagIcon /> {outOfStock ? "Indisponível" : "Adicionar à sacola"}
      </Button>
    </div>
  );
}

export { ProductDetailActions };

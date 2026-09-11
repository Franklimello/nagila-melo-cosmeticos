"use client";

import * as React from "react";
import { MinusIcon, PlusIcon, ShoppingBagIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import type { ProductDTO } from "@/types/product";

interface ProductDetailActionsProps {
  product: ProductDTO;
}

function ProductDetailActions({ product }: ProductDetailActionsProps) {
  const [quantity, setQuantity] = React.useState(1);
  const [isAdding, setIsAdding] = React.useState(false);
  const { addItem } = useCart();
  const stock = product.stock;
  const outOfStock = stock <= 0;

  async function handleAddToCart() {
    if (outOfStock) return;
    setIsAdding(true);
    try {
      await addItem(product, quantity);
    } finally {
      setIsAdding(false);
    }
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

      <Button
        size="lg"
        className="flex-1"
        disabled={outOfStock || isAdding}
        onClick={handleAddToCart}
      >
        <ShoppingBagIcon /> {outOfStock ? "Indisponível" : isAdding ? "Adicionando..." : "Adicionar à sacola"}
      </Button>
    </div>
  );
}

export { ProductDetailActions };

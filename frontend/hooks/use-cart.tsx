"use client";

import * as React from "react";
import { toast } from "sonner";

import { useAuth } from "@/hooks/use-auth";
import { cartService } from "@/services/cart.service";
import type { CartDTO, CartItemDTO } from "@/types/cart";
import type { ProductDTO } from "@/types/product";

interface CartContextValue {
  cart: CartDTO;
  loading: boolean;
  addItem: (product: ProductDTO | CartItemDTO, quantity?: number) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

const CartContext = React.createContext<CartContextValue | undefined>(undefined);

const GUEST_CART_STORAGE_KEY = "nagilamelo_guest_cart";

const emptyCart: CartDTO = {
  items: [],
  itemCount: 0,
  subtotal: 0,
  hasUnavailableItems: false,
};

function calculateGuestCart(items: CartItemDTO[]): CartDTO {
  let itemCount = 0;
  let subtotal = 0;
  let hasUnavailableItems = false;

  for (const item of items) {
    const isAvailable = item.stock >= item.quantity && item.stock > 0;
    if (!isAvailable) {
      hasUnavailableItems = true;
    } else {
      itemCount += item.quantity;
      subtotal += item.effectivePrice * item.quantity;
    }
  }

  return {
    items,
    itemCount,
    subtotal,
    hasUnavailableItems,
  };
}

function readGuestCartFromStorage(): CartItemDTO[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(GUEST_CART_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeGuestCartToStorage(items: CartItemDTO[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(GUEST_CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore localStorage write quota errors
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const [cart, setCart] = React.useState<CartDTO>(emptyCart);
  const [loading, setLoading] = React.useState(true);
  const previousUserRef = React.useRef<string | null>(null);

  const refreshCart = React.useCallback(async () => {
    if (user) {
      try {
        const remoteCart = await cartService.getCart();
        setCart(remoteCart);
      } catch {
        setCart(emptyCart);
      }
    } else {
      const localItems = readGuestCartFromStorage();
      setCart(calculateGuestCart(localItems));
    }
  }, [user]);

  // Initial load and auth state transition synchronization
  React.useEffect(() => {
    if (authLoading) return;

    let isSubscribed = true;

    async function syncOrLoadCart() {
      setLoading(true);
      const currentUserId = user?.id ?? null;
      const wasGuest = previousUserRef.current === null;
      previousUserRef.current = currentUserId;

      if (user) {
        // User is logged in
        if (wasGuest) {
          // Just logged in or initial load while logged in — check if guest items exist to sync
          const guestItems = readGuestCartFromStorage();
          if (guestItems.length > 0) {
            try {
              const payload = guestItems.map((item) => ({
                productId: item.productId,
                quantity: item.quantity,
              }));
              const synced = await cartService.syncCart(payload);
              localStorage.removeItem(GUEST_CART_STORAGE_KEY);
              if (isSubscribed) setCart(synced);
              return;
            } catch {
              // If sync fails, fallback to getCart
            }
          }
        }

        try {
          const remoteCart = await cartService.getCart();
          if (isSubscribed) setCart(remoteCart);
        } catch {
          if (isSubscribed) setCart(emptyCart);
        }
      } else {
        // Guest user
        const localItems = readGuestCartFromStorage();
        if (isSubscribed) setCart(calculateGuestCart(localItems));
      }

      if (isSubscribed) setLoading(false);
    }

    void syncOrLoadCart();

    return () => {
      isSubscribed = false;
    };
  }, [user, authLoading]);

  const addItem = React.useCallback(
    async (product: ProductDTO | CartItemDTO, quantity = 1) => {
      const productId = "id" in product ? product.id : product.productId;

      if (user) {
        try {
          const updated = await cartService.addItem(productId, quantity);
          setCart(updated);
          toast.success("Produto adicionado à sacola!");
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : "Não foi possível adicionar o produto.";
          toast.error(message);
          throw err;
        }
      } else {
        // Guest mode
        const currentItems = readGuestCartFromStorage();
        const existingIndex = currentItems.findIndex((i) => i.productId === productId);
        const existing = currentItems[existingIndex];

        const hasPromo =
          product.promotionalPrice !== null &&
          product.promotionalPrice !== undefined &&
          product.promotionalPrice < product.price;
        const effectivePrice = hasPromo ? (product.promotionalPrice as number) : product.price;

        const currentQty = existing ? existing.quantity : 0;
        const newQty = currentQty + quantity;

        if (newQty > product.stock) {
          toast.error(`Estoque insuficiente. Disponível: ${product.stock} unidades.`);
          return;
        }

        let coverImage: { url: string; alt: string } | null = null;
        if ("images" in product && product.images.length > 0) {
          coverImage = { url: product.images[0].url, alt: product.images[0].alt };
        } else if ("image" in product) {
          coverImage = product.image;
        }

        const updatedItem: CartItemDTO = {
          productId,
          name: product.name,
          slug: product.slug,
          sku: product.sku,
          price: product.price,
          promotionalPrice: hasPromo ? (product.promotionalPrice as number) : null,
          effectivePrice,
          quantity: newQty,
          stock: product.stock,
          isAvailable: true,
          subtotal: effectivePrice * newQty,
          image: coverImage,
        };

        let nextItems: CartItemDTO[];
        if (existingIndex >= 0) {
          nextItems = [...currentItems];
          nextItems[existingIndex] = updatedItem;
        } else {
          nextItems = [...currentItems, updatedItem];
        }

        writeGuestCartToStorage(nextItems);
        setCart(calculateGuestCart(nextItems));
        toast.success("Produto adicionado à sacola!");
      }
    },
    [user],
  );

  const updateQuantity = React.useCallback(
    async (productId: string, quantity: number) => {
      if (user) {
        try {
          const updated = await cartService.updateQuantity(productId, quantity);
          setCart(updated);
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : "Erro ao atualizar quantidade.";
          toast.error(message);
          throw err;
        }
      } else {
        const currentItems = readGuestCartFromStorage();
        if (quantity <= 0) {
          const nextItems = currentItems.filter((i) => i.productId !== productId);
          writeGuestCartToStorage(nextItems);
          setCart(calculateGuestCart(nextItems));
          return;
        }

        const index = currentItems.findIndex((i) => i.productId === productId);
        if (index >= 0) {
          const target = currentItems[index];
          if (quantity > target.stock) {
            toast.error(`Estoque insuficiente. Disponível: ${target.stock} unidades.`);
            return;
          }

          const nextItems = [...currentItems];
          nextItems[index] = {
            ...target,
            quantity,
            subtotal: target.effectivePrice * quantity,
          };
          writeGuestCartToStorage(nextItems);
          setCart(calculateGuestCart(nextItems));
        }
      }
    },
    [user],
  );

  const removeItem = React.useCallback(
    async (productId: string) => {
      if (user) {
        try {
          const updated = await cartService.removeItem(productId);
          setCart(updated);
          toast.success("Produto removido da sacola.");
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : "Erro ao remover produto.";
          toast.error(message);
          throw err;
        }
      } else {
        const currentItems = readGuestCartFromStorage();
        const nextItems = currentItems.filter((i) => i.productId !== productId);
        writeGuestCartToStorage(nextItems);
        setCart(calculateGuestCart(nextItems));
        toast.success("Produto removido da sacola.");
      }
    },
    [user],
  );

  const clearCart = React.useCallback(async () => {
    if (user) {
      try {
        const updated = await cartService.clearCart();
        setCart(updated);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Erro ao limpar carrinho.";
        toast.error(message);
        throw err;
      }
    } else {
      writeGuestCartToStorage([]);
      setCart(emptyCart);
    }
  }, [user]);

  const value = React.useMemo(
    () => ({
      cart,
      loading,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      refreshCart,
    }),
    [cart, loading, addItem, updateQuantity, removeItem, clearCart, refreshCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = React.useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

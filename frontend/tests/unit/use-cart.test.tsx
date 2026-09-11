import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AuthProvider } from "@/hooks/use-auth";
import { CartProvider, useCart } from "@/hooks/use-cart";
import type { ProductDTO } from "@/types/product";

// Mock Firebase
vi.mock("firebase/auth", () => ({
  onAuthStateChanged: (_auth: unknown, callback: (u: unknown) => void) => {
    callback(null);
    return () => {};
  },
}));

vi.mock("@/lib/firebase", () => ({
  isFirebaseConfigured: () => true,
  getFirebaseAuth: () => ({}),
  signInWithGoogle: vi.fn(),
  signOutUser: vi.fn(),
}));

vi.mock("@/services/user.service", () => ({
  userService: { getMe: vi.fn() },
}));

const mockProduct: ProductDTO = {
  id: "prod-1",
  name: "Perfume Floral",
  slug: "perfume-floral",
  sku: "SKU-FLORAL",
  barcode: null,
  brand: null,
  category: null,
  shortDescription: "Perfume suave",
  description: "Descrição completa",
  price: 15000,
  promotionalPrice: 12000,
  stock: 10,
  weight: null,
  dimensions: { height: null, width: null, length: null },
  images: [{ fileId: "img1", url: "https://example.com/img.jpg", alt: "Floral", order: 0 }],
  attributes: {},
  tags: [],
  isActive: true,
  isFeatured: false,
  isBestSeller: false,
  seo: { metaTitle: null, metaDescription: null },
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

function CartConsumer() {
  const { cart, addItem, updateQuantity, removeItem, clearCart } = useCart();

  return (
    <div>
      <span data-testid="itemCount">{cart.itemCount}</span>
      <span data-testid="subtotal">{cart.subtotal}</span>
      <span data-testid="itemsLength">{cart.items.length}</span>
      <button onClick={() => void addItem(mockProduct, 2)}>adicionar-2</button>
      <button onClick={() => void updateQuantity(mockProduct.id, 5)}>atualizar-5</button>
      <button onClick={() => void removeItem(mockProduct.id)}>remover</button>
      <button onClick={() => void clearCart()}>limpar</button>
    </div>
  );
}

describe("CartProvider / useCart", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it("starts with an empty cart for guest users", async () => {
    render(
      <AuthProvider>
        <CartProvider>
          <CartConsumer />
        </CartProvider>
      </AuthProvider>,
    );

    await waitFor(() => expect(screen.getByTestId("itemCount")).toHaveTextContent("0"));
    expect(screen.getByTestId("subtotal")).toHaveTextContent("0");
    expect(screen.getByTestId("itemsLength")).toHaveTextContent("0");
  });

  it("adds an item to the guest cart and calculates promotional subtotal", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <CartProvider>
          <CartConsumer />
        </CartProvider>
      </AuthProvider>,
    );

    await user.click(screen.getByText("adicionar-2"));

    await waitFor(() => expect(screen.getByTestId("itemCount")).toHaveTextContent("2"));
    expect(screen.getByTestId("itemsLength")).toHaveTextContent("1");
    // Promotional price is 12000, 12000 * 2 = 24000
    expect(screen.getByTestId("subtotal")).toHaveTextContent("24000");
  });

  it("updates item quantity and subtotal", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <CartProvider>
          <CartConsumer />
        </CartProvider>
      </AuthProvider>,
    );

    await user.click(screen.getByText("adicionar-2"));
    await waitFor(() => expect(screen.getByTestId("itemCount")).toHaveTextContent("2"));

    await user.click(screen.getByText("atualizar-5"));
    await waitFor(() => expect(screen.getByTestId("itemCount")).toHaveTextContent("5"));
    // 12000 * 5 = 60000
    expect(screen.getByTestId("subtotal")).toHaveTextContent("60000");
  });

  it("removes an item from cart", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <CartProvider>
          <CartConsumer />
        </CartProvider>
      </AuthProvider>,
    );

    await user.click(screen.getByText("adicionar-2"));
    await waitFor(() => expect(screen.getByTestId("itemCount")).toHaveTextContent("2"));

    await user.click(screen.getByText("remover"));
    await waitFor(() => expect(screen.getByTestId("itemCount")).toHaveTextContent("0"));
    expect(screen.getByTestId("itemsLength")).toHaveTextContent("0");
    expect(screen.getByTestId("subtotal")).toHaveTextContent("0");
  });

  it("clears the cart", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <CartProvider>
          <CartConsumer />
        </CartProvider>
      </AuthProvider>,
    );

    await user.click(screen.getByText("adicionar-2"));
    await waitFor(() => expect(screen.getByTestId("itemCount")).toHaveTextContent("2"));

    await user.click(screen.getByText("limpar"));
    await waitFor(() => expect(screen.getByTestId("itemCount")).toHaveTextContent("0"));
    expect(screen.getByTestId("itemsLength")).toHaveTextContent("0");
  });
});

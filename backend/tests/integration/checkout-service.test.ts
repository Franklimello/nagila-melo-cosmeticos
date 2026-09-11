import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { Types } from "mongoose";

import { clearMemoryDb, connectMemoryDb, disconnectMemoryDb } from "../helpers/memory-db";
import { addressService } from "@/modules/addresses/address.service";
import { cartService } from "@/modules/cart/cart.service";
import { checkoutService } from "@/modules/checkout/checkout.service";
import { productService } from "@/modules/products/product.service";

beforeAll(() => connectMemoryDb("checkout_test"), 60000);
afterEach(clearMemoryDb);
afterAll(disconnectMemoryDb);

const userId = new Types.ObjectId().toString();

describe("checkoutService", () => {
  it("calculates checkout summary from user's saved cart and default address", async () => {
    const product = await productService.create({
      name: "Perfume Ouro",
      sku: "SKU-GOLD",
      price: 20000,
      stock: 5,
    });

    const address = await addressService.create(userId, {
      zipCode: "01310100",
      street: "Av Paulista",
      number: "1000",
      neighborhood: "Bela Vista",
      city: "São Paulo",
      state: "SP",
      isDefault: true,
    });

    await cartService.addItem(userId, {
      productId: product._id.toString(),
      quantity: 1,
    });

    const summary = await checkoutService.getCheckoutSummary(userId, {
      addressId: address._id.toString(),
    });

    expect(summary.items).toHaveLength(1);
    expect(summary.subtotal).toBe(20000);
    expect(summary.address?.zipCode).toBe("01310100");
    expect(summary.shippingOptions.length).toBeGreaterThan(0);
    expect(summary.selectedShipping).toBeDefined();
    // In SP, PAC is 1490 => 20000 + 1490 = 21490
    expect(summary.total).toBe(21490);
    expect(summary.canProceedToPayment).toBe(true);
    expect(summary.validationErrors).toHaveLength(0);
  });

  it("revalidates stock and blocks proceeding to payment if stock is insufficient", async () => {
    const product = await productService.create({
      name: "Batom Vermelho",
      sku: "SKU-RED",
      price: 5000,
      stock: 2,
    });

    const summary = await checkoutService.getCheckoutSummary(undefined, {
      items: [{ productId: product._id.toString(), quantity: 5 }],
      zipCode: "01310100",
    });

    expect(summary.validationErrors.length).toBeGreaterThan(0);
    expect(summary.validationErrors[0]).toContain("Estoque insuficiente");
    expect(summary.canProceedToPayment).toBe(false);
  });

  it("recalculates official price and promotion automatically ignoring any client input", async () => {
    const product = await productService.create({
      name: "Creme Noturno",
      sku: "SKU-NIGHT",
      price: 8000,
      promotionalPrice: 6000,
      stock: 10,
    });

    const summary = await checkoutService.getCheckoutSummary(undefined, {
      items: [{ productId: product._id.toString(), quantity: 2 }],
      zipCode: "01310100",
    });

    // 6000 * 2 = 12000
    expect(summary.subtotal).toBe(12000);
    expect(summary.items[0]?.effectivePrice).toBe(6000);
  });

  it("applies selected shipping option (SEDEX vs PAC)", async () => {
    const product = await productService.create({
      name: "Perfume Floral",
      sku: "SKU-FLORAL-2",
      price: 10000,
      stock: 5,
    });

    const summary = await checkoutService.getCheckoutSummary(undefined, {
      items: [{ productId: product._id.toString(), quantity: 1 }],
      zipCode: "01310100",
      shippingOptionId: "sedex",
    });

    expect(summary.selectedShipping?.id).toBe("sedex");
    expect(summary.shippingPrice).toBe(2490);
    expect(summary.total).toBe(12490);
  });
});

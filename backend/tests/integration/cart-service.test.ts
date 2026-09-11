import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { Types } from "mongoose";

import { clearMemoryDb, connectMemoryDb, disconnectMemoryDb } from "../helpers/memory-db";
import { cartService } from "@/modules/cart/cart.service";
import { productService } from "@/modules/products/product.service";

beforeAll(() => connectMemoryDb("cart_test"), 60000);
afterEach(clearMemoryDb);
afterAll(disconnectMemoryDb);

const userA = new Types.ObjectId().toString();
const userB = new Types.ObjectId().toString();

describe("cartService", () => {
  it("adds an item to cart and calculates subtotal with official price and promotion", async () => {
    const product = await productService.create({
      name: "Perfume Floral",
      sku: "SKU-FLORAL",
      price: 15000,
      promotionalPrice: 12000,
      stock: 10,
    });

    const cart = await cartService.addItem(userA, {
      productId: product._id.toString(),
      quantity: 2,
    });

    expect(cart.items).toHaveLength(1);
    expect(cart.itemCount).toBe(2);
    expect(cart.items[0]!.name).toBe("Perfume Floral");
    expect(cart.items[0]!.price).toBe(15000);
    expect(cart.items[0]!.promotionalPrice).toBe(12000);
    expect(cart.items[0]!.effectivePrice).toBe(12000);
    expect(cart.items[0]!.subtotal).toBe(24000);
    expect(cart.subtotal).toBe(24000);
  });

  it("increments quantity if item is added again", async () => {
    const product = await productService.create({
      name: "Sabonete",
      sku: "SKU-SOAP",
      price: 2000,
      stock: 10,
    });

    await cartService.addItem(userA, {
      productId: product._id.toString(),
      quantity: 2,
    });

    const updated = await cartService.addItem(userA, {
      productId: product._id.toString(),
      quantity: 3,
    });

    expect(updated.items[0]!.quantity).toBe(5);
    expect(updated.itemCount).toBe(5);
    expect(updated.subtotal).toBe(10000);
  });

  it("rejects adding more than available stock", async () => {
    const product = await productService.create({
      name: "Edição Limitada",
      sku: "SKU-LIMITED",
      price: 50000,
      stock: 3,
    });

    await expect(
      cartService.addItem(userA, {
        productId: product._id.toString(),
        quantity: 4,
      }),
    ).rejects.toMatchObject({
      code: "INSUFFICIENT_STOCK",
      statusCode: 400,
    });
  });

  it("updates item quantity and removes item when quantity is 0", async () => {
    const product = await productService.create({
      name: "Hidratante",
      sku: "SKU-LOTION",
      price: 4000,
      stock: 10,
    });

    await cartService.addItem(userA, {
      productId: product._id.toString(),
      quantity: 2,
    });

    const updated = await cartService.updateItemQuantity(userA, product._id.toString(), 4);
    expect(updated.items[0]!.quantity).toBe(4);
    expect(updated.subtotal).toBe(16000);

    const afterZero = await cartService.updateItemQuantity(userA, product._id.toString(), 0);
    expect(afterZero.items).toHaveLength(0);
    expect(afterZero.itemCount).toBe(0);
    expect(afterZero.subtotal).toBe(0);
  });

  it("removes an item explicitly and clears cart", async () => {
    const p1 = await productService.create({
      name: "Item 1",
      sku: "SKU-1",
      price: 1000,
      stock: 5,
    });
    const p2 = await productService.create({
      name: "Item 2",
      sku: "SKU-2",
      price: 2000,
      stock: 5,
    });

    await cartService.addItem(userA, { productId: p1._id.toString(), quantity: 1 });
    await cartService.addItem(userA, { productId: p2._id.toString(), quantity: 2 });

    const afterRemove = await cartService.removeItem(userA, p1._id.toString());
    expect(afterRemove.items).toHaveLength(1);
    expect(afterRemove.items[0]!.sku).toBe("SKU-2");

    const afterClear = await cartService.clearCart(userA);
    expect(afterClear.items).toHaveLength(0);
    expect(afterClear.subtotal).toBe(0);
  });

  it("syncs guest cart items into user cart capping to available stock", async () => {
    const p1 = await productService.create({
      name: "Item A",
      sku: "SKU-A",
      price: 3000,
      stock: 4,
    });
    const p2 = await productService.create({
      name: "Item B",
      sku: "SKU-B",
      price: 5000,
      stock: 2,
    });

    // User already has 2 of Item A in cart
    await cartService.addItem(userA, { productId: p1._id.toString(), quantity: 2 });

    // Guest cart had 3 of Item A and 5 of Item B
    const synced = await cartService.syncCart(userA, {
      items: [
        { productId: p1._id.toString(), quantity: 3 },
        { productId: p2._id.toString(), quantity: 5 },
      ],
    });

    // Item A: 2 + 3 = 5, but stock is 4 => capped to 4
    const itemA = synced.items.find((i) => i.productId === p1._id.toString());
    expect(itemA?.quantity).toBe(4);

    // Item B: guest had 5, but stock is 2 => capped to 2
    const itemB = synced.items.find((i) => i.productId === p2._id.toString());
    expect(itemB?.quantity).toBe(2);
  });

  it("isolates carts between different users", async () => {
    const product = await productService.create({
      name: "Item Isolado",
      sku: "SKU-ISO",
      price: 1000,
      stock: 10,
    });

    await cartService.addItem(userA, { productId: product._id.toString(), quantity: 3 });

    const cartB = await cartService.getCart(userB);
    expect(cartB.items).toHaveLength(0);
    expect(cartB.itemCount).toBe(0);
  });
});

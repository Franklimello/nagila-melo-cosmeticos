import { describe, expect, it } from "vitest";

import { addItemSchema, syncCartSchema, updateItemSchema } from "@/modules/cart/cart.schema";

describe("addItemSchema", () => {
  const validObjectId = "507f1f77bcf86cd799439011";

  it("accepts a valid payload", () => {
    const result = addItemSchema.parse({
      productId: validObjectId,
      quantity: 2,
    });
    expect(result.productId).toBe(validObjectId);
    expect(result.quantity).toBe(2);
  });

  it("rejects invalid ObjectId", () => {
    expect(() =>
      addItemSchema.parse({
        productId: "invalid-id",
        quantity: 1,
      }),
    ).toThrow();
  });

  it("rejects quantity less than 1", () => {
    expect(() =>
      addItemSchema.parse({
        productId: validObjectId,
        quantity: 0,
      }),
    ).toThrow();

    expect(() =>
      addItemSchema.parse({
        productId: validObjectId,
        quantity: -1,
      }),
    ).toThrow();
  });

  it("rejects non-integer quantity", () => {
    expect(() =>
      addItemSchema.parse({
        productId: validObjectId,
        quantity: 1.5,
      }),
    ).toThrow();
  });
});

describe("updateItemSchema", () => {
  it("accepts valid non-negative quantities", () => {
    expect(updateItemSchema.parse({ quantity: 5 }).quantity).toBe(5);
    expect(updateItemSchema.parse({ quantity: 0 }).quantity).toBe(0);
  });

  it("rejects negative quantity", () => {
    expect(() => updateItemSchema.parse({ quantity: -1 })).toThrow();
  });
});

describe("syncCartSchema", () => {
  const validObjectId = "507f1f77bcf86cd799439011";

  it("accepts an array of items", () => {
    const result = syncCartSchema.parse({
      items: [
        { productId: validObjectId, quantity: 1 },
        { productId: "507f1f77bcf86cd799439012", quantity: 3 },
      ],
    });
    expect(result.items).toHaveLength(2);
  });

  it("accepts empty items array", () => {
    const result = syncCartSchema.parse({ items: [] });
    expect(result.items).toHaveLength(0);
  });
});

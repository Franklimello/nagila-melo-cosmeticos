import { describe, expect, it } from "vitest";

import { createProductSchema } from "@/modules/products/product.schema";

const baseProduct = {
  name: "Eau de Parfum 100ml",
  sku: "EDP-100",
  price: 24990,
};

describe("createProductSchema", () => {
  it("accepts a valid product", () => {
    const result = createProductSchema.parse(baseProduct);
    expect(result.price).toBe(24990);
  });

  it("rejects a promotional price that is not lower than the regular price", () => {
    expect(() =>
      createProductSchema.parse({ ...baseProduct, promotionalPrice: 24990 }),
    ).toThrow();
    expect(() =>
      createProductSchema.parse({ ...baseProduct, promotionalPrice: 30000 }),
    ).toThrow();
  });

  it("accepts a promotional price lower than the regular price", () => {
    const result = createProductSchema.parse({ ...baseProduct, promotionalPrice: 19990 });
    expect(result.promotionalPrice).toBe(19990);
  });

  it("rejects a non-integer price (money must be exact cents)", () => {
    expect(() => createProductSchema.parse({ ...baseProduct, price: 249.9 })).toThrow();
  });

  it("rejects a missing sku", () => {
    expect(() => createProductSchema.parse({ name: "X", price: 1000 })).toThrow();
  });
});

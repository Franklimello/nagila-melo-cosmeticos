import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";

import { clearMemoryDb, connectMemoryDb, disconnectMemoryDb } from "../helpers/memory-db";
import { categoryService } from "@/modules/categories/category.service";
import { productService } from "@/modules/products/product.service";

beforeAll(() => connectMemoryDb("products_test"), 60000);
afterEach(clearMemoryDb);
afterAll(disconnectMemoryDb);

const baseListQuery = { page: 1, limit: 20, sort: "relevance" as const };

describe("productService", () => {
  it("rejects a duplicate SKU", async () => {
    await productService.create({ name: "Perfume A", sku: "SKU-1", price: 10000 });

    await expect(
      productService.create({ name: "Perfume B", sku: "SKU-1", price: 20000 }),
    ).rejects.toThrow();
  });

  it("never exposes cost in the public DTO, but does in the admin DTO", async () => {
    const product = await productService.create({
      name: "Perfume Custo",
      sku: "SKU-COST",
      price: 20000,
      cost: 8000,
    });

    const publicDTO = productService.toDTO(product) as unknown as Record<string, unknown>;
    const adminDTO = productService.toAdminDTO(product);

    expect(publicDTO.cost).toBeUndefined();
    expect(adminDTO.cost).toBe(8000);
  });

  it("only lists and returns active products on the public surface", async () => {
    const active = await productService.create({ name: "Ativo", sku: "SKU-ACTIVE", price: 1000 });
    const inactive = await productService.create({ name: "Inativo", sku: "SKU-INACTIVE", price: 1000 });
    await productService.update(inactive._id.toString(), { isActive: false });

    const listed = await productService.list(baseListQuery);
    expect(listed.items.map((p) => p.sku)).toEqual([active.sku]);

    await expect(productService.getBySlug(inactive.slug)).rejects.toThrow();
    const found = await productService.getBySlug(active.slug);
    expect(found.sku).toBe(active.sku);
  });

  it("filtering by a top-level category includes its subcategories", async () => {
    const parent = await categoryService.create({ name: "Corpo" });
    const child = await categoryService.create({ name: "Cremes", parentId: parent._id.toString() });
    const otherParent = await categoryService.create({ name: "Perfumaria" });

    await productService.create({
      name: "Creme Hidratante",
      sku: "SKU-CREME",
      price: 5000,
      categoryId: child._id.toString(),
    });
    await productService.create({
      name: "Perfume X",
      sku: "SKU-PERFUME",
      price: 15000,
      categoryId: otherParent._id.toString(),
    });

    const result = await productService.list({ ...baseListQuery, category: parent.slug });

    expect(result.items.map((p) => p.sku)).toEqual(["SKU-CREME"]);
  });

  it("filters by price range and by promotional status", async () => {
    await productService.create({ name: "Barato", sku: "SKU-CHEAP", price: 1000 });
    await productService.create({ name: "Caro", sku: "SKU-EXPENSIVE", price: 90000 });
    await productService.create({
      name: "Promo",
      sku: "SKU-PROMO",
      price: 5000,
      promotionalPrice: 3000,
    });

    const inRange = await productService.list({ ...baseListQuery, minPrice: 2000, maxPrice: 60000 });
    expect(inRange.items.map((p) => p.sku).sort()).toEqual(["SKU-PROMO"]);

    const promotional = await productService.list({ ...baseListQuery, promotional: true });
    expect(promotional.items.map((p) => p.sku)).toEqual(["SKU-PROMO"]);
  });

  it("paginates results and reports correct totals", async () => {
    for (let i = 0; i < 5; i++) {
      await productService.create({ name: `Produto ${i}`, sku: `SKU-PAGE-${i}`, price: 1000 });
    }

    const page1 = await productService.list({ page: 1, limit: 2, sort: "newest" });
    const page2 = await productService.list({ page: 2, limit: 2, sort: "newest" });

    expect(page1.items).toHaveLength(2);
    expect(page2.items).toHaveLength(2);
    expect(page1.total).toBe(5);
    expect(page1.totalPages).toBe(3);
    expect(page1.items[0]!.sku).not.toBe(page2.items[0]!.sku);
  });
});

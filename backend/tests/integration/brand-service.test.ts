import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";

import { clearMemoryDb, connectMemoryDb, disconnectMemoryDb } from "../helpers/memory-db";
import { brandService } from "@/modules/brands/brand.service";

beforeAll(() => connectMemoryDb("brands_test"), 60000);
afterEach(clearMemoryDb);
afterAll(disconnectMemoryDb);

describe("brandService", () => {
  it("generates a slug from the name when none is provided", async () => {
    const brand = await brandService.create({ name: "Ó Boticário" });

    expect(brand.slug).toBe("o-boticario");
  });

  it("disambiguates a duplicate slug with a numeric suffix", async () => {
    const first = await brandService.create({ name: "Natura" });
    const second = await brandService.create({ name: "Natura" });

    expect(first.slug).toBe("natura");
    expect(second.slug).toBe("natura-2");
  });

  it("only returns active brands from listActive", async () => {
    await brandService.create({ name: "Ativa" });
    const inactive = await brandService.create({ name: "Inativa" });
    await brandService.update(inactive._id.toString(), { isActive: false });

    const active = await brandService.listActive();

    expect(active.map((b) => b.name)).toEqual(["Ativa"]);
    expect((await brandService.listAll()).length).toBe(2);
  });

  it("throws PRODUCT-style 404 for an unknown slug", async () => {
    await expect(brandService.getBySlug("does-not-exist")).rejects.toThrow();
  });
});

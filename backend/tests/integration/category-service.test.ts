import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";

import { clearMemoryDb, connectMemoryDb, disconnectMemoryDb } from "../helpers/memory-db";
import { categoryService } from "@/modules/categories/category.service";

beforeAll(() => connectMemoryDb("categories_test"), 60000);
afterEach(clearMemoryDb);
afterAll(disconnectMemoryDb);

describe("categoryService", () => {
  it("creates a top-level category and a subcategory referencing it", async () => {
    const parent = await categoryService.create({ name: "Corpo" });
    const child = await categoryService.create({ name: "Cremes", parentId: parent._id.toString() });

    expect(child.parentId?.toString()).toBe(parent._id.toString());
  });

  it("rejects a parent that does not exist", async () => {
    await expect(
      categoryService.create({ name: "Órfã", parentId: "000000000000000000000000" }),
    ).rejects.toThrow();
  });

  it("rejects a subcategory becoming a parent of another subcategory (max two levels)", async () => {
    const parent = await categoryService.create({ name: "Corpo" });
    const child = await categoryService.create({ name: "Cremes", parentId: parent._id.toString() });

    await expect(
      categoryService.create({ name: "Grandchild", parentId: child._id.toString() }),
    ).rejects.toThrow();
  });

  it("rejects a category being set as its own parent", async () => {
    const category = await categoryService.create({ name: "Corpo" });

    await expect(
      categoryService.update(category._id.toString(), { parentId: category._id.toString() }),
    ).rejects.toThrow();
  });

  it("builds an active-only nested tree via getActiveTree", async () => {
    const parent = await categoryService.create({ name: "Corpo" });
    const child = await categoryService.create({ name: "Cremes", parentId: parent._id.toString() });
    const inactiveChild = await categoryService.create({
      name: "Descontinuado",
      parentId: parent._id.toString(),
    });
    await categoryService.update(inactiveChild._id.toString(), { isActive: false });

    const tree = await categoryService.getActiveTree();

    expect(tree).toHaveLength(1);
    expect(tree[0]!.children.map((c) => c.id)).toEqual([child._id.toString()]);
  });
});

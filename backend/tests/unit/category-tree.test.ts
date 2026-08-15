import { describe, expect, it } from "vitest";

import { categoryService } from "@/modules/categories/category.service";
import type { CategoryDTO } from "@/modules/categories/category.types";

function makeCategory(overrides: Partial<CategoryDTO>): CategoryDTO {
  return {
    id: "id",
    name: "name",
    slug: "slug",
    description: null,
    imageUrl: null,
    parentId: null,
    isActive: true,
    seo: { metaTitle: null, metaDescription: null },
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    ...overrides,
  };
}

describe("categoryService.buildTree", () => {
  it("nests subcategories under their parent", () => {
    const categories = [
      makeCategory({ id: "corpo", name: "Corpo" }),
      makeCategory({ id: "cremes", name: "Cremes", parentId: "corpo" }),
      makeCategory({ id: "hidratantes", name: "Hidratantes", parentId: "corpo" }),
      makeCategory({ id: "perfumaria", name: "Perfumaria" }),
    ];

    const tree = categoryService.buildTree(categories);

    expect(tree.map((c) => c.id)).toEqual(["corpo", "perfumaria"]);
    const corpo = tree.find((c) => c.id === "corpo")!;
    expect(corpo.children.map((c) => c.id)).toEqual(["cremes", "hidratantes"]);
    expect(tree.find((c) => c.id === "perfumaria")!.children).toEqual([]);
  });

  it("returns an empty tree for an empty list", () => {
    expect(categoryService.buildTree([])).toEqual([]);
  });
});

import { categoryRepository } from "@/modules/categories/category.repository";
import type { CategoryDocument } from "@/modules/categories/category.model";
import type { CreateCategoryInput, UpdateCategoryInput } from "@/modules/categories/category.schema";
import type { CategoryDTO, CategoryTreeNode } from "@/modules/categories/category.types";
import { AppError } from "@/shared/errors";
import { slugify } from "@/shared/slug";

async function resolveUniqueSlug(name: string, desiredSlug: string | undefined): Promise<string> {
  const base = slugify(desiredSlug || name);
  let candidate = base;
  let suffix = 2;

  while (await categoryRepository.findBySlugAnyStatus(candidate)) {
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }

  return candidate;
}

async function assertValidParent(parentId: string | null | undefined, selfId?: string): Promise<void> {
  if (!parentId) {
    return;
  }

  if (parentId === selfId) {
    throw new AppError("INVALID_PARENT_CATEGORY", "A category cannot be its own parent.", 400);
  }

  const parent = await categoryRepository.findById(parentId);

  if (!parent) {
    throw new AppError("INVALID_PARENT_CATEGORY", "Parent category not found.", 400);
  }

  // Keep the hierarchy to two levels (category → subcategory), matching every
  // example in docs/PROJECT-BRIEF.md and docs/REQUIREMENTS.md.
  if (parent.parentId) {
    throw new AppError(
      "INVALID_PARENT_CATEGORY",
      "A subcategory cannot itself have a subcategory.",
      400,
    );
  }
}

async function listActive(): Promise<CategoryDocument[]> {
  return categoryRepository.listActive();
}

async function listAll(): Promise<CategoryDocument[]> {
  return categoryRepository.listAll();
}

async function getBySlug(slug: string): Promise<CategoryDocument> {
  const category = await categoryRepository.findBySlug(slug);

  if (!category) {
    throw new AppError("CATEGORY_NOT_FOUND", "Category not found.", 404);
  }

  return category;
}

async function getById(id: string): Promise<CategoryDocument> {
  const category = await categoryRepository.findById(id);

  if (!category) {
    throw new AppError("CATEGORY_NOT_FOUND", "Category not found.", 404);
  }

  return category;
}

async function create(input: CreateCategoryInput): Promise<CategoryDocument> {
  await assertValidParent(input.parentId);
  const slug = await resolveUniqueSlug(input.name, input.slug);

  return categoryRepository.create({ ...input, slug });
}

async function update(id: string, input: UpdateCategoryInput): Promise<CategoryDocument> {
  const existing = await getById(id);

  if (input.parentId !== undefined) {
    await assertValidParent(input.parentId, id);
  }

  let slug: string | undefined;
  if (input.slug || input.name) {
    const desired = input.slug ?? existing.slug;
    const base = slugify(desired);
    if (base !== existing.slug) {
      slug = await resolveUniqueSlug(input.name ?? existing.name, base);
    }
  }

  const updated = await categoryRepository.update(id, { ...input, ...(slug ? { slug } : {}) });

  if (!updated) {
    throw new AppError("CATEGORY_NOT_FOUND", "Category not found.", 404);
  }

  return updated;
}

function toDTO(category: CategoryDocument): CategoryDTO {
  return {
    id: category._id.toString(),
    name: category.name,
    slug: category.slug,
    description: category.description ?? null,
    imageUrl: category.imageUrl ?? null,
    parentId: category.parentId ? category.parentId.toString() : null,
    isActive: category.isActive,
    seo: {
      metaTitle: category.seo?.metaTitle ?? null,
      metaDescription: category.seo?.metaDescription ?? null,
    },
    createdAt: category.createdAt.toISOString(),
    updatedAt: category.updatedAt.toISOString(),
  };
}

// Pure — nests DTOs by parentId. Assumes a two-level hierarchy (see assertValidParent).
function buildTree(categories: CategoryDTO[]): CategoryTreeNode[] {
  const byParent = new Map<string, CategoryDTO[]>();

  for (const category of categories) {
    const key = category.parentId ?? "root";
    const siblings = byParent.get(key) ?? [];
    siblings.push(category);
    byParent.set(key, siblings);
  }

  const attachChildren = (category: CategoryDTO): CategoryTreeNode => ({
    ...category,
    children: (byParent.get(category.id) ?? []).map(attachChildren),
  });

  return (byParent.get("root") ?? []).map(attachChildren);
}

async function getActiveTree(): Promise<CategoryTreeNode[]> {
  const categories = await listActive();
  return buildTree(categories.map(toDTO));
}

export const categoryService = {
  listActive,
  listAll,
  getBySlug,
  getById,
  create,
  update,
  toDTO,
  buildTree,
  getActiveTree,
};

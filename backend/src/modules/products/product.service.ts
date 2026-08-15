import type { Types } from "mongoose";

import { brandRepository } from "@/modules/brands/brand.repository";
import { categoryRepository } from "@/modules/categories/category.repository";
import { productRepository } from "@/modules/products/product.repository";
import type { ProductDocument } from "@/modules/products/product.model";
import type { CreateProductInput, ListProductsQuery, UpdateProductInput } from "@/modules/products/product.schema";
import type {
  PaginatedResult,
  ProductAdminDTO,
  ProductDTO,
} from "@/modules/products/product.types";
import { AppError } from "@/shared/errors";
import { slugify } from "@/shared/slug";

interface PopulatedRef {
  _id: Types.ObjectId;
  name: string;
  slug: string;
}

async function resolveUniqueSlug(name: string, desiredSlug: string | undefined): Promise<string> {
  const base = slugify(desiredSlug || name);
  let candidate = base;
  let suffix = 2;

  while (await productRepository.findBySlugAnyStatus(candidate)) {
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }

  return candidate;
}

async function assertUniqueSku(sku: string, excludeId?: string): Promise<void> {
  const existing = await productRepository.findBySkuAnyStatus(sku);

  if (existing && existing._id.toString() !== excludeId) {
    throw new AppError("SKU_ALREADY_EXISTS", `SKU "${sku}" is already in use.`, 400);
  }
}

// A "category" filter on a top-level category includes its subcategories too
// (matches how customers expect department-level browsing to work).
async function resolveCategoryFilter(categorySlug: string | undefined): Promise<string[] | undefined> {
  if (!categorySlug) {
    return undefined;
  }

  const category = await categoryRepository.findBySlug(categorySlug);

  if (!category) {
    return ["__none__"]; // no matches — unknown category slug
  }

  if (category.parentId) {
    return [category._id.toString()];
  }

  const children = await categoryRepository.listActive();
  const childIds = children
    .filter((c) => c.parentId?.toString() === category._id.toString())
    .map((c) => c._id.toString());

  return [category._id.toString(), ...childIds];
}

async function resolveBrandFilter(brandSlug: string | undefined): Promise<string | undefined> {
  if (!brandSlug) {
    return undefined;
  }

  const brand = await brandRepository.findBySlug(brandSlug);

  return brand ? brand._id.toString() : "__none__";
}

async function list(query: ListProductsQuery): Promise<PaginatedResult<ProductDTO>> {
  const [categoryIds, brandId] = await Promise.all([
    resolveCategoryFilter(query.category),
    resolveBrandFilter(query.brand),
  ]);

  const { items, total } = await productRepository.list({
    isActive: true,
    categoryIds,
    brandId,
    minPrice: query.minPrice,
    maxPrice: query.maxPrice,
    audience: query.audience,
    featured: query.featured,
    promotional: query.promotional,
    q: query.q,
    page: query.page,
    limit: query.limit,
    sort: query.sort,
  });

  return {
    items: items.map(toDTO),
    page: query.page,
    limit: query.limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / query.limit)),
  };
}

async function listAdmin(query: Partial<ListProductsQuery>): Promise<PaginatedResult<ProductAdminDTO>> {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;

  const { items, total } = await productRepository.list({
    categoryIds: await resolveCategoryFilter(query.category),
    brandId: await resolveBrandFilter(query.brand),
    q: query.q,
    page,
    limit,
    sort: query.sort ?? "newest",
  });

  return {
    items: items.map(toAdminDTO),
    page,
    limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

async function getBySlug(slug: string): Promise<ProductDocument> {
  const product = await productRepository.findBySlug(slug, true);

  if (!product) {
    throw new AppError("PRODUCT_NOT_FOUND", "Product not found.", 404);
  }

  return product;
}

async function getByIdAdmin(id: string): Promise<ProductDocument> {
  const product = await productRepository.findById(id);

  if (!product) {
    throw new AppError("PRODUCT_NOT_FOUND", "Product not found.", 404);
  }

  return product;
}

async function getRelated(product: ProductDocument, limit = 8): Promise<ProductDTO[]> {
  // product.categoryId comes from a populated query (findBySlug/findById), so
  // it's the populated category document here, not a raw ObjectId — extract
  // the id via toRefDTO rather than calling .toString() on it directly.
  const categoryId = toRefDTO(product.categoryId)?.id;

  if (!categoryId) {
    return [];
  }

  const related = await productRepository.findRelated(categoryId, product._id.toString(), limit);
  return related.map(toDTO);
}

async function create(input: CreateProductInput): Promise<ProductDocument> {
  await assertUniqueSku(input.sku);
  const slug = await resolveUniqueSlug(input.name, input.slug);

  return productRepository.create({ ...input, slug });
}

async function update(id: string, input: UpdateProductInput): Promise<ProductDocument> {
  const existing = await getByIdAdmin(id);

  if (input.sku) {
    await assertUniqueSku(input.sku, id);
  }

  let slug: string | undefined;
  if (input.slug || input.name) {
    const desired = input.slug ?? existing.slug;
    const base = slugify(desired);
    if (base !== existing.slug) {
      slug = await resolveUniqueSlug(input.name ?? existing.name, base);
    }
  }

  const updated = await productRepository.update(id, { ...input, ...(slug ? { slug } : {}) });

  if (!updated) {
    throw new AppError("PRODUCT_NOT_FOUND", "Product not found.", 404);
  }

  return updated;
}

function toRefDTO(value: unknown): { id: string; name: string; slug: string } | null {
  if (!value || typeof value !== "object" || !("name" in value)) {
    return null;
  }
  const ref = value as PopulatedRef;
  return { id: ref._id.toString(), name: ref.name, slug: ref.slug };
}

function attributesToRecord(attributes: ProductDocument["attributes"]): Record<string, string> {
  return attributes ? Object.fromEntries(attributes) : {};
}

function toDTO(product: ProductDocument): ProductDTO {
  return {
    id: product._id.toString(),
    name: product.name,
    slug: product.slug,
    sku: product.sku,
    barcode: product.barcode ?? null,
    brand: toRefDTO(product.brandId),
    category: toRefDTO(product.categoryId),
    shortDescription: product.shortDescription ?? null,
    description: product.description ?? null,
    price: product.price,
    promotionalPrice: product.promotionalPrice ?? null,
    stock: product.stock,
    weight: product.weight ?? null,
    dimensions: {
      height: product.dimensions?.height ?? null,
      width: product.dimensions?.width ?? null,
      length: product.dimensions?.length ?? null,
    },
    images: product.images.map((image) => ({
      fileId: image.fileId,
      url: image.url,
      alt: image.alt,
      order: image.order,
    })),
    attributes: attributesToRecord(product.attributes),
    tags: product.tags,
    isActive: product.isActive,
    isFeatured: product.isFeatured,
    isBestSeller: product.isBestSeller,
    seo: {
      metaTitle: product.seo?.metaTitle ?? null,
      metaDescription: product.seo?.metaDescription ?? null,
    },
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString(),
  };
}

function toAdminDTO(product: ProductDocument): ProductAdminDTO {
  return {
    ...toDTO(product),
    cost: product.cost ?? null,
    minStock: product.minStock,
    brandId: toRefDTO(product.brandId)?.id ?? null,
    categoryId: toRefDTO(product.categoryId)?.id ?? null,
  };
}

export const productService = {
  list,
  listAdmin,
  getBySlug,
  getByIdAdmin,
  getRelated,
  create,
  update,
  toDTO,
  toAdminDTO,
};

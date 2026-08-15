import type { QueryFilter, SortOrder } from "mongoose";

import { ProductModel, type ProductAttrs, type ProductDocument } from "@/modules/products/product.model";

export interface ProductFilters {
  isActive?: boolean;
  categoryIds?: string[];
  brandId?: string;
  minPrice?: number;
  maxPrice?: number;
  audience?: string;
  featured?: boolean;
  promotional?: boolean;
  q?: string;
}

export interface ProductListOptions extends ProductFilters {
  page: number;
  limit: number;
  sort: "relevance" | "priceAsc" | "priceDesc" | "newest" | "bestSellers";
}

function buildFilterQuery(filters: ProductFilters): QueryFilter<ProductAttrs> {
  const query: QueryFilter<ProductAttrs> = {};

  if (filters.isActive !== undefined) {
    query.isActive = filters.isActive;
  }
  if (filters.categoryIds?.length) {
    query.categoryId = { $in: filters.categoryIds };
  }
  if (filters.brandId) {
    query.brandId = filters.brandId;
  }
  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    query.price = {};
    if (filters.minPrice !== undefined) query.price.$gte = filters.minPrice;
    if (filters.maxPrice !== undefined) query.price.$lte = filters.maxPrice;
  }
  if (filters.audience) {
    query["attributes.audience"] = filters.audience;
  }
  if (filters.featured) {
    query.isFeatured = true;
  }
  if (filters.promotional) {
    query.promotionalPrice = { $ne: null };
  }
  if (filters.q) {
    query.$text = { $search: filters.q };
  }

  return query;
}

function buildSort(sort: ProductListOptions["sort"], hasTextSearch: boolean): Record<string, SortOrder | { $meta: "textScore" }> {
  if (sort === "relevance" && hasTextSearch) {
    return { score: { $meta: "textScore" } };
  }
  switch (sort) {
    case "priceAsc":
      return { price: 1 };
    case "priceDesc":
      return { price: -1 };
    case "bestSellers":
      return { isBestSeller: -1, createdAt: -1 };
    case "newest":
      return { createdAt: -1 };
    default:
      return { isFeatured: -1, createdAt: -1 };
  }
}

async function list(options: ProductListOptions): Promise<{ items: ProductDocument[]; total: number }> {
  const query = buildFilterQuery(options);
  const sort = buildSort(options.sort, Boolean(options.q));
  const skip = (options.page - 1) * options.limit;

  const projection = options.q ? { score: { $meta: "textScore" } } : undefined;

  const [items, total] = await Promise.all([
    ProductModel.find(query, projection)
      .sort(sort)
      .skip(skip)
      .limit(options.limit)
      .populate("brandId", "name slug")
      .populate("categoryId", "name slug")
      .exec(),
    ProductModel.countDocuments(query).exec(),
  ]);

  return { items, total };
}

function findBySlug(slug: string, isActive = true): Promise<ProductDocument | null> {
  const query: QueryFilter<ProductAttrs> = isActive ? { slug, isActive: true } : { slug };
  return ProductModel.findOne(query).populate("brandId", "name slug").populate("categoryId", "name slug").exec();
}

function findById(id: string): Promise<ProductDocument | null> {
  return ProductModel.findById(id).populate("brandId", "name slug").populate("categoryId", "name slug").exec();
}

function findBySkuAnyStatus(sku: string): Promise<ProductDocument | null> {
  return ProductModel.findOne({ sku }).exec();
}

function findBySlugAnyStatus(slug: string): Promise<ProductDocument | null> {
  return ProductModel.findOne({ slug }).exec();
}

function findRelated(categoryId: string, excludeId: string, limit = 8): Promise<ProductDocument[]> {
  return ProductModel.find({ categoryId, isActive: true, _id: { $ne: excludeId } })
    .sort({ isFeatured: -1, createdAt: -1 })
    .limit(limit)
    .populate("brandId", "name slug")
    .populate("categoryId", "name slug")
    .exec();
}

async function create(input: Record<string, unknown>): Promise<ProductDocument> {
  const created = await new ProductModel(input).save();
  await created.populate([
    { path: "brandId", select: "name slug" },
    { path: "categoryId", select: "name slug" },
  ]);
  return created;
}

function update(id: string, input: Record<string, unknown>): Promise<ProductDocument | null> {
  return ProductModel.findByIdAndUpdate(id, { $set: input }, { returnDocument: "after" })
    .populate("brandId", "name slug")
    .populate("categoryId", "name slug")
    .exec();
}

export const productRepository = {
  list,
  findBySlug,
  findById,
  findBySkuAnyStatus,
  findBySlugAnyStatus,
  findRelated,
  create,
  update,
};

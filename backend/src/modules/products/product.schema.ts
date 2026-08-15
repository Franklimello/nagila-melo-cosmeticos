import { z } from "zod";

const objectIdSchema = z.string().regex(/^[a-f\d]{24}$/i, "Invalid id");

const imageSchema = z.object({
  fileId: z.string().min(1),
  url: z.string().url(),
  alt: z.string().max(200).optional(),
  order: z.number().int().min(0).optional(),
});

const dimensionsSchema = z.object({
  height: z.number().positive().optional(),
  width: z.number().positive().optional(),
  length: z.number().positive().optional(),
});

// Prices are integer cents (docs/DEVELOPMENT-RULES.md §16) — the admin UI
// converts BRL to cents before submitting; the backend never re-derives it.
export const createProductSchema = z
  .object({
    name: z.string().trim().min(2).max(200),
    slug: z.string().trim().min(2).max(220).optional(),
    sku: z.string().trim().min(1).max(60),
    barcode: z.string().trim().max(60).optional(),
    brandId: objectIdSchema.optional(),
    categoryId: objectIdSchema.optional(),
    shortDescription: z.string().trim().max(300).optional(),
    description: z.string().trim().max(10000).optional(),
    price: z.number().int().positive(),
    promotionalPrice: z.number().int().positive().optional(),
    cost: z.number().int().nonnegative().optional(),
    // No .default() here — Mongoose already defaults stock/minStock to 0
    // (see product.model.ts); keeping them optional avoids two sources of truth.
    stock: z.number().int().nonnegative().optional(),
    minStock: z.number().int().nonnegative().optional(),
    weight: z.number().positive().optional(),
    dimensions: dimensionsSchema.optional(),
    images: z.array(imageSchema).optional(),
    attributes: z.record(z.string(), z.string()).optional(),
    tags: z.array(z.string().trim().min(1).max(40)).optional(),
    isActive: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
    isBestSeller: z.boolean().optional(),
    seo: z
      .object({
        metaTitle: z.string().trim().max(70).optional(),
        metaDescription: z.string().trim().max(160).optional(),
      })
      .optional(),
  })
  .refine((data) => !data.promotionalPrice || data.promotionalPrice < data.price, {
    message: "promotionalPrice must be lower than price",
    path: ["promotionalPrice"],
  });

export const updateProductSchema = z
  .object({
    name: z.string().trim().min(2).max(200).optional(),
    slug: z.string().trim().min(2).max(220).optional(),
    sku: z.string().trim().min(1).max(60).optional(),
    barcode: z.string().trim().max(60).optional(),
    brandId: objectIdSchema.optional(),
    categoryId: objectIdSchema.optional(),
    shortDescription: z.string().trim().max(300).optional(),
    description: z.string().trim().max(10000).optional(),
    price: z.number().int().positive().optional(),
    promotionalPrice: z.number().int().positive().nullable().optional(),
    cost: z.number().int().nonnegative().optional(),
    stock: z.number().int().nonnegative().optional(),
    minStock: z.number().int().nonnegative().optional(),
    weight: z.number().positive().optional(),
    dimensions: dimensionsSchema.optional(),
    images: z.array(imageSchema).optional(),
    attributes: z.record(z.string(), z.string()).optional(),
    tags: z.array(z.string().trim().min(1).max(40)).optional(),
    isActive: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
    isBestSeller: z.boolean().optional(),
    seo: z
      .object({
        metaTitle: z.string().trim().max(70).optional(),
        metaDescription: z.string().trim().max(160).optional(),
      })
      .optional(),
  })
  .refine(
    (data) =>
      !data.promotionalPrice || !data.price || data.promotionalPrice < data.price,
    { message: "promotionalPrice must be lower than price", path: ["promotionalPrice"] },
  );

export const listProductsQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(60).default(20),
  category: z.string().trim().optional(),
  brand: z.string().trim().optional(),
  minPrice: z.coerce.number().int().nonnegative().optional(),
  maxPrice: z.coerce.number().int().nonnegative().optional(),
  audience: z.string().trim().optional(),
  featured: z.coerce.boolean().optional(),
  promotional: z.coerce.boolean().optional(),
  q: z.string().trim().min(1).max(120).optional(),
  sort: z.enum(["relevance", "priceAsc", "priceDesc", "newest", "bestSellers"]).default("relevance"),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ListProductsQuery = z.infer<typeof listProductsQuerySchema>;

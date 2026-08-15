export interface ProductImageDTO {
  fileId: string;
  url: string;
  alt: string;
  order: number;
}

export interface ProductDimensionsDTO {
  height: number | null;
  width: number | null;
  length: number | null;
}

// Public-facing shape. Never includes `cost` (internal only — see docs/PROJECT-BRIEF.md §6).
export interface ProductDTO {
  id: string;
  name: string;
  slug: string;
  sku: string;
  barcode: string | null;
  brand: { id: string; name: string; slug: string } | null;
  category: { id: string; name: string; slug: string } | null;
  shortDescription: string | null;
  description: string | null;
  price: number;
  promotionalPrice: number | null;
  stock: number;
  weight: number | null;
  dimensions: ProductDimensionsDTO;
  images: ProductImageDTO[];
  attributes: Record<string, string>;
  tags: string[];
  isActive: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
  seo: {
    metaTitle: string | null;
    metaDescription: string | null;
  };
  createdAt: string;
  updatedAt: string;
}

// Admin-only shape — adds cost and raw brand/category ids for editing.
export interface ProductAdminDTO extends ProductDTO {
  cost: number | null;
  minStock: number;
  brandId: string | null;
  categoryId: string | null;
}

export interface PaginatedResult<T> {
  items: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export type ProductSort = "relevance" | "priceAsc" | "priceDesc" | "newest" | "bestSellers";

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

// Public-facing shape — never includes `cost`.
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

export interface ProductAdminDTO extends ProductDTO {
  cost: number | null;
  minStock: number;
  brandId: string | null;
  categoryId: string | null;
}

export interface PaginatedResult<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export type ProductSort = "relevance" | "priceAsc" | "priceDesc" | "newest" | "bestSellers";

export interface ProductListParams {
  page?: number;
  limit?: number;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  audience?: string;
  featured?: boolean;
  promotional?: boolean;
  q?: string;
  sort?: ProductSort;
}

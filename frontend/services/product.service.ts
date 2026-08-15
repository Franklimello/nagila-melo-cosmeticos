import { api } from "@/lib/api";
import type {
  PaginatedResult,
  ProductAdminDTO,
  ProductDTO,
  ProductListParams,
} from "@/types/product";

export interface ProductInput {
  name: string;
  slug?: string;
  sku: string;
  barcode?: string;
  brandId?: string;
  categoryId?: string;
  shortDescription?: string;
  description?: string;
  price: number;
  promotionalPrice?: number | null;
  cost?: number;
  stock?: number;
  minStock?: number;
  weight?: number;
  dimensions?: { height?: number; width?: number; length?: number };
  images?: { fileId: string; url: string; alt?: string; order?: number }[];
  attributes?: Record<string, string>;
  tags?: string[];
  isActive?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  seo?: { metaTitle?: string; metaDescription?: string };
}

async function list(params: ProductListParams): Promise<PaginatedResult<ProductDTO>> {
  const response = await api.get<PaginatedResult<ProductDTO>>("/products", { params });
  return response.data;
}

async function getBySlug(slug: string): Promise<{ product: ProductDTO; related: ProductDTO[] }> {
  const response = await api.get<{ data: ProductDTO; related: ProductDTO[] }>(`/products/${slug}`);
  return { product: response.data.data, related: response.data.related };
}

async function listAdmin(
  params: Partial<ProductListParams>,
): Promise<PaginatedResult<ProductAdminDTO>> {
  const response = await api.get<PaginatedResult<ProductAdminDTO>>("/admin/products", { params });
  return response.data;
}

async function getAdmin(id: string): Promise<ProductAdminDTO> {
  const response = await api.get<{ data: ProductAdminDTO }>(`/admin/products/${id}`);
  return response.data.data;
}

async function create(input: ProductInput): Promise<ProductAdminDTO> {
  const response = await api.post<{ data: ProductAdminDTO }>("/admin/products", input);
  return response.data.data;
}

async function update(id: string, input: Partial<ProductInput>): Promise<ProductAdminDTO> {
  const response = await api.patch<{ data: ProductAdminDTO }>(`/admin/products/${id}`, input);
  return response.data.data;
}

export const productService = { list, getBySlug, listAdmin, getAdmin, create, update };

import { api } from "@/lib/api";
import type { CategoryDTO, CategoryTreeNode } from "@/types/category";

export interface CategoryInput {
  name: string;
  slug?: string;
  description?: string;
  imageUrl?: string;
  parentId?: string | null;
  isActive?: boolean;
}

async function getTree(): Promise<CategoryTreeNode[]> {
  const response = await api.get<{ data: CategoryTreeNode[] }>("/categories");
  return response.data.data;
}

async function getBySlug(slug: string): Promise<CategoryDTO> {
  const response = await api.get<{ data: CategoryDTO }>(`/categories/${slug}`);
  return response.data.data;
}

async function listAdmin(): Promise<CategoryDTO[]> {
  const response = await api.get<{ data: CategoryDTO[] }>("/admin/categories");
  return response.data.data;
}

async function getAdmin(id: string): Promise<CategoryDTO> {
  const response = await api.get<{ data: CategoryDTO }>(`/admin/categories/${id}`);
  return response.data.data;
}

async function create(input: CategoryInput): Promise<CategoryDTO> {
  const response = await api.post<{ data: CategoryDTO }>("/admin/categories", input);
  return response.data.data;
}

async function update(id: string, input: Partial<CategoryInput>): Promise<CategoryDTO> {
  const response = await api.patch<{ data: CategoryDTO }>(`/admin/categories/${id}`, input);
  return response.data.data;
}

export const categoryService = { getTree, getBySlug, listAdmin, getAdmin, create, update };

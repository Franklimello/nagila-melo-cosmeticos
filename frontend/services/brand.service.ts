import { api } from "@/lib/api";
import type { BrandDTO } from "@/types/brand";

export interface BrandInput {
  name: string;
  slug?: string;
  description?: string;
  logoUrl?: string;
  isActive?: boolean;
}

async function list(): Promise<BrandDTO[]> {
  const response = await api.get<{ data: BrandDTO[] }>("/brands");
  return response.data.data;
}

async function listAdmin(): Promise<BrandDTO[]> {
  const response = await api.get<{ data: BrandDTO[] }>("/admin/brands");
  return response.data.data;
}

async function getAdmin(id: string): Promise<BrandDTO> {
  const response = await api.get<{ data: BrandDTO }>(`/admin/brands/${id}`);
  return response.data.data;
}

async function create(input: BrandInput): Promise<BrandDTO> {
  const response = await api.post<{ data: BrandDTO }>("/admin/brands", input);
  return response.data.data;
}

async function update(id: string, input: Partial<BrandInput>): Promise<BrandDTO> {
  const response = await api.patch<{ data: BrandDTO }>(`/admin/brands/${id}`, input);
  return response.data.data;
}

export const brandService = { list, listAdmin, getAdmin, create, update };

import { api } from "@/lib/api";
import type { AddressDTO } from "@/types/address";

export interface AddressInput {
  zipCode: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  isDefault?: boolean;
}

async function list(): Promise<AddressDTO[]> {
  const response = await api.get<{ data: AddressDTO[] }>("/addresses");
  return response.data.data;
}

async function create(input: AddressInput): Promise<AddressDTO> {
  const response = await api.post<{ data: AddressDTO }>("/addresses", input);
  return response.data.data;
}

async function update(id: string, input: Partial<AddressInput>): Promise<AddressDTO> {
  const response = await api.patch<{ data: AddressDTO }>(`/addresses/${id}`, input);
  return response.data.data;
}

async function remove(id: string): Promise<void> {
  await api.delete(`/addresses/${id}`);
}

export const addressService = { list, create, update, remove };

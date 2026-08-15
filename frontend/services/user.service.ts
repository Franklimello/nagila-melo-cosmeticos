import { api } from "@/lib/api";
import type { UserDTO } from "@/types/user";

export interface UpdateProfileInput {
  name?: string;
  phone?: string;
  cpf?: string;
}

async function getMe(): Promise<UserDTO> {
  const response = await api.get<{ data: UserDTO }>("/auth/me");
  return response.data.data;
}

async function updateMe(input: UpdateProfileInput): Promise<UserDTO> {
  const cleaned = Object.fromEntries(
    Object.entries(input).filter(([, value]) => value !== undefined && value !== ""),
  );
  const response = await api.patch<{ data: UserDTO }>("/users/me", cleaned);
  return response.data.data;
}

export const userService = { getMe, updateMe };

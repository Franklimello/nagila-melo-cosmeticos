export type UserRole = "CUSTOMER" | "ADMIN";
export type UserStatus = "ACTIVE" | "BLOCKED";

export interface UserDTO {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  phone: string | null;
  cpf: string | null;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}

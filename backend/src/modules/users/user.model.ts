import { Schema, model, type HydratedDocument } from "mongoose";

import { USER_ROLES, USER_STATUSES, type UserRole, type UserStatus } from "@/modules/users/user.types";

export interface UserAttrs {
  firebaseUid: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  phone: string | null;
  cpf: string | null;
  role: UserRole;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<UserAttrs>(
  {
    firebaseUid: { type: String, required: true, unique: true },
    email: { type: String, required: true, index: true },
    name: { type: String, required: true },
    avatarUrl: { type: String, default: null },
    phone: { type: String, default: null },
    cpf: { type: String, default: null },
    role: { type: String, enum: USER_ROLES, default: "CUSTOMER", required: true },
    status: { type: String, enum: USER_STATUSES, default: "ACTIVE", required: true },
  },
  { timestamps: true },
);

export type UserDocument = HydratedDocument<UserAttrs>;

export const UserModel = model<UserAttrs>("User", userSchema, "users");

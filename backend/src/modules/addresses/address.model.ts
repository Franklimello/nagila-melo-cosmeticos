import { Schema, model, type HydratedDocument, type Types } from "mongoose";

export interface AddressAttrs {
  userId: Types.ObjectId;
  zipCode: string;
  street: string;
  number: string;
  complement: string | null;
  neighborhood: string;
  city: string;
  state: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const addressSchema = new Schema<AddressAttrs>(
  {
    userId: { type: Schema.Types.ObjectId, required: true, ref: "User", index: true },
    zipCode: { type: String, required: true },
    street: { type: String, required: true },
    number: { type: String, required: true },
    complement: { type: String, default: null },
    neighborhood: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    isDefault: { type: Boolean, required: true, default: false },
  },
  { timestamps: true },
);

export type AddressDocument = HydratedDocument<AddressAttrs>;

export const AddressModel = model<AddressAttrs>("Address", addressSchema, "addresses");

import { Schema, model, type HydratedDocument } from "mongoose";

export interface BrandAttrs {
  name: string;
  slug: string;
  description: string | null;
  logoUrl: string | null;
  isActive: boolean;
  seo: {
    metaTitle: string | null;
    metaDescription: string | null;
  };
  createdAt: Date;
  updatedAt: Date;
}

const brandSchema = new Schema<BrandAttrs>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, default: null },
    logoUrl: { type: String, default: null },
    isActive: { type: Boolean, required: true, default: true, index: true },
    seo: {
      metaTitle: { type: String, default: null },
      metaDescription: { type: String, default: null },
    },
  },
  { timestamps: true },
);

export type BrandDocument = HydratedDocument<BrandAttrs>;

export const BrandModel = model<BrandAttrs>("Brand", brandSchema, "brands");

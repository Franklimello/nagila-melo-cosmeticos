import { Schema, model, type HydratedDocument, type Types } from "mongoose";

export interface CategoryAttrs {
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  parentId: Types.ObjectId | null;
  isActive: boolean;
  seo: {
    metaTitle: string | null;
    metaDescription: string | null;
  };
  createdAt: Date;
  updatedAt: Date;
}

const categorySchema = new Schema<CategoryAttrs>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, default: null },
    imageUrl: { type: String, default: null },
    parentId: { type: Schema.Types.ObjectId, ref: "Category", default: null, index: true },
    isActive: { type: Boolean, required: true, default: true, index: true },
    seo: {
      metaTitle: { type: String, default: null },
      metaDescription: { type: String, default: null },
    },
  },
  { timestamps: true },
);

export type CategoryDocument = HydratedDocument<CategoryAttrs>;

export const CategoryModel = model<CategoryAttrs>("Category", categorySchema, "categories");

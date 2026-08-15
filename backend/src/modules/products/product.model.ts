import { Schema, model, type HydratedDocument, type Types } from "mongoose";

export interface ProductImageAttrs {
  fileId: string;
  url: string;
  alt: string;
  order: number;
}

export interface ProductAttrs {
  name: string;
  slug: string;
  sku: string;
  barcode: string | null;
  brandId: Types.ObjectId | null;
  categoryId: Types.ObjectId | null;
  shortDescription: string | null;
  description: string | null;
  // All money fields are integer cents (docs/DEVELOPMENT-RULES.md §16).
  price: number;
  promotionalPrice: number | null;
  cost: number | null;
  stock: number;
  minStock: number;
  weight: number | null;
  dimensions: {
    height: number | null;
    width: number | null;
    length: number | null;
  };
  images: ProductImageAttrs[];
  attributes: Map<string, string>;
  tags: string[];
  isActive: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
  seo: {
    metaTitle: string | null;
    metaDescription: string | null;
  };
  createdAt: Date;
  updatedAt: Date;
}

const productImageSchema = new Schema<ProductImageAttrs>(
  {
    fileId: { type: String, required: true },
    url: { type: String, required: true },
    alt: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { _id: false },
);

const productSchema = new Schema<ProductAttrs>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    sku: { type: String, required: true, unique: true },
    barcode: { type: String, default: null },
    brandId: { type: Schema.Types.ObjectId, ref: "Brand", default: null, index: true },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", default: null, index: true },
    shortDescription: { type: String, default: null },
    description: { type: String, default: null },
    price: { type: Number, required: true, min: 0 },
    promotionalPrice: { type: Number, default: null, min: 0 },
    cost: { type: Number, default: null, min: 0 },
    stock: { type: Number, required: true, default: 0, min: 0 },
    minStock: { type: Number, required: true, default: 0, min: 0 },
    weight: { type: Number, default: null, min: 0 },
    dimensions: {
      height: { type: Number, default: null, min: 0 },
      width: { type: Number, default: null, min: 0 },
      length: { type: Number, default: null, min: 0 },
    },
    images: { type: [productImageSchema], default: [] },
    attributes: { type: Map, of: String, default: {} },
    tags: { type: [String], default: [], index: true },
    isActive: { type: Boolean, required: true, default: true, index: true },
    isFeatured: { type: Boolean, required: true, default: false, index: true },
    isBestSeller: { type: Boolean, required: true, default: false, index: true },
    seo: {
      metaTitle: { type: String, default: null },
      metaDescription: { type: String, default: null },
    },
  },
  { timestamps: true },
);

productSchema.index(
  { name: "text", tags: "text", sku: "text", shortDescription: "text" },
  { weights: { name: 10, sku: 8, tags: 5, shortDescription: 2 }, name: "product_search" },
);

export type ProductDocument = HydratedDocument<ProductAttrs>;

export const ProductModel = model<ProductAttrs>("Product", productSchema, "products");

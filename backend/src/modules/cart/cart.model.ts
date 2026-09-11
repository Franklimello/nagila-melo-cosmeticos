import { Schema, model, type HydratedDocument, type Types } from "mongoose";

export interface CartItemAttrs {
  productId: Types.ObjectId;
  quantity: number;
}

export interface CartAttrs {
  userId: Types.ObjectId;
  items: CartItemAttrs[];
  createdAt: Date;
  updatedAt: Date;
}

const cartItemSchema = new Schema<CartItemAttrs>(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false },
);

const cartSchema = new Schema<CartAttrs>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true, index: true },
    items: { type: [cartItemSchema], default: [] },
  },
  { timestamps: true },
);

export type CartDocument = HydratedDocument<CartAttrs>;

export const CartModel = model<CartAttrs>("Cart", cartSchema, "carts");

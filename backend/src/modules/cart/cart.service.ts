import { Types } from "mongoose";

import { CartModel } from "@/modules/cart/cart.model";
import type { AddItemInput, SyncCartInput } from "@/modules/cart/cart.schema";
import type { CartDTO, CartItemCalculated } from "@/modules/cart/cart.types";
import { ProductModel, type ProductDocument } from "@/modules/products/product.model";
import { AppError } from "@/shared/errors";

class CartService {
  async getCart(userId: string | Types.ObjectId): Promise<CartDTO> {
    const userObjectId = typeof userId === "string" ? new Types.ObjectId(userId) : userId;
    const cart = await CartModel.findOne({ userId: userObjectId });

    if (!cart || cart.items.length === 0) {
      return {
        items: [],
        itemCount: 0,
        subtotal: 0,
        hasUnavailableItems: false,
      };
    }

    const productIds = cart.items.map((item) => item.productId);
    const products = await ProductModel.find({ _id: { $in: productIds } });
    const productMap = new Map<string, ProductDocument>();
    for (const prod of products) {
      productMap.set(prod._id.toString(), prod);
    }

    let totalItemCount = 0;
    let totalSubtotal = 0;
    let hasUnavailableItems = false;
    const calculatedItems: CartItemCalculated[] = [];

    for (const item of cart.items) {
      const prodIdStr = item.productId.toString();
      const product = productMap.get(prodIdStr);

      if (!product || !product.isActive) {
        hasUnavailableItems = true;
        calculatedItems.push({
          productId: prodIdStr,
          name: product?.name ?? "Produto indisponível",
          slug: product?.slug ?? "",
          sku: product?.sku ?? "",
          price: product?.price ?? 0,
          promotionalPrice: null,
          effectivePrice: 0,
          quantity: item.quantity,
          stock: product?.stock ?? 0,
          isAvailable: false,
          subtotal: 0,
          image: product?.images?.[0] ? { url: product.images[0].url, alt: product.images[0].alt } : null,
        });
        continue;
      }

      const hasPromo =
        product.promotionalPrice !== null &&
        product.promotionalPrice !== undefined &&
        product.promotionalPrice < product.price;
      const effectivePrice = hasPromo ? (product.promotionalPrice as number) : product.price;

      const isAvailable = product.stock >= item.quantity;
      if (!isAvailable) {
        hasUnavailableItems = true;
      }

      const itemSubtotal = effectivePrice * item.quantity;

      if (isAvailable) {
        totalItemCount += item.quantity;
        totalSubtotal += itemSubtotal;
      }

      calculatedItems.push({
        productId: prodIdStr,
        name: product.name,
        slug: product.slug,
        sku: product.sku,
        price: product.price,
        promotionalPrice: hasPromo ? (product.promotionalPrice as number) : null,
        effectivePrice,
        quantity: item.quantity,
        stock: product.stock,
        isAvailable,
        subtotal: itemSubtotal,
        image: product.images?.[0] ? { url: product.images[0].url, alt: product.images[0].alt } : null,
      });
    }

    return {
      items: calculatedItems,
      itemCount: totalItemCount,
      subtotal: totalSubtotal,
      hasUnavailableItems,
    };
  }

  async addItem(userId: string | Types.ObjectId, input: AddItemInput): Promise<CartDTO> {
    const userObjectId = typeof userId === "string" ? new Types.ObjectId(userId) : userId;
    const productObjectId = new Types.ObjectId(input.productId);

    const product = await ProductModel.findById(productObjectId);
    if (!product || !product.isActive) {
      throw new AppError("PRODUCT_NOT_FOUND", "Produto não encontrado ou indisponível.", 404);
    }

    let cart = await CartModel.findOne({ userId: userObjectId });
    if (!cart) {
      cart = new CartModel({ userId: userObjectId, items: [] });
    }

    const existingItemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === input.productId,
    );

    const existingItem = existingItemIndex >= 0 ? cart.items[existingItemIndex] : undefined;
    const currentQuantity = existingItem ? existingItem.quantity : 0;
    const newQuantity = currentQuantity + input.quantity;

    if (newQuantity > product.stock) {
      throw new AppError(
        "INSUFFICIENT_STOCK",
        `Estoque insuficiente. Quantidade disponível: ${product.stock}.`,
        400,
        { availableStock: product.stock },
      );
    }

    if (existingItem) {
      existingItem.quantity = newQuantity;
    } else {
      cart.items.push({ productId: productObjectId, quantity: input.quantity });
    }

    await cart.save();
    return this.getCart(userObjectId);
  }

  async updateItemQuantity(
    userId: string | Types.ObjectId,
    productId: string,
    quantity: number,
  ): Promise<CartDTO> {
    const userObjectId = typeof userId === "string" ? new Types.ObjectId(userId) : userId;
    const cart = await CartModel.findOne({ userId: userObjectId });

    if (!cart) {
      throw new AppError("CART_NOT_FOUND", "Carrinho não encontrado.", 404);
    }

    if (quantity <= 0) {
      return this.removeItem(userObjectId, productId);
    }

    const productObjectId = new Types.ObjectId(productId);
    const product = await ProductModel.findById(productObjectId);
    if (!product || !product.isActive) {
      throw new AppError("PRODUCT_NOT_FOUND", "Produto indisponível.", 404);
    }

    if (quantity > product.stock) {
      throw new AppError(
        "INSUFFICIENT_STOCK",
        `Estoque insuficiente. Quantidade disponível: ${product.stock}.`,
        400,
        { availableStock: product.stock },
      );
    }

    const itemIndex = cart.items.findIndex((item) => item.productId.toString() === productId);
    const targetItem = cart.items[itemIndex];
    if (!targetItem) {
      throw new AppError("ITEM_NOT_FOUND", "Item não encontrado no carrinho.", 404);
    }

    targetItem.quantity = quantity;
    await cart.save();

    return this.getCart(userObjectId);
  }

  async removeItem(userId: string | Types.ObjectId, productId: string): Promise<CartDTO> {
    const userObjectId = typeof userId === "string" ? new Types.ObjectId(userId) : userId;
    const cart = await CartModel.findOne({ userId: userObjectId });

    if (!cart) {
      return {
        items: [],
        itemCount: 0,
        subtotal: 0,
        hasUnavailableItems: false,
      };
    }

    const itemIndex = cart.items.findIndex((item) => item.productId.toString() === productId);
    if (itemIndex >= 0) {
      cart.items.splice(itemIndex, 1);
      await cart.save();
    }

    return this.getCart(userObjectId);
  }

  async clearCart(userId: string | Types.ObjectId): Promise<CartDTO> {
    const userObjectId = typeof userId === "string" ? new Types.ObjectId(userId) : userId;
    const cart = await CartModel.findOne({ userId: userObjectId });

    if (cart) {
      cart.items.splice(0, cart.items.length);
      await cart.save();
    }

    return {
      items: [],
      itemCount: 0,
      subtotal: 0,
      hasUnavailableItems: false,
    };
  }

  async syncCart(userId: string | Types.ObjectId, input: SyncCartInput): Promise<CartDTO> {
    const userObjectId = typeof userId === "string" ? new Types.ObjectId(userId) : userId;

    let cart = await CartModel.findOne({ userId: userObjectId });
    if (!cart) {
      cart = new CartModel({ userId: userObjectId, items: [] });
    }

    if (input.items.length === 0) {
      return this.getCart(userObjectId);
    }

    const productIds = input.items.map((i) => new Types.ObjectId(i.productId));
    const products = await ProductModel.find({ _id: { $in: productIds }, isActive: true });
    const productMap = new Map<string, ProductDocument>();
    for (const prod of products) {
      productMap.set(prod._id.toString(), prod);
    }

    for (const guestItem of input.items) {
      const product = productMap.get(guestItem.productId);
      if (!product || product.stock <= 0) {
        continue;
      }

      const existingIndex = cart.items.findIndex(
        (i) => i.productId.toString() === guestItem.productId,
      );

      const existingCartItem = existingIndex >= 0 ? cart.items[existingIndex] : undefined;

      if (existingCartItem) {
        const combined = existingCartItem.quantity + guestItem.quantity;
        existingCartItem.quantity = Math.min(combined, product.stock);
      } else {
        const qty = Math.min(guestItem.quantity, product.stock);
        if (qty > 0) {
          cart.items.push({
            productId: product._id,
            quantity: qty,
          });
        }
      }
    }

    await cart.save();
    return this.getCart(userObjectId);
  }
}

export const cartService = new CartService();

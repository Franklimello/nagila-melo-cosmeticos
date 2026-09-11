import type { Request, Response } from "express";

import { addItemSchema, syncCartSchema, updateItemSchema } from "@/modules/cart/cart.schema";
import { cartService } from "@/modules/cart/cart.service";

export async function getMyCart(req: Request, res: Response) {
  const cart = await cartService.getCart(req.user!._id);
  res.status(200).json({ data: cart });
}

export async function addItemToMyCart(req: Request, res: Response) {
  const input = addItemSchema.parse(req.body);
  const cart = await cartService.addItem(req.user!._id, input);
  res.status(200).json({ data: cart });
}

export async function updateMyCartItem(req: Request, res: Response) {
  const input = updateItemSchema.parse(req.body);
  const cart = await cartService.updateItemQuantity(
    req.user!._id,
    req.params.productId as string,
    input.quantity,
  );
  res.status(200).json({ data: cart });
}

export async function removeMyCartItem(req: Request, res: Response) {
  const cart = await cartService.removeItem(req.user!._id, req.params.productId as string);
  res.status(200).json({ data: cart });
}

export async function clearMyCart(req: Request, res: Response) {
  const cart = await cartService.clearCart(req.user!._id);
  res.status(200).json({ data: cart });
}

export async function syncMyCart(req: Request, res: Response) {
  const input = syncCartSchema.parse(req.body);
  const cart = await cartService.syncCart(req.user!._id, input);
  res.status(200).json({ data: cart });
}

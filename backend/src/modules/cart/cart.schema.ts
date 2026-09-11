import { z } from "zod";

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const addItemSchema = z.object({
  productId: z.string().regex(objectIdRegex, "ID de produto inválido"),
  quantity: z.number().int().min(1, "Quantidade deve ser pelo menos 1"),
});

export const updateItemSchema = z.object({
  quantity: z.number().int().min(0, "Quantidade não pode ser negativa"),
});

export const syncCartSchema = z.object({
  items: z.array(
    z.object({
      productId: z.string().regex(objectIdRegex, "ID de produto inválido"),
      quantity: z.number().int().min(1, "Quantidade deve ser pelo menos 1"),
    }),
  ).max(100, "Carrinho não pode ter mais de 100 itens distintos"),
});

export type AddItemInput = z.infer<typeof addItemSchema>;
export type UpdateItemInput = z.infer<typeof updateItemSchema>;
export type SyncCartInput = z.infer<typeof syncCartSchema>;

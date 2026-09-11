import { z } from "zod";

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const checkoutSummarySchema = z.object({
  addressId: z.string().regex(objectIdRegex, "ID de endereço inválido").optional(),
  zipCode: z
    .string()
    .trim()
    .transform((val) => val.replace(/\D/g, ""))
    .refine((val) => val.length === 8, "CEP deve conter 8 dígitos")
    .optional(),
  shippingOptionId: z.string().trim().min(1).optional(),
  items: z
    .array(
      z.object({
        productId: z.string().regex(objectIdRegex, "ID de produto inválido"),
        quantity: z.number().int().min(1, "Quantidade deve ser maior que zero"),
      }),
    )
    .optional(),
});

export type CheckoutSummaryInput = z.infer<typeof checkoutSummarySchema>;

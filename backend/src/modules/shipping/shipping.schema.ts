import { z } from "zod";

export const calculateShippingSchema = z.object({
  zipCode: z
    .string()
    .trim()
    .transform((val) => val.replace(/\D/g, ""))
    .refine((val) => val.length === 8, "CEP deve conter exatamente 8 dígitos"),
  subtotalCents: z.number().int().min(0).optional(),
});

export type CalculateShippingInput = z.infer<typeof calculateShippingSchema>;

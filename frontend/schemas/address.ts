import { z } from "zod";

import { BRAZILIAN_STATES } from "@/types/address";

// Mirrors backend/src/modules/addresses/address.schema.ts for fast UX feedback.
export const addressFormSchema = z.object({
  zipCode: z
    .string()
    .trim()
    .transform((value) => value.replace(/\D/g, ""))
    .refine((value) => value.length === 8, "CEP deve ter 8 dígitos"),
  street: z.string().trim().min(2, "Informe a rua").max(160),
  number: z.string().trim().min(1, "Informe o número").max(20),
  complement: z.string().trim().max(120).optional(),
  neighborhood: z.string().trim().min(2, "Informe o bairro").max(120),
  city: z.string().trim().min(2, "Informe a cidade").max(120),
  state: z.enum(BRAZILIAN_STATES, { message: "Selecione o estado" }),
  isDefault: z.boolean().optional(),
});

export type AddressFormValues = z.infer<typeof addressFormSchema>;

import { z } from "zod";

import { isValidCpf } from "@/shared/cpf";

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(120).optional(),
  phone: z
    .string()
    .trim()
    .transform((value) => value.replace(/\D/g, ""))
    .refine((value) => value.length === 10 || value.length === 11, "Invalid phone number")
    .optional(),
  cpf: z
    .string()
    .trim()
    .transform((value) => value.replace(/\D/g, ""))
    .refine(isValidCpf, "Invalid CPF")
    .optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

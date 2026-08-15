import { z } from "zod";

// Mirrors backend/src/modules/users/user.schema.ts for fast UX feedback.
// The backend re-validates everything — this never substitutes it.
// Empty string means "not filled in yet" (phone/cpf are optional at this stage).
export const profileFormSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome completo").max(120),
  phone: z
    .string()
    .trim()
    .transform((value) => value.replace(/\D/g, ""))
    .refine((value) => value === "" || value.length === 10 || value.length === 11, "Telefone inválido"),
  cpf: z
    .string()
    .trim()
    .transform((value) => value.replace(/\D/g, ""))
    .refine((value) => value === "" || value.length === 11, "CPF inválido"),
});

export type ProfileFormValues = z.infer<typeof profileFormSchema>;

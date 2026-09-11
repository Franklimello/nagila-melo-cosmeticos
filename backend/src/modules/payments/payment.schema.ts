import { z } from "zod";
import { isValidCpf } from "@/shared/cpf";

const customerSchema = z.object({
  name: z.string().trim().min(2, "Nome deve ter pelo menos 2 caracteres."),
  email: z.string().trim().email("E-mail inválido.").toLowerCase(),
  cpf: z
    .string()
    .trim()
    .refine((val) => isValidCpf(val), {
      message: "CPF inválido.",
    }),
  phone: z.string().trim().optional(),
});

const checkoutItemSchema = z.object({
  productId: z.string().trim().min(1, "ID do produto obrigatório."),
  quantity: z.number().int().min(1, "Quantidade mínima é 1."),
});

export const createPixPaymentSchema = z.object({
  addressId: z.string().trim().optional(),
  zipCode: z.string().trim().optional(),
  shippingOptionId: z.string().trim().min(1, "Opção de frete obrigatória."),
  customer: customerSchema,
  items: z.array(checkoutItemSchema).optional(),
  idempotencyKey: z.string().trim().optional(),
});

export const createCardPaymentSchema = z.object({
  addressId: z.string().trim().optional(),
  zipCode: z.string().trim().optional(),
  shippingOptionId: z.string().trim().min(1, "Opção de frete obrigatória."),
  customer: customerSchema,
  items: z.array(checkoutItemSchema).optional(),
  card: z.object({
    number: z
      .string()
      .trim()
      .transform((val) => val.replace(/\D/g, ""))
      .refine((val) => val.length >= 13 && val.length <= 19, {
        message: "Número de cartão inválido.",
      }),
    holderName: z.string().trim().min(2, "Nome no cartão deve ter pelo menos 2 caracteres."),
    expirationMonth: z.number().int().min(1).max(12, "Mês de expiração inválido."),
    expirationYear: z
      .number()
      .int()
      .min(new Date().getFullYear(), "Ano de expiração não pode estar no passado."),
    cvv: z
      .string()
      .trim()
      .transform((val) => val.replace(/\D/g, ""))
      .refine((val) => val.length >= 3 && val.length <= 4, {
        message: "CVV inválido.",
      }),
    installments: z.number().int().min(1).max(12, "Número de parcelas deve ser entre 1 e 12."),
  }),
  idempotencyKey: z.string().trim().optional(),
});

export const paymentIdParamSchema = z.object({
  id: z.string().trim().min(1, "ID do pagamento é obrigatório."),
});

export type CreatePixPaymentBody = z.infer<typeof createPixPaymentSchema>;
export type CreateCardPaymentBody = z.infer<typeof createCardPaymentSchema>;

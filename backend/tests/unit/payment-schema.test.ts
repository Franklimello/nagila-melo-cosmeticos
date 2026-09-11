import { describe, expect, it } from "vitest";
import {
  createCardPaymentSchema,
  createPixPaymentSchema,
} from "@/modules/payments/payment.schema";

describe("payment.schema", () => {
  const validCustomer = {
    name: "Ana Beatriz",
    email: "ana@example.com",
    cpf: "529.982.247-25",
    phone: "11999999999",
  };

  describe("createPixPaymentSchema", () => {
    it("accepts a valid Pix payment payload", () => {
      const payload = {
        shippingOptionId: "sedex",
        customer: validCustomer,
        items: [{ productId: "660000000000000000000001", quantity: 2 }],
        idempotencyKey: "idem-key-123",
      };

      const result = createPixPaymentSchema.safeParse(payload);
      expect(result.success).toBe(true);
    });

    it("rejects an invalid CPF in customer data", () => {
      const payload = {
        shippingOptionId: "pac",
        customer: {
          ...validCustomer,
          cpf: "111.111.111-11", // Inválido
        },
      };

      const result = createPixPaymentSchema.safeParse(payload);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0]?.message).toContain("CPF");
      }
    });

    it("rejects when shippingOptionId is missing", () => {
      const payload = {
        customer: validCustomer,
      };

      const result = createPixPaymentSchema.safeParse(payload);
      expect(result.success).toBe(false);
    });
  });

  describe("createCardPaymentSchema", () => {
    it("accepts a valid credit card payload and normalizes card digits", () => {
      const payload = {
        shippingOptionId: "pac",
        customer: validCustomer,
        card: {
          number: "4111 2222 3333 4444",
          holderName: "ANA B SILVA",
          expirationMonth: 12,
          expirationYear: 2028,
          cvv: "123",
          installments: 3,
        },
      };

      const result = createCardPaymentSchema.safeParse(payload);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.card.number).toBe("4111222233334444");
        expect(result.data.card.cvv).toBe("123");
        expect(result.data.card.installments).toBe(3);
      }
    });

    it("rejects card with invalid expiration month", () => {
      const payload = {
        shippingOptionId: "pac",
        customer: validCustomer,
        card: {
          number: "4111222233334444",
          holderName: "ANA SILVA",
          expirationMonth: 13,
          expirationYear: 2028,
          cvv: "123",
          installments: 1,
        },
      };

      const result = createCardPaymentSchema.safeParse(payload);
      expect(result.success).toBe(false);
    });

    it("rejects installments greater than 12", () => {
      const payload = {
        shippingOptionId: "pac",
        customer: validCustomer,
        card: {
          number: "4111222233334444",
          holderName: "ANA SILVA",
          expirationMonth: 5,
          expirationYear: 2028,
          cvv: "123",
          installments: 24,
        },
      };

      const result = createCardPaymentSchema.safeParse(payload);
      expect(result.success).toBe(false);
    });
  });
});

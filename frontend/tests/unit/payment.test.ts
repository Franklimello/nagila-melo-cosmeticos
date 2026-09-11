import { describe, expect, it, vi } from "vitest";

import { api } from "@/lib/api";
import { paymentService } from "@/services/payment.service";
import type { PaymentDTO } from "@/types/payment";

vi.mock("@/lib/api", () => ({
  api: {
    post: vi.fn(),
    get: vi.fn(),
  },
}));

describe("paymentService", () => {
  const mockPayment: PaymentDTO = {
    id: "pay_123",
    userId: null,
    customerName: "Ana Beatriz",
    customerEmail: "ana@example.com",
    customerCpf: "52998224725",
    amount: 16490,
    method: "PIX",
    status: "PENDING",
    gateway: "default-gateway",
    gatewayPaymentId: "pix_gw_abc",
    pixDetails: {
      qrCode: "data:image/svg+xml;base64,...",
      qrCodeText: "000201...",
      expiresAt: "2026-09-12T00:00:00.000Z",
    },
    statusHistory: [],
    createdAt: "2026-09-11T20:00:00.000Z",
    updatedAt: "2026-09-11T20:00:00.000Z",
  };

  it("calls /payments/pix and returns the created payment", async () => {
    vi.mocked(api.post).mockResolvedValueOnce({
      data: { data: mockPayment },
    });

    const payload = {
      shippingOptionId: "pac",
      customer: {
        name: "Ana Beatriz",
        email: "ana@example.com",
        cpf: "52998224725",
      },
    };

    const res = await paymentService.createPix(payload);

    expect(api.post).toHaveBeenCalledWith("/payments/pix", payload);
    expect(res.id).toBe("pay_123");
    expect(res.method).toBe("PIX");
  });

  it("calls /payments/card and returns the card transaction result", async () => {
    const cardPayment: PaymentDTO = {
      ...mockPayment,
      method: "CREDIT_CARD",
      status: "APPROVED",
      cardDetails: {
        last4: "4444",
        brand: "Visa",
        installments: 2,
      },
    };

    vi.mocked(api.post).mockResolvedValueOnce({
      data: { data: cardPayment },
    });

    const payload = {
      shippingOptionId: "pac",
      customer: {
        name: "Ana Beatriz",
        email: "ana@example.com",
        cpf: "52998224725",
      },
      card: {
        number: "4111222233334444",
        holderName: "ANA BEATRIZ",
        expirationMonth: 10,
        expirationYear: 2028,
        cvv: "123",
        installments: 2,
      },
    };

    const res = await paymentService.createCard(payload);

    expect(api.post).toHaveBeenCalledWith("/payments/card", payload);
    expect(res.status).toBe("APPROVED");
    expect(res.cardDetails?.last4).toBe("4444");
  });

  it("calls /payments/:id and returns the payment status", async () => {
    vi.mocked(api.get).mockResolvedValueOnce({
      data: { data: { ...mockPayment, status: "APPROVED" } },
    });

    const res = await paymentService.getById("pay_123");

    expect(api.get).toHaveBeenCalledWith("/payments/pay_123");
    expect(res.status).toBe("APPROVED");
  });
});

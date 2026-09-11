import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { Types } from "mongoose";

import { clearMemoryDb, connectMemoryDb, disconnectMemoryDb } from "../helpers/memory-db";
import { addressService } from "@/modules/addresses/address.service";
import { cartService } from "@/modules/cart/cart.service";
import { PaymentModel } from "@/modules/payments/payment.model";
import { paymentService } from "@/modules/payments/payment.service";
import { productService } from "@/modules/products/product.service";

beforeAll(() => connectMemoryDb("payment_test"), 60000);
afterEach(clearMemoryDb);
afterAll(disconnectMemoryDb);

const userId = new Types.ObjectId().toString();

const validCustomer = {
  name: "Ana Beatriz",
  email: "ana@example.com",
  cpf: "529.982.247-25",
  phone: "11999999999",
};

describe("paymentService", () => {
  it("creates a Pix payment with backend-verified total and returns QR code data", async () => {
    const product = await productService.create({
      name: "Perfume Amadeirado",
      sku: "SKU-WOOD",
      price: 15000,
      stock: 10,
    });

    const address = await addressService.create(userId, {
      zipCode: "01310100",
      street: "Av Paulista",
      number: "1000",
      neighborhood: "Bela Vista",
      city: "São Paulo",
      state: "SP",
      isDefault: true,
    });

    await cartService.addItem(userId, {
      productId: product._id.toString(),
      quantity: 1,
    });

    const payment = await paymentService.createPixPayment(userId, {
      addressId: address._id.toString(),
      shippingOptionId: "pac", // PAC em SP = 1490 => Total: 15000 + 1490 = 16490
      customer: validCustomer,
    });

    expect(payment.id).toBeDefined();
    expect(payment.method).toBe("PIX");
    expect(payment.status).toBe("PENDING");
    expect(payment.amount).toBe(16490);
    expect(payment.pixDetails?.qrCodeText).toBeDefined();
    expect(payment.pixDetails?.qrCode).toBeDefined();
    expect(payment.statusHistory).toHaveLength(1);

    const stored = await PaymentModel.findById(payment.id);
    expect(stored).toBeDefined();
    expect(stored?.amount).toBe(16490);
  });

  it("creates a credit card payment without storing sensitive data (PCI compliant)", async () => {
    const product = await productService.create({
      name: "Creme Hidratante",
      sku: "SKU-CREAM",
      price: 8000,
      stock: 5,
    });

    const payment = await paymentService.createCardPayment(undefined, {
      zipCode: "01310100",
      shippingOptionId: "sedex",
      items: [{ productId: product._id.toString(), quantity: 1 }],
      customer: validCustomer,
      card: {
        number: "4111222233334444",
        holderName: "ANA BEATRIZ",
        expirationMonth: 10,
        expirationYear: 2029,
        cvv: "123",
        installments: 2,
      },
    });

    expect(payment.method).toBe("CREDIT_CARD");
    expect(payment.status).toBe("APPROVED");
    expect(payment.cardDetails?.last4).toBe("4444");
    expect(payment.cardDetails?.brand).toBe("Visa");
    expect(payment.cardDetails?.installments).toBe(2);

    const doc = await PaymentModel.findById(payment.id).lean();
    expect(doc).toBeDefined();
    // Verifica que CVV e número completo NUNCA são persistidos no banco
    expect((doc as unknown as { card?: { cvv?: string } }).card?.cvv).toBeUndefined();
    expect((doc as unknown as { card?: { number?: string } }).card?.number).toBeUndefined();
  });

  it("enforces idempotency and returns existing payment without double charging", async () => {
    const product = await productService.create({
      name: "Kit Banho",
      sku: "SKU-BATH",
      price: 12000,
      stock: 10,
    });

    const idempotencyKey = "idem-unique-abc-123";

    const payment1 = await paymentService.createPixPayment(undefined, {
      zipCode: "01310100",
      shippingOptionId: "pac",
      items: [{ productId: product._id.toString(), quantity: 1 }],
      customer: validCustomer,
      idempotencyKey,
    });

    const payment2 = await paymentService.createPixPayment(undefined, {
      zipCode: "01310100",
      shippingOptionId: "pac",
      items: [{ productId: product._id.toString(), quantity: 1 }],
      customer: validCustomer,
      idempotencyKey,
    });

    expect(payment1.id).toBe(payment2.id);
    expect(payment1.gatewayPaymentId).toBe(payment2.gatewayPaymentId);

    const count = await PaymentModel.countDocuments({ idempotencyKey });
    expect(count).toBe(1);
  });

  it("processes webhooks to update payment status idempotently", async () => {
    const product = await productService.create({
      name: "Perfume Rosa",
      sku: "SKU-ROSE",
      price: 10000,
      stock: 5,
    });

    const payment = await paymentService.createPixPayment(undefined, {
      zipCode: "01310100",
      shippingOptionId: "pac",
      items: [{ productId: product._id.toString(), quantity: 1 }],
      customer: validCustomer,
    });

    expect(payment.status).toBe("PENDING");

    // Simula evento de webhook recebido do gateway
    const updated = await paymentService.processWebhook(
      {},
      "",
      {
        gatewayPaymentId: payment.gatewayPaymentId,
        status: "APPROVED",
        reason: "Pix liquidado pelo Banco Central",
      },
    );

    expect(updated.status).toBe("APPROVED");
    expect(updated.statusHistory).toHaveLength(2);
    expect(updated.statusHistory[1]?.toStatus).toBe("APPROVED");

    // Repetir o mesmo webhook não deve gerar duplicidade no histórico
    const duplicate = await paymentService.processWebhook(
      {},
      "",
      {
        gatewayPaymentId: payment.gatewayPaymentId,
        status: "APPROVED",
      },
    );

    expect(duplicate.status).toBe("APPROVED");
    expect(duplicate.statusHistory).toHaveLength(2);
  });
});

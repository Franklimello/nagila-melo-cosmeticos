import { randomBytes } from "node:crypto";
import type { CustomerBillingData, PaymentStatus } from "./payment.types";
import type {
  GatewayCardChargeResult,
  GatewayPaymentStatusResult,
  GatewayPixChargeResult,
  GatewayWebhookEventResult,
  PaymentGatewayProvider,
} from "./payment-gateway.interface";

function detectCardBrand(cardNumber: string): string {
  const clean = cardNumber.replace(/\D/g, "");
  if (/^4/.test(clean)) return "Visa";
  if (/^5[1-5]/.test(clean) || /^2[2-7]/.test(clean)) return "Mastercard";
  if (/^3[47]/.test(clean)) return "Amex";
  if (/^(606282|3841)/.test(clean) || /^(4011|4312|4389|4514|4576|5041|5066|5090)/.test(clean)) {
    return "Elo";
  }
  if (/^(60|38)/.test(clean)) return "Hipercard";
  return "Outro";
}

export class DefaultPaymentGatewayProvider implements PaymentGatewayProvider {
  readonly providerName = "default-gateway";

  async createPixCharge(input: {
    amount: number;
    customer: CustomerBillingData;
    referenceId: string;
  }): Promise<GatewayPixChargeResult> {
    const id = `pix_gw_${randomBytes(12).toString("hex")}`;
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000); // 30 minutos

    // Payload padrão de Pix Copia e Cola (EMV QRCPS / BR Code) simulado
    const txId = input.referenceId.slice(-25).toUpperCase();
    const qrCodeText = `00020126580014br.gov.bcb.pix0136${id}520400005303986540${(input.amount / 100).toFixed(2)}5802BR5916NAGILA MELO LOJA6009SAO PAULO62070503***6304${txId.slice(0, 4)}`;

    // Para QR Code visual simples, retornamos um SVG Data URI representativo
    const qrCode = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23f4f4f5"/><text x="50" y="55" font-family="sans-serif" font-size="12" text-anchor="middle" fill="%23431407">PIX QR CODE</text></svg>`;

    return {
      gatewayPaymentId: id,
      qrCode,
      qrCodeText,
      expiresAt,
    };
  }

  async createCardCharge(input: {
    amount: number;
    customer: CustomerBillingData;
    referenceId: string;
    card: {
      number: string;
      holderName: string;
      expirationMonth: number;
      expirationYear: number;
      cvv: string;
      installments: number;
    };
  }): Promise<GatewayCardChargeResult> {
    const cleanNumber = input.card.number.replace(/\D/g, "");
    const last4 = cleanNumber.slice(-4) || "0000";
    const brand = detectCardBrand(cleanNumber);
    const id = `card_gw_${randomBytes(12).toString("hex")}`;

    // Regra de simulação: cartão final 0000 ou 9999 simula recusa por operadora/antifraude
    const isDeclined = last4 === "0000" || last4 === "9999";
    const status: PaymentStatus = isDeclined ? "REJECTED" : "APPROVED";

    return {
      gatewayPaymentId: id,
      status,
      brand,
      last4,
      installments: input.card.installments,
    };
  }

  async getPaymentStatus(_gatewayPaymentId: string): Promise<GatewayPaymentStatusResult> {
    // Por padrão no ambiente de desenvolvimento/sandbox, status padrão é APPROVED
    return {
      status: "APPROVED",
      reason: "Gateway status check",
    };
  }

  verifyWebhookSignature(
    headers: Record<string, string | string[] | undefined>,
    _rawBody: string | Buffer,
  ): boolean {
    const secret = process.env.PAYMENT_WEBHOOK_SECRET;
    if (!secret) {
      // Em dev/test sem secret configurado, aceita webhooks de teste
      return true;
    }

    const signature = headers["x-webhook-signature"] || headers["x-signature"];
    return signature === secret;
  }

  parseWebhookEvent(body: unknown): GatewayWebhookEventResult | null {
    if (!body || typeof body !== "object") return null;

    const data = body as Record<string, unknown>;
    const gatewayPaymentId = (data.paymentId || data.gatewayPaymentId || data.id) as string | undefined;

    if (!gatewayPaymentId) return null;

    let status: PaymentStatus = "APPROVED";
    const rawStatus = String(data.status || data.event || "").toLowerCase();

    if (rawStatus.includes("reject") || rawStatus.includes("decline") || rawStatus.includes("fail")) {
      status = "REJECTED";
    } else if (rawStatus.includes("expire")) {
      status = "EXPIRED";
    } else if (rawStatus.includes("refund")) {
      status = "REFUNDED";
    } else if (rawStatus.includes("approve") || rawStatus.includes("paid") || rawStatus.includes("success")) {
      status = "APPROVED";
    }

    return {
      gatewayPaymentId,
      status,
      reason: typeof data.reason === "string" ? data.reason : undefined,
    };
  }
}

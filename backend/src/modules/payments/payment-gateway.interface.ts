import type { CustomerBillingData, PaymentStatus } from "./payment.types";

export interface GatewayPixChargeResult {
  gatewayPaymentId: string;
  qrCode: string;
  qrCodeText: string;
  expiresAt: Date;
}

export interface GatewayCardChargeResult {
  gatewayPaymentId: string;
  status: PaymentStatus;
  brand: string;
  last4: string;
  installments: number;
}

export interface GatewayPaymentStatusResult {
  status: PaymentStatus;
  reason?: string;
}

export interface GatewayWebhookEventResult {
  gatewayPaymentId: string;
  status: PaymentStatus;
  reason?: string;
}

export interface PaymentGatewayProvider {
  readonly providerName: string;

  createPixCharge(input: {
    amount: number;
    customer: CustomerBillingData;
    referenceId: string;
  }): Promise<GatewayPixChargeResult>;

  createCardCharge(input: {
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
  }): Promise<GatewayCardChargeResult>;

  getPaymentStatus(gatewayPaymentId: string): Promise<GatewayPaymentStatusResult>;

  verifyWebhookSignature(
    headers: Record<string, string | string[] | undefined>,
    rawBody: string | Buffer,
  ): boolean;

  parseWebhookEvent(body: unknown): GatewayWebhookEventResult | null;
}

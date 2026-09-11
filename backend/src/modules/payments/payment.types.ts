export type PaymentMethod = "PIX" | "CREDIT_CARD";

export type PaymentStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "EXPIRED"
  | "REFUNDED";

export interface PixDetails {
  qrCode: string;
  qrCodeText: string;
  expiresAt: Date;
}

export interface CardDetails {
  last4: string;
  brand: string;
  installments: number;
}

export interface StatusHistoryEntry {
  fromStatus: PaymentStatus | null;
  toStatus: PaymentStatus;
  reason?: string;
  timestamp: Date;
}

export interface PaymentDTO {
  id: string;
  userId: string | null;
  customerName: string;
  customerEmail: string;
  customerCpf: string;
  amount: number; // centavos inteiros
  method: PaymentMethod;
  status: PaymentStatus;
  gateway: string;
  gatewayPaymentId: string;
  idempotencyKey?: string;
  pixDetails?: {
    qrCode: string;
    qrCodeText: string;
    expiresAt: string;
  };
  cardDetails?: {
    last4: string;
    brand: string;
    installments: number;
  };
  statusHistory: Array<{
    fromStatus: PaymentStatus | null;
    toStatus: PaymentStatus;
    reason?: string;
    timestamp: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerBillingData {
  name: string;
  email: string;
  cpf: string;
  phone?: string;
}

export interface CreatePixPaymentInput {
  addressId?: string;
  zipCode?: string;
  shippingOptionId: string;
  customer: CustomerBillingData;
  items?: Array<{ productId: string; quantity: number }>;
  idempotencyKey?: string;
}

export interface CreateCardPaymentInput {
  addressId?: string;
  zipCode?: string;
  shippingOptionId: string;
  customer: CustomerBillingData;
  items?: Array<{ productId: string; quantity: number }>;
  card: {
    number: string;
    holderName: string;
    expirationMonth: number;
    expirationYear: number;
    cvv: string;
    installments: number;
  };
  idempotencyKey?: string;
}

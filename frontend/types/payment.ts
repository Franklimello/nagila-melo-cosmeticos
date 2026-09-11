export type PaymentMethod = "PIX" | "CREDIT_CARD";

export type PaymentStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "EXPIRED"
  | "REFUNDED";

export interface PixDetailsDTO {
  qrCode: string;
  qrCodeText: string;
  expiresAt: string;
}

export interface CardDetailsDTO {
  last4: string;
  brand: string;
  installments: number;
}

export interface StatusHistoryEntryDTO {
  fromStatus: PaymentStatus | null;
  toStatus: PaymentStatus;
  reason?: string;
  timestamp: string;
}

export interface PaymentDTO {
  id: string;
  userId: string | null;
  customerName: string;
  customerEmail: string;
  customerCpf: string;
  amount: number; // centavos
  method: PaymentMethod;
  status: PaymentStatus;
  gateway: string;
  gatewayPaymentId: string;
  idempotencyKey?: string;
  pixDetails?: PixDetailsDTO;
  cardDetails?: CardDetailsDTO;
  statusHistory: StatusHistoryEntryDTO[];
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

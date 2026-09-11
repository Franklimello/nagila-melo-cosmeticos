import type { AddressDTO } from "@/types/address";
import type { ShippingOption } from "@/types/shipping";

export interface CheckoutItemDTO {
  productId: string;
  name: string;
  slug: string;
  sku: string;
  price: number;
  promotionalPrice: number | null;
  effectivePrice: number;
  quantity: number;
  stock: number;
  isAvailable: boolean;
  subtotal: number;
  image: {
    url: string;
    alt: string;
  } | null;
}

export interface CheckoutSummaryDTO {
  items: CheckoutItemDTO[];
  address: AddressDTO | null;
  shippingOptions: ShippingOption[];
  selectedShipping: ShippingOption | null;
  subtotal: number;
  shippingPrice: number;
  total: number;
  canProceedToPayment: boolean;
  validationErrors: string[];
}

export interface CheckoutSummaryInput {
  addressId?: string;
  zipCode?: string;
  shippingOptionId?: string;
  items?: Array<{ productId: string; quantity: number }>;
}

import type { AddressDTO } from "@/modules/addresses/address.types";
import type { ShippingOption } from "@/modules/shipping/shipping.types";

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

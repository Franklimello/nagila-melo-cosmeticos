export interface CartItemDTO {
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

export interface CartDTO {
  items: CartItemDTO[];
  itemCount: number;
  subtotal: number;
  hasUnavailableItems: boolean;
}

export interface LocalCartItem {
  productId: string;
  name: string;
  slug: string;
  sku: string;
  price: number;
  promotionalPrice: number | null;
  effectivePrice: number;
  quantity: number;
  stock: number;
  image: {
    url: string;
    alt: string;
  } | null;
}

export interface CartItemStored {
  productId: string;
  quantity: number;
}

export interface CartItemCalculated {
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
  items: CartItemCalculated[];
  itemCount: number;
  subtotal: number;
  hasUnavailableItems: boolean;
}

export interface ShippingOption {
  id: string;
  name: string;
  carrier: string;
  price: number; // in cents
  estimatedDaysMin: number;
  estimatedDaysMax: number;
  isFree?: boolean;
}

export interface CalculateShippingInput {
  zipCode: string;
  subtotalCents?: number;
}

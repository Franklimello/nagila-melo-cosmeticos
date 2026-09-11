export interface ShippingOption {
  id: string;
  name: string;
  carrier: string;
  price: number; // in integer cents
  estimatedDaysMin: number;
  estimatedDaysMax: number;
  isFree?: boolean;
}

export interface ShippingCalculationInput {
  zipCode: string;
  subtotalCents?: number;
}

export interface ShippingProvider {
  name: string;
  calculateRates(input: ShippingCalculationInput): Promise<ShippingOption[]>;
}

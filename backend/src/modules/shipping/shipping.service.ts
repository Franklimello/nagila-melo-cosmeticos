import { defaultShippingProvider } from "@/modules/shipping/shipping-provider";
import type {
  ShippingCalculationInput,
  ShippingOption,
  ShippingProvider,
} from "@/modules/shipping/shipping.types";

export class ShippingService {
  private provider: ShippingProvider;

  constructor(provider: ShippingProvider = defaultShippingProvider) {
    this.provider = provider;
  }

  setProvider(provider: ShippingProvider) {
    this.provider = provider;
  }

  async calculateRates(input: ShippingCalculationInput): Promise<ShippingOption[]> {
    return this.provider.calculateRates(input);
  }

  async getOptionById(
    input: ShippingCalculationInput,
    optionId: string,
  ): Promise<ShippingOption | null> {
    const rates = await this.calculateRates(input);
    return rates.find((o) => o.id === optionId) ?? null;
  }
}

export const shippingService = new ShippingService();

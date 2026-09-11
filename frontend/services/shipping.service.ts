import { api } from "@/lib/api";
import type { CalculateShippingInput, ShippingOption } from "@/types/shipping";

export const shippingService = {
  async calculateRates(input: CalculateShippingInput): Promise<ShippingOption[]> {
    const response = await api.post<{ data: { options: ShippingOption[] } }>(
      "/shipping/calculate",
      input,
    );
    return response.data.data.options;
  },
};

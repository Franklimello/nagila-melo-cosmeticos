import { api } from "@/lib/api";
import type { CheckoutSummaryDTO, CheckoutSummaryInput } from "@/types/checkout";

export const checkoutService = {
  async getSummary(input: CheckoutSummaryInput = {}): Promise<CheckoutSummaryDTO> {
    const response = await api.post<{ data: CheckoutSummaryDTO }>("/checkout/summary", input);
    return response.data.data;
  },
};

import { describe, expect, it, vi } from "vitest";

import { api } from "@/lib/api";
import { shippingService } from "@/services/shipping.service";
import type { ShippingOption } from "@/types/shipping";

vi.mock("@/lib/api", () => ({
  api: {
    post: vi.fn(),
  },
}));

describe("shippingService", () => {
  it("calls /shipping/calculate and returns options", async () => {
    const mockOptions: ShippingOption[] = [
      {
        id: "pac",
        name: "PAC",
        carrier: "Correios",
        price: 1490,
        estimatedDaysMin: 3,
        estimatedDaysMax: 5,
      },
      {
        id: "sedex",
        name: "SEDEX",
        carrier: "Correios",
        price: 2490,
        estimatedDaysMin: 1,
        estimatedDaysMax: 2,
      },
    ];

    vi.mocked(api.post).mockResolvedValueOnce({
      data: { data: { options: mockOptions } },
    });

    const rates = await shippingService.calculateRates({ zipCode: "01310100" });

    expect(api.post).toHaveBeenCalledWith("/shipping/calculate", { zipCode: "01310100" });
    expect(rates).toHaveLength(2);
    expect(rates[0]?.price).toBe(1490);
  });
});

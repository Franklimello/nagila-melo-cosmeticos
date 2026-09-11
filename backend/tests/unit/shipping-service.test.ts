import { describe, expect, it } from "vitest";

import { shippingService } from "@/modules/shipping/shipping.service";

describe("ShippingService", () => {
  it("calculates rates for Sudeste (São Paulo)", async () => {
    const rates = await shippingService.calculateRates({ zipCode: "01310100" });

    expect(rates).toHaveLength(2);
    const pac = rates.find((r) => r.id === "pac");
    const sedex = rates.find((r) => r.id === "sedex");

    expect(pac).toBeDefined();
    expect(pac?.price).toBe(1490);
    expect(pac?.isFree).toBe(false);

    expect(sedex).toBeDefined();
    expect(sedex?.price).toBe(2490);
  });

  it("calculates rates for Sul (Porto Alegre)", async () => {
    const rates = await shippingService.calculateRates({ zipCode: "90000000" });

    const pac = rates.find((r) => r.id === "pac");
    expect(pac?.price).toBe(1890);
  });

  it("applies free shipping when subtotal is R$ 250,00 or higher", async () => {
    const rates = await shippingService.calculateRates({
      zipCode: "01310100",
      subtotalCents: 25000,
    });

    const pac = rates.find((r) => r.id === "pac");
    expect(pac?.price).toBe(0);
    expect(pac?.isFree).toBe(true);
    expect(pac?.name).toContain("Frete Grátis");

    // SEDEX remains paid
    const sedex = rates.find((r) => r.id === "sedex");
    expect(sedex?.price).toBeGreaterThan(0);
  });

  it("finds a shipping option by ID", async () => {
    const option = await shippingService.getOptionById({ zipCode: "01310100" }, "sedex");
    expect(option).toBeDefined();
    expect(option?.id).toBe("sedex");
  });
});

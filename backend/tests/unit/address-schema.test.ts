import { describe, expect, it } from "vitest";

import { createAddressSchema } from "@/modules/addresses/address.schema";

const validAddress = {
  zipCode: "01310-100",
  street: "Avenida Paulista",
  number: "1000",
  neighborhood: "Bela Vista",
  city: "São Paulo",
  state: "SP",
};

describe("createAddressSchema", () => {
  it("accepts a valid address and normalizes the CEP", () => {
    const result = createAddressSchema.parse(validAddress);

    expect(result.zipCode).toBe("01310100");
  });

  it("rejects a CEP with the wrong length", () => {
    expect(() => createAddressSchema.parse({ ...validAddress, zipCode: "123" })).toThrow();
  });

  it("rejects an invalid state", () => {
    expect(() => createAddressSchema.parse({ ...validAddress, state: "ZZ" })).toThrow();
  });

  it("requires the mandatory fields", () => {
    expect(() => createAddressSchema.parse({ zipCode: "01310100" })).toThrow();
  });
});

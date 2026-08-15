import { describe, expect, it } from "vitest";

import { isValidCpf } from "@/shared/cpf";

describe("isValidCpf", () => {
  it("accepts a valid CPF with formatting", () => {
    expect(isValidCpf("529.982.247-25")).toBe(true);
  });

  it("accepts a valid CPF with only digits", () => {
    expect(isValidCpf("52998224725")).toBe(true);
  });

  it("rejects a CPF with an invalid check digit", () => {
    expect(isValidCpf("52998224700")).toBe(false);
  });

  it("rejects all-repeated-digit CPFs", () => {
    expect(isValidCpf("11111111111")).toBe(false);
  });

  it("rejects a CPF with the wrong number of digits", () => {
    expect(isValidCpf("123456789")).toBe(false);
  });
});

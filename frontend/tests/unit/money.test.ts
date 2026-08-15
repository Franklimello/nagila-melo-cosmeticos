import { describe, expect, it } from "vitest";

import { centsToReaisInput, formatCentsToBRL, reaisInputToCents } from "@/lib/money";

describe("formatCentsToBRL", () => {
  it("formats cents as BRL currency", () => {
    expect(formatCentsToBRL(24990)).toContain("249,90");
    expect(formatCentsToBRL(0)).toContain("0,00");
  });
});

describe("centsToReaisInput", () => {
  it("converts cents to a decimal string for an input field", () => {
    expect(centsToReaisInput(24990)).toBe("249.90");
    expect(centsToReaisInput(0)).toBe("0.00");
    expect(centsToReaisInput(null)).toBe("");
    expect(centsToReaisInput(undefined)).toBe("");
  });
});

describe("reaisInputToCents", () => {
  it("parses a comma-decimal input into integer cents", () => {
    expect(reaisInputToCents("249,90")).toBe(24990);
  });

  it("parses a dot-decimal input into integer cents", () => {
    expect(reaisInputToCents("249.90")).toBe(24990);
  });

  it("rounds to the nearest cent", () => {
    expect(reaisInputToCents("10,999")).toBe(1100);
  });

  it("returns null for empty or invalid input", () => {
    expect(reaisInputToCents("")).toBeNull();
    expect(reaisInputToCents("  ")).toBeNull();
    expect(reaisInputToCents("abc")).toBeNull();
  });

  it("round-trips with centsToReaisInput", () => {
    expect(reaisInputToCents(centsToReaisInput(24990))).toBe(24990);
  });
});

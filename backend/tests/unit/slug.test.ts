import { describe, expect, it } from "vitest";

import { slugify } from "@/shared/slug";

describe("slugify", () => {
  it("strips accents and lowercases", () => {
    expect(slugify("Perfume Masculino Ápice")).toBe("perfume-masculino-apice");
  });

  it("collapses spaces and special characters into single hyphens", () => {
    expect(slugify("  Óleo Corporal — 100ml!! ")).toBe("oleo-corporal-100ml");
  });

  it("handles Portuguese-specific characters", () => {
    expect(slugify("Condicionador Nutrição Intensa")).toBe("condicionador-nutricao-intensa");
    expect(slugify("Pós-Barba")).toBe("pos-barba");
  });

  it("does not leave leading or trailing hyphens", () => {
    expect(slugify("--Kit Presente--")).toBe("kit-presente");
  });
});

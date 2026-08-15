import { describe, expect, it } from "vitest";

import { updateProfileSchema } from "@/modules/users/user.schema";

describe("updateProfileSchema", () => {
  it("accepts a valid partial update", () => {
    const result = updateProfileSchema.parse({ name: "Ana Beatriz" });

    expect(result).toEqual({ name: "Ana Beatriz" });
  });

  it("normalizes phone and cpf to digits only", () => {
    const result = updateProfileSchema.parse({
      phone: "(11) 98888-7777",
      cpf: "529.982.247-25",
    });

    expect(result.phone).toBe("11988887777");
    expect(result.cpf).toBe("52998224725");
  });

  it("rejects an invalid CPF", () => {
    expect(() => updateProfileSchema.parse({ cpf: "111.111.111-11" })).toThrow();
  });

  it("rejects a phone with the wrong length", () => {
    expect(() => updateProfileSchema.parse({ phone: "123" })).toThrow();
  });
});

import { describe, expect, it } from "vitest";

import { AppError } from "@/shared/errors";

describe("AppError", () => {
  it("defaults to a 400 status code", () => {
    const error = new AppError("INVALID_INPUT", "Invalid input");

    expect(error.statusCode).toBe(400);
    expect(error.code).toBe("INVALID_INPUT");
    expect(error.message).toBe("Invalid input");
  });

  it("accepts a custom status code and details", () => {
    const error = new AppError("UNAUTHORIZED", "Missing token", 401, { header: "Authorization" });

    expect(error.statusCode).toBe(401);
    expect(error.details).toEqual({ header: "Authorization" });
  });
});

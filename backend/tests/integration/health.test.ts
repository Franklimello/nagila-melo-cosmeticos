import request from "supertest";
import { describe, expect, it } from "vitest";

import { createApp } from "@/app";

describe("GET /api/health", () => {
  it("responds with status ok", async () => {
    const app = createApp();

    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("ok");
    expect(["connected", "disconnected"]).toContain(response.body.database);
  });

  it("returns a standardized 404 for unknown routes", async () => {
    const app = createApp();

    const response = await request(app).get("/api/does-not-exist");

    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe("NOT_FOUND");
  });
});

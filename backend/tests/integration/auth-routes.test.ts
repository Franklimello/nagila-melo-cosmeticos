import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import request from "supertest";

import { clearMemoryDb, connectMemoryDb, disconnectMemoryDb } from "../helpers/memory-db";
import { createApp } from "@/app";
import { UserModel } from "@/modules/users/user.model";

// Firebase is an external boundary — mocked here so this suite is fast and
// deterministic. The real chain (Google → Firebase → Admin SDK verification)
// is validated separately against the live project, not on every test run.
// vi.mock calls are hoisted above these imports by Vitest, so @/app (and its
// transitive dependency on this module) always sees the mocked version.
vi.mock("@/integrations/firebase/admin", () => ({
  verifyFirebaseIdToken: vi.fn(async (idToken: string) => {
    if (idToken === "customer-token") {
      return { uid: "customer-uid", email: "customer@example.com", name: "Cliente Teste", picture: null };
    }
    if (idToken === "admin-token") {
      return { uid: "admin-uid", email: "admin@example.com", name: "Admin Teste", picture: null };
    }
    throw new Error("INVALID_TOKEN");
  }),
}));

beforeAll(() => connectMemoryDb("auth_routes_test"), 60000);
afterEach(clearMemoryDb);
afterAll(disconnectMemoryDb);

describe("GET /api/auth/me", () => {
  it("rejects requests without a token", async () => {
    const response = await request(createApp()).get("/api/auth/me");

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe("UNAUTHORIZED");
  });

  it("rejects an invalid token", async () => {
    const response = await request(createApp())
      .get("/api/auth/me")
      .set("Authorization", "Bearer garbage-token");

    expect(response.status).toBe(401);
  });

  it("creates and returns the internal profile for a first-time Google sign-in", async () => {
    const response = await request(createApp())
      .get("/api/auth/me")
      .set("Authorization", "Bearer customer-token");

    expect(response.status).toBe(200);
    expect(response.body.data).toMatchObject({
      email: "customer@example.com",
      role: "CUSTOMER",
    });
  });
});

describe("PATCH /api/users/me", () => {
  it("updates the authenticated user's own profile", async () => {
    const response = await request(createApp())
      .patch("/api/users/me")
      .set("Authorization", "Bearer customer-token")
      .send({ phone: "11988887777" });

    expect(response.status).toBe(200);
    expect(response.body.data.phone).toBe("11988887777");
  });

  it("rejects an invalid payload", async () => {
    const response = await request(createApp())
      .patch("/api/users/me")
      .set("Authorization", "Bearer customer-token")
      .send({ cpf: "not-a-cpf" });

    expect(response.status).toBe(400);
  });
});

describe("GET /api/admin/ping (authorization boundary)", () => {
  it("denies access to a CUSTOMER-role user", async () => {
    const response = await request(createApp())
      .get("/api/admin/ping")
      .set("Authorization", "Bearer customer-token");

    expect(response.status).toBe(403);
    expect(response.body.error.code).toBe("FORBIDDEN");
  });

  it("grants access to a user whose stored role is ADMIN", async () => {
    // Role is never taken from the client/token — only from the stored record,
    // as if an operator had promoted this account directly in the database.
    await UserModel.create({
      firebaseUid: "admin-uid",
      email: "admin@example.com",
      name: "Admin Teste",
      avatarUrl: null,
      role: "ADMIN",
    });

    const response = await request(createApp())
      .get("/api/admin/ping")
      .set("Authorization", "Bearer admin-token");

    expect(response.status).toBe(200);
    expect(response.body.data.ok).toBe(true);
  });
});

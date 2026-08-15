import type { AddressInfo } from "node:net";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

let baseUrl: string;
let server: import("node:http").Server;

beforeAll(async () => {
  // Reuses the shared replica set from tests/global-setup.ts (own database name
  // to stay isolated from other test files running in parallel). The base URI is
  // "mongodb://host:port/?query" (empty db segment) — insert the name before "?".
  const baseUri = process.env.MONGODB_MEMORY_URI!;
  const [beforeQuery, query] = baseUri.split("?");
  process.env.MONGODB_URI = `${beforeQuery}ecommerce_e2e${query ? `?${query}` : ""}`;
  process.env.NODE_ENV = "test";

  // Imported dynamically (relative path, not the "@/" alias) so env vars above are in
  // place before config/env.ts is evaluated, and so tsc can resolve the dynamic import.
  const { createApp } = await import("../../src/app.js");
  const { connectDatabase, disconnectDatabase } = await import("../../src/config/database.js");

  await connectDatabase();
  server = createApp().listen(0);

  const { port } = server.address() as AddressInfo;
  baseUrl = `http://127.0.0.1:${port}`;

  return async () => {
    await disconnectDatabase();
  };
}, 60000);

afterAll(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
});

describe("Health check (real server + real MongoDB replica set)", () => {
  it("reports the API and database as up", async () => {
    const response = await fetch(`${baseUrl}/api/health`);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual({ status: "ok", database: "connected" });
  });
});

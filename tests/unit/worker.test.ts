import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

import { healthResponseSchema } from "@/shared/schemas/health";

describe("Afterset Worker", () => {
  it("returns a typed, non-cacheable health response", async () => {
    const response = await exports.default.fetch(
      "http://afterset.test/api/health",
    );
    const body = healthResponseSchema.parse(await response.json());

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(body).toMatchObject({
      status: "ok",
      service: "afterset-api",
      environment: "local",
    });
  });

  it("returns a stable error shape for unknown API routes", async () => {
    const response = await exports.default.fetch(
      "http://afterset.test/api/missing",
    );

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toEqual({
      error: {
        code: "NOT_FOUND",
        message: "API route not found.",
      },
    });
  });
});

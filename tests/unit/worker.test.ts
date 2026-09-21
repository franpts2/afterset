import { env, exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

import { authProvidersResponseSchema } from "@/shared/schemas/auth";
import { healthResponseSchema } from "@/shared/schemas/health";
import { createAuth } from "@/worker/auth";

describe("Afterset Worker", () => {
  it("returns a typed, non-cacheable health response", async () => {
    const response = await exports.default.fetch("http://localhost/api/health");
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
      "http://localhost/api/missing",
    );

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toEqual({
      error: {
        code: "NOT_FOUND",
        message: "API route not found.",
      },
    });
  });

  it("reports configured authentication providers without caching", async () => {
    const response = await exports.default.fetch(
      "http://localhost/api/auth/providers",
    );
    const body = authProvidersResponseSchema.parse(await response.json());

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(body).toEqual({ google: true });
  });

  it("returns a signed-out session through Better Auth", async () => {
    const response = await exports.default.fetch(
      "http://localhost/api/auth/get-session",
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toBeNull();
  });

  it("does not use the development secret outside a loopback origin", () => {
    expect(() =>
      createAuth(
        {
          APP_ENV: "local",
          DB: env.DB,
        },
        "https://afterset.example/api/auth/get-session",
      ),
    ).toThrow(/BETTER_AUTH_SECRET/);
  });

  it("rejects a non-origin authentication base URL", () => {
    expect(() =>
      createAuth(
        {
          APP_ENV: "preview",
          BETTER_AUTH_SECRET:
            "afterset-test-secret-that-is-long-enough-for-better-auth",
          BETTER_AUTH_URL: "https://afterset.example/unexpected-path",
          DB: env.DB,
        },
        "https://afterset.example/api/auth/get-session",
      ),
    ).toThrow(/HTTP\(S\) origin/);
  });

  it("starts Google OAuth without contacting the provider", async () => {
    const response = await exports.default.fetch(
      "http://localhost/api/auth/sign-in/social",
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Origin: "http://localhost",
        },
        body: JSON.stringify({
          provider: "google",
          callbackURL: "http://localhost/profile",
        }),
      },
    );
    const body = await response.json<{ redirect: boolean; url: string }>();

    expect(response.status).toBe(200);
    expect(body.redirect).toBe(true);
    expect(body.url).toMatch(/^https:\/\/accounts\.google\.com\//);
    expect(response.headers.get("set-cookie")).toContain(
      "better-auth.oauth_state",
    );
  });
});

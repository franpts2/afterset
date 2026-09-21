import { Hono } from "hono";

import { authProvidersResponseSchema } from "@/shared/schemas/auth";
import { healthResponseSchema } from "@/shared/schemas/health";
import {
  AuthConfigurationError,
  createAuth,
  isGoogleAuthConfigured,
  type AuthBindings,
} from "@/worker/auth";

export const app = new Hono<{ Bindings: AuthBindings }>();

export const routes = app
  .get("/api/auth/providers", (context) => {
    context.header("Cache-Control", "no-store");

    return context.json(
      authProvidersResponseSchema.parse({
        google: isGoogleAuthConfigured(context.env, context.req.url),
      }),
    );
  })
  .all("/api/auth/*", async (context) => {
    try {
      return await createAuth(context.env, context.req.url).handler(
        context.req.raw,
      );
    } catch (error) {
      if (error instanceof AuthConfigurationError) {
        return context.json(
          {
            error: {
              code: "AUTH_NOT_CONFIGURED",
              message: error.message,
            },
          },
          503,
        );
      }

      throw error;
    }
  })
  .get("/api/health", (context) => {
    context.header("Cache-Control", "no-store");

    const response = healthResponseSchema.parse({
      status: "ok",
      service: "afterset-api",
      environment: context.env.APP_ENV,
      timestamp: new Date().toISOString(),
    });

    return context.json(response);
  });

app.notFound((context) =>
  context.json(
    {
      error: {
        code: "NOT_FOUND",
        message: "API route not found.",
      },
    },
    404,
  ),
);

export type AppType = typeof routes;

import { Hono } from "hono";

import { healthResponseSchema } from "@/shared/schemas/health";

export const app = new Hono<{ Bindings: CloudflareBindings }>();

export const routes = app.get("/api/health", (context) => {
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

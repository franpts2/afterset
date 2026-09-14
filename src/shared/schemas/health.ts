import { z } from "zod";

export const appEnvironmentSchema = z.enum(["local", "preview", "production"]);

export const healthResponseSchema = z.object({
  status: z.literal("ok"),
  service: z.literal("afterset-api"),
  environment: appEnvironmentSchema,
  timestamp: z.string().datetime(),
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;

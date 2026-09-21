import { z } from "zod";

export const authProvidersResponseSchema = z.object({
  google: z.boolean(),
});

export type AuthProvidersResponse = z.infer<typeof authProvidersResponseSchema>;

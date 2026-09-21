import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth/minimal";

import { createDatabase } from "@/db/client";
import * as schema from "@/db/schema";

const localDevelopmentSecret =
  "afterset-local-development-only-secret-do-not-deploy";

export type AuthBindings = Omit<
  CloudflareBindings,
  | "BETTER_AUTH_URL"
  | "BETTER_AUTH_SECRET"
  | "GOOGLE_CLIENT_ID"
  | "GOOGLE_CLIENT_SECRET"
> & {
  BETTER_AUTH_URL?: string;
  BETTER_AUTH_SECRET?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
};

export class AuthConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuthConfigurationError";
  }
}

function resolveAuthConfiguration(bindings: AuthBindings, requestUrl: string) {
  let requestOrigin: URL;

  try {
    requestOrigin = new URL(requestUrl);
  } catch {
    throw new AuthConfigurationError("Authentication received an invalid URL.");
  }

  const configuredSecret = bindings.BETTER_AUTH_SECRET?.trim();
  const isLoopbackRequest = ["localhost", "127.0.0.1", "[::1]", "::1"].includes(
    requestOrigin.hostname,
  );
  const secret =
    configuredSecret ||
    (bindings.APP_ENV === "local" && isLoopbackRequest
      ? localDevelopmentSecret
      : undefined);

  if (!secret || secret.length < 32) {
    throw new AuthConfigurationError(
      "Authentication requires a BETTER_AUTH_SECRET of at least 32 characters.",
    );
  }

  const googleClientId = bindings.GOOGLE_CLIENT_ID?.trim();
  const googleClientSecret = bindings.GOOGLE_CLIENT_SECRET?.trim();

  if (Boolean(googleClientId) !== Boolean(googleClientSecret)) {
    throw new AuthConfigurationError(
      "Google authentication requires both GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET.",
    );
  }

  const configuredBaseURL = bindings.BETTER_AUTH_URL?.trim();
  let baseURL: URL;

  try {
    baseURL = new URL(configuredBaseURL || requestOrigin.origin);
  } catch {
    throw new AuthConfigurationError("BETTER_AUTH_URL must be a valid URL.");
  }

  if (
    !["http:", "https:"].includes(baseURL.protocol) ||
    baseURL.username ||
    baseURL.password ||
    baseURL.pathname !== "/" ||
    baseURL.search ||
    baseURL.hash
  ) {
    throw new AuthConfigurationError(
      "BETTER_AUTH_URL must be an HTTP(S) origin without credentials, a path, a query, or a hash.",
    );
  }

  if (bindings.APP_ENV !== "local" && baseURL.protocol !== "https:") {
    throw new AuthConfigurationError(
      "BETTER_AUTH_URL must use HTTPS outside local development.",
    );
  }

  return {
    baseURL: baseURL.origin,
    googleClientId,
    googleClientSecret,
    secret,
  };
}

export function isGoogleAuthConfigured(
  bindings: AuthBindings,
  requestUrl: string,
) {
  try {
    const { googleClientId, googleClientSecret } = resolveAuthConfiguration(
      bindings,
      requestUrl,
    );

    return Boolean(googleClientId && googleClientSecret);
  } catch {
    return false;
  }
}

export function createAuth(bindings: AuthBindings, requestUrl: string) {
  const { baseURL, googleClientId, googleClientSecret, secret } =
    resolveAuthConfiguration(bindings, requestUrl);

  return betterAuth({
    appName: "Afterset",
    baseURL,
    secret,
    trustedOrigins: [baseURL],
    database: drizzleAdapter(createDatabase(bindings.DB), {
      provider: "sqlite",
      schema,
      usePlural: true,
    }),
    account: {
      encryptOAuthTokens: true,
      storeStateStrategy: "cookie",
    },
    socialProviders:
      googleClientId && googleClientSecret
        ? {
            google: {
              clientId: googleClientId,
              clientSecret: googleClientSecret,
            },
          }
        : {},
    databaseHooks: {
      account: {
        create: {
          before: async (account) => ({
            data: { ...account, idToken: null },
          }),
        },
        update: {
          before: async (account) => ({
            data: { ...account, idToken: null },
          }),
        },
      },
      user: {
        create: {
          before: async (user) => ({
            data: {
              ...user,
              email: user.email.trim().toLowerCase(),
            },
          }),
        },
        update: {
          before: async (user) => ({
            data: user.email
              ? { ...user, email: user.email.trim().toLowerCase() }
              : user,
          }),
        },
      },
    },
  });
}

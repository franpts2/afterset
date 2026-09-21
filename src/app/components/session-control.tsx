import { useQuery } from "@tanstack/react-query";
import { LoaderCircle, LogIn, LogOut } from "lucide-react";
import { useState } from "react";

import { authClient } from "@/app/lib/auth-client";
import { Button } from "@/components/ui/button";
import {
  authProvidersResponseSchema,
  type AuthProvidersResponse,
} from "@/shared/schemas/auth";

async function getAuthProviders(): Promise<AuthProvidersResponse> {
  const response = await fetch("/api/auth/providers", {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error("Unable to load authentication providers.");
  }

  return authProvidersResponseSchema.parse(await response.json());
}

export function GoogleSignInButton({ compact = false }: { compact?: boolean }) {
  const providers = useQuery({
    queryKey: ["auth", "providers"],
    queryFn: getAuthProviders,
    staleTime: Number.POSITIVE_INFINITY,
  });
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const googleEnabled = providers.data?.google === true;
  const isPending = providers.isPending || isSigningIn;

  async function signIn() {
    setErrorMessage(null);
    setIsSigningIn(true);

    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: window.location.href,
      });

      if (result.error) {
        setErrorMessage(result.error.message ?? "Google sign-in failed.");
      }
    } catch {
      setErrorMessage("Google sign-in failed.");
    } finally {
      setIsSigningIn(false);
    }
  }

  const accessibleLabel = googleEnabled
    ? "Sign in with Google"
    : "Google sign-in is not configured";

  return (
    <>
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={isPending || !googleEnabled}
        aria-label={accessibleLabel}
        title={accessibleLabel}
        onClick={signIn}
      >
        {isPending ? (
          <LoaderCircle
            className="animate-spin motion-reduce:animate-none"
            aria-hidden="true"
          />
        ) : (
          <LogIn aria-hidden="true" />
        )}
        <span className={compact ? "hidden sm:inline" : undefined}>
          Sign in with Google
        </span>
      </Button>
      <span className="sr-only" role="alert" aria-live="polite">
        {errorMessage ?? (providers.isError ? providers.error.message : "")}
      </span>
    </>
  );
}

export function SessionControl() {
  const session = authClient.useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function signOut() {
    setErrorMessage(null);
    setIsSigningOut(true);

    try {
      const result = await authClient.signOut();

      if (result.error) {
        setErrorMessage(result.error.message ?? "Sign out failed.");
      }
    } catch {
      setErrorMessage("Sign out failed.");
    } finally {
      setIsSigningOut(false);
    }
  }

  if (session.isPending) {
    return (
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled
        aria-label="Checking session"
      >
        <LoaderCircle
          className="animate-spin motion-reduce:animate-none"
          aria-hidden="true"
        />
      </Button>
    );
  }

  if (!session.data) {
    return <GoogleSignInButton compact />;
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-muted-foreground hidden max-w-32 truncate text-sm lg:block">
        {session.data.user.name}
      </span>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        disabled={isSigningOut}
        aria-label={`Sign out ${session.data.user.name}`}
        onClick={signOut}
      >
        {isSigningOut ? (
          <LoaderCircle
            className="animate-spin motion-reduce:animate-none"
            aria-hidden="true"
          />
        ) : (
          <LogOut aria-hidden="true" />
        )}
        <span className="hidden sm:inline">Sign out</span>
      </Button>
      <span className="sr-only" role="alert" aria-live="polite">
        {errorMessage ?? session.error?.message ?? ""}
      </span>
    </div>
  );
}

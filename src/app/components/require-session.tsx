import { LockKeyhole } from "lucide-react";
import { Outlet } from "react-router-dom";

import { RouteLoading } from "@/app/components/route-loading";
import { GoogleSignInButton } from "@/app/components/session-control";
import { authClient } from "@/app/lib/auth-client";

export function RequireSession() {
  const session = authClient.useSession();

  if (session.isPending) {
    return <RouteLoading />;
  }

  if (session.data) {
    return <Outlet />;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <section className="flex min-h-[calc(100svh-10rem)] max-w-2xl flex-col justify-center py-20">
        <LockKeyhole
          className="text-muted-foreground size-5"
          aria-hidden="true"
        />
        <p className="text-muted-foreground mt-6 text-sm">Private archive</p>
        <h1 className="font-display mt-5 text-5xl leading-[0.95] font-semibold sm:text-7xl">
          Sign in to continue
        </h1>
        <p className="text-muted-foreground mt-7 max-w-xl text-base leading-7">
          Your vault, profile, and diary entries stay connected to your private
          Afterset account.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <GoogleSignInButton />
        </div>
      </section>
    </div>
  );
}

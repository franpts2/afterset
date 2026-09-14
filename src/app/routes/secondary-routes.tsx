import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { PrivacyIndicator } from "@/app/components/privacy-indicator";
import { Button } from "@/components/ui/button";

type FoundationStateProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

function FoundationState({
  eyebrow,
  title,
  description,
  children,
}: FoundationStateProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <section className="flex min-h-[calc(100svh-10rem)] max-w-3xl flex-col justify-center py-20">
        <p className="text-muted-foreground text-sm">{eyebrow}</p>
        <h1 className="font-display mt-5 text-5xl leading-[0.95] font-semibold sm:text-7xl">
          {title}
        </h1>
        <p className="text-muted-foreground mt-7 max-w-xl text-base leading-7">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {children ?? (
            <Button asChild variant="outline">
              <Link to="/">
                <ArrowLeft aria-hidden="true" />
                Back home
              </Link>
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}

export function ExploreRoute() {
  return (
    <FoundationState
      eyebrow="Explore"
      title="Nothing on the bill yet"
      description="Artist, venue, concert, and festival discovery will live here. Your private archive remains useful before the social catalog arrives."
    />
  );
}

export function VaultRoute() {
  return (
    <FoundationState
      eyebrow="Private vault"
      title="The vault is waiting"
      description="Photos and short videos will be grouped by event here. Originals stay private and under your control. Uploads are intentionally deferred beyond this foundation."
    >
      <PrivacyIndicator visibility="private" />
      <Button asChild variant="outline">
        <Link to="/">
          <ArrowLeft aria-hidden="true" />
          Back home
        </Link>
      </Button>
    </FoundationState>
  );
}

export function ProfileRoute() {
  return (
    <FoundationState
      eyebrow="Profile"
      title="A history in the making"
      description="Your profile will become a chronological record of every concert and festival you choose to keep, from the first ticket to the latest encore."
    />
  );
}

export function NewEntryRoute() {
  return (
    <FoundationState
      eyebrow="New entry"
      title="Capture first, curate later"
      description="The entry editor arrives with the private diary phase. Status and audience will stay visible from the first step, before notes or media are added."
    >
      <PrivacyIndicator visibility="private" />
      <PrivacyIndicator visibility="followers" />
      <PrivacyIndicator visibility="public" />
    </FoundationState>
  );
}

export function NotFoundRoute() {
  return (
    <FoundationState
      eyebrow="Page not found"
      title="Lost after the encore"
      description="That page is not on tonight's setlist. Return to your archive and pick up where the music left off."
    />
  );
}

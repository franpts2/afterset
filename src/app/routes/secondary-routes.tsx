import {
  Archive,
  ArrowLeft,
  Compass,
  SearchX,
  Ticket,
  UserRound,
} from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { PrivacyIndicator } from "@/app/components/privacy-indicator";
import { Button } from "@/components/ui/button";

type FoundationStateProps = {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: ReactNode;
  children?: ReactNode;
};

function FoundationState({
  index,
  eyebrow,
  title,
  description,
  icon,
  children,
}: FoundationStateProps) {
  return (
    <div className="mx-auto min-h-[calc(100svh-4rem)] max-w-screen-2xl px-4 sm:px-6 md:min-h-[calc(100svh-5rem)] lg:px-8">
      <section className="border-border grid border-x lg:grid-cols-12">
        <div className="border-border flex min-h-48 items-start justify-between border-b p-5 sm:p-8 lg:col-span-3 lg:min-h-[calc(100svh-5rem)] lg:flex-col lg:border-r lg:border-b-0">
          <p className="font-display text-surface-strong text-7xl leading-none font-bold sm:text-8xl">
            {index}
          </p>
          <div className="bg-violet text-background grid size-14 place-items-center [&_svg]:size-6">
            {icon}
          </div>
        </div>
        <div className="flex min-h-[30rem] flex-col justify-center p-5 sm:p-10 lg:col-span-9 lg:p-16">
          <p className="tracking-setlist text-muted-foreground text-xs font-semibold uppercase">
            {eyebrow}
          </p>
          <h1 className="font-display mt-6 max-w-4xl text-6xl leading-[0.9] font-bold uppercase sm:text-8xl lg:text-9xl">
            {title}
          </h1>
          <div className="border-border mt-10 grid gap-8 border-t pt-6 md:grid-cols-2 md:items-end">
            <p className="text-muted-foreground max-w-xl text-base leading-7">
              {description}
            </p>
            <div className="flex flex-wrap gap-3 md:justify-end">
              {children ?? (
                <Button asChild variant="outline">
                  <Link to="/">
                    <ArrowLeft aria-hidden="true" />
                    Back home
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ExploreRoute() {
  return (
    <FoundationState
      index="01"
      eyebrow="Empty-state foundation / Explore"
      title="Nothing on the bill yet"
      description="Artist, venue, concert, and festival discovery will live here. Your private archive remains useful before the social catalog arrives."
      icon={<SearchX aria-hidden="true" />}
    />
  );
}

export function VaultRoute() {
  return (
    <FoundationState
      index="02"
      eyebrow="Owner-only space / Vault"
      title="The vault is waiting"
      description="Photos and short videos will be grouped by event here. Originals stay private and under your control. Uploads are intentionally deferred beyond this foundation."
      icon={<Archive aria-hidden="true" />}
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
      index="03"
      eyebrow="Timeline foundation / Profile"
      title="A history in the making"
      description="Your profile will become a chronological record of every concert and festival you choose to keep, from the first ticket to the latest encore."
      icon={<UserRound aria-hidden="true" />}
    />
  );
}

export function NewEntryRoute() {
  return (
    <FoundationState
      index="04"
      eyebrow="Entry foundation / Capture"
      title="Capture first, curate later"
      description="The entry editor arrives with the private diary phase. Status and audience will stay visible from the first step, before notes or media are added."
      icon={<Ticket aria-hidden="true" />}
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
      index="404"
      eyebrow="Error-state foundation / Not found"
      title="Lost after the encore"
      description="That page is not on tonight's setlist. Return to your archive and pick up where the music left off."
      icon={<Compass aria-hidden="true" />}
    />
  );
}

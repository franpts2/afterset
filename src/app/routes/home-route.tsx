import { ArrowDown, ArrowRight, LockKeyhole, Ticket } from "lucide-react";
import { Link } from "react-router-dom";

import { UpcomingEvents } from "@/app/features/events/upcoming-events";
import { ConcertMemory } from "@/app/features/memories/concert-memory";
import { Button } from "@/components/ui/button";

export default function HomeRoute() {
  return (
    <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
      <section className="border-border grid border-b lg:grid-cols-12">
        <div className="py-10 sm:py-14 lg:col-span-9 lg:py-20 lg:pr-10">
          <div className="tracking-setlist flex items-center gap-4 text-xs font-semibold uppercase">
            <span className="bg-violet size-2" aria-hidden="true" />
            <span className="text-muted-foreground">
              Private music archive / 001
            </span>
          </div>
          <h1 className="font-display text-hero mt-10 font-bold uppercase">
            Live music,
            <span className="text-amber block">filed by night.</span>
          </h1>
          <div className="border-border mt-10 grid gap-7 border-t pt-6 sm:grid-cols-[minmax(0,34rem)_auto] sm:items-end sm:justify-between">
            <p className="text-muted-foreground text-base leading-7 sm:text-lg">
              Concerts, festivals, set memories, and the moments between them.
              One chronological record, private until you decide otherwise.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/new">
                  <Ticket aria-hidden="true" />
                  Log a show
                </Link>
              </Button>
              <Button asChild variant="outline" size="icon">
                <a href="#memories" aria-label="Jump to concert memory">
                  <ArrowDown aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <aside
          className="border-border grid border-t lg:col-span-3 lg:border-t-0 lg:border-l"
          aria-label="Archive principles"
        >
          <div className="border-border border-b p-5 sm:p-6 lg:p-8">
            <p className="tracking-setlist text-violet text-xs font-semibold uppercase">
              Principle / 01
            </p>
            <LockKeyhole className="mt-8 size-5" aria-hidden="true" />
            <p className="font-display mt-4 text-3xl leading-tight font-semibold uppercase">
              Useful when entirely private.
            </p>
          </div>
          <Link
            to="/profile"
            className="group hover:bg-surface focus-visible:ring-ring flex min-h-24 items-end justify-between gap-4 p-5 text-sm font-semibold outline-none focus-visible:ring-2 sm:p-6 lg:p-8"
          >
            Timeline preview
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>
        </aside>
      </section>

      <UpcomingEvents />
      <ConcertMemory />

      <footer className="border-border text-muted-foreground grid gap-3 border-t py-6 text-xs sm:grid-cols-2">
        <p>Afterset foundation preview. All event details are mock data.</p>
        <p className="tracking-poster uppercase sm:text-right">
          Your live music, remembered.
        </p>
      </footer>
    </div>
  );
}

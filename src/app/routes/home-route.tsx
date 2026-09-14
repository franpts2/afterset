import { ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";

import { UpcomingEvents } from "@/app/features/events/upcoming-events";
import { ConcertMemory } from "@/app/features/memories/concert-memory";
import { Button } from "@/components/ui/button";

export default function HomeRoute() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <section className="py-20 sm:py-28 lg:py-36">
        <p className="text-muted-foreground text-sm">
          Your private concert diary
        </p>
        <h1 className="font-display text-hero mt-5 max-w-4xl font-semibold">
          Live music,
          <span className="block">filed by night.</span>
        </h1>
        <p className="text-muted-foreground mt-7 max-w-xl text-base leading-7 sm:text-lg">
          Concerts, festivals, set memories, and the moments between them. One
          chronological record, private until you decide otherwise.
        </p>
        <div className="mt-8 flex items-center gap-5">
          <Button asChild>
            <Link to="/new">Log a show</Link>
          </Button>
          <a
            href="#memories"
            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring flex items-center gap-2 rounded-sm text-sm outline-none focus-visible:ring-2"
          >
            View a memory
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <UpcomingEvents />
      <ConcertMemory />

      <footer className="border-border text-muted-foreground grid gap-3 border-t py-8 text-xs sm:grid-cols-2">
        <p>Afterset foundation preview. All event details are mock data.</p>
        <p className="sm:text-right">Your live music, remembered.</p>
      </footer>
    </div>
  );
}

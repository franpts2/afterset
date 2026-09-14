import { MapPin, Music2 } from "lucide-react";

import { PrivacyIndicator } from "@/app/components/privacy-indicator";

export function ConcertMemory() {
  return (
    <section
      id="memories"
      aria-labelledby="memory-heading"
      className="border-border scroll-mt-24 border-t"
    >
      <div className="grid gap-5 py-6 md:grid-cols-12 md:items-end md:py-8">
        <p className="tracking-setlist text-magenta text-xs font-semibold uppercase md:col-span-2">
          02 / Memory
        </p>
        <h2
          id="memory-heading"
          className="font-display text-5xl leading-none font-bold uppercase md:col-span-10 md:text-6xl"
        >
          A night worth keeping
        </h2>
      </div>

      <article className="border-border grid border-t lg:grid-cols-12">
        <div className="border-border relative min-h-80 border-b lg:col-span-7 lg:min-h-[34rem] lg:border-r lg:border-b-0">
          <img
            src="/images/memory-stage.svg"
            alt="Geometric violet, magenta, and amber stage lights above a concert crowd"
            width="1200"
            height="800"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="bg-background tracking-poster text-magenta absolute top-0 left-0 px-4 py-3 text-xs font-semibold uppercase">
            <Music2 className="mr-2 inline size-3.5" aria-hidden="true" />
            Attended
          </div>
          <time
            dateTime="2023-09-14"
            className="bg-background font-display tracking-poster absolute right-0 bottom-0 px-5 py-4 text-2xl font-semibold uppercase"
          >
            14 / 09 / 23
          </time>
        </div>

        <div className="flex flex-col lg:col-span-5">
          <div className="border-border grid grid-cols-2 border-b">
            <p className="tracking-setlist text-muted-foreground p-4 text-xs font-semibold uppercase sm:p-5">
              Headline set
            </p>
            <div className="border-border flex items-center justify-end border-l p-4 sm:p-5">
              <PrivacyIndicator visibility="followers" />
            </div>
          </div>
          <div className="flex flex-1 flex-col p-5 sm:p-8 lg:p-10">
            <h3 className="font-display text-7xl leading-none font-bold uppercase sm:text-8xl">
              Mitski
            </h3>
            <p className="text-muted-foreground mt-4 flex items-center gap-2 text-sm">
              <MapPin className="text-magenta size-4" aria-hidden="true" />
              Roundhouse / London
            </p>
            <div className="bg-violet my-8 h-1 w-12" aria-hidden="true" />
            <blockquote className="text-foreground/90 max-w-lg text-lg leading-8">
              The room went completely still before the first chorus, then every
              voice came back at once.
            </blockquote>
            <p className="tracking-poster text-muted-foreground mt-auto pt-10 text-xs uppercase">
              Favorite moment / saved after the show
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}

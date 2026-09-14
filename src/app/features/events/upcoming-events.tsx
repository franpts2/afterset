import { CalendarDays, Clock3, MapPin } from "lucide-react";

import { PrivacyIndicator } from "@/app/components/privacy-indicator";

const upcomingEvents = [
  {
    id: "japanese-breakfast-lisbon-2026",
    date: "14",
    month: "NOV",
    year: "2026",
    dateTime: "2026-11-14T20:30:00+00:00",
    artist: "Japanese Breakfast",
    venue: "Campo Pequeno",
    city: "Lisbon, Portugal",
    detail: "Doors 19:30",
    status: "Going",
    visibility: "private" as const,
  },
  {
    id: "primavera-sound-2027",
    date: "03",
    month: "JUN",
    year: "2027",
    dateTime: "2027-06-03",
    artist: "Primavera Sound",
    venue: "Parc del Fòrum",
    city: "Barcelona, Spain",
    detail: "3 days planned",
    status: "Planning",
    visibility: "followers" as const,
  },
];

export function UpcomingEvents() {
  return (
    <section
      aria-labelledby="upcoming-heading"
      className="border-border border-t"
    >
      <div className="grid gap-5 py-6 md:grid-cols-12 md:items-end md:py-8">
        <p className="tracking-setlist text-amber text-xs font-semibold uppercase md:col-span-2">
          01 / Upcoming
        </p>
        <h2
          id="upcoming-heading"
          className="font-display text-5xl leading-none font-bold uppercase md:col-span-7 md:text-6xl"
        >
          On your calendar
        </h2>
        <p className="text-muted-foreground flex items-center gap-2 text-xs md:col-span-3 md:justify-end">
          <CalendarDays className="size-4" aria-hidden="true" />
          Preview data
        </p>
      </div>

      <div>
        {upcomingEvents.map((event, index) => (
          <article
            key={event.id}
            className="group border-border hover:bg-surface grid border-t transition-colors motion-reduce:transition-none sm:grid-cols-[7rem_minmax(0,1fr)] lg:grid-cols-[8rem_minmax(0,1fr)_16rem_10rem]"
          >
            <time
              dateTime={event.dateTime}
              className="border-border flex items-baseline gap-2 border-r p-4 sm:block sm:p-5 lg:p-6"
            >
              <span className="font-display text-5xl leading-none font-bold sm:text-6xl">
                {event.date}
              </span>
              <span className="tracking-poster text-amber text-xs font-semibold sm:mt-2 sm:block">
                {event.month} {event.year}
              </span>
            </time>
            <div className="min-w-0 p-4 sm:p-5 lg:p-6">
              <p className="tracking-poster text-muted-foreground text-xs font-semibold uppercase">
                {String(index + 1).padStart(2, "0")} / {event.status}
              </p>
              <h3 className="font-display mt-2 text-3xl leading-none font-semibold uppercase sm:text-4xl">
                {event.artist}
              </h3>
            </div>
            <div className="border-border text-muted-foreground col-span-2 flex flex-col justify-center border-t p-4 text-sm sm:col-span-1 sm:col-start-2 sm:border-t-0 sm:pt-0 lg:col-start-auto lg:border-l lg:px-6 lg:py-5">
              <span className="text-foreground flex items-center gap-2">
                <MapPin className="text-amber size-3.5" aria-hidden="true" />
                {event.venue}
              </span>
              <span className="mt-1 pl-5.5">{event.city}</span>
              <span className="mt-2 flex items-center gap-2 text-xs">
                <Clock3 className="size-3.5" aria-hidden="true" />
                {event.detail}
              </span>
            </div>
            <div className="border-border col-span-2 flex items-center justify-between border-t p-4 sm:col-span-1 sm:col-start-2 lg:col-start-auto lg:justify-end lg:border-t-0 lg:border-l lg:p-6">
              <span className="text-muted-foreground text-xs lg:hidden">
                Audience
              </span>
              <PrivacyIndicator visibility={event.visibility} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

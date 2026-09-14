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
      className="border-border border-t py-16 sm:py-20"
    >
      <div className="flex items-end justify-between gap-6">
        <h2
          id="upcoming-heading"
          className="font-display text-4xl leading-none font-semibold sm:text-5xl"
        >
          On your calendar
        </h2>
        <p className="text-muted-foreground hidden text-sm sm:block">2 plans</p>
      </div>

      <div className="border-border mt-8 divide-y border-y">
        {upcomingEvents.map((event) => (
          <article
            key={event.id}
            className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 py-6 sm:grid-cols-[5rem_minmax(0,1fr)_auto] sm:items-center sm:gap-x-6"
          >
            <time
              dateTime={event.dateTime}
              className="row-span-2 flex flex-col"
            >
              <span className="font-display text-3xl leading-none font-semibold">
                {event.date}
              </span>
              <span className="text-muted-foreground mt-1 text-xs">
                {event.month} {event.year}
              </span>
            </time>
            <div className="min-w-0">
              <h3 className="text-lg font-medium sm:text-xl">{event.artist}</h3>
              <p className="text-muted-foreground mt-1 text-sm">
                {event.venue}, {event.city} · {event.detail}
              </p>
            </div>
            <div className="col-start-2 mt-3 flex items-center gap-3 sm:col-start-3 sm:row-span-2 sm:row-start-1 sm:mt-0">
              <span className="text-muted-foreground text-xs">
                {event.status}
              </span>
              <PrivacyIndicator visibility={event.visibility} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import { PrivacyIndicator } from "@/app/components/privacy-indicator";

export function ConcertMemory() {
  return (
    <section
      id="memories"
      aria-labelledby="memory-heading"
      className="border-border scroll-mt-24 border-t py-16 sm:py-20"
    >
      <div>
        <h2
          id="memory-heading"
          className="font-display text-4xl font-semibold sm:text-5xl"
        >
          A night worth keeping
        </h2>
        <p className="text-muted-foreground mt-2 text-sm">From your archive</p>
      </div>

      <article className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)] md:items-center lg:gap-14">
        <div>
          <img
            src="/images/memory-stage.svg"
            alt="Geometric violet, magenta, and amber stage lights above a concert crowd"
            width="1200"
            height="800"
            className="aspect-[3/2] w-full rounded-lg object-cover"
          />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <time
              dateTime="2023-09-14"
              className="text-muted-foreground text-sm"
            >
              14 September 2023
            </time>
            <PrivacyIndicator visibility="followers" />
          </div>
          <h3 className="font-display mt-6 text-5xl leading-none font-semibold sm:text-6xl">
            Mitski
          </h3>
          <p className="text-muted-foreground mt-3 text-sm">
            Roundhouse, London
          </p>
          <blockquote className="text-foreground/90 mt-8 max-w-lg text-lg leading-8">
            &ldquo;The room went completely still before the first chorus, then
            every voice came back at once.&rdquo;
          </blockquote>
          <p className="text-muted-foreground mt-6 text-xs">Favorite moment</p>
        </div>
      </article>
    </section>
  );
}

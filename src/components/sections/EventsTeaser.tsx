import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GhostLink } from "@/components/ui/CTAButton";
import { getUpcomingEvents } from "@/lib/events";
import { formatDate } from "@/lib/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/pl";

interface EventsTeaserProps {
  lang: Locale;
  dict: Dictionary;
}

/**
 * Upcoming group meetings & workshops teaser on the home page (#wydarzenia).
 */
export function EventsTeaser({ lang, dict }: EventsTeaserProps) {
  const events = getUpcomingEvents(lang, 3);
  if (events.length === 0) return null;

  return (
    <section id="wydarzenia" className="relative bg-cream py-10 md:py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        <SectionHeading title={dict.events.teaserTitle} />
        <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-bark">
          {dict.events.teaserSubtitle}
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {events.map((ev) => {
            const isOnline = ev.format === "online";
            return (
              <article
                key={ev.id}
                className="flex flex-col rounded-3xl border border-gold/30 bg-cream-soft p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_12px_32px_-12px_rgba(46,91,51,0.18)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-pine/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-pine">
                    {isOnline ? dict.events.filterOnline : dict.events.filterStationary}
                  </span>
                  <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-xs font-semibold text-pine-deep">
                    {ev.spotsLeft} {dict.events.spotsFree}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-pine/90">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
                  <time dateTime={ev.date}>{formatDate(lang, ev.date)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{ev.time}</span>
                </div>

                <h3 className="mt-2.5 font-serif text-xl font-medium leading-snug text-pine">
                  {ev.title}
                </h3>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-bark">
                  {ev.description}
                </p>

                <div className="mt-auto pt-5">
                  <Link
                    href={`/${lang}/wydarzenia?event=${ev.id}`}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-pine underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  >
                    <span>{dict.events.signUp}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <GhostLink href={`/${lang}/wydarzenia`} label={dict.events.allEvents} />
        </div>
      </div>
    </section>
  );
}

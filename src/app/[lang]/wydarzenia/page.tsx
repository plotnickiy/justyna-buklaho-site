import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventsCalendarView } from "@/components/events/EventsCalendarView";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { getAllEvents } from "@/lib/events";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: `${dict.events.title} — Justyna Bukłaho`,
    description: dict.events.subtitle,
    alternates: { canonical: `/${lang}/wydarzenia` },
  };
}

export default async function WydarzeniaPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const events = getAllEvents(lang);

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 md:py-18 lg:px-12">
      <div className="text-center">
        <h1 className="font-serif text-2xl uppercase tracking-[0.26em] text-pine md:text-3xl">
          {dict.events.title}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-bark">
          {dict.events.subtitle}
        </p>
      </div>

      <div className="mt-10">
        <EventsCalendarView lang={lang} dict={dict} events={events} />
      </div>
    </div>
  );
}

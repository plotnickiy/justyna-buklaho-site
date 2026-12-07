"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/pl";
import type { EventFormat, GroupEvent } from "@/lib/events";
import { buildMonthGrid, parseIsoMonth, shiftMonth } from "@/lib/calendar";
import { formatDate, site } from "@/lib/site";

interface EventsCalendarViewProps {
  lang: Locale;
  dict: Dictionary;
  events: GroupEvent[];
}

export function EventsCalendarView({ lang, dict, events }: EventsCalendarViewProps) {
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  const [formatFilter, setFormatFilter] = useState<"all" | EventFormat>("all");

  const filteredEvents = useMemo(() => {
    if (formatFilter === "all") return events;
    return events.filter((ev) => ev.format === formatFilter);
  }, [events, formatFilter]);

  const initialMonth = useMemo(() => {
    if (events.length > 0) return parseIsoMonth(events[0].date);
    return { year: 2026, monthIndex: 11 };
  }, [events]);

  const [viewMonth, setViewMonth] = useState(initialMonth);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // Modal registration state
  const [activeEvent, setActiveEvent] = useState<GroupEvent | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Allow deep-linking ?event=<id> from EventsTeaser
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const evId = params.get("event");
    if (evId) {
      const found = events.find((e) => e.id === evId);
      if (found) setActiveEvent(found);
    }
  }, [events]);

  // Escape key closes modal
  useEffect(() => {
    if (!activeEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveEvent(null);
        setSubmitted(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeEvent]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, GroupEvent[]>();
    for (const ev of filteredEvents) {
      const list = map.get(ev.date) ?? [];
      list.push(ev);
      map.set(ev.date, list);
    }
    return map;
  }, [filteredEvents]);

  const monthCells = useMemo(
    () => buildMonthGrid(viewMonth.year, viewMonth.monthIndex),
    [viewMonth],
  );

  const monthPrefix = `${viewMonth.year}-${String(viewMonth.monthIndex + 1).padStart(2, "0")}`;

  const calendarVisibleEvents = useMemo(() => {
    if (selectedDate) return eventsByDate.get(selectedDate) ?? [];
    return filteredEvents.filter((ev) => ev.date.startsWith(monthPrefix));
  }, [selectedDate, eventsByDate, filteredEvents, monthPrefix]);

  const openRegistration = (ev: GroupEvent) => {
    setActiveEvent(ev);
    setSubmitted(false);
  };

  const mailtoHref = useMemo(() => {
    if (!activeEvent) return `mailto:${site.email}`;
    const subject =
      lang === "pl"
        ? `Zapis na wydarzenie: ${activeEvent.title} (${activeEvent.date})`
        : `Event registration: ${activeEvent.title} (${activeEvent.date})`;
    const body =
      lang === "pl"
        ? `Dzień dobry Pani Justyno,\n\nChciałbym/chciałabym zapisać się na spotkanie grupowe:\n- Wydarzenie: ${activeEvent.title}\n- Data i godzina: ${activeEvent.date}, ${activeEvent.time}\n- Miejsce: ${activeEvent.location}\n- Imię i nazwisko: ${name}\n- E-mail: ${email}\n- Telefon: ${phone}\n\nPozdrawiam serdecznie`
        : `Hello Justyna,\n\nI would like to sign up for the group event:\n- Event: ${activeEvent.title}\n- Date & time: ${activeEvent.date}, ${activeEvent.time}\n- Location: ${activeEvent.location}\n- Name: ${name}\n- E-mail: ${email}\n- Phone: ${phone}\n\nBest regards`;
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [activeEvent, lang, name, email, phone]);

  const renderEventCard = (ev: GroupEvent) => {
    const isOnline = ev.format === "online";
    return (
      <article
        key={ev.id}
        className="flex flex-col justify-between gap-5 rounded-3xl border border-gold/35 bg-cream-soft p-6 shadow-xs transition-all hover:border-gold/60 sm:flex-row sm:items-center sm:p-7"
      >
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-pine/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-pine">
              {isOnline ? dict.events.filterOnline : dict.events.filterStationary}
            </span>
            <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-pine-deep">
              {ev.spotsLeft} {dict.events.spotsFree} ({dict.events.spotsOf} {ev.spotsTotal})
            </span>
          </div>

          <h2 className="font-serif text-xl font-semibold text-pine md:text-2xl">
            {ev.title}
          </h2>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-pine/90">
            <time dateTime={ev.date}>{formatDate(lang, ev.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{ev.time}</span>
            <span aria-hidden="true">·</span>
            <span>{ev.location}</span>
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-bark">
            {ev.description}
          </p>
        </div>

        <div className="shrink-0">
          <button
            type="button"
            onClick={() => openRegistration(ev)}
            className="inline-flex items-center gap-2 rounded-full bg-pine px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            {dict.events.signUp}
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-8">
      {/* Controls bar: Format Filter + List/Calendar Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gold/30 bg-cream-soft px-5 py-4">
        <div className="flex flex-wrap items-center gap-2">
          {(["all", "stationary", "online"] as const).map((fmt) => {
            const label =
              fmt === "all"
                ? dict.events.filterAll
                : fmt === "stationary"
                  ? dict.events.filterStationary
                  : dict.events.filterOnline;
            const isActive = formatFilter === fmt;
            return (
              <button
                key={fmt}
                type="button"
                onClick={() => {
                  setFormatFilter(fmt);
                  setSelectedDate(null);
                }}
                className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                  isActive
                    ? "border-pine bg-pine text-cream"
                    : "border-pine/30 bg-cream text-pine hover:border-pine"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1 rounded-full border border-pine/30 bg-cream p-1">
          <button
            type="button"
            onClick={() => setViewMode("list")}
            aria-pressed={viewMode === "list"}
            className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
              viewMode === "list"
                ? "bg-pine text-cream"
                : "text-pine hover:bg-pine/10"
            }`}
          >
            {dict.events.viewList}
          </button>
          <button
            type="button"
            onClick={() => setViewMode("calendar")}
            aria-pressed={viewMode === "calendar"}
            className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
              viewMode === "calendar"
                ? "bg-pine text-cream"
                : "text-pine hover:bg-pine/10"
            }`}
          >
            {dict.events.viewCalendar}
          </button>
        </div>
      </div>

      {viewMode === "list" ? (
        <div className="space-y-5">{filteredEvents.map(renderEventCard)}</div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Interactive Month Grid */}
          <div className="rounded-3xl border border-gold/35 bg-cream-soft p-6 shadow-xs">
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                aria-label={lang === "pl" ? "Poprzedni miesiąc" : "Previous month"}
                onClick={() => {
                  setViewMonth((m) => shiftMonth(m.year, m.monthIndex, -1));
                  setSelectedDate(null);
                }}
                className="grid h-9 w-9 place-items-center rounded-full border border-pine/35 text-sm font-bold text-pine transition-colors hover:bg-pine hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                ←
              </button>
              <span className="font-serif text-lg font-semibold uppercase tracking-[0.14em] text-pine">
                {dict.booking.months[viewMonth.monthIndex]} {viewMonth.year}
              </span>
              <button
                type="button"
                aria-label={lang === "pl" ? "Następny miesiąc" : "Next month"}
                onClick={() => {
                  setViewMonth((m) => shiftMonth(m.year, m.monthIndex, 1));
                  setSelectedDate(null);
                }}
                className="grid h-9 w-9 place-items-center rounded-full border border-pine/35 text-sm font-bold text-pine transition-colors hover:bg-pine hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                →
              </button>
            </div>

            <div className="mt-6 grid grid-cols-7 gap-1.5 text-center">
              {dict.booking.weekdays.map((wd) => (
                <div
                  key={wd}
                  className="pb-2 text-xs font-bold uppercase tracking-[0.14em] text-bark/80"
                >
                  {wd}
                </div>
              ))}
              {monthCells.map((cell, idx) => {
                if (!cell.iso || cell.day === null) {
                  return <div key={`empty-${idx}`} className="h-11" />;
                }
                const dayEvents = eventsByDate.get(cell.iso) ?? [];
                const hasEvents = dayEvents.length > 0;
                const isSelected = cell.iso === selectedDate;
                return (
                  <button
                    key={cell.iso}
                    type="button"
                    onClick={() => setSelectedDate(isSelected ? null : cell.iso)}
                    aria-pressed={isSelected}
                    className={`relative flex h-11 flex-col items-center justify-center rounded-xl border text-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                      isSelected
                        ? "border-pine bg-pine font-bold text-cream"
                        : hasEvents
                          ? "border-pine/45 bg-pine/10 font-bold text-pine hover:bg-pine/20"
                          : "border-transparent text-bark/65 hover:bg-cream"
                    }`}
                  >
                    <span>{cell.day}</span>
                    {hasEvents && (
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 h-1.5 w-1.5 rounded-full ${
                          isSelected ? "bg-gold" : "bg-gold-deep"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedDate && (
              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => setSelectedDate(null)}
                  className="text-xs font-bold uppercase tracking-[0.14em] text-pine underline decoration-gold decoration-2 underline-offset-4 hover:text-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                >
                  {dict.events.allMonthEvents}
                </button>
              </div>
            )}
          </div>

          {/* Events for selected date or month */}
          <div className="space-y-5">
            {calendarVisibleEvents.length > 0 ? (
              calendarVisibleEvents.map(renderEventCard)
            ) : (
              <div className="rounded-3xl border border-gold/30 bg-cream-soft p-8 text-center text-sm text-bark">
                {dict.events.noEventsOnDate}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Event registration modal */}
      {activeEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-pine/30 p-4 backdrop-blur-xs"
          onClick={() => {
            setActiveEvent(null);
            setSubmitted(false);
          }}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-gold/40 bg-cream-soft p-7 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-pine/80">
                  {dict.events.formTitle}
                </p>
                <h3 id="event-modal-title" className="mt-1 font-serif text-xl font-semibold text-pine">
                  {activeEvent.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-bark">
                  {formatDate(lang, activeEvent.date)} · {activeEvent.time} · {activeEvent.location}
                </p>
              </div>
              <button
                type="button"
                aria-label={dict.events.closeModal}
                onClick={() => {
                  setActiveEvent(null);
                  setSubmitted(false);
                }}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-pine/30 text-sm font-bold text-pine hover:bg-pine/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                ✕
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 text-center">
                <Image
                  src="/images/botanical-kit/accent-heart-leaf.webp"
                  alt=""
                  width={32}
                  height={32}
                  className="mx-auto h-8 w-8 object-contain"
                />
                <h4 className="mt-3 font-serif text-xl font-medium text-pine">
                  {dict.events.confirmTitle}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-bark">
                  {dict.events.confirmText}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={mailtoHref}
                    className="rounded-full bg-pine px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-cream hover:bg-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  >
                    {dict.events.sendEmailCta}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveEvent(null);
                      setSubmitted(false);
                    }}
                    className="rounded-full border border-pine/40 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-pine hover:bg-pine/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  >
                    {dict.events.closeModal}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-6 space-y-4"
              >
                <label className="block text-sm font-medium text-pine">
                  <span>{dict.events.nameLabel} *</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-pine/30 bg-cream px-3.5 py-2.5 text-sm text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  />
                </label>
                <label className="block text-sm font-medium text-pine">
                  <span>{dict.events.emailLabel} *</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-pine/30 bg-cream px-3.5 py-2.5 text-sm text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  />
                </label>
                <label className="block text-sm font-medium text-pine">
                  <span>{dict.events.phoneLabel} *</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-pine/30 bg-cream px-3.5 py-2.5 text-sm text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  />
                </label>
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="submit"
                    className="rounded-full bg-pine px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-cream hover:bg-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  >
                    {dict.events.submitLabel}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

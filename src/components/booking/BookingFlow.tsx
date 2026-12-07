"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/pl";
import type { AvailableSlot, ScheduleData } from "@/lib/booking";
import { buildMonthGrid, shiftMonth, parseIsoMonth } from "@/lib/calendar";
import { formatDate, site } from "@/lib/site";

interface BookingFlowProps {
  lang: Locale;
  dict: Dictionary;
  schedule: ScheduleData;
}

const STEP_IMAGES = [
  "/images/botanical-kit/icon-calendar.webp",
  "/images/botanical-kit/help-empathy.webp",
  "/images/botanical-kit/icon-mail.webp",
  "/images/botanical-kit/accent-heart-leaf.webp",
];

/**
 * Interactive consultation scheduler:
 * filter by meeting type -> pick an available date on the calendar ->
 * pick a time slot showing compatible meeting types -> submit preliminary request.
 */
export function BookingFlow({ lang, dict, schedule }: BookingFlowProps) {
  const { meetingTypes, slots } = schedule;
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>("all");

  const filteredSlots = useMemo(() => {
    if (selectedTypeFilter === "all") return slots;
    return slots.filter((s) => s.meetingTypeIds.includes(selectedTypeFilter));
  }, [slots, selectedTypeFilter]);

  const initialMonth = useMemo(() => {
    if (slots.length > 0) return parseIsoMonth(slots[0].date);
    return { year: 2026, monthIndex: 11 };
  }, [slots]);

  const [viewMonth, setViewMonth] = useState(initialMonth);
  const [selectedDate, setSelectedDate] = useState<string>(() => slots[0]?.date ?? "");
  const [selectedSlotId, setSelectedSlotId] = useState<string>(() => slots[0]?.id ?? "");

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [chosenTypeId, setChosenTypeId] = useState<string>(() => meetingTypes[0]?.id ?? "individual");
  const [chosenFormat, setChosenFormat] = useState<"stationary" | "online">("stationary");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const slotsByDate = useMemo(() => {
    const map = new Map<string, AvailableSlot[]>();
    for (const slot of filteredSlots) {
      const list = map.get(slot.date) ?? [];
      list.push(slot);
      map.set(slot.date, list);
    }
    return map;
  }, [filteredSlots]);

  const activeDate = useMemo(() => {
    if (selectedDate && slotsByDate.has(selectedDate)) return selectedDate;
    return filteredSlots[0]?.date ?? "";
  }, [selectedDate, slotsByDate, filteredSlots]);

  const slotsForActiveDate = useMemo(
    () => (activeDate ? slotsByDate.get(activeDate) ?? [] : []),
    [activeDate, slotsByDate],
  );

  const activeSlot = useMemo(() => {
    return slotsForActiveDate.find((s) => s.id === selectedSlotId) ?? slotsForActiveDate[0] ?? null;
  }, [slotsForActiveDate, selectedSlotId]);

  const allowedTypesForSlot = useMemo(() => {
    if (!activeSlot) return meetingTypes;
    return meetingTypes.filter((mt) => activeSlot.meetingTypeIds.includes(mt.id));
  }, [activeSlot, meetingTypes]);

  const effectiveTypeId = useMemo(() => {
    if (selectedTypeFilter !== "all" && allowedTypesForSlot.some((t) => t.id === selectedTypeFilter)) {
      return selectedTypeFilter;
    }
    if (allowedTypesForSlot.some((t) => t.id === chosenTypeId)) return chosenTypeId;
    return allowedTypesForSlot[0]?.id ?? "";
  }, [selectedTypeFilter, allowedTypesForSlot, chosenTypeId]);

  const effectiveFormat: "stationary" | "online" = useMemo(() => {
    if (!activeSlot) return chosenFormat;
    if (activeSlot.format === "stationary" || activeSlot.format === "online") {
      return activeSlot.format;
    }
    return chosenFormat;
  }, [activeSlot, chosenFormat]);

  const monthCells = useMemo(
    () => buildMonthGrid(viewMonth.year, viewMonth.monthIndex),
    [viewMonth],
  );

  const formatLabel = (fmt: AvailableSlot["format"]) => {
    if (fmt === "stationary") return dict.booking.formatStationary;
    if (fmt === "online") return dict.booking.formatOnline;
    return dict.booking.formatBoth;
  };

  const handleSelectFilter = (typeId: string) => {
    setSelectedTypeFilter(typeId);
    setSubmitted(false);
    const matching = typeId === "all" ? slots : slots.filter((s) => s.meetingTypeIds.includes(typeId));
    if (matching.length > 0) {
      setSelectedDate(matching[0].date);
      setSelectedSlotId(matching[0].id);
      setViewMonth(parseIsoMonth(matching[0].date));
    }
  };

  const handleSelectDay = (iso: string) => {
    const daySlots = slotsByDate.get(iso);
    if (!daySlots || daySlots.length === 0) return;
    setSelectedDate(iso);
    setSelectedSlotId(daySlots[0].id);
    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSlot) return;
    setSubmitted(true);
  };

  const selectedMeetingObj = meetingTypes.find((m) => m.id === effectiveTypeId);

  const mailtoHref = useMemo(() => {
    if (!activeSlot) return `mailto:${site.email}`;
    const typeName = selectedMeetingObj?.title[lang] ?? effectiveTypeId;
    const fmtText =
      effectiveFormat === "stationary" ? dict.booking.formatStationary : dict.booking.formatOnline;
    const subject =
      lang === "pl"
        ? `Rezerwacja konsultacji: ${activeSlot.date} ${activeSlot.time}`
        : `Consultation request: ${activeSlot.date} ${activeSlot.time}`;
    const body =
      lang === "pl"
        ? `Dzień dobry Pani Justyno,\n\nChciałbym/chciałabym wstępnie zarezerwować termin:\n- Data i godzina: ${activeSlot.date}, ${activeSlot.time}\n- Rodzaj spotkania: ${typeName}\n- Forma: ${fmtText}\n- Imię i nazwisko: ${name}\n- Telefon: ${phone}\n- E-mail: ${email}\n- Wiadomość: ${note || "—"}\n\nPozdrawiam serdecznie`
        : `Hello Justyna,\n\nI would like to request a consultation slot:\n- Date & time: ${activeSlot.date}, ${activeSlot.time}\n- Meeting type: ${typeName}\n- Format: ${fmtText}\n- Name: ${name}\n- Phone: ${phone}\n- E-mail: ${email}\n- Note: ${note || "—"}\n\nBest regards`;
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [activeSlot, selectedMeetingObj, effectiveTypeId, effectiveFormat, lang, dict.booking, name, phone, email, note]);

  return (
    <div className="space-y-12">
      <p className="mx-auto max-w-xl text-center text-base leading-relaxed text-bark">
        {dict.booking.intro}
      </p>

      {/* Meeting type filter */}
      <div>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => handleSelectFilter("all")}
            className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
              selectedTypeFilter === "all"
                ? "border-pine bg-pine text-cream"
                : "border-pine/35 bg-cream-soft text-pine hover:border-pine hover:bg-pine/5"
            }`}
          >
            {dict.booking.filterAllTypes}
          </button>
          {meetingTypes.map((mt) => {
            const isActive = selectedTypeFilter === mt.id;
            return (
              <button
                key={mt.id}
                type="button"
                onClick={() => handleSelectFilter(mt.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                  isActive
                    ? "border-pine bg-pine text-cream"
                    : "border-pine/35 bg-cream-soft text-pine hover:border-pine hover:bg-pine/5"
                }`}
              >
                <span>{mt.title[lang]}</span>
                <span className={isActive ? "text-cream/85" : "text-bark/80"}>
                  ({mt.durationMin} {dict.booking.minutes})
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected meeting type hint card */}
        {selectedTypeFilter !== "all" && (
          <div className="mx-auto mt-5 flex max-w-2xl items-center gap-4 rounded-2xl border border-gold/35 bg-cream-soft px-6 py-4">
            {(() => {
              const activeMt = meetingTypes.find((m) => m.id === selectedTypeFilter);
              if (!activeMt) return null;
              return (
                <>
                  <Image
                    src={activeMt.icon}
                    alt=""
                    width={56}
                    height={56}
                    className="h-14 w-14 shrink-0 object-contain"
                  />
                  <div>
                    <p className="font-serif text-lg font-semibold text-pine">
                      {activeMt.title[lang]} · {activeMt.durationMin} {dict.booking.minutes}
                    </p>
                    <p className="mt-1 text-sm text-bark">{activeMt.description[lang]}</p>
                  </div>
                </>
              );
            })()}
          </div>
        )}
      </div>

      {/* Calendar + Available time slots */}
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: Month calendar */}
        <div className="rounded-3xl border border-gold/35 bg-cream-soft p-6 shadow-xs sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-serif text-xl font-semibold text-pine">
              {dict.booking.chooseDate}
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={lang === "pl" ? "Poprzedni miesiąc" : "Previous month"}
                onClick={() => setViewMonth((m) => shiftMonth(m.year, m.monthIndex, -1))}
                className="grid h-9 w-9 place-items-center rounded-full border border-pine/35 text-sm font-bold text-pine transition-colors hover:bg-pine hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                ←
              </button>
              <span className="min-w-36 text-center font-serif text-base font-semibold uppercase tracking-[0.12em] text-pine">
                {dict.booking.months[viewMonth.monthIndex]} {viewMonth.year}
              </span>
              <button
                type="button"
                aria-label={lang === "pl" ? "Następny miesiąc" : "Next month"}
                onClick={() => setViewMonth((m) => shiftMonth(m.year, m.monthIndex, 1))}
                className="grid h-9 w-9 place-items-center rounded-full border border-pine/35 text-sm font-bold text-pine transition-colors hover:bg-pine hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                →
              </button>
            </div>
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
              const daySlots = slotsByDate.get(cell.iso) ?? [];
              const hasSlots = daySlots.length > 0;
              const isSelected = cell.iso === activeDate;
              return (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={!hasSlots}
                  onClick={() => handleSelectDay(cell.iso!)}
                  aria-pressed={isSelected}
                  className={`relative flex h-11 flex-col items-center justify-center rounded-xl border text-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                    isSelected
                      ? "border-pine bg-pine font-bold text-cream shadow-xs"
                      : hasSlots
                        ? "border-pine/35 bg-pine/10 font-bold text-pine hover:border-pine hover:bg-pine/20"
                        : "border-transparent text-bark/40 cursor-not-allowed"
                  }`}
                >
                  <span>{cell.day}</span>
                  {hasSlots && (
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
        </div>

        {/* Right: Slots for active date */}
        <div className="rounded-3xl border border-gold/35 bg-cream-soft p-6 shadow-xs sm:p-7">
          <h2 className="font-serif text-xl font-semibold text-pine">
            {dict.booking.chooseSlot}
          </h2>
          {activeDate && (
            <p className="mt-1 text-sm font-medium text-bark">
              {dict.booking.slotsForDate}:{" "}
              <span className="font-semibold text-pine">{formatDate(lang, activeDate)}</span>
            </p>
          )}

          {slotsForActiveDate.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-gold/25 bg-cream p-5 text-sm text-bark">
              {dict.booking.noSlotsForFilter}
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {slotsForActiveDate.map((slot) => {
                const isSelected = activeSlot?.id === slot.id;
                const compatibleTitles = slot.meetingTypeIds
                  .map((id) => meetingTypes.find((m) => m.id === id)?.title[lang])
                  .filter(Boolean);

                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => {
                      setSelectedSlotId(slot.id);
                      setSubmitted(false);
                    }}
                    aria-pressed={isSelected}
                    className={`w-full rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                      isSelected
                        ? "border-pine bg-pine/10 ring-1 ring-pine"
                        : "border-gold/35 bg-cream hover:border-pine/50"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-serif text-xl font-semibold text-pine">
                        {slot.time}
                      </span>
                      <span className="rounded-full border border-pine/25 bg-cream-soft px-3 py-1 text-xs font-semibold text-pine">
                        {formatLabel(slot.format)}
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.1em] text-bark/85">
                      {dict.booking.availableForLabel}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {compatibleTitles.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-gold/20 px-2.5 py-0.5 text-xs font-medium text-pine-deep"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Preliminary booking form for selected slot */}
      {activeSlot && (
        <div className="mx-auto max-w-3xl rounded-3xl border border-gold/40 bg-cream-soft p-7 shadow-xs sm:p-9">
          {submitted ? (
            <div className="text-center">
              <Image
                src="/images/botanical-kit/accent-heart-leaf.webp"
                alt=""
                width={32}
                height={32}
                className="mx-auto h-8 w-8 object-contain"
              />
              <h2 className="mt-3 font-serif text-2xl font-medium text-pine">
                {dict.booking.confirmTitle}
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-bark">
                {dict.booking.confirmText}
              </p>
              <div className="mx-auto mt-5 max-w-md rounded-2xl border border-gold/30 bg-cream p-4 text-left text-sm text-pine">
                <p>
                  <strong>{dict.booking.selectedSummary}:</strong>{" "}
                  {formatDate(lang, activeSlot.date)}, {activeSlot.time}
                </p>
                <p className="mt-1">
                  <strong>{dict.booking.typeLabel}:</strong>{" "}
                  {selectedMeetingObj?.title[lang]}
                </p>
                <p className="mt-1">
                  <strong>{dict.booking.formatLabel}:</strong>{" "}
                  {effectiveFormat === "stationary"
                    ? dict.booking.formatStationary
                    : dict.booking.formatOnline}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-full bg-pine px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                >
                  {dict.booking.sendEmailCta}
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-full border border-pine/45 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-pine transition-colors hover:bg-pine/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                >
                  {dict.booking.resetCta}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/25 pb-4">
                <h2 className="font-serif text-xl font-semibold text-pine">
                  {dict.booking.formTitle}
                </h2>
                <span className="rounded-full border border-pine/30 bg-cream px-4 py-1.5 text-xs font-bold text-pine">
                  {formatDate(lang, activeSlot.date)} · {activeSlot.time}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-pine">
                  <span>{dict.booking.typeLabel}</span>
                  <select
                    value={effectiveTypeId}
                    onChange={(e) => setChosenTypeId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-pine/30 bg-cream px-3.5 py-2.5 text-sm text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  >
                    {allowedTypesForSlot.map((mt) => (
                      <option key={mt.id} value={mt.id}>
                        {mt.title[lang]} ({mt.durationMin} {dict.booking.minutes})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-sm font-medium text-pine">
                  <span>{dict.booking.formatLabel}</span>
                  {activeSlot.format === "both" ? (
                    <select
                      value={effectiveFormat}
                      onChange={(e) =>
                        setChosenFormat(e.target.value as "stationary" | "online")
                      }
                      className="mt-1.5 w-full rounded-xl border border-pine/30 bg-cream px-3.5 py-2.5 text-sm text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                    >
                      <option value="stationary">{dict.booking.formatStationary}</option>
                      <option value="online">{dict.booking.formatOnline}</option>
                    </select>
                  ) : (
                    <input
                      type="text"
                      readOnly
                      value={formatLabel(activeSlot.format)}
                      className="mt-1.5 w-full rounded-xl border border-pine/20 bg-cream-deep/60 px-3.5 py-2.5 text-sm text-pine"
                    />
                  )}
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block text-sm font-medium text-pine">
                  <span>{dict.booking.nameLabel} *</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-pine/30 bg-cream px-3.5 py-2.5 text-sm text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  />
                </label>
                <label className="block text-sm font-medium text-pine">
                  <span>{dict.booking.emailLabel} *</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-pine/30 bg-cream px-3.5 py-2.5 text-sm text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  />
                </label>
                <label className="block text-sm font-medium text-pine">
                  <span>{dict.booking.phoneLabel} *</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-pine/30 bg-cream px-3.5 py-2.5 text-sm text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  />
                </label>
              </div>

              <label className="block text-sm font-medium text-pine">
                <span>{dict.booking.noteLabel}</span>
                <textarea
                  rows={3}
                  value={note}
                  placeholder={dict.booking.notePlaceholder}
                  onChange={(e) => setNote(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-pine/30 bg-cream px-3.5 py-2.5 text-sm text-pine placeholder:text-bark/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-pine px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-cream shadow-sm transition-colors hover:bg-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                >
                  {dict.booking.submitLabel}
                </button>
                <a
                  href={site.phoneHref}
                  className="text-xs font-bold uppercase tracking-[0.14em] text-pine underline decoration-gold decoration-2 underline-offset-4 hover:text-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                >
                  {dict.booking.callCta}
                </a>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Compact 4-step guide */}
      <ol className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {dict.booking.steps.map((step, index) => (
          <li
            key={step.title}
            className="flex flex-col items-center rounded-3xl border border-gold/30 bg-cream-soft px-5 py-6 text-center"
          >
            <Image
              src={STEP_IMAGES[index] ?? STEP_IMAGES[0]}
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
            <span className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-pine/80">
              {index + 1}
            </span>
            <h3 className="mt-1 font-serif text-base font-semibold uppercase tracking-[0.12em] text-pine">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-bark">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

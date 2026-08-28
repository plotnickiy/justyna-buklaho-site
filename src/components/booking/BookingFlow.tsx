"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { infoBookingProvider } from "@/lib/booking";
import { site } from "@/lib/site";
import type { Dictionary } from "@/i18n/pl";

interface BookingFlowProps {
  dict: Dictionary;
}

const stepIcons = ["icon-calendar", "icon-hands-heart", "icon-mail", "icon-heart-line"];

/**
 * Multi-step booking skeleton. Today it renders the informational state
 * (online booking in preparation). When a real BookingProvider is wired in,
 * the enabled branch becomes the interactive flow:
 * date → time → client details → confirmation.
 */
export function BookingFlow({ dict }: BookingFlowProps) {
  const [enabled, setEnabled] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    infoBookingProvider.isEnabled().then((v) => {
      if (!cancelled) setEnabled(v);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (enabled === null) return null;

  return (
    <div>
      <p className="mx-auto max-w-[560px] text-center text-[14.5px] leading-[1.9]">
        {dict.booking.intro}
      </p>

      <ol className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {dict.booking.steps.map((step, index) => (
          <li
            key={step.title}
            className="flex flex-col items-center rounded-3xl border border-gold/30 bg-cream-soft px-5 py-7 text-center"
          >
            <span className="grid h-[58px] w-[58px] place-items-center rounded-full border border-gold/40 bg-cream">
              <Image
                src={`/redesign/icons/${stepIcons[index]}.svg`}
                alt=""
                width={30}
                height={30}
                className="h-[30px] w-[30px]"
              />
            </span>
            <span className="mt-4 text-[10.5px] font-bold uppercase tracking-[0.24em] text-gold-deep">
              {index + 1}
            </span>
            <h3 className="mt-1 font-serif text-[16px] font-semibold uppercase tracking-[0.14em] text-pine">
              {step.title}
            </h3>
            <p className="mt-2 text-[12.5px] leading-relaxed text-bark/85">{step.text}</p>
          </li>
        ))}
      </ol>

      {!enabled && (
        <div className="mx-auto mt-12 max-w-[560px] rounded-3xl border border-gold/40 bg-cream-soft px-8 py-8 text-center">
          <Image
            src="/redesign/icons/icon-heart.svg"
            alt=""
            width={16}
            height={15}
            className="mx-auto"
          />
          <h2 className="mt-3 font-serif text-[19px] uppercase tracking-[0.18em] text-pine">
            {dict.booking.statusTitle}
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-bark/90">
            {dict.booking.statusNote}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2.5 rounded-full bg-pine px-7 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
            >
              <Image src="/redesign/icons/icon-phone.svg" alt="" width={15} height={15} />
              {dict.booking.callCta}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2.5 rounded-full border border-pine/50 px-7 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.16em] text-pine transition-colors hover:border-pine hover:bg-pine/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
            >
              <Image src="/redesign/icons/icon-mail.svg" alt="" width={15} height={15} />
              {dict.booking.mailCta}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

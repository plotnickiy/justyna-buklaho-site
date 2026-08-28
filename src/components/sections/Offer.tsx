import Image from "next/image";
import { CTAButton, GhostLink } from "@/components/ui/CTAButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/pl";

interface OfferProps {
  lang: Locale;
  dict: Dictionary;
}

export function Offer({ lang, dict }: OfferProps) {
  return (
    <section id="oferta" className="relative overflow-hidden">
      <Image
        src="/images/decor/bright/botanical-vertical-spray-bright.webp"
        alt=""
        width={300}
        height={950}
        className="pointer-events-none absolute -right-8 bottom-0 hidden h-auto w-[230px] mix-blend-multiply lg:block"
      />
      <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-20 lg:px-12">
        <SectionHeading title={dict.offer.title} />
        <div className="mt-12 grid items-center gap-10 md:grid-cols-[1fr_1fr] lg:pr-28">
          <div className="rounded-3xl border border-gold/35 bg-cream-soft px-8 py-10 text-center shadow-[0_2px_24px_-14px_rgba(46,91,51,0.18)]">
            <Image
              src="/redesign/decor/decor-sprig.svg"
              alt=""
              width={34}
              height={68}
              className="mx-auto h-[68px] w-auto"
            />
            <h3 className="mt-5 font-serif text-[17px] font-semibold uppercase leading-[1.6] tracking-[0.2em] text-pine">
              {dict.offer.cardTitle}
            </h3>
            <p className="mx-auto mt-3 max-w-[280px] text-[13.5px] leading-[1.7]">
              {dict.offer.cardText}
            </p>
          </div>
          <div>
            <p className="max-w-[420px] text-[14.5px] leading-[1.9]">{dict.offer.text}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <CTAButton href={`/${lang}/rezerwacja`} label={dict.offer.cta} />
              <GhostLink href={`/${lang}/warunki-konsultacji`} label={dict.offer.conditions} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

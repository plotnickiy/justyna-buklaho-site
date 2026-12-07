import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/pl";

interface OfferProps {
  dict: Dictionary;
}

/**
 * "Oferta / konsultacje" section (#oferta):
 * Warm honey-cream watercolor background with the botanical branch rising over
 * the bottom-right edge of the About portrait to visually bridge both sections.
 */
export function Offer({ dict }: OfferProps) {
  return (
    <section
      id="oferta"
      className="section-watercolor-warm relative z-20 py-12 md:py-16"
    >
      <Image
        src="/images/botanical-kit/branch-sidebar.webp"
        alt=""
        width={240}
        height={691}
        className="pointer-events-none absolute -top-24 right-0 z-30 hidden h-auto w-32 opacity-90 mix-blend-multiply md:block md:-top-32 md:w-36 lg:-top-36 lg:w-40 xl:-top-40 xl:w-44 2xl:right-2 2xl:w-52"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-12">
        <SectionHeading title={dict.offer.title} />
        <div className="mt-8 grid items-center gap-6 md:mt-10 md:grid-cols-[1.12fr_0.88fr] md:gap-10 md:pr-28 lg:pr-36 xl:pr-40 2xl:pr-24">
          <div className="flex items-center gap-5 rounded-2xl border border-gold/35 bg-cream-soft/90 px-6 py-6 shadow-[0_4px_24px_-12px_rgba(46,91,51,0.15)] sm:gap-6 sm:px-8 sm:py-8">
            <Image
              src="/images/botanical-kit/branch-offer-sprig.webp"
              alt=""
              width={266}
              height={579}
              className="h-24 w-auto shrink-0 object-contain sm:h-28"
            />
            <div className="text-left">
              <h3 className="font-serif text-base font-semibold uppercase leading-snug tracking-[0.16em] text-pine md:text-lg">
                {dict.offer.cardTitle}
              </h3>
              <p className="mt-2 max-w-[300px] text-sm leading-relaxed text-bark">
                {dict.offer.cardText}
              </p>
            </div>
          </div>

          <div className="px-1 md:px-2">
            <p className="max-w-[420px] font-serif text-base leading-relaxed text-pine sm:text-lg">
              {dict.offer.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { CTAButton } from "@/components/ui/CTAButton";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/pl";

interface HeroProps {
  lang: Locale;
  dict: Dictionary;
}

/**
 * Unified proportional Hero for desktop, tablet, and mobile:
 * Scales proportionally with viewport width/zoom, places heading on the left
 * over the sunlit portrait, and uses a single compact booking icon button at the bottom-left on mobile.
 */
export function Hero({ lang, dict }: HeroProps) {
  return (
    <section className="relative bg-cream">
      <div className="relative mx-auto flex aspect-[16/11] w-full max-w-6xl items-center overflow-hidden sm:aspect-[16/9.5] md:aspect-[16/8.5]">
        <Image
          src="/images/general-justyna.jpg"
          alt={dict.hero.imageAlt}
          fill
          priority
          sizes="(min-width: 1280px) 1152px, 100vw"
          className="object-cover object-[76%_16%] select-none lg:object-[78%_16%]"
        />

        {/* Soft watercolor blends (left readability, right dissolve, smooth bottom transition) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[64%] bg-gradient-to-r from-cream via-cream/85 via-55% to-transparent sm:w-[58%] md:w-[56%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-cream to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-cream via-cream/75 to-transparent sm:h-24 md:h-32"
        />

        <div className="relative z-10 w-[60%] px-4 py-5 sm:w-[56%] sm:px-6 md:w-[52%] md:px-8 lg:px-12">
          <h1 className="font-serif text-lg font-medium leading-snug text-pine sm:text-2xl md:text-3xl lg:text-4xl">
            {dict.hero.title}
          </h1>

          {/* Tablet / Desktop CTA button */}
          <div className="mt-5 hidden items-center md:flex">
            <CTAButton href={`/${lang}/rezerwacja`} label={dict.hero.cta} />
          </div>
        </div>

        {/* Mobile (< md): single compact circular booking icon button tucked into the bottom-left of the photo */}
        <div className="absolute bottom-2.5 left-4 z-20 flex items-center md:hidden">
          <Link
            href={`/${lang}/rezerwacja`}
            aria-label={dict.hero.cta}
            title={dict.hero.cta}
            className="grid h-10 w-10 place-items-center rounded-full bg-pine text-cream shadow-sm transition-transform active:scale-95 hover:bg-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            <Image
              src="/redesign/icons/icon-calendar.svg"
              alt=""
              width={18}
              height={18}
              className="h-4.5 w-4.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

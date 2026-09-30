import Image from "next/image";
import { CTAButton, GhostLink } from "@/components/ui/CTAButton";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/pl";

interface HeroProps {
  lang: Locale;
  dict: Dictionary;
}

/**
 * Editorial hero built around general-justyna.jpg: the photo already contains
 * the watercolor background and a large negative space on the left, where the
 * heading lives. Desktop = text inside the image's negative space; mobile =
 * text above a right-focused crop.
 */
export function Hero({ lang, dict }: HeroProps) {
  return (
    <section className="relative">
      {/* Desktop / tablet: single composition — text inside the image's left negative space */}
      <div className="relative hidden md:block">
        <Image
          src="/images/general-justyna.jpg"
          alt={dict.hero.imageAlt}
          width={1600}
          height={1067}
          priority
          sizes="(min-width: 1280px) calc(100vw - 300px), (min-width: 1024px) calc(100vw - 280px), 100vw"
          className="h-auto w-full select-none"
        />
        <div className="absolute inset-y-0 left-0 flex items-center">
          <div className="max-w-[48%] px-6 md:px-8 lg:max-w-[44%] lg:px-10 xl:max-w-[42%] xl:px-16">
            <h1 className="font-serif text-[28px] font-medium leading-[1.25] text-pine md:text-[30px] lg:text-[38px] xl:text-[46px]">
              {dict.hero.title}
            </h1>
            <div className="mt-6 flex flex-col items-start gap-4 md:mt-7 lg:mt-8">
              <CTAButton href={`/${lang}/rezerwacja`} label={dict.hero.cta} />
              <GhostLink href={`/${lang}/warunki-konsultacji`} label={dict.hero.conditions} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: text first, then a right-focused crop that keeps the face intact */}
      <div className="md:hidden">
        <div className="px-5 pt-8">
          <h1 className="font-serif text-[28px] font-medium leading-[1.26] text-pine sm:text-[32px]">
            {dict.hero.title}
          </h1>
          <div className="mt-6 flex flex-col items-start gap-4">
            <CTAButton href={`/${lang}/rezerwacja`} label={dict.hero.cta} />
            <GhostLink href={`/${lang}/warunki-konsultacji`} label={dict.hero.conditions} />
          </div>
        </div>
        <div className="relative mt-6 aspect-[4/3] w-full">
          <Image
            src="/images/general-justyna.jpg"
            alt={dict.hero.imageAlt}
            fill
            sizes="100vw"
            className="object-cover object-[74%_22%]"
          />
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/pl";

/**
 * Unified proportional "O mnie" / "About me" section (#o-mnie):
 * Scales proportionally on desktop & mobile, places text on the left over the sunlit portrait,
 * centers the section heading and heart ornament directly over the text column,
 * and leaves room at the bottom-right for the overlapping Offer botanical branch.
 */
export function About({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="o-mnie"
      className="relative z-10 border-t border-gold/20 bg-cream-soft/60"
    >
      <div className="relative flex aspect-[16/12] w-full items-center sm:aspect-[16/10] md:aspect-[16/8.6] lg:max-h-[76vh] lg:min-h-[440px]">
        {/* Full-bleed proportional photo layer */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            src="/images/o-mnie.jpg"
            alt={dict.about.imageAlt}
            fill
            sizes="(min-width: 1280px) calc(100vw - 300px), (min-width: 1024px) calc(100vw - 280px), 100vw"
            className="object-cover object-[78%_26%] select-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-[72%] bg-gradient-to-r from-cream via-cream/90 via-60% to-transparent sm:w-[60%] md:w-[54%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-cream/90 to-transparent md:h-20"
          />
        </div>

        {/* Text overlay on the left — heading + heart centered directly inside the text block */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 md:px-8 lg:px-12">
          <div className="w-[68%] max-w-[440px] sm:w-[58%] md:w-[48%]">
            <SectionHeading title={dict.about.title} align="center" />
            <p className="mt-3 font-serif text-sm font-medium leading-snug text-pine sm:mt-4 sm:text-lg md:text-xl">
              {dict.about.lead}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-bark sm:mt-3 sm:text-sm">
              {dict.about.body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

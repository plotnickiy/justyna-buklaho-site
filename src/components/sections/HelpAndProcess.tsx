import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionDivider } from "@/components/ui/SectionDivider";
import type { Dictionary } from "@/i18n/pl";

const HELP_ICON_MAP: Record<string, string> = {
  "icon-leaf-circle": "/images/botanical-kit/help-crisis.webp",
  "icon-vase-heart": "/images/botanical-kit/help-perinatal.webp",
  "icon-parent-child": "/images/botanical-kit/help-parents.webp",
  "icon-hand-heart": "/images/botanical-kit/help-empathy.webp",
};

const PROCESS_STEP_IMAGES = [
  "/images/botanical-kit/step-understand.webp",
  "/images/botanical-kit/step-accompany.webp",
  "/images/botanical-kit/step-strengthen.webp",
];

/**
 * First standalone section (#w-czym-pomagam):
 * Compact 2x2 grid on mobile (fits comfortably on one screen) and 4 columns on desktop.
 */
export function HelpSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="w-czym-pomagam" className="relative bg-cream py-9 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-12">
        <SectionHeading title={dict.help.title} />
        <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-6 lg:mt-10 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-gold/25">
          {dict.help.items.map((item) => {
            const imgSrc = HELP_ICON_MAP[item.icon] ?? "/images/botanical-kit/help-crisis.webp";
            return (
              <div
                key={item.title}
                className="flex flex-col items-center px-1.5 text-center sm:px-4 lg:px-6"
              >
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-cream-soft/75 p-1.5 md:h-24 md:w-24 md:p-2">
                  <Image
                    src={imgSrc}
                    alt=""
                    width={160}
                    height={160}
                    className="h-12 w-12 object-contain md:h-20 md:w-20"
                  />
                </span>
                <h3 className="mt-2 max-w-[190px] font-serif text-xs font-semibold uppercase leading-snug tracking-[0.1em] text-pine md:mt-3 md:max-w-[210px] md:text-sm md:tracking-[0.12em]">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-[190px] text-xs leading-snug text-bark md:mt-2.5 md:max-w-[220px] md:text-sm md:leading-relaxed">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Second standalone section (#jak-wyglada-wsparcie):
 * Compact horizontal step rows on mobile so all 3 fit on screen, and 3 wreath columns on desktop.
 */
export function ProcessSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="jak-wyglada-wsparcie" className="relative bg-cream-soft/80 py-9 md:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-12">
        <SectionHeading title={dict.process.title} />
        <div className="relative mt-7 md:mt-11">
          {/* Connecting botanical vine behind the 3 step wreaths on desktop */}
          <Image
            src="/images/botanical-kit/process-vine.webp"
            alt=""
            width={1316}
            height={231}
            className="pointer-events-none absolute left-[10%] right-[10%] top-8 hidden h-auto w-[80%] select-none opacity-85 md:block"
          />

          <ol className="relative z-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-8">
            {dict.process.steps.map((step, index) => {
              const stepImg = PROCESS_STEP_IMAGES[index] ?? PROCESS_STEP_IMAGES[0];
              return (
                <li
                  key={step.title}
                  className="flex flex-row items-center gap-3.5 text-left md:flex-col md:gap-0 md:text-center"
                >
                  <span className="relative grid h-16 w-16 shrink-0 place-items-center rounded-full bg-cream/85 p-1 md:h-28 md:w-28 lg:h-32 lg:w-32">
                    <span className="absolute -left-1 -top-1 z-10 grid h-6 w-6 place-items-center rounded-full border border-sage/45 bg-cream font-serif text-xs font-semibold text-pine shadow-2xs md:left-0 md:top-0 md:h-8 md:w-8 md:text-sm">
                      {index + 1}
                    </span>
                    <Image
                      src={stepImg}
                      alt=""
                      width={399}
                      height={399}
                      className="h-14 w-14 object-contain md:h-28 md:w-28 lg:h-32 lg:w-32"
                    />
                  </span>
                  <div>
                    <h3 className="font-serif text-sm font-semibold uppercase tracking-[0.14em] text-pine md:mt-4 md:text-base md:tracking-[0.16em]">
                      {step.title}
                    </h3>
                    <p className="mt-1 max-w-[260px] text-xs leading-snug text-bark md:mt-2 md:max-w-[240px] md:text-sm md:leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Combined wrapper rendering both standalone sections separated by SectionDivider. */
export function HelpAndProcess({ dict }: { dict: Dictionary }) {
  return (
    <>
      <HelpSection dict={dict} />
      <SectionDivider variant="umbel" />
      <ProcessSection dict={dict} />
    </>
  );
}

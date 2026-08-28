import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/pl";

/**
 * Compact combined panel: "W czym pomagam" (left) and
 * "Jak wygląda wsparcie" (right) on desktop; stacked vertically on mobile.
 */
export function HelpAndProcess({ dict }: { dict: Dictionary }) {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-12">
        <div className="grid gap-12 rounded-[2.5rem] bg-cream-soft px-6 py-12 shadow-[0_2px_24px_-14px_rgba(46,91,51,0.15)] md:grid-cols-2 md:gap-0 md:px-10 md:py-14 lg:px-14">
          <div id="w-czym-pomagam" className="scroll-mt-24 md:pr-10 lg:pr-14">
            <SectionHeading title={dict.help.title} />
            <div className="mt-9 grid gap-x-6 gap-y-8 sm:grid-cols-2">
              {dict.help.items.map((item) => (
                <div key={item.title} className="flex flex-col items-center text-center">
                  <span className="grid h-[56px] w-[56px] shrink-0 place-items-center rounded-full border border-gold/40 bg-cream">
                    <Image
                      src={`/redesign/icons/${item.icon}.svg`}
                      alt=""
                      width={40}
                      height={40}
                      className="h-[40px] w-[40px]"
                    />
                  </span>
                  <h3 className="mt-3.5 max-w-[210px] font-serif text-[13.5px] font-semibold uppercase leading-[1.55] tracking-[0.14em] text-pine">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[220px] text-[12.5px] leading-[1.65]">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            id="jak-wyglada-wsparcie"
            className="scroll-mt-24 border-t border-gold/25 pt-10 md:border-l md:border-t-0 md:pl-10 md:pt-0 lg:pl-14"
          >
            <SectionHeading title={dict.process.title} />
            <ol className="mt-9 flex flex-col gap-7">
              {dict.process.steps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-5">
                  <span className="relative grid h-[64px] w-[64px] shrink-0 place-items-center self-center rounded-full border border-sage/45 bg-cream">
                    <span className="absolute -left-2 -top-2 grid h-7 w-7 place-items-center rounded-full border border-sage/50 bg-cream font-serif text-[13px] text-pine">
                      {index + 1}
                    </span>
                    <Image
                      src={`/redesign/icons/${step.icon}.svg`}
                      alt=""
                      width={32}
                      height={40}
                      className="h-[38px] w-auto"
                    />
                  </span>
                  <div className="max-w-[260px]">
                    <h3 className="font-serif text-[14px] font-semibold uppercase tracking-[0.18em] text-pine">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-[1.65]">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

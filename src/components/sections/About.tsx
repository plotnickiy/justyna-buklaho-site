import Image from "next/image";
import type { Dictionary } from "@/i18n/pl";

export function About({ dict }: { dict: Dictionary }) {
  return (
    <section id="o-mnie" className="relative scroll-mt-24 overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-10 md:grid-cols-[0.85fr_1.15fr] md:gap-6 md:py-12 lg:px-12">
        <div className="max-w-[440px]">
          <h2 className="font-serif text-[26px] uppercase tracking-[0.28em] text-pine">
            {dict.about.title}
          </h2>
          <div aria-hidden="true" className="mt-4 flex items-center gap-3">
            <span className="h-px w-14 bg-gold/70" />
            <Image src="/redesign/icons/icon-heart.svg" alt="" width={15} height={14} />
          </div>
          <p className="mt-7 font-serif text-[21px] leading-[1.5] text-pine">{dict.about.lead}</p>
          <p className="mt-5 text-[14.5px] leading-[1.9]">{dict.about.body}</p>
        </div>
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[3rem] bg-[radial-gradient(closest-side,rgba(217,169,74,0.2),transparent)] blur-2xl"
          />
          <Image
            src="/images/o-mnie.jpg"
            alt={dict.about.imageAlt}
            width={1040}
            height={1300}
            sizes="(min-width: 768px) 52vw, 100vw"
            className="relative mx-auto aspect-[4/5] w-full max-w-[520px] rounded-[2.5rem] object-cover object-[78%_25%]"
          />
        </div>
      </div>
    </section>
  );
}

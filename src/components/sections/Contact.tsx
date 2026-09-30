import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";
import type { Dictionary } from "@/i18n/pl";

export function Contact({ dict }: { dict: Dictionary }) {
  return (
    <section id="kontakt" className="relative overflow-hidden">
      <Image
        src="/images/decor/bright/botanical-diagonal-branch-bright.webp"
        alt=""
        width={260}
        height={340}
        className="pointer-events-none absolute -top-8 right-0 hidden h-auto w-[240px] mix-blend-multiply lg:block"
      />
      <Image
        src="/images/decor/bright/botanical-bottom-garland-bright.webp"
        alt=""
        width={420}
        height={280}
        className="pointer-events-none absolute -left-16 bottom-0 hidden h-auto w-[420px] mix-blend-multiply lg:block"
      />
      <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-16 md:pt-20 lg:px-12">
        <SectionHeading title={dict.contact.title} />
        <div className="mt-14 grid gap-12 text-center sm:grid-cols-3">
          <div className="flex flex-col items-center">
            <a
              href={site.phoneHref}
              className="text-pine transition-colors hover:text-pine-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
            >
              <Image
                src="/redesign/icons/icon-phone.svg"
                alt=""
                width={34}
                height={34}
                className="mx-auto h-[34px] w-[34px]"
              />
              <span className="mt-4 block font-serif text-[19px] tracking-[0.04em]">
                {site.phoneDisplay}
              </span>
            </a>
            <p className="mt-2 text-[12.5px] tracking-[0.06em] text-bark/80">
              {dict.contact.phoneCaption}
            </p>
          </div>
          <div className="flex flex-col items-center">
            <a
              href={`mailto:${site.email}`}
              className="text-pine transition-colors hover:text-pine-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
            >
              <Image
                src="/redesign/icons/icon-mail.svg"
                alt=""
                width={34}
                height={34}
                className="mx-auto h-[34px] w-[34px]"
              />
              <span className="mt-4 block break-all font-serif text-[17px] tracking-[0.02em]">
                {site.email}
              </span>
            </a>
            <p className="mt-2 text-[12.5px] tracking-[0.06em] text-bark/80">
              {dict.contact.emailCaption}
            </p>
          </div>
          <div className="flex flex-col items-center">
            <a
              href="https://maps.google.com/?q=ul.+Wojska+Polskiego+14a%2F1,+16-300+Augustów"
              target="_blank"
              rel="noopener noreferrer"
              className="group text-pine transition-colors hover:text-pine-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
            >
              <Image
                src="/redesign/icons/icon-pin.svg"
                alt=""
                width={34}
                height={34}
                className="mx-auto h-[34px] w-[34px] transition-transform duration-300 group-hover:scale-110"
              />
              <span className="mt-4 block whitespace-pre-line font-serif text-[17px] leading-[1.6] tracking-[0.02em] group-hover:underline underline-offset-4 decoration-gold">
                {site.address}
              </span>
            </a>
            <p className="mt-2 text-[12.5px] tracking-[0.06em] text-bark/90">
              {dict.contact.addressCaption}
            </p>
            <a
              href="https://maps.google.com/?q=ul.+Wojska+Polskiego+14a%2F1,+16-300+Augustów"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.16em] text-pine underline decoration-gold/60 underline-offset-4 hover:decoration-gold hover:text-pine-deep"
            >
              <span>{dict.contact.openMap}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";
import type { Dictionary } from "@/i18n/pl";

/**
 * Contact section (#kontakt):
 * Golden-mustard watercolor wash echoing the left sidebar, keeping all 3 contact
 * blocks aligned in a single horizontal row on both desktop and mobile.
 */
export function Contact({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="kontakt"
      className="section-watercolor-gold relative overflow-hidden border-t border-gold/30"
    >
      <Image
        src="/images/botanical-kit/branch-offer-sprig.webp"
        alt=""
        width={266}
        height={579}
        className="pointer-events-none absolute -top-4 right-2 hidden h-auto w-40 opacity-80 mix-blend-multiply lg:block"
      />
      <Image
        src="/images/botanical-kit/divider-umbel.webp"
        alt=""
        width={1125}
        height={209}
        className="pointer-events-none absolute bottom-2 left-6 hidden h-auto w-80 opacity-65 mix-blend-multiply lg:block"
      />
      <div className="relative mx-auto max-w-5xl px-3 pb-10 pt-10 sm:px-6 md:pb-16 md:pt-16 lg:px-12">
        <SectionHeading title={dict.contact.title} />
        <div className="mt-8 grid grid-cols-3 gap-1 divide-x divide-gold/30 text-center sm:mt-12 sm:gap-0">
          <div className="flex flex-col items-center px-1 sm:px-4">
            <a
              href={site.phoneHref}
              className="text-pine transition-colors hover:text-pine-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
            >
              <Image
                src="/images/botanical-kit/icon-phone.webp"
                alt=""
                width={44}
                height={44}
                className="mx-auto h-8 w-8 object-contain sm:h-11 sm:w-11"
              />
              <span className="mt-2 block font-serif text-xs font-semibold tracking-[0.02em] sm:mt-3.5 sm:text-lg sm:font-medium sm:tracking-[0.04em]">
                {site.phoneDisplay}
              </span>
            </a>
            <p className="mt-1 hidden text-xs leading-tight tracking-[0.04em] text-bark/85 sm:block">
              {dict.contact.phoneCaption}
            </p>
          </div>

          <div className="flex flex-col items-center px-1 sm:px-4">
            <a
              href={`mailto:${site.email}`}
              className="w-full text-pine transition-colors hover:text-pine-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
            >
              <Image
                src="/images/botanical-kit/icon-mail.webp"
                alt=""
                width={44}
                height={44}
                className="mx-auto h-8 w-8 object-contain sm:h-11 sm:w-11"
              />
              <span className="mt-2 block break-all font-serif text-xs font-semibold tracking-[0.01em] sm:mt-3.5 sm:text-base sm:font-medium sm:tracking-[0.02em]">
                {site.email}
              </span>
            </a>
            <p className="mt-1 hidden text-xs leading-tight tracking-[0.04em] text-bark/85 sm:block">
              {dict.contact.emailCaption}
            </p>
          </div>

          <div className="flex flex-col items-center px-1 sm:px-4">
            <a
              href="https://maps.google.com/?q=ul.+Wojska+Polskiego+14a%2F1,+16-300+Augustów"
              target="_blank"
              rel="noopener noreferrer"
              className="group text-pine transition-colors hover:text-pine-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
            >
              <Image
                src="/images/botanical-kit/icon-pin.webp"
                alt=""
                width={44}
                height={44}
                className="mx-auto h-8 w-8 object-contain transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11"
              />
              <span className="mt-2 block whitespace-pre-line font-serif text-xs font-semibold leading-snug tracking-[0.01em] decoration-gold underline-offset-4 group-hover:underline sm:mt-3.5 sm:text-base sm:font-medium sm:tracking-[0.02em]">
                {site.address}
              </span>
            </a>
            <p className="mt-1 hidden text-xs leading-tight tracking-[0.04em] text-bark/90 sm:block">
              {dict.contact.addressCaption}
            </p>
            <a
              href="https://maps.google.com/?q=ul.+Wojska+Polskiego+14a%2F1,+16-300+Augustów"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 hidden items-center gap-1 text-xs font-bold uppercase tracking-[0.14em] text-pine underline decoration-gold/60 underline-offset-4 hover:text-pine-deep hover:decoration-gold sm:inline-flex"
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

import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CTAButton } from "@/components/ui/CTAButton";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: `${dict.conditions.title} — Justyna Bukłaho`,
    description: dict.conditions.intro,
    alternates: { canonical: `/${lang}/warunki-konsultacji` },
  };
}

export default async function WarunkiPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <div className="mx-auto max-w-[760px] px-6 py-14 md:py-18 lg:px-12">
      <div className="text-center">
        <h1 className="font-serif text-[26px] uppercase tracking-[0.28em] text-pine md:text-[30px]">
          {dict.conditions.title}
        </h1>
        <div aria-hidden="true" className="mt-4 flex items-center justify-center gap-3">
          <span className="h-px w-16 bg-gold/70" />
          <Image src="/redesign/icons/icon-heart.svg" alt="" width={15} height={14} />
          <span className="h-px w-16 bg-gold/70" />
        </div>
        <p className="mx-auto mt-5 max-w-[480px] text-[14px] leading-relaxed text-bark/85">
          {dict.conditions.intro}
        </p>
      </div>

      <div className="mt-12 flex flex-col gap-10">
        {dict.conditions.sections.map((section) => (
          <section key={section.title} className="rounded-3xl border border-gold/30 bg-cream-soft px-8 py-8">
            <h2 className="font-serif text-[18px] font-semibold uppercase tracking-[0.18em] text-pine">
              {section.title}
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {section.items.map((item) => (
                <li key={item} className="relative pl-6 text-[14px] leading-[1.8]">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[0.72em] h-[7px] w-[7px] rounded-full bg-gold"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-10 rounded-3xl bg-gold/10 px-8 py-6 text-center text-[13.5px] leading-[1.8] text-bark">
        {dict.conditions.note}
      </p>

      <div className="mt-10 text-center">
        <CTAButton href={`/${lang}/rezerwacja`} label={dict.conditions.cta} />
      </div>
    </div>
  );
}

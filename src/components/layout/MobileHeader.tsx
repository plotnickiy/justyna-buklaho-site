"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/pl";
import { site } from "@/lib/site";

interface MobileHeaderProps {
  lang: Locale;
  dict: Dictionary;
}

/** Compact top bar for < lg screens with a slide-down menu. */
export function MobileHeader({ lang, dict }: MobileHeaderProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "";

  const otherLang: Locale = lang === "pl" ? "en" : "pl";
  const otherLangHref = pathname.replace(/^\/(pl|en)/, `/${otherLang}`) || `/${otherLang}`;

  const items: { label: string; href: string }[] = [
    { label: dict.nav.help, href: `/${lang}#w-czym-pomagam` },
    { label: dict.nav.support, href: `/${lang}#jak-wyglada-wsparcie` },
    { label: dict.nav.about, href: `/${lang}#o-mnie` },
    { label: dict.nav.offer, href: `/${lang}#oferta` },
    { label: dict.nav.contact, href: `/${lang}#kontakt` },
    { label: dict.nav.blog, href: `/${lang}/blog` },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-gold/25 bg-cream/95 backdrop-blur-sm lg:hidden">
      <div className="flex items-center justify-between px-5 py-3">
        <Link href={`/${lang}`} className="flex items-center gap-3">
          <Image src="/redesign/icons/logo.svg" alt="" width={34} height={32} className="h-auto w-[34px]" />
          <span className="flex flex-col">
            <span className="font-serif text-[15px] font-medium uppercase tracking-[0.18em] text-pine">
              Justyna Bukłaho
            </span>
            <span className="text-[8.5px] uppercase tracking-[0.28em] text-pine/70">
              {dict.brand.role}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em]">
            <Link href="/pl" aria-current={lang === "pl" ? "true" : undefined} className={lang === "pl" ? "text-pine" : "text-pine/45"}>
              PL
            </Link>
            <span aria-hidden="true" className="text-pine/35">
              /
            </span>
            <Link href={otherLangHref} aria-current={lang === "en" ? "true" : undefined} className={lang === "en" ? "text-pine" : "text-pine/45"}>
              EN
            </Link>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? dict.sidebar.close : dict.sidebar.open}
            className="grid h-10 w-10 place-items-center rounded-full border border-pine/30 text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
              {open ? (
                <path d="M2 2l14 10M16 2L2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <path d="M1 1h16M1 7h16M1 13h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label={dict.sidebar.menu} className="border-t border-gold/20 bg-cream px-6 py-5 shadow-lg">
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-[14px] tracking-[0.08em] text-pine/90 hover:bg-gold/10 hover:text-pine"
                >
                  <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full border border-pine/40" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-3 border-t border-gold/20 pt-5">
            <a
              href={site.phoneHref}
              className="text-[13px] font-bold tracking-[0.08em] text-pine"
            >
              {site.phoneDisplay}
            </a>
            <Link
              href={`/${lang}/warunki-konsultacji`}
              onClick={() => setOpen(false)}
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-pine underline decoration-gold decoration-2 underline-offset-[6px]"
            >
              {dict.hero.conditions}
            </Link>
            <Link
              href={`/${lang}/rezerwacja`}
              onClick={() => setOpen(false)}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-pine px-6 py-3 text-[12px] font-bold uppercase tracking-[0.16em] text-cream"
            >
              {dict.hero.cta}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

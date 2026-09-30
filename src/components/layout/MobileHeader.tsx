"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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

  const getLangHref = (target: Locale) => {
    if (pathname.startsWith(`/${lang}`)) {
      return pathname.replace(`/${lang}`, `/${target}`);
    }
    return `/${target}`;
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const items: { label: string; href: string }[] = [
    { label: dict.nav.help, href: `/${lang}#w-czym-pomagam` },
    { label: dict.nav.support, href: `/${lang}#jak-wyglada-wsparcie` },
    { label: dict.nav.about, href: `/${lang}#o-mnie` },
    { label: dict.nav.offer, href: `/${lang}#oferta` },
    { label: dict.nav.contact, href: `/${lang}#kontakt` },
    { label: dict.nav.blog, href: `/${lang}/blog` },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gold/25 bg-cream/95 backdrop-blur-sm lg:hidden">
        <div className="flex items-center justify-between px-5 py-3">
          <Link href={`/${lang}`} className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine">
            <Image src="/redesign/icons/logo.svg" alt="" width={34} height={32} className="h-auto w-[34px]" />
            <span className="flex flex-col">
              <span className="font-serif text-[15px] font-medium uppercase tracking-[0.18em] text-pine">
                Justyna Bukłaho
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-pine/85">
                {dict.brand.role}
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <nav aria-label={dict.sidebar.language} className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em]">
              <Link
                href={getLangHref("pl")}
                aria-current={lang === "pl" ? "true" : undefined}
                className={`rounded px-1 py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                  lang === "pl" ? "text-pine font-extrabold" : "text-pine/50 hover:text-pine"
                }`}
              >
                PL
              </Link>
              <span aria-hidden="true" className="select-none text-pine/35">
                /
              </span>
              <Link
                href={getLangHref("en")}
                aria-current={lang === "en" ? "true" : undefined}
                className={`rounded px-1 py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                  lang === "en" ? "text-pine font-extrabold" : "text-pine/50 hover:text-pine"
                }`}
              >
                EN
              </Link>
            </nav>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? dict.sidebar.close : dict.sidebar.open}
              className="grid h-10 w-10 place-items-center rounded-full border border-pine/30 text-pine transition-colors hover:border-pine hover:bg-pine/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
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
          <nav
            id="mobile-menu"
            aria-label={dict.sidebar.menu}
            className="border-t border-gold/20 bg-cream px-6 py-5 shadow-xl transition-all"
          >
            <ul className="flex flex-col gap-1">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-[14px] tracking-[0.08em] text-pine/90 transition-colors hover:bg-gold/15 hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  >
                    <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full border border-pine/50" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-3.5 border-t border-gold/20 pt-5">
              <a
                href={site.phoneHref}
                className="text-[13.5px] font-bold tracking-[0.08em] text-pine hover:text-pine-deep"
              >
                {site.phoneDisplay}
              </a>
              <Link
                href={`/${lang}/warunki-konsultacji`}
                onClick={() => setOpen(false)}
                className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-pine underline decoration-gold decoration-2 underline-offset-[6px] hover:text-pine-deep"
              >
                {dict.hero.conditions}
              </Link>
              <Link
                href={`/${lang}/rezerwacja`}
                onClick={() => setOpen(false)}
                className="inline-flex w-fit items-center gap-2 rounded-full bg-pine px-6 py-3 text-[12px] font-bold uppercase tracking-[0.16em] text-cream transition-transform active:scale-[0.98] hover:bg-pine-deep"
              >
                {dict.hero.cta}
              </Link>
            </div>
          </nav>
        )}
      </header>
      {open && (
        <div
          className="fixed inset-0 top-[61px] z-40 bg-pine/15 backdrop-blur-[2px] lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}

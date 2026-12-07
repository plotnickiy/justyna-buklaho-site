"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/pl";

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
    { label: dict.nav.events, href: `/${lang}#wydarzenia` },
    { label: dict.nav.blog, href: `/${lang}#publikacje` },
    { label: dict.nav.contact, href: `/${lang}#kontakt` },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gold/25 bg-cream/95 backdrop-blur-sm lg:hidden">
        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
          <Link
            href={`/${lang}`}
            className="flex min-w-0 items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            <Image
              src="/images/botanical-kit/logo-umbel.webp"
              alt=""
              width={32}
              height={40}
              className="h-8 w-auto shrink-0 object-contain"
            />
            <span className="flex min-w-0 flex-col">
              <span className="truncate font-serif text-sm font-medium uppercase tracking-[0.12em] text-pine">
                Justyna Bukłaho
              </span>
              <span className="truncate text-xs font-medium tracking-[0.08em] text-pine/85">
                {dict.brand.role}
              </span>
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <nav
              aria-label={dict.sidebar.language}
              className="flex items-center gap-0.5 rounded-full border border-pine/25 bg-cream-soft px-2 py-1 text-xs font-bold uppercase tracking-[0.06em]"
            >
              <Link
                href={getLangHref("pl")}
                aria-current={lang === "pl" ? "true" : undefined}
                className={`rounded px-1 py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                  lang === "pl" ? "text-pine font-extrabold" : "text-pine/55 hover:text-pine"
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
                  lang === "en" ? "text-pine font-extrabold" : "text-pine/55 hover:text-pine"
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
              className="grid h-9 w-9 place-items-center rounded-full border border-pine/30 text-pine transition-colors hover:border-pine hover:bg-pine/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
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
                    className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm tracking-[0.08em] text-pine/90 transition-colors hover:bg-gold/15 hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  >
                    <span aria-hidden="true" className="h-2 w-2 rounded-full border border-pine/50" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-gold/20 pt-4">
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href={`/${lang}/rezerwacja`}
                  onClick={() => setOpen(false)}
                  className="flex flex-col items-center gap-2 rounded-2xl border border-gold/30 bg-cream-soft/85 px-3 py-3 text-center transition-colors hover:border-pine/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-pine text-cream shadow-xs">
                    <Image
                      src="/redesign/icons/icon-calendar.svg"
                      alt=""
                      width={18}
                      height={18}
                      className="h-4.5 w-4.5"
                    />
                  </span>
                  <span className="text-xs font-bold uppercase leading-snug tracking-[0.08em] text-pine">
                    {dict.hero.cta}
                  </span>
                </Link>
                <Link
                  href={`/${lang}/warunki-konsultacji`}
                  onClick={() => setOpen(false)}
                  className="flex flex-col items-center gap-2 rounded-2xl border border-gold/30 bg-cream-soft/85 px-3 py-3 text-center transition-colors hover:border-pine/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-pine/45 bg-cream text-pine">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="8" y1="13" x2="16" y2="13" />
                      <line x1="8" y1="17" x2="13" y2="17" />
                    </svg>
                  </span>
                  <span className="text-xs font-bold uppercase leading-snug tracking-[0.08em] text-pine">
                    {dict.hero.conditions}
                  </span>
                </Link>
              </div>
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

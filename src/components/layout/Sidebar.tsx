"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/pl";
import { site } from "@/lib/site";

interface SidebarProps {
  lang: Locale;
  dict: Dictionary;
}

const SECTION_IDS = [
  "w-czym-pomagam",
  "jak-wyglada-wsparcie",
  "o-mnie",
  "oferta",
  "wydarzenia",
  "publikacje",
  "kontakt",
] as const;

/**
 * Fixed desktop sidebar (h-screen overflow-hidden, no internal scroll):
 * watercolor mustard column with the umbel logotype, brand name, language switch,
 * 7-item stem-line navigation tree, pill booking CTA with underlined consultation terms link, and bottom tagline.
 */
export function Sidebar({ lang, dict }: SidebarProps) {
  const pathname = usePathname() ?? "";
  const isHomePage = pathname === `/${lang}` || pathname === `/${lang}/`;
  const onBlogPage = pathname.startsWith(`/${lang}/blog`);
  const onEventsPage = pathname.startsWith(`/${lang}/wydarzenia`);
  const onBookingPage = pathname.startsWith(`/${lang}/rezerwacja`);
  const onTermsPage = pathname.startsWith(`/${lang}/warunki-konsultacji`);

  const [active, setActive] = useState<string | null>(() => {
    if (onBlogPage) return "publikacje";
    if (onEventsPage) return "wydarzenia";
    if (isHomePage) return "w-czym-pomagam";
    return null;
  });

  // Lock active item briefly during programmatic smooth scroll to avoid intermediate flicker
  const programmaticScrollUntilRef = useRef<number>(0);

  const items: { id: string; label: string; href: string }[] = [
    { id: "w-czym-pomagam", label: dict.nav.help, href: `/${lang}#w-czym-pomagam` },
    { id: "jak-wyglada-wsparcie", label: dict.nav.support, href: `/${lang}#jak-wyglada-wsparcie` },
    { id: "o-mnie", label: dict.nav.about, href: `/${lang}#o-mnie` },
    { id: "oferta", label: dict.nav.offer, href: `/${lang}#oferta` },
    { id: "wydarzenia", label: dict.nav.events, href: `/${lang}#wydarzenia` },
    { id: "publikacje", label: dict.nav.blog, href: `/${lang}#publikacje` },
    { id: "kontakt", label: dict.nav.contact, href: `/${lang}#kontakt` },
  ];

  useEffect(() => {
    if (onBlogPage) {
      setActive("publikacje");
      return;
    }
    if (onEventsPage) {
      setActive("wydarzenia");
      return;
    }
    if (!isHomePage) {
      setActive(null);
      return;
    }

    const computeActiveSection = () => {
      if (Date.now() < programmaticScrollUntilRef.current) return;

      const scrollY = window.scrollY;
      // In the upper Hero zone, the first tree item is always active
      if (scrollY < 160) {
        setActive("w-czym-pomagam");
        return;
      }

      // Near the bottom of the page, activate the last item (Kontakt)
      const docHeight = document.documentElement.scrollHeight;
      if (window.innerHeight + scrollY >= docHeight - 60) {
        setActive("kontakt");
        return;
      }

      // Trigger line ~32% from the top of the viewport
      const triggerLine = window.innerHeight * 0.32;
      let currentId: string = "w-czym-pomagam";

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          currentId = id;
        }
      }

      setActive(currentId);
    };

    // If navigated with a hash, scroll smoothly and set active
    const hash = window.location.hash.replace("#", "");
    if (hash && (SECTION_IDS as readonly string[]).includes(hash)) {
      setActive(hash);
      programmaticScrollUntilRef.current = Date.now() + 700;
      const targetEl = document.getElementById(hash);
      if (targetEl) {
        requestAnimationFrame(() => {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    } else {
      computeActiveSection();
    }

    let ticking = false;
    const onScrollOrResize = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          computeActiveSection();
          ticking = false;
        });
      }
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [isHomePage, onBlogPage, onEventsPage, lang, pathname]);

  const getLangHref = (target: Locale) => {
    if (pathname.startsWith(`/${lang}`)) {
      return pathname.replace(`/${lang}`, `/${target}`);
    }
    return `/${target}`;
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string, href: string) => {
    if (!isHomePage) return;
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setActive(id);
    programmaticScrollUntilRef.current = Date.now() + 800;
    window.history.pushState(null, "", href);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside className="sidebar-watercolor fixed inset-y-0 left-0 z-40 hidden h-screen w-[280px] flex-col justify-between overflow-hidden px-7 py-4 select-none lg:flex xl:w-[300px] xl:px-8 xl:py-6">
      {/* Decorative botanical illustration — absolute so it never pushes flex items */}
      <Image
        src="/images/botanical-kit/branch-sidebar.webp"
        alt=""
        width={240}
        height={691}
        className="pointer-events-none absolute bottom-12 -left-2 z-0 h-auto max-h-[38vh] w-auto object-contain opacity-80 mix-blend-multiply"
      />

      {/* Top Block: Logo, Brand Name, Role, Divider, Language Switch */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <Link
          href={`/${lang}`}
          onClick={(e) => {
            if (isHomePage) {
              e.preventDefault();
              setActive("w-czym-pomagam");
              programmaticScrollUntilRef.current = Date.now() + 700;
              window.history.pushState(null, "", `/${lang}`);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="group flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
        >
          <Image
            src="/images/botanical-kit/logo-umbel.webp"
            alt=""
            width={88}
            height={110}
            className="h-auto w-12 object-contain transition-transform duration-300 group-hover:scale-105 xl:w-16"
          />
          <span className="mt-2 font-serif text-xl font-medium uppercase leading-tight tracking-[0.26em] text-pine xl:mt-2.5 xl:text-2xl">
            Justyna
            <br />
            Bukłaho
          </span>
          <span className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-pine/90">
            {dict.brand.role}
          </span>
        </Link>

        <div aria-hidden="true" className="mt-2 h-px w-36 bg-pine/20 xl:mt-2.5" />

        <nav aria-label={dict.sidebar.language} className="mt-2 flex items-center gap-1.5 xl:mt-2.5">
          <span
            aria-current={lang === "pl" ? "true" : undefined}
            className={`text-xs font-bold uppercase tracking-[0.22em] ${
              lang === "pl" ? "font-extrabold text-pine" : "text-pine/60 hover:text-pine"
            }`}
          >
            <Link
              href={getLangHref("pl")}
              className="rounded px-1 py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
            >
              PL
            </Link>
          </span>
          <span aria-hidden="true" className="select-none text-xs text-pine/45">
            /
          </span>
          <span
            aria-current={lang === "en" ? "true" : undefined}
            className={`text-xs font-bold uppercase tracking-[0.22em] ${
              lang === "en" ? "font-extrabold text-pine" : "text-pine/60 hover:text-pine"
            }`}
          >
            <Link
              href={getLangHref("en")}
              className="rounded px-1 py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
            >
              EN
            </Link>
          </span>
        </nav>
      </div>

      {/* Middle Block: Stem-Line Navigation Tree + Consultation Terms Button */}
      <div className="relative z-10 flex flex-col justify-center">
        <nav aria-label={dict.sidebar.menu} className="px-1">
          <ul className="relative">
            <span
              aria-hidden="true"
              className="absolute bottom-3.5 left-2 top-3.5 w-px bg-pine/30"
            />
            {items.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id, item.href)}
                    aria-current={isActive ? "true" : undefined}
                    className="group relative flex items-center gap-3.5 rounded-lg py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine xl:py-1.5"
                  >
                    <span
                      className={`relative z-10 grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-all duration-200 ${
                        isActive
                          ? "border-pine bg-pine shadow-xs"
                          : "border-pine/55 bg-[#ecd58e] group-hover:border-pine"
                      }`}
                    >
                      <span
                        className={`rounded-full transition-all duration-200 ${
                          isActive
                            ? "h-1.5 w-1.5 bg-cream scale-100"
                            : "h-1.5 w-1.5 bg-transparent scale-0 group-hover:bg-pine/45 group-hover:scale-100"
                        }`}
                      />
                    </span>
                    <span
                      className={`text-xs tracking-[0.06em] transition-colors xl:text-sm ${
                        isActive
                          ? "font-bold text-pine"
                          : "font-normal text-pine/85 group-hover:text-pine"
                      }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-4 flex flex-col items-center gap-2.5 xl:mt-5">
          <Link
            href={`/${lang}/rezerwacja`}
            aria-current={onBookingPage ? "page" : undefined}
            className={`flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-center text-sm font-normal tracking-[0.02em] text-cream shadow-xs transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
              onBookingPage
                ? "bg-pine-deep ring-2 ring-pine/30"
                : "bg-pine hover:bg-pine-deep hover:shadow-sm"
            }`}
          >
            <Image
              src="/redesign/icons/icon-calendar.svg"
              alt=""
              width={16}
              height={16}
              className="h-4 w-4 shrink-0"
            />
            <span>{dict.hero.cta}</span>
          </Link>

          <Link
            href={`/${lang}/warunki-konsultacji`}
            aria-current={onTermsPage ? "page" : undefined}
            className={`rounded px-1.5 py-0.5 text-center text-sm tracking-[0.02em] text-pine-deep underline underline-offset-4 transition-colors hover:text-pine hover:decoration-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
              onTermsPage
                ? "font-semibold decoration-pine-deep"
                : "font-normal decoration-pine-deep/75"
            }`}
          >
            {dict.hero.conditions}
          </Link>
        </div>
      </div>

      {/* Bottom Block: Heart Icon, Tagline, Phone */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <Image
          src="/images/botanical-kit/accent-heart-leaf.webp"
          alt=""
          width={22}
          height={22}
          className="h-5 w-5 object-contain"
        />
        <p className="mt-1.5 max-w-[190px] text-xs leading-snug tracking-[0.04em] text-pine/90">
          {dict.sidebar.tagline}
        </p>
        <p className="mt-1 text-xs font-semibold tracking-[0.08em] text-pine">
          <a
            href={site.phoneHref}
            className="rounded px-1.5 py-0.5 transition-colors hover:text-pine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            {site.phoneDisplay}
          </a>
        </p>
      </div>
    </aside>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/pl";
import { site } from "@/lib/site";

interface SidebarProps {
  lang: Locale;
  dict: Dictionary;
}

/**
 * Fixed desktop sidebar: watercolor mustard column with the umbel logotype,
 * name, language switch, stem-line navigation, the "Warunki konsultacji" CTA
 * and the botanical bottom decor. It stays put while the main content scrolls.
 */
export function Sidebar({ lang, dict }: SidebarProps) {
  const pathname = usePathname() ?? "";
  const [active, setActive] = useState<string | null>(null);

  const items: { id: string; label: string; href: string }[] = [
    { id: "w-czym-pomagam", label: dict.nav.help, href: `/${lang}#w-czym-pomagam` },
    { id: "jak-wyglada-wsparcie", label: dict.nav.support, href: `/${lang}#jak-wyglada-wsparcie` },
    { id: "o-mnie", label: dict.nav.about, href: `/${lang}#o-mnie` },
    { id: "oferta", label: dict.nav.offer, href: `/${lang}#oferta` },
    { id: "kontakt", label: dict.nav.contact, href: `/${lang}#kontakt` },
    { id: "publikacje", label: dict.nav.blog, href: `/${lang}/blog` },
  ];

  // Highlight the blog item while on blog pages.
  const onBlogPage = pathname.startsWith(`/${lang}/blog`);

  useEffect(() => {
    if (onBlogPage) {
      setActive("publikacje");
      return;
    }
    if (pathname !== `/${lang}`) {
      setActive(null);
      return;
    }
    const sections = items
      .filter((i) => i.href.endsWith(`#${i.id}`))
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-25% 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, pathname]);

  const otherLang: Locale = lang === "pl" ? "en" : "pl";
  const otherLangHref = pathname.replace(/^\/(pl|en)/, `/${otherLang}`) || `/${otherLang}`;

  return (
    <aside className="sidebar-watercolor fixed inset-y-0 left-0 z-40 hidden w-[280px] flex-col overflow-y-auto lg:flex xl:w-[300px]">
      <div className="flex flex-col items-center px-8 pt-10">
        <Link
          href={`/${lang}`}
          className="flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
        >
          <Image
            src="/redesign/icons/logo.svg"
            alt=""
            width={88}
            height={83}
            priority
            className="h-auto w-[88px]"
          />
          <span className="mt-5 font-serif text-[24px] font-medium uppercase leading-[1.35] tracking-[0.3em] text-pine">
            Justyna
            <br />
            Bukłaho
          </span>
          <span className="mt-2 text-[10px] uppercase tracking-[0.32em] text-pine/80">
            {dict.brand.role}
          </span>
        </Link>

        <nav aria-label={dict.sidebar.menu} className="mt-4 flex items-center gap-2">
          <span
            aria-current={lang === "pl" ? "true" : undefined}
            className={`text-[12px] font-bold uppercase tracking-[0.22em] ${lang === "pl" ? "text-pine" : "text-pine/50 hover:text-pine/80"}`}
          >
            <Link href="/pl">PL</Link>
          </span>
          <span aria-hidden="true" className="text-pine/40">
            /
          </span>
          <span
            aria-current={lang === "en" ? "true" : undefined}
            className={`text-[12px] font-bold uppercase tracking-[0.22em] ${lang === "en" ? "text-pine" : "text-pine/50 hover:text-pine/80"}`}
          >
            <Link href={otherLangHref}>EN</Link>
          </span>
        </nav>
      </div>

      <nav aria-label={dict.sidebar.menu} className="mt-9 px-9">
        <ul className="relative">
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-[8px] top-4 w-px bg-pine/20"
          />
          {items.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className="group relative flex items-center gap-4 py-[13px]"
                >
                  <span
                    className={`relative z-10 grid h-[17px] w-[17px] shrink-0 place-items-center rounded-full border bg-[#ecd58e] transition-colors ${
                      isActive ? "border-pine" : "border-pine/40 group-hover:border-pine/70"
                    }`}
                  >
                    <span
                      className={`h-[7px] w-[7px] rounded-full transition-colors ${
                        isActive ? "bg-pine" : "bg-transparent group-hover:bg-pine/40"
                      }`}
                    />
                  </span>
                  <span
                    className={`text-[13px] tracking-[0.12em] transition-colors ${
                      isActive ? "font-bold text-pine" : "text-pine/85 group-hover:text-pine"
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

      {/* Prominent standalone CTA, visually separated from the anchor navigation */}
      <div className="mt-6 px-9">
        <Link
          href={`/${lang}/warunki-konsultacji`}
          className="flex items-center justify-center gap-2 rounded-full border border-pine/45 px-4 py-3 text-center text-[10.5px] font-bold uppercase tracking-[0.2em] text-pine transition-colors hover:bg-pine hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
        >
          {dict.hero.conditions}
        </Link>
      </div>

      <div className="mt-auto flex flex-col items-center px-8 pb-4 pt-8 text-center">
        <Image src="/redesign/icons/icon-heart.svg" alt="" width={18} height={17} />
        <p className="mt-2 max-w-[190px] text-[12px] leading-relaxed tracking-[0.06em] text-pine/90">
          {dict.sidebar.tagline}
        </p>
        <p className="mt-4 text-[11px] tracking-[0.08em] text-pine/80">
          <a href={site.phoneHref} className="hover:text-pine">
            {site.phoneDisplay}
          </a>
        </p>
        <Image
          src="/redesign/decor/decor-sidebar-plant.svg"
          alt=""
          width={220}
          height={640}
          className="mt-1 h-auto w-[62%] max-w-[220px]"
        />
      </div>
    </aside>
  );
}

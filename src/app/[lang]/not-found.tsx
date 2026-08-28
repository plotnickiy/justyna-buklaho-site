"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

/**
 * Locale-aware 404. not-found.tsx receives no params, so the active locale
 * is derived from the pathname (/en/* → EN, anything else → PL as fallback).
 */
export default function NotFound() {
  const pathname = usePathname() ?? "";
  const lang: Locale = pathname.startsWith("/en") ? "en" : "pl";
  const dict = getDictionary(lang);

  return (
    <div className="flex flex-col items-center px-6 py-28 text-center">
      <p className="font-serif text-[22px] uppercase tracking-[0.28em] text-pine">
        404
      </p>
      <h1 className="mt-4 font-serif text-[20px] font-medium text-pine">
        {dict.notFound.title}
      </h1>
      <p className="mt-3 max-w-[420px] text-[13px] leading-[1.7] text-pine/80">
        {dict.notFound.text}
      </p>
      <Link
        href={`/${lang}`}
        className="mt-6 text-[12px] font-bold uppercase tracking-[0.18em] text-pine underline decoration-gold decoration-2 underline-offset-[6px]"
      >
        {dict.notFound.home}
      </Link>
    </div>
  );
}

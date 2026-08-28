import type { Locale } from "@/i18n/config";

export const site = {
  name: "Justyna Bukłaho",
  phoneDisplay: "691 076 445",
  phoneHref: "tel:+48691076445",
  phoneIntl: "+48691076445",
  email: "justyna.buklaho@gmail.com",
  address: "ul. Wojska Polskiego 14a/1\n16-300 Augustów",
  city: "Augustów",
};

export function formatDate(lang: Locale, iso: string): string {
  return new Intl.DateTimeFormat(lang === "pl" ? "pl-PL" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

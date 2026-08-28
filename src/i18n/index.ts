import type { Locale } from "./config";
import { pl, type Dictionary } from "./pl";
import { en } from "./en";

const dictionaries: Record<Locale, Dictionary> = { pl, en };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}

export type { Dictionary };

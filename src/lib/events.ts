import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/i18n/config";

export type EventFormat = "stationary" | "online";

export interface GroupEvent {
  id: string;
  /** ISO date, yyyy-mm-dd */
  date: string;
  time: string;
  format: EventFormat;
  location: string;
  title: string;
  description: string;
  spotsTotal: number;
  spotsLeft: number;
}

const eventsDir = path.join(process.cwd(), "content", "events");

export function getAllEvents(lang: Locale): GroupEvent[] {
  const filePath = path.join(eventsDir, `${lang}.json`);
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = JSON.parse(raw) as GroupEvent[];
  return [...parsed].sort((a, b) => a.date.localeCompare(b.date));
}

export function getUpcomingEvents(lang: Locale, count = 3): GroupEvent[] {
  return getAllEvents(lang).slice(0, count);
}

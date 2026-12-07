import fs from "node:fs";
import path from "node:path";

/**
 * Booking & schedule architecture.
 *
 * Currently backed by local JSON (`content/schedule/availability.json`),
 * ready to be swapped seamlessly to Sanity Studio / Cal.com in Stage 3.
 */

export type MeetingFormat = "stationary" | "online" | "both";

export interface LocalizedText {
  pl: string;
  en: string;
}

export interface MeetingType {
  id: string;
  durationMin: number;
  format: MeetingFormat;
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface AvailableSlot {
  id: string;
  /** ISO date, yyyy-mm-dd */
  date: string;
  /** time, HH:mm */
  time: string;
  format: MeetingFormat;
  meetingTypeIds: string[];
}

export interface ScheduleData {
  meetingTypes: MeetingType[];
  slots: AvailableSlot[];
}

export interface BookingRequest {
  slot: AvailableSlot;
  meetingTypeId: string;
  chosenFormat: "stationary" | "online";
  name: string;
  email: string;
  phone: string;
  message?: string;
}

export interface BookingProvider {
  isEnabled(): Promise<boolean>;
  getAvailableSlots(): Promise<AvailableSlot[]>;
  submitRequest(request: BookingRequest): Promise<{ ok: boolean }>;
}

const scheduleFile = path.join(process.cwd(), "content", "schedule", "availability.json");

export function getScheduleData(): ScheduleData {
  if (!fs.existsSync(scheduleFile)) {
    return { meetingTypes: [], slots: [] };
  }
  const raw = fs.readFileSync(scheduleFile, "utf8");
  const parsed = JSON.parse(raw) as ScheduleData;
  return {
    meetingTypes: parsed.meetingTypes ?? [],
    slots: [...(parsed.slots ?? [])].sort((a, b) =>
      `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`),
    ),
  };
}

/**
 * Pure calendar grid helpers (Monday-first weeks, ISO yyyy-mm-dd strings).
 */

export interface CalendarCell {
  iso: string | null;
  day: number | null;
}

export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function formatIsoDate(year: number, monthIndex: number, day: number): string {
  return `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
}

export function parseIsoMonth(iso: string): { year: number; monthIndex: number } {
  const [y, m] = iso.split("-").map(Number);
  return { year: y || 2026, monthIndex: (m || 1) - 1 };
}

export function shiftMonth(year: number, monthIndex: number, delta: number): { year: number; monthIndex: number } {
  const d = new Date(year, monthIndex + delta, 1);
  return { year: d.getFullYear(), monthIndex: d.getMonth() };
}

/** Builds a Monday-first 7-column calendar grid for the given year & 0-based month. */
export function buildMonthGrid(year: number, monthIndex: number): CalendarCell[] {
  const firstDay = new Date(year, monthIndex, 1);
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  // JS getDay(): 0 = Sun, 1 = Mon ... 6 = Sat -> convert to 0 = Mon ... 6 = Sun
  const leadingEmpty = (firstDay.getDay() + 6) % 7;

  const cells: CalendarCell[] = [];
  for (let i = 0; i < leadingEmpty; i++) {
    cells.push({ iso: null, day: null });
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({ iso: formatIsoDate(year, monthIndex, day), day });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ iso: null, day: null });
  }
  return cells;
}

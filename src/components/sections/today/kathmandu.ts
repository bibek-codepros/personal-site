import type { TodayBand } from "./today.data";

/** Kathmandu is UTC+05:45, all year — Nepal has no daylight saving. */
const KATHMANDU_OFFSET_MINUTES = 5 * 60 + 45;

/**
 * Kathmandu wall-clock time, wherever the reader is. The returned Date's
 * *local* getters (getHours, getMinutes) read as Kathmandu time. No
 * timezone library: the offset is fixed, so this is the whole of it.
 */
export function kathmanduNow(now: Date = new Date()): Date {
  return new Date(
    now.getTime() + (now.getTimezoneOffset() + KATHMANDU_OFFSET_MINUTES) * 60000,
  );
}

/** "8:41pm" — 12-hour, lowercase meridiem, zero-padded minutes. */
export function formatKathmandu(kat: Date): string {
  const hours = kat.getHours();
  const minutes = String(kat.getMinutes()).padStart(2, "0");
  return `${hours % 12 || 12}:${minutes}${hours >= 12 ? "pm" : "am"}`;
}

/**
 * Which of his moments is happening right now, in Kathmandu. Between 23:00
 * and 04:00 none of them is — that is correct, not a gap to fill.
 */
export function bandAt(kat: Date): TodayBand | null {
  const h = kat.getHours() + kat.getMinutes() / 60;
  if (h >= 4 && h < 11.5) return "morning";
  if (h >= 11.5 && h < 17) return "afternoon";
  if (h >= 17 && h < 23) return "evening";
  return null;
}

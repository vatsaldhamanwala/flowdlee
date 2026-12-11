// "09:00" OK, "9:00" not OK, "24:00" not OK
export const TIME_HH_MM = /^([01]\d|2[0-3]):[0-5]\d$/;

// "2026-01-31" OK, "2026-1-31" not OK
export const DATE_YYYY_MM_DD = /^\d{4}-\d{2}-\d{2}$/;

// regex only checks shape; this checks the date is real (rejects "2026-02-30")
export function isValidCalendarDate(date: string) {
  const parsed = new Date(`${date}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date);
}

// Intl throws if the timezone name doesn't exist (e.g. "Asia/Nowhere")
export function isValidTimeZone(timeZone: string) {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone });
    return true;
  } catch {
    return false;
  }
}

// Removes duplicates: ["MON","MON","TUE"] -> ["MON","TUE"]
export const unique = <T>(items: T[]) => [...new Set(items)];

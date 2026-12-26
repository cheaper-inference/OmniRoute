import {
  fromDisplayDateTime,
  shiftDateKey,
  toDisplayDateTime,
} from "@/shared/utils/displayTimeZone";

const ROLLING_DAYS: Readonly<Record<string, number>> = {
  "1d": 1,
  "7d": 7,
  "30d": 30,
  "90d": 90,
  "180d": 180,
  "365d": 365,
};

/** End of a custom range. A date without a time covers that whole UTC day. */
export function getRangeEndIso(endDate: string | null): string | null {
  if (!endDate) return null;
  return /^\d{4}-\d{2}-\d{2}$/.test(endDate) ? `${endDate}T23:59:59.999Z` : endDate;
}

export function getRangeStartIso(
  range: string,
  viewerTimeZone: string | null,
  at: Date = new Date()
): string | null {
  const timeZone = viewerTimeZone ?? "UTC";
  const now = toDisplayDateTime(at, timeZone);
  let start: string;
  if (range === "ytd") start = `${now.slice(0, 4)}-01-01T00:00:00.000`;
  else if (range === "mtd") start = `${now.slice(0, 7)}-01T00:00:00.000`;
  else if (Object.hasOwn(ROLLING_DAYS, range)) {
    start = `${shiftDateKey(now.slice(0, 10), -ROLLING_DAYS[range])}${now.slice(10)}`;
  } else return null;
  return fromDisplayDateTime(start, timeZone).toISOString();
}

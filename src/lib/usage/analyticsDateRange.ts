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

export function getRangeStartIso(range: string, viewerTimeZone: string | null): string | null {
  if (range !== "ytd" && !Object.hasOwn(ROLLING_DAYS, range)) return null;
  const timeZone = viewerTimeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
  const now = toDisplayDateTime(new Date(), timeZone);
  const start =
    range === "ytd"
      ? `${now.slice(0, 4)}-01-01T00:00:00.000`
      : `${shiftDateKey(now.slice(0, 10), -ROLLING_DAYS[range])}${now.slice(10)}`;
  return fromDisplayDateTime(start, timeZone).toISOString();
}

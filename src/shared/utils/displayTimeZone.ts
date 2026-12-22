const DAY_MS = 86_400_000;
type CalendarFormatter = { formatter: Intl.DateTimeFormat; isoOrder: boolean };
const dateKeyFormatters = new Map<string, CalendarFormatter>();
const ISO_DATE_KEY = /^\d{4}-\d{2}-\d{2}$/;

/** Accept named IANA zones, including aliases and UTC. */
export function resolveDisplayTimeZone(value: string): string | undefined {
  if (!/^[a-z][a-z0-9_+./-]*$/i.test(value)) return undefined;
  try {
    return new Intl.DateTimeFormat("en", { timeZone: value }).resolvedOptions().timeZone;
  } catch {
    return undefined;
  }
}

function dateKeyFromParts(formatter: Intl.DateTimeFormat, date: Date): string {
  const parts = formatter.formatToParts(date);
  const year = parts.find((part) => part.type === "year")?.value.padStart(4, "0");
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;
  return `${year}-${month}-${day}`;
}

function createCalendarFormatter(timeZone?: string): CalendarFormatter {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    calendar: "gregory",
    numberingSystem: "latn",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  // Some ICU builds use a different locale layout. Probe each cached formatter
  // with an unambiguous date, rather than assuming en-CA always means ISO.
  const probe = new Date("2006-11-23T12:00:00.000Z");
  const isoOrder =
    Boolean(timeZone) && formatter.format(probe) === dateKeyFromParts(formatter, probe);
  return { formatter, isoOrder };
}

function getCalendarFormatter(timeZone?: string): CalendarFormatter {
  if (!timeZone) return createCalendarFormatter();
  const cached = dateKeyFormatters.get(timeZone);
  if (cached) return cached;
  const formatter = createCalendarFormatter(timeZone);
  const oldest = dateKeyFormatters.keys().next().value;
  if (dateKeyFormatters.size >= 16 && oldest) dateKeyFormatters.delete(oldest);
  dateKeyFormatters.set(timeZone, formatter);
  return formatter;
}

export function dateKeyInTimeZone(date: Date, timeZone?: string): string {
  const { formatter, isoOrder } = getCalendarFormatter(timeZone);
  if (isoOrder) {
    // Intl still resolves DST, offsets and calendar boundaries. Avoid allocating
    // parts for every SQLite row when the native formatter emits the exact key.
    const formatted = formatter.format(date);
    if (ISO_DATE_KEY.test(formatted)) return formatted;
  }
  return dateKeyFromParts(formatter, date);
}

export function shiftDateKey(dateKey: string, days: number): string {
  return new Date(Date.parse(`${dateKey}T00:00:00Z`) + days * DAY_MS).toISOString().slice(0, 10);
}

function clockFormatter(timeZone: string) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hourCycle: "h23",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function toDisplayDateTime(date: Date, timeZone: string): string {
  if (timeZone === "UTC") return date.toISOString().slice(0, -1);
  return `${dateKeyInTimeZone(date, timeZone)}T${clockFormatter(timeZone).format(date)}.${String(date.getUTCMilliseconds()).padStart(3, "0")}`;
}

function zoneOffsetAt(timestamp: number, timeZone: string): number {
  return Date.parse(`${toDisplayDateTime(new Date(timestamp), timeZone)}Z`) - timestamp;
}

/** Resolve wall time using the earlier instant in an overlap and move forward across a gap. */
export function fromDisplayDateTime(value: string, timeZone: string): Date {
  const wallTime = Date.parse(`${value}Z`);
  if (!Number.isFinite(wallTime) || timeZone === "UTC") return new Date(wallTime);
  const before = wallTime - zoneOffsetAt(wallTime - DAY_MS, timeZone);
  const after = wallTime - zoneOffsetAt(wallTime + DAY_MS, timeZone);
  const earlier = Math.min(before, after);
  return new Date(
    earlier + zoneOffsetAt(earlier, timeZone) === wallTime ? earlier : Math.max(before, after)
  );
}

/**
 * Internal ceiling on a wait derived from an upstream `Retry-After` header (B12).
 *
 * Operators opt in per provider through
 * `resilienceSettings.providerQuotaOverrides[<provider>].retryAfterHeaderMaxSeconds`.
 * The ceiling only bounds a NEW internal wait taken from the Retry-After header. It is
 * deliberately unrelated to `CLIENT_RETRY_AFTER_MAX_SECONDS` (the value echoed to the
 * client), to explicit rule cooldowns, to quota-window paths and to `X-RateLimit-Reset`.
 *
 * Kept dependency-free so every consumer (account fallback, error parsing, chat core
 * handlers) can import it without creating a cycle.
 */

type HeaderBag = Headers | Readonly<Record<string, string>> | null | undefined;

/** Minimal structural view of `ResilienceSettings` this module reads. */
type RetryAfterCapSettings = {
  providerQuotaOverrides?: Readonly<
    Record<string, { retryAfterHeaderMaxSeconds?: number } | undefined>
  > | null;
};

// IMF-fixdate / RFC 850 / asctime all start with a weekday name; ISO-8601 is accepted too
// because some gateways emit it. Anything else is not a date: V8's lenient parser would
// read "60junk" as a year and silently produce a (past) instant.
const HTTP_DATE_RE = /^(?:(?:mon|tue|wed|thu|fri|sat|sun)[a-z]*[, ]|\d{4}-\d{2}-\d{2}t)/i;

/**
 * The configured ceiling in milliseconds, or `undefined` when the provider has none.
 * `provider` must already be the canonical provider id (the key used in the settings map).
 */
export function resolveRetryAfterHeaderMaxMs(
  provider: string | null | undefined,
  settings: RetryAfterCapSettings | null | undefined
): number | undefined {
  if (!provider) return undefined;
  const seconds = settings?.providerQuotaOverrides?.[provider]?.retryAfterHeaderMaxSeconds;
  return typeof seconds === "number" && Number.isFinite(seconds) && seconds >= 1
    ? seconds * 1000
    : undefined;
}

function readRetryAfterValue(headers: HeaderBag): string | null {
  if (!headers) return null;
  if (typeof (headers as Headers).get === "function") {
    return (headers as Headers).get("retry-after");
  }
  const record = headers as Readonly<Record<string, string>>;
  const key = Object.keys(record).find((name) => name.toLowerCase() === "retry-after");
  return key === undefined ? null : record[key];
}

/**
 * Parse one Retry-After value into a positive wait in milliseconds, capped at `maxMs`.
 * Returns `null` for anything that is not a positive whole number of seconds or a future
 * HTTP date (empty, `60junk`, `-1`, `0`, `1.5`, expired dates).
 */
export function parseCappedRetryAfterValue(
  value: string | null | undefined,
  maxMs: number,
  nowMs: number
): number | null {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (trimmed === "") return null;
  if (/^\d+$/.test(trimmed)) {
    const seconds = Number(trimmed);
    // Saturate before multiplying so an absurd value cannot overflow into a bogus deadline.
    return seconds > 0 ? Math.min(seconds * 1000, maxMs) : null;
  }
  if (!HTTP_DATE_RE.test(trimmed)) return null;
  const dateMs = Date.parse(trimmed);
  if (!Number.isFinite(dateMs)) return null;
  const waitMs = dateMs - nowMs;
  return waitMs > 0 ? Math.min(waitMs, maxMs) : null;
}

/**
 * Wait (ms) requested by the upstream `Retry-After` header, capped at `maxMs`, or `null`
 * when the header is absent, invalid or already expired. `nowMs` is the caller's single
 * clock reading so relative and absolute hints are measured against the same instant.
 */
export function readCappedUpstreamRetryAfterMs(
  headers: HeaderBag,
  maxMs: number,
  nowMs: number
): number | null {
  return parseCappedRetryAfterValue(readRetryAfterValue(headers), maxMs, nowMs);
}

/**
 * Absolute instant (epoch ms) a Retry-After header points at, measured against the caller's
 * single clock reading `nowMs`, or `null` when the header yields none.
 *
 * Without a ceiling (`maxMs` undefined) this is the legacy reading, unchanged: whole seconds
 * anchored to `nowMs`, otherwise any date `new Date()` accepts, even a past one. With a
 * ceiling it is the strict, capped reading of `readCappedUpstreamRetryAfterMs`.
 */
export function resolveRetryAfterResetAtMs(
  headers: HeaderBag,
  nowMs: number,
  maxMs?: number
): number | null {
  if (maxMs !== undefined) {
    const waitMs = readCappedUpstreamRetryAfterMs(headers, maxMs, nowMs);
    return waitMs === null ? null : nowMs + waitMs;
  }
  const retryAfter = readRetryAfterValue(headers);
  if (!retryAfter) return null;
  const seconds = Number.parseInt(retryAfter, 10);
  if (!Number.isNaN(seconds) && String(seconds) === String(retryAfter).trim()) {
    // Relative hint: anchored to the caller's clock so the caller can subtract the same
    // instant back (two Date.now() reads dropped the milliseconds in between).
    return nowMs + seconds * 1000;
  }
  const dateMs = new Date(retryAfter).getTime();
  return Number.isNaN(dateMs) ? null : dateMs;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Instant (epoch ms) X-RateLimit-Reset points at in a daily-quota 429: epoch seconds, epoch
 * milliseconds or a date. `null` when it is absent, unreadable or past. At most 24 h away,
 * because the quota is daily.
 */
export function readDailyResetHeaderAtMs(headers: HeaderBag, nowMs: number): number | null {
  const value = new Headers(headers ?? undefined).get("x-ratelimit-reset")?.trim();
  if (!value) return null;
  const epoch = Number(value);
  const epochMs = epoch > 10_000_000_000 ? epoch : epoch * 1000;
  const resetAtMs = HTTP_DATE_RE.test(value) ? Date.parse(value) : epochMs;
  if (!Number.isFinite(resetAtMs) || resetAtMs <= nowMs) return null;
  return Math.min(resetAtMs, nowMs + DAY_MS);
}

/**
 * Shared formatting utilities — DRY extraction from duplicated functions
 * across RequestLoggerV2.js, UsageAnalytics.js, ProxyLogger.js
 *
 * Prevents copy-paste duplication and provides a single source of truth.
 */

import { maskEmail } from "./maskEmail";
import { dateKeyInTimeZone } from "./displayTimeZone";

/**
 * Format an ISO date string to a localized time string (HH:MM:SS).
 * @param {string} isoString - ISO 8601 date string
 * @returns {string}
 */
export function formatTime(isoString: string | null | undefined) {
  try {
    if (!isoString) return "-";
    const d = new Date(isoString);
    return d.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return "-";
  }
}

const LOG_TIME_OPTIONS: Intl.DateTimeFormatOptions = {
  hour12: false,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
};

function parseLogDate(value: string | number | Date | null | undefined): Date | null {
  if (value === null || value === undefined || value === "") return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isFinite(d.getTime()) ? d : null;
}

function toLocaleStringWithFallback(
  d: Date,
  locale: string | undefined,
  options: Intl.DateTimeFormatOptions
) {
  try {
    return d.toLocaleString(locale || "en-US", options);
  } catch {
    // An unusable locale tag throws a RangeError: keep the historical en-US output.
    return d.toLocaleString("en-US", options);
  }
}

/**
 * Format a request/proxy log timestamp for a table cell (KEA-9522).
 * - same calendar day as `now` in the display zone: `HH:MM:SS`, like formatTime
 * - another day of the same year: `Nov 21, 07:43:42`
 * - another year: `Nov 21, 2025, 07:43:42`
 * Invalid input keeps formatTime's output. `now` is injectable for tests.
 */
export function formatLogTimestamp(
  value: string | number | Date | null | undefined,
  now: Date = new Date(),
  locale?: string,
  timeZone?: string
) {
  const d = parseLogDate(value);
  if (!d) return formatTime(typeof value === "string" ? value : null);
  const day = dateKeyInTimeZone(d, timeZone);
  const today = Number.isFinite(now.getTime()) ? dateKeyInTimeZone(now, timeZone) : "";
  const options = { ...LOG_TIME_OPTIONS, timeZone };
  if (day === today) return toLocaleStringWithFallback(d, locale, options);
  return toLocaleStringWithFallback(d, locale, {
    month: "short",
    day: "numeric",
    ...(day.slice(0, 4) === today.slice(0, 4) ? {} : { year: "numeric" }),
    ...options,
  });
}

/**
 * Full date + time + time zone for the hover title of a log Time cell (KEA-9522).
 * Returns undefined for invalid input so the title attribute is omitted.
 */
export function formatLogTimestampTitle(
  value: string | number | Date | null | undefined,
  locale?: string,
  timeZone?: string
) {
  const d = parseLogDate(value);
  if (!d) return undefined;
  return toLocaleStringWithFallback(d, locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
    ...LOG_TIME_OPTIONS,
    timeZone,
    timeZoneName: "short",
  });
}

/**
 * Format a duration in milliseconds to a human-readable string.
 * @param {number} ms - Duration in milliseconds
 * @returns {string} e.g., "42ms", "1.2s", "-"
 */
export function formatDuration(ms: number | null | undefined) {
  if (!ms) return "-";
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
}

/**
 * Mask a string by showing only start and end characters.
 * @param {string} value - Value to mask
 * @param {number} start - Number of characters to show at start (default: 2)
 * @param {number} end - Number of characters to show at end (default: 2)
 * @returns {string}
 */
export function maskSegment(value: string | null | undefined, start = 2, end = 2) {
  if (!value) return "";
  if (value.length <= start + end) return `${value.slice(0, 1)}***`;
  return `${value.slice(0, start)}***${value.slice(-end)}`;
}

/**
 * Mask an email or account string for display.
 * @param {string} account - Account identifier (email or username)
 * @param {boolean} emailsVisible - Whether to show full email (true) or mask it (false)
 * @returns {string}
 */
export function maskAccount(account: string | null | undefined, emailsVisible: boolean) {
  if (!account || account === "-") return "-";
  if (emailsVisible) return account;
  const atIdx = account.indexOf("@");
  if (atIdx > 3) {
    return maskEmail(account);
  }
  if (account.length > 8) {
    return account.slice(0, 5) + "***";
  }
  return account;
}

export function stableAccountSuffix(account: string | null | undefined): string {
  if (!account || account === "-") return "0000";
  let hash = 0x811c9dc5;
  for (let i = 0; i < account.length; i++) {
    hash ^= account.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, "0").slice(0, 4);
}

/**
 * Format an API key label, showing full name but masking the ID.
 * @param {string} apiKeyName - Human-readable name of the key
 * @param {string} apiKeyId - Unique ID of the key
 * @returns {string}
 */
export function formatApiKeyLabel(
  apiKeyName: string | null | undefined,
  apiKeyId: string | null | undefined
) {
  if (!apiKeyName && !apiKeyId) return "—";
  const displayName = apiKeyName || "key";
  if (!apiKeyId) return displayName;
  return `${displayName} (${maskSegment(apiKeyId, 4, 4)})`;
}

/**
 * Format large numbers with K/M/B suffixes.
 * @param {number} n - Number to format
 * @returns {string}
 */
export function fmtCompact(n: number | null | undefined) {
  if (!n) return new Intl.NumberFormat().format(0);
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (abs >= 999_950_000) return `${sign}${(abs / 1_000_000_000).toFixed(1)}B`;
  if (abs >= 999_950) return `${sign}${(abs / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `${sign}${(abs / 1_000).toFixed(1)}K`;
  return `${sign}${new Intl.NumberFormat().format(abs)}`;
}

/**
 * Format a number with full locale formatting.
 * @param {number} n - Number to format
 * @returns {string}
 */
export function fmtFull(n: number | null | undefined) {
  return new Intl.NumberFormat().format(n || 0);
}

// Fixed rate for approximate CNY display of USD usage costs.
const USD_TO_CNY = 7.2;

type CostPrecision = Pick<
  Intl.NumberFormatOptions,
  "minimumFractionDigits" | "maximumFractionDigits" | "useGrouping"
>;

/** Format a cost supplied in USD, with extra precision for small amounts by default. */
export function formatCost(
  usd: number | null | undefined,
  locale?: string,
  precision?: CostPrecision
): string {
  const useCny = locale === "zh-CN" || locale === "zh-TW";
  const symbol = useCny ? "¥" : "$";
  const value = Number(usd || 0) * (useCny ? USD_TO_CNY : 1);
  if (precision) return `${symbol}${value.toLocaleString(undefined, precision)}`;
  if (!Number.isFinite(value) || value === 0) return `${symbol}0.00`;
  if (value < 0.01) return `${symbol}${value.toFixed(6)}`;
  if (value < 1) return `${symbol}${value.toFixed(4)}`;
  return `${symbol}${value.toFixed(2)}`;
}

export const fmtCost = formatCost;

/**
 * Format bytes to human readable format (B, KB, MB, GB).
 */
export function formatBytes(bytes: number | null | undefined): string {
  if (bytes == null || !Number.isFinite(bytes) || bytes <= 0) return "—";
  if (bytes >= 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${bytes} B`;
}

/**
 * Truncate a URL for compact display.
 * @param {string} url - Full URL
 * @param {number} max - Maximum characters (default: 50)
 * @returns {string}
 */
export function truncateUrl(url: string | null | undefined, max = 50) {
  if (!url) return "-";
  try {
    const parsed = new URL(url);
    const display = parsed.hostname + parsed.pathname;
    return display.length > max ? display.slice(0, max) + "…" : display;
  } catch {
    return url.length > max ? url.slice(0, max) + "…" : url;
  }
}

/**
 * Safely extract a finite number, returning undefined for invalid values.
 * Used by quota normalization in both backend (quotaCache) and frontend (ProviderLimits).
 */
export function safePercentage(value: unknown): number | undefined {
  return typeof value === "number" && isFinite(value) ? value : undefined;
}

/**
 * Format a reset countdown as a human-readable string: "2h 35m" or "4m 30s".
 * Returns null if resetAt is in the past or not set.
 *
 * Lives here (client-safe utils) — not in db/providers/rateLimit — so client
 * components can render a cooldown countdown without dragging the server-only
 * DB barrel (better-sqlite3/ioredis → node:net) into the browser bundle.
 * `rateLimit.ts` re-exports this for its server callers.
 */
export function formatResetCountdown(resetAt: string | number | null | undefined): string | null {
  if (!resetAt) return null;
  const resetTime = typeof resetAt === "number" ? resetAt : new Date(resetAt).getTime();
  if (isNaN(resetTime)) return null;
  const diffMs = resetTime - Date.now();
  if (diffMs <= 0) return null;
  const totalSeconds = Math.floor(diffMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) return `${hours}h ${minutes}m`;
  if (minutes > 0) return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
}

/**
 * Extract a git-log-style short identifier from a tool/call id for compact
 * display. IDs carry decorative prefixes that vary by provider (call_,
 * call-, toolu_, or composite forms like call_call-<uuid>_fc_cal_<hex>) and
 * aren't unique on their own — naively slicing the whole id can leave as
 * little as 3 significant characters visible. Finds the first UUID-shaped
 * segment (or long hex run) and takes its leading characters instead, so the
 * visible part is actually where the entropy is.
 */
export function shortCallId(id: string | null | undefined, length = 7): string {
  if (!id) return "";
  const uuidMatch = id.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
  if (uuidMatch) return uuidMatch[0].slice(0, length);
  const hexMatch = id.match(/[0-9a-f]{8,}/i);
  if (hexMatch) return hexMatch[0].slice(0, length);
  return id.slice(0, length);
}

/**
 * Coerces a persisted log `error` field into safe display text. It is
 * legitimate for this field to be a structured object (e.g. `{ code,
 * message }`) — only the RENDER needs to be a string, never the persisted
 * artifact itself. Used by RequestLoggerDetail to avoid React error #31
 * ("Objects are not valid as a React child") when rendering it. See #7845.
 */
export function formatErrorForDisplay(err: unknown): string | null {
  if (err == null) return null;
  if (typeof err === "string") return err;
  try {
    return JSON.stringify(err, null, 2);
  } catch {
    return String(err);
  }
}

/** Percentage of `tokensIn` served from cache, clamped to [0, 100]. */
export function formatCachePercentage(
  tokensIn: number | null | undefined,
  cacheRead: number | null | undefined
): number {
  if (!tokensIn || tokensIn <= 0) return 0;
  if (!cacheRead || cacheRead <= 0) return 0;
  return Math.min(100, Math.round((cacheRead / tokensIn) * 100));
}

type TranslateFn = (key: string, values?: Record<string, string>) => string;

/**
 * Reasoning badge value for the request log detail. The token count is always the
 * usage-reported one; when usage has none (or 0) but reasoning text was observed
 * (#6187, Claude `thinking` blocks #13965), the observed CHARACTER count is appended
 * so "reasoned but not metered" stays distinguishable. Chars never become tokens.
 */
export function formatReasoningStat(
  stats: { reasoning?: number | null; reasoningChars?: number | null },
  t: TranslateFn
): string {
  const value = stats.reasoning != null ? stats.reasoning.toLocaleString() : t("notAvailable");
  if (stats.reasoning || !stats.reasoningChars || stats.reasoningChars <= 0) return value;
  return t("reasoningObserved", { value, chars: stats.reasoningChars.toLocaleString() });
}

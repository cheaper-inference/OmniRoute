/**
 * Parse Antigravity error message to extract retry time
 * Example: "You have exhausted your capacity on this model. Your quota will reset after 2h7m23s."
 * @param {string} message - Error message
 * @returns {number|null} Retry time in milliseconds, or null if not found
 */
export function parseAntigravityRetryTime(message: unknown): number | null {
  if (typeof message !== "string") return null;

  // Match patterns like: 2h7m23s, 5m30s, 45s, 1h20m, etc.
  const match = message.match(/reset after (\d+h)?(\d+m)?(\d+s)?/i);
  if (!match) return null;

  let totalMs = 0;

  // Extract hours
  if (match[1]) {
    const hours = parseInt(match[1]);
    totalMs += hours * 60 * 60 * 1000;
  }

  // Extract minutes
  if (match[2]) {
    const minutes = parseInt(match[2]);
    totalMs += minutes * 60 * 1000;
  }

  // Extract seconds
  if (match[3]) {
    const seconds = parseInt(match[3]);
    totalMs += seconds * 1000;
  }

  return totalMs > 0 ? totalMs : null;
}

const MAX_PROSE_RETRY_MS = 24 * 60 * 60 * 1000;

/**
 * "Try again in N <unit>" (#20533): SAP and OpenAI-style 429 prose such as "Try again in 42
 * seconds", "Please try again in 6ms", "try again in 1.5s" or "try again in 7m12s". The number is
 * required, so "try again in a moment" never matches. Units are milliseconds, seconds and minutes
 * (minutes may carry trailing seconds); hour countdowns stay with the Cline-gated parser. Every
 * quantifier is bounded (ReDoS, AGENTS.md → PII 1).
 */
const TRY_AGAIN_IN_RE =
  /\btry again in\s{1,3}(\d{1,6}(?:\.\d{1,6})?)\s{0,2}(ms|milliseconds?|s|secs?|seconds?|m|mins?|minutes?)(?![a-z])(?:\s{0,2}(\d{1,6}(?:\.\d{1,6})?)\s{0,2}(?:s|secs?|seconds?)(?![a-z]))?/i;

/** Uncapped wait in ms from a "try again in N <unit>" phrase; null when absent or not positive. */
export function parseTryAgainInMs(text: unknown): number | null {
  if (typeof text !== "string" || text === "") return null;
  const match = TRY_AGAIN_IN_RE.exec(text);
  if (!match) return null;
  const amount = Number.parseFloat(match[1]);
  const unit = match[2].toLowerCase();
  let ms: number;
  if (unit === "ms" || unit.startsWith("milli")) ms = amount;
  else if (unit.startsWith("s")) ms = amount * 1000;
  else ms = amount * 60_000 + (match[3] ? Number.parseFloat(match[3]) * 1000 : 0);
  ms = Math.round(ms);
  return Number.isFinite(ms) && ms > 0 ? ms : null;
}

/**
 * Retry delay in ms from upstream error prose (Antigravity "reset after 2h7m23s",
 * generic "retry after 30s" or "try again in 42 seconds"), capped at 24h; null when the
 * text carries no hint.
 */
export function parseProseRetryDelayMs(text: unknown): number | null {
  if (typeof text !== "string" || text === "") return null;
  const antigravityMs = parseAntigravityRetryTime(text);
  if (antigravityMs) return Math.min(antigravityMs, MAX_PROSE_RETRY_MS);
  const m = /retry\s+after\s+(\d{1,9})\s*s/i.exec(text);
  const ms = m ? Number.parseInt(m[1], 10) * 1000 : (parseTryAgainInMs(text) ?? 0);
  return ms > 0 ? Math.min(ms, MAX_PROSE_RETRY_MS) : null;
}

import type { QuotaCacheEntry } from "./quotaCacheState";

/** A connection counts as active when it served a request within this window. */
export const ANTIGRAVITY_POLL_ACTIVE_WINDOW_MS = 30 * 60 * 1000;

const IDLE_POLL_ENV = "ANTIGRAVITY_QUOTA_POLL_IDLE";

/**
 * Background quota polling of an Antigravity/agy account that has served no request in the last
 * 30 minutes looks like automation to Google; the real clients read quota only after a turn. An
 * idle connection is skipped unless its cached quota is exhausted and the reset time has passed
 * (one read to learn it is usable again). ANTIGRAVITY_QUOTA_POLL_IDLE=1 restores idle polling.
 *
 * `lastUsedAt` is written only by the strategies that sort on it (round-robin, least-used); the
 * default fill-first never writes it. `readLastServedAt` supplies the time of the last request
 * the connection served (the usage history, which every strategy writes). It is called only when
 * `lastUsedAt` alone would call the connection idle.
 */
export function shouldSkipIdleAntigravityPoll(
  connection: { provider?: string | null; lastUsedAt?: string | null },
  cached: Pick<QuotaCacheEntry, "exhausted" | "nextResetAt"> | null,
  now: number = Date.now(),
  readLastServedAt?: () => string | null
): boolean {
  if (connection.provider !== "antigravity" && connection.provider !== "agy") return false;
  if (process.env[IDLE_POLL_ENV] === "1") return false;
  const isRecent = (value: string | null | undefined) => {
    const at = value ? Date.parse(value) : Number.NaN;
    return Number.isFinite(at) && now - at < ANTIGRAVITY_POLL_ACTIVE_WINDOW_MS;
  };
  if (isRecent(connection.lastUsedAt) || isRecent(readLastServedAt?.())) return false;
  const resetAt = cached?.exhausted && cached.nextResetAt ? Date.parse(cached.nextResetAt) : NaN;
  return !(Number.isFinite(resetAt) && resetAt <= now);
}

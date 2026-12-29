/**
 * #23895: OmniRoute's own upstream deadline is recorded as an exact-model lockout, so a priority
 * combo can move past a member that never answers in time.
 *
 * The lock also turns direct requests away, so one slow answer is not enough: it takes a second
 * timeout in a row on the same provider, account and model, and it lasts two minutes at most.
 * It starts at the deadline that passed, since the generic transient (3s for API-key connections)
 * is much shorter, and keeps its escalation state between spaced requests.
 */

export interface UpstreamTimeoutLockPolicy {
  /** The deadline that passed, when the message names it. */
  timeoutMs: number | null;
  /**
   * The timeout carries the `upstream_timeout` type. Such a request already ended with its 504
   * instead of trying another account; one recognized by its text already tried the next account.
   */
  tagged: boolean;
  baseCooldownMs: number;
  maxCooldownMs: number;
  failureWindowMs: number;
}

const MAX_TIMEOUT_LOCK_MS = 2 * 60 * 1000;
/** A timeout whose request started later than this after the last one starts the count over. */
const IN_A_ROW_WINDOW_MS = 30 * 60 * 1000;
const DEFAULT_FAILURE_WINDOW_MS = 30 * 60 * 1000;

const HEADER_TIMEOUT_PATTERN = /response headers after\s+(\d+)\s*ms\b/i;
const BODY_TIMEOUT_PATTERN = /body read timeout after\s+(\d+)\s*ms\b/i;
// Non-streaming legs do not always tag an OmniRoute start/body timeout, so fall back
// to the exact prefix of the errors produced by our own timeout helpers (after
// formatProviderError may add the [504]: prefix). Arbitrary provider 504 bodies do
// not match unless they start with that complete OmniRoute message.
const OWN_TIMEOUT_PATTERN =
  /^(?:\[504\]:\s*)?(?:Upstream request did not return response headers|Response body read timeout) after\s+\d+\s*ms\b/i;

function isOwnTimeoutMessage(errorText: string): boolean {
  return OWN_TIMEOUT_PATTERN.test(errorText.trim());
}

function positiveOr(value: number, fallback: number): number {
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

export function parseUpstreamTimeoutMs(errorText: string): number | null {
  const match = HEADER_TIMEOUT_PATTERN.exec(errorText) ?? BODY_TIMEOUT_PATTERN.exec(errorText);
  if (!match) return null;
  const timeoutMs = Number(match[1]);
  return Number.isFinite(timeoutMs) && timeoutMs > 0 ? timeoutMs : null;
}

/**
 * OmniRoute's own deadline, tagged by the request handler. It is not an upstream answer: it may lock
 * one model, and it changes nothing else about the account or about other accounts.
 */
export function isTaggedUpstreamTimeout(
  status: number,
  provider: string | null | undefined,
  errorType: string | null | undefined
): boolean {
  return status === 504 && provider !== "antigravity" && errorType === "upstream_timeout";
}

export function resolveUpstreamTimeoutLockPolicy(input: {
  status: number;
  provider?: string | null;
  errorType?: string | null;
  errorText: string;
  fallbackCooldownMs: number;
  failureWindowMs: number;
  maxCooldownMs: number;
}): UpstreamTimeoutLockPolicy | null {
  if (input.status !== 504 || input.provider === "antigravity") return null;
  const tagged = isTaggedUpstreamTimeout(input.status, input.provider, input.errorType);
  if (!tagged && !isOwnTimeoutMessage(input.errorText)) return null;

  const timeoutMs = parseUpstreamTimeoutMs(input.errorText);
  return {
    timeoutMs,
    tagged,
    baseCooldownMs: Math.max(positiveOr(input.fallbackCooldownMs, 0), timeoutMs ?? 0),
    maxCooldownMs: Math.min(
      positiveOr(input.maxCooldownMs, MAX_TIMEOUT_LOCK_MS),
      MAX_TIMEOUT_LOCK_MS
    ),
    failureWindowMs: Math.max(
      positiveOr(input.failureWindowMs, DEFAULT_FAILURE_WINDOW_MS),
      positiveOr(input.maxCooldownMs, 0),
      timeoutMs ?? 0
    ),
  };
}

/** When the last counted timeout of each provider/account/model happened. */
const lastTimeoutAt = new Map<string, number>();

function rowKey(provider: string, connectionId: string, model: string): string {
  return `${provider}\u0000${connectionId}\u0000${model}`;
}

/**
 * Count one timeout. True from the second in a row on. Requests that were already running when the
 * last one was counted belong to the same slow moment, so they do not count again.
 */
export function isRepeatedUpstreamTimeout(
  provider: string,
  connectionId: string,
  model: string,
  timeoutMs: number | null,
  now = Date.now()
): boolean {
  const startedAt = now - (timeoutMs ?? 0);
  for (const [key, at] of lastTimeoutAt) {
    if (startedAt - at > IN_A_ROW_WINDOW_MS) lastTimeoutAt.delete(key);
  }
  const key = rowKey(provider, connectionId, model);
  const previous = lastTimeoutAt.get(key);
  if (previous !== undefined && startedAt < previous) return false;
  lastTimeoutAt.set(key, now);
  return previous !== undefined;
}

/** The model answered on this account, or its lock was cleared: the count starts over. */
export function clearUpstreamTimeoutRow(
  provider: string,
  connectionId: string,
  model: string
): void {
  lastTimeoutAt.delete(rowKey(provider, connectionId, model));
}

export function resetUpstreamTimeoutRows(): void {
  lastTimeoutAt.clear();
}

import { formatRetryAfter } from "@omniroute/open-sse/services/accountFallback.ts";
import { isProxyStillDownText } from "@omniroute/open-sse/utils/proxyFastFail.ts";
import { resolveResilienceSettings } from "@/lib/resilience/settings";
import { WAIT_FOR_COOLDOWN_MAX_BUDGET_MS } from "@/lib/resilience/settings/normalize";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";

const MAX_REQUEST_RETRY = 10;
const MAX_RETRY_INTERVAL_SEC = 300;
// #23110: 10 minutes, kept inside the stream slow-path deadline (see normalize.ts).
const MAX_BUDGET_MS = WAIT_FOR_COOLDOWN_MAX_BUDGET_MS;

/**
 * #16305 — opt-in: a 403 (access refused) or 410 (gone) cooldown is no shorter path to a
 * success than a 401, so waiting it out only re-sends the request into the same refusal.
 * Off by default (the wait/retry policy stays as it was: only 401 skips the wait). Fails
 * closed: any error resolving the flag keeps the default behavior.
 */
export const COOLDOWN_RETRY_SKIP_REFUSALS_FLAG = "COOLDOWN_RETRY_SKIP_REFUSALS_ENABLED";

export function isCooldownRetrySkipRefusalsEnabled(): boolean {
  try {
    return isFeatureFlagEnabled(COOLDOWN_RETRY_SKIP_REFUSALS_FLAG);
  } catch {
    return false;
  }
}

function isNonRetryableCooldownCode(lastErrorCode: unknown): boolean {
  const code = Number(lastErrorCode);
  if (code === 401) return true;
  if (code !== 403 && code !== 410) return false;
  return isCooldownRetrySkipRefusalsEnabled();
}

export interface CooldownAwareRetrySettings {
  enabled: boolean;
  maxRetries: number;
  maxRetryWaitSec: number;
  maxRetryWaitMs: number;
  /** Cumulative cap (ms) across all retry waits for one request — see settings/types.ts. */
  budgetMs: number;
  /** An upstream answered `x-should-retry: false`: this request is not repeated. */
  refused?: boolean;
}

function normalizeInteger(
  value: unknown,
  fallback: number,
  options: { min?: number; max: number }
): number {
  const min = options.min ?? 0;

  if (typeof value === "number" && Number.isFinite(value)) {
    return Math.min(options.max, Math.max(min, Math.trunc(value)));
  }

  if (typeof value === "string" && value.trim().length > 0) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return Math.min(options.max, Math.max(min, Math.trunc(parsed)));
    }
  }

  return fallback;
}

export function resolveCooldownAwareRetrySettings(
  settings: Record<string, unknown> | null | undefined
): CooldownAwareRetrySettings {
  const waitForCooldown = resolveResilienceSettings(settings).waitForCooldown;
  const maxRetries = normalizeInteger(waitForCooldown.maxRetries, waitForCooldown.maxRetries, {
    min: 0,
    max: MAX_REQUEST_RETRY,
  });
  const maxRetryWaitSec = normalizeInteger(
    waitForCooldown.maxRetryWaitSec,
    waitForCooldown.maxRetryWaitSec,
    {
      min: 0,
      max: MAX_RETRY_INTERVAL_SEC,
    }
  );
  const maxRetryWaitMs = maxRetryWaitSec * 1000;
  const budgetMs = normalizeInteger(waitForCooldown.budgetMs, waitForCooldown.budgetMs, {
    min: maxRetryWaitMs,
    max: MAX_BUDGET_MS,
  });
  const enabled = Boolean(waitForCooldown.enabled) && maxRetries > 0 && maxRetryWaitSec > 0;

  return {
    enabled,
    maxRetries,
    maxRetryWaitSec,
    maxRetryWaitMs,
    budgetMs,
  };
}

export function disableCooldownAwareRetry(
  settings: CooldownAwareRetrySettings,
  disabled: boolean
): CooldownAwareRetrySettings {
  if (!disabled) return settings;
  return {
    ...settings,
    enabled: false,
    maxRetries: 0,
    maxRetryWaitSec: 0,
    maxRetryWaitMs: 0,
    budgetMs: 0,
  };
}

export function computeClosestRetryAfter(retryAfter: unknown): {
  retryAfter: string | null;
  retryAfterHuman: string;
  waitMs: number | null;
} {
  if (!retryAfter) {
    return { retryAfter: null, retryAfterHuman: "", waitMs: null };
  }

  const retryTimeMs = new Date(retryAfter as string | number | Date).getTime();
  if (!Number.isFinite(retryTimeMs)) {
    return { retryAfter: null, retryAfterHuman: "", waitMs: null };
  }

  const normalizedRetryAfter = new Date(retryTimeMs).toISOString();
  return {
    retryAfter: normalizedRetryAfter,
    retryAfterHuman: formatRetryAfter(normalizedRetryAfter),
    waitMs: Math.max(retryTimeMs - Date.now(), 0),
  };
}

/** Why an all-connections-cooling-down request did not wait (#23110). */
export type CooldownRetryDeclineReason =
  | "disabled"
  | "max_attempts"
  | "no_retry_time"
  | "non_retryable_code"
  | "proxy_unreachable"
  | "exceeds_max_wait"
  | "exceeds_budget";

/**
 * Checks the limits that decline a wait before its length matters.
 * @param settings - resolved Wait for Cooldown settings for this request
 * @param attempt - cooldown retries this request has already used
 * @param waitMs - time until the earliest cooldown ends, or null when it has no retry time
 * @param lastErrorCode - status of the connection whose cooldown ends first
 * @returns the decline reason, or null when the wait length decides
 */
function getPreWaitDeclineReason(
  settings: CooldownAwareRetrySettings,
  attempt: number,
  waitMs: number | null,
  lastErrorCode: unknown
): CooldownRetryDeclineReason | null {
  if (!settings.enabled || settings.maxRetries <= 0 || settings.maxRetryWaitMs <= 0) {
    return "disabled";
  }
  if (attempt >= settings.maxRetries) return "max_attempts";
  if (waitMs === null) return "no_retry_time";
  if (isNonRetryableCooldownCode(lastErrorCode)) return "non_retryable_code";
  return null;
}

interface AccountCooldownState {
  connection: { id: string; lastError?: string | null };
  connectionCooldownMs: number | null;
  codexScopeCooldownMs: number | null;
  retryableModelCooldownMs: number | null;
}

/**
 * True when no account can come back by waiting: each one that is cooling down, or that this
 * request already tried, stopped at a proxy that an earlier attempt had found down. A cooldown
 * does not repair a proxy. An account with any other cooldown keeps the wait.
 */
export function areAllProxiesStillDown(
  states: readonly AccountCooldownState[],
  triedIds: ReadonlySet<string>
): boolean {
  const returning = states.filter(
    (state) =>
      state.connectionCooldownMs !== null ||
      state.codexScopeCooldownMs !== null ||
      state.retryableModelCooldownMs !== null ||
      triedIds.has(state.connection.id)
  );
  return (
    returning.length > 0 &&
    returning.every(
      (state) =>
        state.connectionCooldownMs !== null &&
        state.codexScopeCooldownMs === null &&
        state.retryableModelCooldownMs === null &&
        isProxyStillDownText(state.connection.lastError ?? "")
    )
  );
}

export function getCooldownAwareRetryDecision({
  retryAfter,
  settings,
  attempt,
  budgetLeftMs,
  lastErrorCode,
  proxyStillDown,
}: {
  retryAfter: unknown;
  settings: CooldownAwareRetrySettings;
  attempt: number;
  /**
   * Remaining cumulative wait budget (ms) for this request. Defaults to
   * settings.budgetMs when omitted (single-call-site backward compat) —
   * pass the caller's tracked remainder once it starts decrementing it
   * across attempts (#7360 follow-up).
   */
  budgetLeftMs?: number;
  /**
   * errorCode of the connection whose cooldown ends first. An auth cooldown (401) has no
   * known end: waiting for it re-sends the request into the same 401 and another token
   * refresh on every retry, turning a ~3 s failure into minutes. With
   * COOLDOWN_RETRY_SKIP_REFUSALS_ENABLED on, a 403 (access refused) or a 410 (gone) skips
   * the wait the same way (#16305).
   */
  lastErrorCode?: unknown;
  /** See {@link areAllProxiesStillDown}. */
  proxyStillDown?: boolean;
}): {
  shouldRetry: boolean;
  retryAfter: string | null;
  retryAfterHuman: string;
  waitMs: number;
  declineReason: CooldownRetryDeclineReason | null;
} {
  const closest = computeClosestRetryAfter(retryAfter);
  const effectiveBudgetLeftMs = budgetLeftMs ?? settings.budgetMs;
  const preWaitReason =
    getPreWaitDeclineReason(settings, attempt, closest.waitMs, lastErrorCode) ??
    (proxyStillDown ? "proxy_unreachable" : null);
  if (preWaitReason !== null || closest.waitMs === null) {
    return {
      shouldRetry: false,
      retryAfter: closest.retryAfter,
      retryAfterHuman: closest.retryAfterHuman,
      waitMs: 0,
      declineReason: preWaitReason ?? "no_retry_time",
    };
  }

  const declineReason: CooldownRetryDeclineReason | null =
    closest.waitMs > settings.maxRetryWaitMs
      ? "exceeds_max_wait"
      : closest.waitMs > effectiveBudgetLeftMs
        ? "exceeds_budget"
        : null;

  return {
    shouldRetry: declineReason === null,
    retryAfter: closest.retryAfter,
    retryAfterHuman: closest.retryAfterHuman,
    waitMs: closest.waitMs,
    declineReason,
  };
}

/**
 * #23110: one log line for a wait that Wait for Cooldown declined.
 * @param decision - the getCooldownAwareRetryDecision result
 * @param settings - the settings that decision was made with
 * @param context - retries used, remaining budget and the cooldown's status code
 * @returns the line to log, or null when the setting is off for this request (combos,
 *   Claude Web, a disabled card) or the wait was not declined: nothing to report there
 */
export function describeCooldownRetryDecline(
  decision: { declineReason: CooldownRetryDeclineReason | null; waitMs: number },
  settings: CooldownAwareRetrySettings,
  context: { attempt: number; budgetLeftMs: number; lastErrorCode?: unknown }
): string | null {
  const reason = decision.declineReason;
  if (reason === null || reason === "disabled") return null;
  const waitSec = Math.ceil(decision.waitMs / 1000);
  switch (reason) {
    case "max_attempts":
      return `wait declined (max_attempts): ${context.attempt}/${settings.maxRetries} retries used`;
    case "no_retry_time":
      return "wait declined (no_retry_time): the cooldown has no retry time";
    case "non_retryable_code":
      return `wait declined (non_retryable_code): cooldown status ${String(context.lastErrorCode)} does not clear by waiting`;
    case "proxy_unreachable":
      return "wait declined (proxy_unreachable): the proxy of every cooling account was already down";
    case "exceeds_max_wait":
      return `wait declined (exceeds_max_wait): cooldown ${waitSec}s > Max Wait Per Attempt ${settings.maxRetryWaitSec}s`;
    case "exceeds_budget":
      return `wait declined (exceeds_budget): cooldown ${waitSec}s > remaining total wait budget ${Math.floor(context.budgetLeftMs / 1000)}s`;
  }
}

/** How far a wait may run past its own length while the clock has not passed the deadline. */
const MAX_WAIT_OVERRUN_MS = 250;

/**
 * Waits until the clock is past `retryAfter`, or for `waitMs` when there is no deadline.
 * Past, not on it: a model lock still holds on its last millisecond, and a request that picks
 * its account at that moment spends a retry without calling the provider.
 * @returns false when the client disconnected
 */
export async function waitForCooldownAwareRetry(
  waitMs: number,
  signal?: AbortSignal | null,
  retryAfter?: string | null
): Promise<boolean> {
  if (signal?.aborted) return false;
  if (!Number.isFinite(waitMs)) return true;

  const retryAtMs = retryAfter ? Date.parse(retryAfter) : NaN;
  const msUntilPast = () => (Number.isNaN(retryAtMs) ? 0 : retryAtMs + 1 - Date.now());
  const firstWaitMs = Math.max(waitMs, msUntilPast());
  if (firstWaitMs <= 0) return true;

  const latestEnd = performance.now() + firstWaitMs + MAX_WAIT_OVERRUN_MS;
  return await new Promise((resolve) => {
    let settled = false;
    let timeoutId: ReturnType<typeof setTimeout> | null;
    const onTimeout = () => {
      if (settled) return;
      const remainingMs = Math.min(msUntilPast(), latestEnd - performance.now());
      if (remainingMs > 0) {
        // A timer can fire before the wall-clock deadline persisted for the account.
        timeoutId = setTimeout(onTimeout, remainingMs);
        return;
      }
      settled = true;
      if (signal) {
        signal.removeEventListener("abort", onAbort);
      }
      timeoutId = null;
      resolve(true);
    };
    timeoutId = setTimeout(onTimeout, firstWaitMs);

    const onAbort = () => {
      if (settled) return;
      settled = true;
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      signal?.removeEventListener("abort", onAbort);
      resolve(false);
    };

    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

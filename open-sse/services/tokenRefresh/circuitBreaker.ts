// @ts-nocheck
//
// Per-provider circuit breaker + refreshWithRetry — extracted from
// open-sse/services/tokenRefresh.ts. See ../shared.ts for provenance notes.
//
// refreshWithRetry wraps a refresh attempt with exponential backoff, a 30s
// per-attempt timeout, and a per-provider circuit breaker (5 consecutive
// failures → 30min pause). Unrecoverable refresh errors (invalid_grant,
// refresh_token_reused, …) short-circuit retries so the HealthCheck can
// deactivate the account instead of looping every 60s.
import { createHash } from "node:crypto";
import { raceClientAbort, sleepWithAbort, throwIfClientAborted } from "../../utils/clientAbort.ts";
import { waitForVacuum } from "../../utils/activeVacuum.ts";
import { isPassiveCodex } from "./passiveCodex.ts";
import { refreshNotStartedError } from "./refreshNotStarted.ts";
import type { RefreshLogger } from "./shared.ts";
import { isUnrecoverableRefreshError, NO_REFRESH_NEEDED } from "./shared.ts";

// ─── Circuit Breaker State ──────────────────────────────────────────────────
const _circuitBreaker: Record<string, { failures: number; blockedUntil: number }> = {};
const CIRCUIT_BREAKER_THRESHOLD = 5; // consecutive failures before tripping
const CIRCUIT_BREAKER_COOLDOWN = 30 * 60 * 1000; // 30 minutes
const CIRCUIT_BREAKER_REGISTRY_CAP = 500; // max entries; blocked entries are never evicted
const REFRESH_TIMEOUT_MS = 30_000; // 30s max per refresh attempt

export type TokenRefreshBreakerScope = "provider" | "connection";

export interface TokenRefreshBreakerOptions {
  connectionId?: string;
  scope?: TokenRefreshBreakerScope;
  failureThreshold?: number;
  cooldownMs?: number;
}

export interface RefreshWithRetryOptions extends TokenRefreshBreakerOptions {
  signal?: AbortSignal | null;
  /**
   * Throw when a VACUUM kept the refresh from starting. Without it that looks like a refused
   * refresh, which is right for a plain API key: it has nothing to renew, so its 401 stands.
   */
  throwIfNotStarted?: boolean;
}

function resolveBreakerOptions(options?: TokenRefreshBreakerOptions): {
  scope: TokenRefreshBreakerScope;
  failureThreshold: number;
  cooldownMs: number;
} {
  const raw = options ?? {};
  return {
    scope: raw.scope === "connection" ? "connection" : "provider",
    failureThreshold:
      typeof raw.failureThreshold === "number" &&
      Number.isFinite(raw.failureThreshold) &&
      raw.failureThreshold >= 1
        ? Math.min(100, Math.trunc(raw.failureThreshold))
        : CIRCUIT_BREAKER_THRESHOLD,
    cooldownMs:
      // Direct callers (tests) may inject short cooldowns; production values
      // come from normalized settings (>= 60s).
      typeof raw.cooldownMs === "number" && Number.isFinite(raw.cooldownMs) && raw.cooldownMs > 0
        ? Math.min(24 * 60 * 60 * 1000, Math.max(1, Math.trunc(raw.cooldownMs)))
        : CIRCUIT_BREAKER_COOLDOWN,
  };
}

// Same key shape as the connection-scoped request breaker
// (open-sse/services/connectionCircuitBreaker.ts): one dead account must not
// block the sibling accounts on the same provider. Falls back to the provider
// key when no usable connection id is given.
function breakerKey(
  provider: string,
  connectionId: string | undefined,
  scope: TokenRefreshBreakerScope
): string {
  if (scope !== "connection") return provider;
  const trimmed = typeof connectionId === "string" ? connectionId.trim() : "";
  return trimmed ? `${provider}::conn::${trimmed}` : provider;
}

function evictExpiredBreakerEntries(now: number): void {
  for (const [key, state] of Object.entries(_circuitBreaker)) {
    if (state.blockedUntil && state.blockedUntil <= now) {
      delete _circuitBreaker[key];
    }
  }
}

function makeBreakerRoom(now: number): boolean {
  evictExpiredBreakerEntries(now);
  if (Object.keys(_circuitBreaker).length < CIRCUIT_BREAKER_REGISTRY_CAP) return true;
  // Full of live entries: evict one non-blocked entry, never a blocked one.
  // When every entry is blocked, refuse the insert instead of growing
  // unbounded or evicting live protection.
  for (const [key, state] of Object.entries(_circuitBreaker)) {
    if (!state.blockedUntil || state.blockedUntil <= now) {
      delete _circuitBreaker[key];
      return true;
    }
  }
  return false;
}

interface CircuitBreakerStatusEntry {
  failures: number;
  blocked: boolean;
  blockedUntil: string | null;
  remainingMs: number;
}

interface RefreshLoggerLike {
  error?: (scope: string, message: string) => void;
  warn?: (scope: string, message: string) => void;
}

/**
 * Opt-in (TOKEN_REFRESH_RETRY_JITTER=1): scale a retry delay by 75-125 %, derived
 * from the account id and attempt. Replicas that share an id pick the same delay
 * (no random flakiness); different accounts spread out instead of retrying in lockstep.
 */
function jitteredRetryDelayMs(baseMs: number, accountId: string, attempt: number): number {
  if (process.env.TOKEN_REFRESH_RETRY_JITTER !== "1") return baseMs;
  const h = createHash("sha256").update(`${accountId}:${attempt}`).digest().readUInt32BE(0);
  return Math.round(baseMs * (0.75 + 0.5 * (h / 0x1_0000_0000)));
}

/**
 * Check if a provider is circuit-breaker blocked.
 */
export function isProviderBlocked(provider: string, options?: TokenRefreshBreakerOptions): boolean {
  const { scope } = resolveBreakerOptions(options);
  const key = breakerKey(provider, options?.connectionId, scope);
  const state = _circuitBreaker[key];
  if (!state) return false;
  if (!state.blockedUntil) return false;
  // Absolute expiry: the trip instant is fixed at recordFailure time, so any
  // read past the stored timestamp resets — regardless of the cooldown the
  // current read carries. A read is never "more blocked" than the trip.
  if (state.blockedUntil > Date.now()) return true;
  // Cooldown expired — reset
  delete _circuitBreaker[key];
  return false;
}

/**
 * Get circuit breaker status for all providers (for diagnostics).
 */
export function getCircuitBreakerStatus(): Record<string, CircuitBreakerStatusEntry> {
  const result: Record<string, CircuitBreakerStatusEntry> = {};
  for (const [provider, state] of Object.entries(_circuitBreaker)) {
    result[provider] = {
      failures: state.failures,
      blocked: state.blockedUntil > Date.now(),
      blockedUntil:
        state.blockedUntil > Date.now() ? new Date(state.blockedUntil).toISOString() : null,
      remainingMs: Math.max(0, state.blockedUntil - Date.now()),
    };
  }
  return result;
}

/**
 * Record a successful refresh — resets circuit breaker for provider.
 */
function recordSuccess(key: string) {
  if (_circuitBreaker[key]) {
    delete _circuitBreaker[key];
  }
}

/**
 * Record a failed refresh — increments circuit breaker counter.
 */
function recordFailure(
  key: string,
  threshold: number,
  cooldownMs: number,
  log: RefreshLoggerLike | null = null
) {
  if (
    Object.keys(_circuitBreaker).length >= CIRCUIT_BREAKER_REGISTRY_CAP &&
    !_circuitBreaker[key]
  ) {
    if (!makeBreakerRoom(Date.now())) {
      log?.warn?.(
        "TOKEN_REFRESH",
        `Circuit breaker registry full (${CIRCUIT_BREAKER_REGISTRY_CAP} blocked entries), skipping record for ${key}`
      );
      return;
    }
  }
  if (!_circuitBreaker[key]) {
    _circuitBreaker[key] = { failures: 0, blockedUntil: 0 };
  }
  _circuitBreaker[key].failures++;

  if (_circuitBreaker[key].failures >= threshold) {
    _circuitBreaker[key].blockedUntil = Date.now() + cooldownMs;
    log?.error?.(
      "TOKEN_REFRESH",
      `🔴 Circuit breaker tripped for ${key}: ${threshold} consecutive failures. ` +
        `Blocked for ${cooldownMs / 60000}min. Provider needs re-authentication.`
    );
  }
}

/**
 * Count one failed refresh against the breaker key for `provider`, for callers that gate
 * their own attempts with isProviderBlocked instead of running through refreshWithRetry.
 */
export function recordRefreshFailure(
  provider: string,
  options?: TokenRefreshBreakerOptions,
  log: RefreshLoggerLike | null = null
) {
  const effective = resolveBreakerOptions(options);
  const key = breakerKey(provider, options?.connectionId, effective.scope);
  recordFailure(key, effective.failureThreshold, effective.cooldownMs, log);
}

/** Reset the breaker key for `provider` after a successful refresh. */
export function recordRefreshSuccess(provider: string, options?: TokenRefreshBreakerOptions) {
  const { scope } = resolveBreakerOptions(options);
  recordSuccess(breakerKey(provider, options?.connectionId, scope));
}

/**
 * Execute a function with a timeout.
 */
async function withTimeout<T>(fn: () => Promise<T>, timeoutMs: number): Promise<T | null> {
  return await new Promise<T | null>((resolve, reject) => {
    const timer = setTimeout(() => resolve(null), timeoutMs);
    if (typeof timer === "object" && "unref" in timer) {
      (timer as { unref?: () => void }).unref?.();
    }

    fn().then(
      (result) => {
        clearTimeout(timer);
        resolve(result);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}

function refreshPassiveCodex<T>(refreshFn: () => Promise<T>, signal: AbortSignal | null) {
  if (!signal) return refreshFn();
  return raceClientAbort(
    Promise.resolve().then(() => {
      if (signal.aborted) return null;
      return refreshFn();
    }),
    signal
  ).catch((error) => {
    if (signal.aborted) return null;
    throw error;
  });
}

async function waitForRefreshRetry(
  attempt: number,
  maxRetries: number,
  accountId: string,
  log: RefreshLogger,
  signal: AbortSignal | null
): Promise<boolean> {
  if (signal?.aborted) return false;
  const delay = jitteredRetryDelayMs(attempt * 1000, accountId, attempt);
  log?.debug?.("TOKEN_REFRESH", `Retry ${attempt}/${maxRetries} after ${delay}ms`);
  try {
    await sleepWithAbort(delay, signal);
    return true;
  } catch {
    return false;
  }
}

/** Back off before a retry, and wait for a VACUUM: it blocks saving the new token. */
async function waitForAttempt(
  attempt: number,
  maxRetries: number,
  accountId: string,
  key: string,
  log: RefreshLogger,
  signal: AbortSignal | null,
  throwIfNotStarted: boolean
): Promise<boolean> {
  if (attempt > 0 && !(await waitForRefreshRetry(attempt, maxRetries, accountId, log, signal))) {
    return false;
  }
  if (await waitForVacuum(REFRESH_TIMEOUT_MS)) return true;
  log?.warn?.("TOKEN_REFRESH", `Refresh for ${key} not started: a database VACUUM is running`);
  if (throwIfNotStarted) throw refreshNotStartedError();
  return false;
}

function completeRefreshAttempt<T>(result: T, key: string, log: RefreshLogger): T | null {
  if (!isUnrecoverableRefreshError(result)) {
    recordSuccess(key);
    return result;
  }
  if (result === NO_REFRESH_NEEDED) return null;
  log?.warn?.(
    "TOKEN_REFRESH",
    `Unrecoverable refresh error for ${key}: ${(result as { error?: string }).error} — skipping retries`
  );
  return result;
}

/**
 * Refresh token with retry and exponential backoff
 * Retries on failure with increasing delay: 1s, 2s, 3s...
 *
 * Includes:
 * - Per-provider circuit breaker (5 consecutive failures → 30min pause)
 * - 30s timeout per refresh attempt to prevent hanging connections
 *
 * @param {function} refreshFn - Async function that returns token or null
 * @param {number} maxRetries - Max retry attempts (default 3)
 * @param {object} log - Logger instance (optional)
 * @param {string} provider - Provider ID for circuit breaker tracking (optional)
 * @returns {Promise<object|null>} Token result or null if all retries fail
 */
export async function refreshWithRetry(
  refreshFn,
  maxRetries = 3,
  log: RefreshLogger = null,
  provider = "unknown",
  options?: RefreshWithRetryOptions
) {
  const signal = options?.signal ?? null;
  if (signal?.aborted) return null;
  if (isPassiveCodex(provider)) return refreshPassiveCodex(refreshFn, signal);
  const effective = resolveBreakerOptions(options);
  const key = breakerKey(provider, options?.connectionId, effective.scope);
  const throwIfNotStarted = options?.throwIfNotStarted === true;
  // Circuit breaker check
  if (isProviderBlocked(provider, options)) {
    log?.warn?.("TOKEN_REFRESH", `⚡ Circuit breaker active for ${key}, skipping refresh`);
    return null;
  }

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    const accountId = options?.connectionId || provider;
    if (
      !(await waitForAttempt(attempt, maxRetries, accountId, key, log, signal, throwIfNotStarted))
    )
      return null;

    try {
      throwIfClientAborted(signal);
      const result = await raceClientAbort(withTimeout(refreshFn, REFRESH_TIMEOUT_MS), signal);
      throwIfClientAborted(signal);
      if (result) return completeRefreshAttempt(result, key, log);
    } catch (error) {
      if (signal?.aborted) return null;
      log?.warn?.("TOKEN_REFRESH", `Attempt ${attempt + 1}/${maxRetries} failed: ${error.message}`);
    }
  }

  if (signal?.aborted) return null;
  // All retries exhausted — record failure for circuit breaker
  recordFailure(key, effective.failureThreshold, effective.cooldownMs, log);
  log?.error?.("TOKEN_REFRESH", `All ${maxRetries} retry attempts failed for ${key}`);
  return null;
}

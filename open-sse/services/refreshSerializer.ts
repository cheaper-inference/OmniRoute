/**
 * Global OAuth refresh serialization, keyed by rotation group.
 *
 * Why this exists (Front 1 of the Codex multi-account cascade fix):
 * Providers that share a single Auth0 client_id — notably OpenAI Codex and the
 * `openai` provider — enforce "single active session per client_id". When two
 * *sibling* accounts under that client refresh their `refresh_token` at nearly
 * the same time, Auth0 treats it as token reuse and revokes the WHOLE
 * refresh_token family, so previously-healthy accounts suddenly fail with
 * `refresh_token_invalidated` / `refresh_token_reused` (openai/codex#9648).
 *
 * The per-connection mutex in tokenRefresh.ts does NOT help: the colliding
 * refreshes happen on DIFFERENT connections. This serializer forces the actual
 * network refresh to concurrency=1 across every connection in a rotation group,
 * so two siblings never POST to /oauth/token concurrently. Optional spacing
 * (CODEX_REFRESH_SPACING_MS) inserts a small gap between consecutive refreshes
 * in a group for extra safety. Non-rotating providers (Google, etc.) are not
 * serialized — their refresh_tokens are permanent and there is no cascade.
 */

import { AsyncLocalStorage } from "node:async_hooks";

// Providers mapped to the same string share one serialized lane. Codex and the
// raw `openai` provider use the same Auth0 backend, so they MUST share a lane.
export const ROTATION_LOCK_GROUP: Record<string, string> = {
  codex: "openai-auth0",
  openai: "openai-auth0",
  claude: "anthropic-oauth",
  "gitlab-duo": "gitlab-duo",
  kiro: "kiro",
  "kimi-coding": "kimi-coding",
  // Cline rotates on every refresh — `refreshClineToken` reads a new
  // `refreshToken` out of the response body, and a measured refresh moved a
  // connection's stored token to a different value. It was missing here while
  // already listed in tokenHealthCheck's ROTATING_REFRESH_PROVIDERS, so sibling
  // connections could refresh concurrently and present superseded tokens.
  cline: "cline",
  // Amazon Q dispatches to the same refreshKiroToken backend as kiro, so sibling
  // Kiro-IdP connections must not POST their rotating refresh tokens concurrently.
  "amazon-q": "kiro",
  // Openference rotates one-time-use refresh tokens on its own endpoint; a
  // concurrent sibling refresh would burn the token, so it gets its own lane.
  openference: "openference",
  // Grok Bot: the server may or may not rotate the refresh token on any given
  // refresh (measured both shapes). Serializing sibling refreshes keeps the
  // product line from racing itself; whether rotation actually happens is a
  // per-response property, not something this entry asserts.
  "grok-bot": "grok-bot",
  // InfCode refreshes with rotate_refresh: true, so each refresh token is single-use
  // and a concurrent refresh would present a token the first one already consumed.
  "inf-code": "inf-code",
  // RenderHour rotates its refresh tokens (rhrt_*): each refresh returns a new pair
  // and the old token stops working at once, so siblings get their own lane.
  renderhour: "renderhour",
  // Google AI Ultra (Hermes) gets a new refresh token on every refresh
  // (googleAiUltraAuth.ts), so sibling connections get their own lane.
  "google-ai-ultra-hermes": "google-ai-ultra-hermes",
};

// Protective settle gap (ms) between two consecutive sibling refreshes when the
// env var is unset. Conservative by default; bursts are rare and correctness
// (not revoking the family) outweighs the extra wall-clock on a queued refresh.
const DEFAULT_REFRESH_SPACING_MS = 2000;

/**
 * Gap (ms) inserted between two consecutive refreshes in the same rotation group.
 * It is only paid when a sibling is already queued behind the current refresh —
 * a lone refresh is released immediately so the reactive request path pays no
 * extra latency. The gap gives Auth0 time to settle a rotation before the next
 * sibling presents its (now superseded) refresh_token, closing the
 * family-revocation race window (openai/codex#9648).
 *
 * Tunable via `CODEX_REFRESH_SPACING_MS`; set it to `"0"` to opt out entirely.
 */
export function getRefreshSpacingMs(): number {
  const rawEnv = process.env.CODEX_REFRESH_SPACING_MS;
  if (rawEnv === undefined || rawEnv === "") return DEFAULT_REFRESH_SPACING_MS;
  const raw = Number(rawEnv);
  // Explicit "0" opts out; anything unparseable falls back to the safe default.
  return Number.isFinite(raw) && raw >= 0 ? raw : DEFAULT_REFRESH_SPACING_MS;
}

// Tail promise per group — each new refresh chains after the previous one.
const groupTail = new Map<string, Promise<void>>();

// Rotation groups whose lane the current async call chain already holds. The lane
// is not a reentrant lock on its own: `refreshAndUpdateCredentials` serializes
// `executor.refreshCredentials()`, and the Codex/Claude executors call
// `getAccessToken()`, which serializes again on the same group. Without this the
// inner call queues behind its own caller until the lane bound fires.
const heldGroups = new AsyncLocalStorage<ReadonlySet<string>>();

// #14970: upper bound on how long one refresh may hold the group lane. Not
// every provider's refresh fetch carries an AbortSignal, so one hung upstream
// (e.g. a blackholed proxy during an outage) would otherwise wedge EVERY
// queued sibling in the rotation group until process restart. On timeout the
// lane releases and the caller resolves null (refresh failure); the detached
// fn() may still settle in the background, and the rotation map + CAS guard
// keep a late write safe. 60s sits below the 90s per-connection mutex bound in
// tokenRefresh.ts so a queued sibling proceeds with a real refresh instead of
// its own mutex nulling it first.
const REFRESH_LANE_MAX_MS_DEFAULT = 60_000;
let refreshLaneMaxMs = REFRESH_LANE_MAX_MS_DEFAULT;

/** Test seam: shrink the #14970 lane bound so unit tests do not wait 60s. */
export function setRefreshLaneMaxMsForTest(ms: number | null) {
  refreshLaneMaxMs = typeof ms === "number" ? ms : REFRESH_LANE_MAX_MS_DEFAULT;
}

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Returns the serialization group for a provider, or null when it is not a rotating provider. */
export function rotationGroupFor(provider: string): string | null {
  return ROTATION_LOCK_GROUP[provider] ?? null;
}

/**
 * Run `fn` (the actual network refresh) serialized against every other refresh
 * in the same rotation group. Different groups run concurrently; non-rotating
 * providers run immediately with no locking.
 */
export async function serializeRefresh<T>(
  provider: string,
  fn: () => Promise<T>,
  log?: { warn?: (...args: unknown[]) => void; error?: (...args: unknown[]) => void } | null,
  onLateResult?: (result: T) => Promise<unknown> | unknown,
  connectionId?: string
): Promise<T> {
  const group = rotationGroupFor(provider);
  if (!group) return fn();

  // Reentrant: this call chain already holds the group's lane, so the network
  // refresh still runs at concurrency=1 for the group. Queueing would deadlock.
  const held = heldGroups.getStore();
  if (held?.has(group)) return fn();

  const prevTail = groupTail.get(group) ?? Promise.resolve();
  let releaseMine!: () => void;
  const mine = new Promise<void>((resolve) => {
    releaseMine = resolve;
  });
  const myTail = prevTail.then(() => mine);
  groupTail.set(group, myTail);

  // Wait for our turn. Ignore a predecessor's rejection — its `finally` still
  // releases the lane, so the queue keeps flowing even after a failed refresh.
  await prevTail.catch(() => {});

  // #14970: bound lane tenure — `fn()` is the raw network refresh and may hang
  // forever on an unresponsive upstream. Promise.race keeps fn()'s late
  // rejection handled while the lane releases for queued siblings.
  let laneTimer: ReturnType<typeof setTimeout> | null = null;
  let timedOut = false;
  try {
    const work = heldGroups.run(new Set([...(held ?? []), group]), fn);
    if (onLateResult) {
      void work
        .then(
          (result) => (timedOut ? onLateResult(result) : undefined),
          (error) => {
            // Before the timeout the race hands this rejection to the caller.
            if (!timedOut) return;
            // Everything in the message: a log with only (tag, msg) still prints it.
            const reason = error instanceof Error ? error.name : typeof error;
            log?.warn?.(
              "TOKEN_REFRESH",
              `Late refresh for ${provider}/${connectionId ?? "unknown"} failed after the rotation-lane timeout (${reason}); nothing was saved`
            );
          }
        )
        // A failed late write is logged by the onLateResult caller before it rethrows.
        .catch(() => {});
    }
    return (await Promise.race([
      work,
      new Promise<null>((resolve) => {
        laneTimer = setTimeout(() => {
          timedOut = true;
          log?.error?.(
            "TOKEN_REFRESH",
            `Refresh for ${provider} exceeded ${refreshLaneMaxMs}ms holding the "${group}" rotation lane — releasing the lane for queued siblings (upstream fetch may still be hanging)`
          );
          resolve(null);
        }, refreshLaneMaxMs);
        (laneTimer as { unref?: () => void })?.unref?.();
      }),
    ])) as T;
  } finally {
    if (laneTimer) clearTimeout(laneTimer);
    // Only pay the settle gap when a sibling is already queued behind us — a
    // lone refresh has nobody to collide with, so it must be released
    // immediately (zero added latency on the reactive request path).
    const hasSuccessor = groupTail.get(group) !== myTail;
    if (hasSuccessor) {
      const spacing = getRefreshSpacingMs();
      if (spacing > 0) await delay(spacing);
    }
    releaseMine();
    // Garbage-collect the lane when nobody chained after us.
    if (groupTail.get(group) === myTail) groupTail.delete(group);
  }
}

/**
 * Front 3 (reuse-race tolerance): decide whether an unrecoverable refresh failure
 * (`refresh_token_invalidated` / `refresh_token_reused`) should be IGNORED because
 * a concurrent or sibling refresh already rotated this connection's refresh_token.
 *
 * If the DB now holds a different, non-empty refresh_token than the one we
 * presented, the failure was a stale-token reuse and the connection is actually
 * healthy with the newer token — so it must stay active instead of being
 * deactivated. Mirrors the health-check's `credentialsChangedSinceSweep` guard
 * and codex-lb's replica race-detection.
 */
export function wasRefreshTokenRotated(
  attemptedRefreshToken: unknown,
  latestRefreshToken: unknown
): boolean {
  return (
    typeof attemptedRefreshToken === "string" &&
    attemptedRefreshToken.length > 0 &&
    typeof latestRefreshToken === "string" &&
    latestRefreshToken.length > 0 &&
    latestRefreshToken !== attemptedRefreshToken
  );
}

/** Test-only: clear all in-flight lanes between tests. */
export function __resetRefreshSerializerForTest(): void {
  groupTail.clear();
}

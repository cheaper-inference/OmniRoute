/**
 * db/providers/rateLimit.ts — Rate-limit/quota runtime helpers for provider_connections.
 */

import { getDbInstance } from "../core";
import { invalidateDbCache } from "../cacheInvalidation";
import { backupDbFile } from "../backup";
import { bumpProxyConfigGeneration } from "../settings/proxyResolutionState";
import { stripCodexChildCooldownsFromConnection } from "./codexAccountState";
import { withCodexConnectionWrite } from "../codexConnectionFences";

interface StatementLike<TRow = unknown> {
  all: (...params: unknown[]) => TRow[];
  get: (...params: unknown[]) => TRow | undefined;
  run: (...params: unknown[]) => { changes?: number };
}

interface DbLike {
  prepare: <TRow = unknown>(sql: string) => StatementLike<TRow>;
}

// ──────────────── T05: Rate-Limit DB Persistence ──────────────────────────
// Allows rate-limit state to survive token refresh without being accidentally
// cleared. DB column rate_limited_until already exists in schema.
// Ref: sub2api PR #1218 (fix(openai): prevent rescheduling rate-limited accounts)

/**
 * T05: Persist when a connection is rate-limited, directly in DB.
 * This survives token refresh — OAuth flows must NOT override this field.
 *
 * @param connectionId - The provider_connections.id
 * @param until - Epoch ms when the rate limit expires (null to clear)
 */
export function setConnectionRateLimitUntil(connectionId: string, until: number | null): void {
  // Guard: never persist a non-finite or already-expired timestamp. The TEXT
  // column would store "NaN"/"Infinity" and pollute every future read. null
  // is the only clear path (via clearConnectionRateLimit); past/zero
  // timestamps are noops so an expired write cannot overwrite a live row.
  if (until !== null && (!Number.isFinite(until) || until <= Date.now())) return;
  // #2997: every writer that parks a connection through this setter (429 cascade,
  // Antigravity quota, GEO_BLOCKED, gcp_project_required) honours the opt-out here.
  if (until !== null && isConnectionCoolingDisabled(connectionId)) return;
  if (until == null) {
    stripCodexChildCooldownsFromConnection(connectionId, { alsoClearTopLevel: true });
    return;
  }
  const db = getDbInstance() as unknown as DbLike;
  const applied = withCodexConnectionWrite(connectionId, () =>
    db
      .prepare(
        // #2997: re-check the stored opt-out in the write itself, so a stale
        // cached verdict can never persist a cooldown on an opted-out row.
        `UPDATE provider_connections SET rate_limited_until = ?, updated_at = ?
         WHERE id = ? AND COALESCE(json_extract(provider_specific_data, '$.disableCooling'), 0) <> 1`
      )
      .run(until, new Date().toISOString(), connectionId)
  );
  if (!applied) return;
  // Routing-only write (rate_limited_until) — the /v1/models builder never reads
  // it, so bust the connections read cache without dropping the catalog cache.
  invalidateDbCache("connections", connectionId, { skipModelCatalog: true });
}

/**
 * Mark a connection as rate-limited until `Date.now() + retryAfterMs`.
 *
 * Best-effort: never throws — a DB failure must not crash the chat path. The T05
 * startup helper `clearStaleCrashCooldowns` will not undo a write made here because
 * the timestamp is always strictly in the future at the moment of write. See Issue #1
 * (per-account 429 cascade not persisting).
 */
export function markConnectionRateLimitedUntil(connectionId: string, retryAfterMs: number): void {
  if (typeof connectionId !== "string" || connectionId.length === 0) return;
  if (!Number.isFinite(retryAfterMs) || retryAfterMs <= 0) return;
  try {
    setConnectionRateLimitUntil(connectionId, Date.now() + retryAfterMs);
  } catch {
    // best-effort
  }
}

/**
 * Clear a connection's persisted 429 cooldown.
 *
 * Best-effort: never throws. Mirrors `resetAccountState`'s in-memory clear so the
 * in-memory AccountState and the DB row agree.
 */
export function clearConnectionRateLimit(connectionId: string): void {
  if (typeof connectionId !== "string" || connectionId.length === 0) return;
  try {
    setConnectionRateLimitUntil(connectionId, null);
  } catch {
    // best-effort
  }
}

/** Epoch ms of the cooldown stored on a connection, or null when there is none. */
export function readConnectionCooldownUntil(connectionId: string): number | null {
  const db = getDbInstance() as unknown as DbLike;
  const row = db
    .prepare("SELECT rate_limited_until AS until FROM provider_connections WHERE id = ?")
    .get(connectionId) as { until?: string | number | null } | undefined;
  if (row?.until == null || row.until === "") return null;
  // The TEXT column holds an epoch ("1767225600000.0") or an ISO date.
  const epoch = Number(row.until);
  const until = Number.isFinite(epoch) ? epoch : Date.parse(String(row.until));
  return Number.isFinite(until) ? until : null;
}

/**
 * Clear a connection's cooldown only while it is still `until`: a cooldown written
 * since by anything else stays, and so do the Codex child-scope cooldowns.
 */
export function clearConnectionCooldownIfUnchanged(connectionId: string, until: number): boolean {
  if (readConnectionCooldownUntil(connectionId) !== until) return false;
  const db = getDbInstance() as unknown as DbLike;
  const applied = withCodexConnectionWrite(connectionId, () =>
    db
      .prepare(
        "UPDATE provider_connections SET rate_limited_until = NULL, updated_at = ? WHERE id = ?"
      )
      .run(new Date().toISOString(), connectionId)
  );
  if (!applied) return false;
  invalidateDbCache("connections", connectionId, { skipModelCatalog: true });
  return true;
}

/**
 * T05: Check if a connection is currently rate-limited (DB-backed).
 * Use this before account selection to skip transiently rate-limited accounts.
 *
 * @returns true if rate_limited_until is set and in the future
 */
export function isConnectionRateLimited(connectionId: string): boolean {
  const db = getDbInstance() as unknown as DbLike;
  const row = db
    .prepare("SELECT rate_limited_until FROM provider_connections WHERE id = ?")
    .get(connectionId) as { rate_limited_until?: number | null } | undefined;
  if (!row?.rate_limited_until) return false;
  return Date.now() < row.rate_limited_until;
}

// #2997 follow-up: the model-lockout, Codex scope and rate-limit-pause paths only
// receive a connection id, so they read the operator's opt-out here. A short TTL
// keeps the hot routing reads (isModelLocked runs per candidate) off SQLite; an
// edit in the dashboard is honoured within COOLING_OPT_OUT_TTL_MS.
const COOLING_OPT_OUT_TTL_MS = 2_000;
const coolingOptOutCache = new Map<string, { value: boolean; at: number }>();

/**
 * True when the connection opted out of transient cooling
 * (`providerSpecificData.disableCooling === true`). Fails open to `false`.
 */
export function isConnectionCoolingDisabled(connectionId: string | null | undefined): boolean {
  if (!connectionId) return false;
  const now = Date.now();
  const cached = coolingOptOutCache.get(connectionId);
  if (cached && now - cached.at < COOLING_OPT_OUT_TTL_MS) return cached.value;
  let value = false;
  try {
    const db = getDbInstance() as unknown as DbLike;
    const row = db
      .prepare(
        "SELECT json_extract(provider_specific_data, '$.disableCooling') AS flag FROM provider_connections WHERE id = ?"
      )
      .get(connectionId) as { flag?: unknown } | undefined;
    // SQLite renders JSON true as 1; a string "true" is not an opt-in.
    value = row?.flag === 1;
  } catch {
    value = false;
  }
  if (coolingOptOutCache.size > 5_000) coolingOptOutCache.clear();
  coolingOptOutCache.set(connectionId, { value, at: now });
  return value;
}

/** Drop the cached opt-out verdict (one connection, or all when omitted). */
export function invalidateCoolingOptOutCache(connectionId?: string): void {
  if (connectionId) coolingOptOutCache.delete(connectionId);
  else coolingOptOutCache.clear();
}

/**
 * #2997: clear transient cooling already persisted on opted-out connections
 * (written before the flag was set, or by a build that ignored it). Terminal
 * states are kept. Run once at startup; returns the number of rows changed.
 */
export function clearCoolingForOptedOutConnections(): { cleared: number } {
  const db = getDbInstance() as unknown as DbLike;
  const result = db
    .prepare(
      `UPDATE provider_connections SET
         rate_limited_until = NULL,
         test_status = CASE WHEN test_status IN ('unavailable', 'rate_limited')
                            THEN 'active' ELSE test_status END,
         backoff_level = 0,
         updated_at = ?
       WHERE json_extract(provider_specific_data, '$.disableCooling') = 1
         AND COALESCE(last_error_source, '') <> 'extra_usage'
         AND (rate_limited_until IS NOT NULL
              OR test_status IN ('unavailable', 'rate_limited')
              OR COALESCE(backoff_level, 0) <> 0)`
    )
    .run(new Date().toISOString());
  const cleared = Number(result.changes ?? 0);
  if (cleared > 0) {
    invalidateCoolingOptOutCache();
    invalidateDbCache("connections", undefined, { skipModelCatalog: true });
  }
  return { cleared };
}

/**
 * T05: Get all connections for a provider that are currently rate-limited.
 * Returns an array of { id, rateLimitedUntil } for dashboard display.
 */
export function getRateLimitedConnections(
  provider: string
): Array<{ id: string; rateLimitedUntil: number }> {
  const db = getDbInstance() as unknown as DbLike;
  const now = Date.now();
  const rows = db
    .prepare(
      "SELECT id, rate_limited_until FROM provider_connections WHERE provider = ? AND rate_limited_until > ?"
    )
    .all(provider, now) as Array<{ id: string; rate_limited_until: number }>;
  return rows.map((r) => ({ id: r.id, rateLimitedUntil: r.rate_limited_until }));
}

// ──────────────── T13: Stale Quota Display Fix ─────────────────────────────
// Codex/Claude quotas display stale cumulative usage after the window resets.
// By comparing resetAt timestamp to now(), we can show 0 when window has passed.
// Ref: sub2api PR #1171 (fix: quota display shows stale cumulative usage after reset)

/**
 * T13: Get effective quota usage, zeroing it out if the window has already reset.
 *
 * @param used - Stored usage value (tokens used in the window)
 * @param resetAt - ISO-8601 string or epoch ms when the window resets, or null
 * @returns Effective usage: 0 if window expired, original value otherwise
 */
export function getEffectiveQuotaUsage(
  used: number,
  resetAt: string | number | null | undefined
): number {
  if (!resetAt) return used;
  const resetTime = typeof resetAt === "number" ? resetAt : new Date(resetAt).getTime();
  if (isNaN(resetTime)) return used;
  // Window has passed — display should show 0 (pending next snapshot)
  if (Date.now() >= resetTime) return 0;
  return used;
}

/**
 * Normalize a persisted `rate_limited_until` to epoch ms.
 *
 * The column is written in two shapes: epoch ms by `setConnectionRateLimitUntil`
 * (the chat path) and an ISO-8601 string by `updateProviderConnection` (the
 * dashboard/AUTH path). Returns null when the value is absent or unparseable —
 * callers treat that as "no usable deadline".
 */
function parseCooldownUntilMs(value: string | number | null | undefined): number | null {
  if (value == null || value === "") return null;
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  const raw = String(value).trim();
  if (raw === "") return null;
  // The epoch number bound to the TEXT column is stored as "<ms>.0".
  if (/^\d+(\.\d+)?$/.test(raw)) {
    const numeric = Number(raw);
    return Number.isFinite(numeric) ? numeric : null;
  }
  const parsed = Date.parse(raw);
  return Number.isFinite(parsed) ? parsed : null;
}

/**
 * T05: Startup crash-recovery — clear stale transient connection cooldowns.
 *
 * After an unclean crash (SIGKILL, OOM-kill, large-body burst) the normal
 * error-handler paths that would clear/normalise cooldowns never run.
 * A connection's `rate_limited_until` may have been pushed far into the
 * future by exponential back-off.  On next startup that leaves all affected
 * connections excluded by `getProviderCredentials()`, so every request sits
 * in the Bottleneck queue and times out at `maxWaitMs` (120 s default).
 *
 * Safe invariants:
 *  - Only connections with `rate_limited_until IS NOT NULL` are touched.
 *  - Terminal states (`banned`, `expired`, `credits_exhausted`) are skipped —
 *    those require a deliberate credential change or operator reset.
 *  - Past timestamps are cleared: they are already expired in the lazy
 *    expiry sense, but clearing them resets `backoffLevel` / transient error
 *    fields so the connection gets a clean slate on this fresh process. An
 *    unparseable timestamp is treated the same way — it can never expire
 *    lazily, so leaving it would strand the connection forever.
 *  - FUTURE timestamps are NEVER cleared. Clearing them was the original
 *    behaviour and it wiped legitimate multi-day quota cooldowns on every
 *    container recreate: a GLM weekly cap persisted until 2026-08-29 came
 *    back `active` with `rate_limited_until = NULL`, combo dispatched it
 *    immediately, and the connection re-earned a real upstream 429. A stale
 *    crash-backoff value is bounded by the engine's own cooldown cap, so
 *    honouring it costs at most that window — far less than burning quota
 *    against an upstream that is provably exhausted.
 *
 * Must be called once, early in the startup sequence, before any request
 * is handled.  Returns the number of connections that were cleared.
 */
export function clearStaleCrashCooldowns(): { cleared: number } {
  const db = getDbInstance() as unknown as DbLike;
  const now = new Date().toISOString();
  const nowMs = Date.now();

  // Fetch all connections that have a rate_limited_until set and are NOT in
  // a terminal state.  We do the terminal-status filter in JS to reuse the
  // canonical `TERMINAL_STATUSES` set rather than duplicating the list in SQL.
  const TERMINAL_STATUSES = new Set(["banned", "expired", "credits_exhausted"]);

  const rows = db
    .prepare(
      `SELECT id, test_status, rate_limited_until FROM provider_connections WHERE rate_limited_until IS NOT NULL`
    )
    .all() as Array<{
    id: string;
    test_status: string | null;
    rate_limited_until: string | number | null;
  }>;

  const toReset = rows.filter((r) => {
    const status = (r.test_status || "").trim().toLowerCase();
    if (TERMINAL_STATUSES.has(status)) return false;
    const untilMs = parseCooldownUntilMs(r.rate_limited_until);
    // Unparseable → clear (cannot expire lazily). Future → keep.
    return untilMs === null || untilMs <= nowMs;
  });

  if (toReset.length === 0) return { cleared: 0 };

  const stmt = db.prepare(
    `UPDATE provider_connections SET
       rate_limited_until = NULL,
       test_status        = 'active',
       backoff_level      = 0,
       last_error         = NULL,
       last_error_at      = NULL,
       last_error_type    = NULL,
       last_error_source  = NULL,
       error_code         = NULL,
       updated_at         = ?
     WHERE id = ?`
  );

  for (const row of toReset) {
    stmt.run(now, row.id);
  }

  // Routing/health-only fields (rate_limited_until, test_status, backoff_level,
  // last_error*, error_code) — the /v1/models builder never reads them.
  invalidateDbCache("connections", undefined, { skipModelCatalog: true });

  return { cleared: toReset.length };
}

/**
 * Atomic conditional clear of recoverable error state on a connection row.
 *
 * Returns true when the row was cleared, false when a concurrent writer
 * (markAccountUnavailable, connectionRecovery tick, test, etc.) changed the
 * row between the caller's snapshot read and this UPDATE — in which case the
 * clear is skipped to preserve the freshest error state. Closes the TOCTOU
 * window in the quota-recovery path.
 *
 * CAS token = (test_status, last_error_at, rate_limited_until).
 * Nested Codex child cooldown maps are stripped in the same UPDATE unless
 * the caller requested a parent-only recovery.
 */
export async function clearConnectionErrorIfUnchanged(
  id: string,
  expected: {
    testStatus: string | null | undefined;
    lastErrorAt: string | null | undefined;
    rateLimitedUntil: string | null | undefined;
  },
  options: { preserveCodexScopes?: boolean } = {}
): Promise<boolean> {
  const db = getDbInstance() as unknown as DbLike;
  backupDbFile("pre-write");
  const result = withCodexConnectionWrite(id, () =>
    db
      .prepare(
        `
    UPDATE provider_connections SET
      test_status = 'active',
      last_error = NULL,
      last_error_at = NULL,
      last_error_type = NULL,
      last_error_source = NULL,
      error_code = NULL,
      rate_limited_until = NULL,
      backoff_level = 0,
      provider_specific_data = CASE
        WHEN ? = 0 AND provider = 'codex' AND json_valid(provider_specific_data)
          THEN json_remove(
            provider_specific_data,
            '$.codexScopeRateLimitedUntil',
            '$.codexScopeRateLimitSource'
          )
        ELSE provider_specific_data
      END,
      updated_at = ?
    WHERE id = ?
      AND IFNULL(test_status, '') = ?
      AND IFNULL(last_error_at, '') = ?
      AND IFNULL(rate_limited_until, '') = ?
    `
      )
      .run(
        Number(options.preserveCodexScopes === true),
        new Date().toISOString(),
        id,
        expected.testStatus ?? "",
        expected.lastErrorAt ?? "",
        expected.rateLimitedUntil ?? ""
      )
  );
  const applied = (result?.changes ?? 0) > 0;
  if (applied) {
    // Routing/health-only fields + codex-scope cooldown keys — none are read by
    // the /v1/models builder (it only reads providerSpecificData.excludedModels).
    invalidateDbCache("connections", id, { skipModelCatalog: true });
    bumpProxyConfigGeneration();
  }
  return applied;
}

// T13: Format a reset countdown as a human-readable string ("2h 35m" / "4m 30s").
// The implementation lives in the client-safe formatting utils so client
// components (e.g. CoolingConnectionsPanel) can import it without pulling this
// server-only DB module (better-sqlite3/ioredis) into the browser bundle.
// Re-exported here for existing server-side callers and the db/providers barrel.
export { formatResetCountdown } from "@/shared/utils/formatting";

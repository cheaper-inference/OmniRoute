import { canonicalKimiProvider } from "@omniroute/open-sse/config/kimiProvider.ts";
/**
 * Per-API-Key Token Limits — Persistence Layer
 *
 * Enforcement-grade token budgets attachable to an API key, scoped to a
 * specific model, a specific provider, or globally. Complements the USD cost
 * budgets in domainState.ts / src/domain/costRules.ts.
 *
 * Tables (migration 073): api_key_token_limits, api_key_token_counters,
 *                         api_key_token_limit_reset_logs.
 *
 * @module lib/db/tokenLimits
 */

import { randomUUID } from "crypto";
import { getDbInstance } from "./core";
import { modelLimitNames, modelUsageFilter } from "./tokenLimitModelName";
import { getBudgetWindow, type BudgetResetInterval } from "@/domain/costRules";
import { mergedProviderNames } from "@/shared/constants/mergedProviders";
import type { TokenLimitMetric } from "@/shared/constants/tokenLimitMetrics";

export { readKimiBudgetHistory } from "./kimiBudgetHistory";
export { modelUsageFilter };

export type TokenLimitScopeType = "model" | "provider" | "global";

export interface TokenLimit {
  id: string;
  apiKeyId: string;
  scopeType: TokenLimitScopeType;
  scopeValue: string;
  metric?: TokenLimitMetric;
  tokenLimit: number;
  resetInterval: BudgetResetInterval;
  resetTime: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UpsertTokenLimitInput {
  id?: string;
  apiKeyId: string;
  scopeType: TokenLimitScopeType;
  scopeValue?: string;
  metric?: TokenLimitMetric;
  tokenLimit: number;
  resetInterval?: BudgetResetInterval;
  resetTime?: string;
  enabled?: boolean;
}

export interface TokenWindowState {
  windowStart: string;
  didReset: boolean;
  periodStartAt: number;
  nextResetAt: number;
}

type JsonRecord = Record<string, unknown>;

let _schemaChecked = false;

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

function toNumber(value: unknown, fallback = 0): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim().length > 0) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }
  return fallback;
}

function normalizeScopeType(value: unknown): TokenLimitScopeType {
  if (value === "model" || value === "provider" || value === "global") return value;
  return "global";
}

function normalizeResetInterval(value: unknown): BudgetResetInterval {
  if (value === "daily" || value === "weekly" || value === "monthly") return value;
  return "monthly";
}

function ensureSchema() {
  if (_schemaChecked) return;
  const db = getDbInstance();
  db.exec(`
    CREATE TABLE IF NOT EXISTS api_key_token_limits (
      id              TEXT PRIMARY KEY,
      api_key_id      TEXT NOT NULL,
      scope_type      TEXT NOT NULL CHECK (scope_type IN ('model', 'provider', 'global')),
      scope_value     TEXT NOT NULL DEFAULT '',
      metric          TEXT NOT NULL DEFAULT 'total' CHECK (metric IN ('total', 'input', 'output')),
      token_limit     INTEGER NOT NULL CHECK (token_limit >= 0 AND (metric != 'total' OR token_limit > 0)),
      reset_interval  TEXT NOT NULL DEFAULT 'monthly' CHECK (reset_interval IN ('daily', 'weekly', 'monthly')),
      reset_time      TEXT,
      enabled         INTEGER NOT NULL DEFAULT 1,
      created_at      TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at      TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE (api_key_id, scope_type, scope_value, reset_interval, metric)
    );
    CREATE INDEX IF NOT EXISTS idx_aktl_api_key_id ON api_key_token_limits (api_key_id);
    CREATE TABLE IF NOT EXISTS api_key_token_counters (
      limit_id      TEXT NOT NULL,
      window_start  TEXT NOT NULL,
      tokens_used   INTEGER NOT NULL DEFAULT 0,
      updated_at    TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (limit_id, window_start),
      FOREIGN KEY (limit_id) REFERENCES api_key_token_limits (id) ON DELETE CASCADE
    );
    CREATE TABLE IF NOT EXISTS api_key_token_limit_reset_logs (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      limit_id      TEXT NOT NULL,
      reset_at      TEXT NOT NULL DEFAULT (datetime('now')),
      prev_tokens   INTEGER NOT NULL DEFAULT 0,
      window_start  TEXT NOT NULL,
      FOREIGN KEY (limit_id) REFERENCES api_key_token_limits (id) ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS idx_aktlrl_limit_id ON api_key_token_limit_reset_logs (limit_id);
  `);
  _schemaChecked = true;
}

function rowToTokenLimit(row: unknown): TokenLimit {
  const r = asRecord(row);
  return {
    id: typeof r.id === "string" ? r.id : "",
    apiKeyId: typeof r.api_key_id === "string" ? r.api_key_id : "",
    scopeType: normalizeScopeType(r.scope_type),
    scopeValue: typeof r.scope_value === "string" ? r.scope_value : "",
    ...(r.metric === "input" || r.metric === "output" ? { metric: r.metric } : {}),
    tokenLimit: toNumber(r.token_limit),
    resetInterval: normalizeResetInterval(r.reset_interval),
    resetTime: typeof r.reset_time === "string" && r.reset_time ? r.reset_time : "00:00",
    enabled: toNumber(r.enabled, 1) !== 0,
    createdAt: typeof r.created_at === "string" ? r.created_at : "",
    updatedAt: typeof r.updated_at === "string" ? r.updated_at : "",
  };
}

// ──────────────── CRUD ────────────────

/** An id-targeted update that would take another limit's scope, window and metric. */
export class TokenLimitConflictError extends Error {
  constructor(scopeType: TokenLimitScopeType, resetInterval: BudgetResetInterval) {
    super(`This key already has a ${resetInterval} ${scopeType} token limit for that metric.`);
    this.name = "TokenLimitConflictError";
  }
}

/** An id-targeted update for a token limit that does not exist. */
export class TokenLimitNotFoundError extends Error {
  constructor() {
    super("Token limit not found.");
    this.name = "TokenLimitNotFoundError";
  }
}

function normalizeUpsertInput(input: UpsertTokenLimitInput) {
  const scopeType = normalizeScopeType(input.scopeType);
  return {
    apiKeyId: input.apiKeyId,
    scopeType,
    scopeValue: scopeType === "global" ? "" : (input.scopeValue ?? "").trim(),
    metric: input.metric ?? null,
    resetInterval: normalizeResetInterval(input.resetInterval),
    resetTime: typeof input.resetTime === "string" && input.resetTime ? input.resetTime : "00:00",
    enabled: input.enabled === false ? 0 : 1,
    tokenLimit: Math.floor(toNumber(input.tokenLimit)),
  };
}

function updateTokenLimitById(id: string, input: ReturnType<typeof normalizeUpsertInput>): void {
  const db = getDbInstance();
  db.immediate(() => {
    const existing = db
      .prepare("SELECT metric FROM api_key_token_limits WHERE id = ? AND api_key_id = ?")
      .get(id, input.apiKeyId) as { metric: TokenLimitMetric } | undefined;
    if (!existing) throw new TokenLimitNotFoundError();
    const row = { ...input, id, metric: input.metric ?? existing.metric };
    writeTokenLimitById(row);
    if (existing.metric !== row.metric) {
      db.prepare("DELETE FROM api_key_token_counters WHERE limit_id = ?").run(id);
    }
  });
}

function writeTokenLimitById(row: ReturnType<typeof normalizeUpsertInput> & { id: string }): void {
  const db = getDbInstance();
  const clash = db
    .prepare(
      `SELECT id FROM api_key_token_limits
       WHERE api_key_id = @apiKeyId AND scope_type = @scopeType AND scope_value = @scopeValue
         AND reset_interval = @resetInterval AND metric = @metric AND id != @id`
    )
    .get(row);
  if (clash) throw new TokenLimitConflictError(row.scopeType, row.resetInterval);
  db.prepare(
    `UPDATE api_key_token_limits
       SET scope_type = @scopeType, scope_value = @scopeValue, token_limit = @tokenLimit,
           metric = @metric, reset_interval = @resetInterval, reset_time = @resetTime, enabled = @enabled,
           updated_at = datetime('now')
       WHERE id = @id AND api_key_id = @apiKeyId`
  ).run(row);
}

/** Insert, or update the key's existing limit for the same scope, window and metric. */
function insertOrMergeTokenLimit(row: ReturnType<typeof normalizeUpsertInput>): string {
  const db = getDbInstance();
  const written = db
    .prepare(
      `INSERT INTO api_key_token_limits
       (id, api_key_id, scope_type, scope_value, metric, token_limit, reset_interval, reset_time, enabled, created_at, updated_at)
     VALUES (@id, @apiKeyId, @scopeType, @scopeValue, @metric, @tokenLimit, @resetInterval, @resetTime, @enabled, datetime('now'), datetime('now'))
     ON CONFLICT(api_key_id, scope_type, scope_value, reset_interval, metric)
     DO UPDATE SET token_limit = excluded.token_limit,
                   reset_time  = excluded.reset_time,
                   enabled     = excluded.enabled,
                   updated_at  = datetime('now')
     RETURNING id`
    )
    .get({ ...row, metric: row.metric ?? "total", id: randomUUID() }) as { id: string };
  return written.id;
}

/**
 * Insert or update a token limit by API key, scope, reset interval and metric.
 * With `id`, that row is updated by id (taking another limit's slot throws
 * TokenLimitConflictError, an unknown id TokenLimitNotFoundError). Without `id`, inserts or updates
 * the limit with the same scope, window and metric.
 * Returns the persisted row.
 */
export function upsertTokenLimit(input: UpsertTokenLimitInput): TokenLimit {
  ensureSchema();
  const row = normalizeUpsertInput(input);
  const requestedId = input.id?.trim();
  let id: string;
  if (requestedId) {
    updateTokenLimitById(requestedId, row);
    id = requestedId;
  } else {
    id = insertOrMergeTokenLimit(row);
  }
  const written = getDbInstance()
    .prepare("SELECT * FROM api_key_token_limits WHERE id = ?")
    .get(id);
  return rowToTokenLimit(written);
}

/** List all token limits for an API key (ordered most-specific first: model, provider, global). */
export function listTokenLimits(apiKeyId: string): TokenLimit[] {
  ensureSchema();
  const db = getDbInstance();
  return db
    .prepare(
      `SELECT * FROM api_key_token_limits
       WHERE api_key_id = ?
       ORDER BY CASE scope_type WHEN 'model' THEN 0 WHEN 'provider' THEN 1 ELSE 2 END, scope_value`
    )
    .all(apiKeyId)
    .map(rowToTokenLimit);
}

/**
 * Return the enabled limits that apply to a given request: the model-scoped row
 * (scope_value === model), the provider-scoped row (scope_value === provider),
 * and the global row. Used by the enforcement read.
 */
export function getTokenLimitsForRequest(
  apiKeyId: string,
  provider: string,
  model: string
): TokenLimit[] {
  ensureSchema();
  const db = getDbInstance();
  let wire = model || "";
  let effectiveProvider = provider || "";
  if (!effectiveProvider) {
    const slash = wire.indexOf("/");
    const prefix = slash > 0 ? wire.slice(0, slash) : "";
    if (canonicalKimiProvider(prefix) === "kimi") {
      effectiveProvider = prefix;
      wire = wire.slice(slash + 1);
    }
  }
  const kimi = canonicalKimiProvider(effectiveProvider) === "kimi";
  const providers = kimi ? ["kimi", "moonshot"] : mergedProviderNames(provider || "");
  const models = kimi
    ? [wire, "kimi/" + wire, "moonshot/" + wire]
    : modelLimitNames(db, provider, model);
  return db
    .prepare(
      `SELECT * FROM api_key_token_limits WHERE api_key_id = ? AND enabled = 1 AND (
      scope_type = 'global'
      OR (scope_type = 'model' AND scope_value IN (${models.map(() => "?").join(",")}))
      OR (scope_type = 'provider' AND scope_value IN (${providers.map(() => "?").join(",")}))
    )`
    )
    .all(apiKeyId, ...models, ...providers)
    .map(rowToTokenLimit);
}

/** Delete a token limit by id (counters + reset logs cascade in app code below). */
export function deleteTokenLimit(id: string): boolean {
  ensureSchema();
  const db = getDbInstance();
  // FK pragma is OFF in this build; delete dependents explicitly.
  db.prepare("DELETE FROM api_key_token_counters WHERE limit_id = ?").run(id);
  db.prepare("DELETE FROM api_key_token_limit_reset_logs WHERE limit_id = ?").run(id);
  const info = db.prepare("DELETE FROM api_key_token_limits WHERE id = ?").run(id);
  return info.changes > 0;
}

// ──────────────── Counters (concurrency-safe under WAL) ────────────────

/**
 * Pure boundary calculator. Resolves the active window for a limit at `now`
 * and reports whether the window has rolled since the limit's last-known window.
 * No DB writes. Window math reused from costRules.getBudgetWindow.
 */
export function resetWindowIfElapsed(limit: TokenLimit, now = Date.now()): TokenWindowState {
  const window = getBudgetWindow(limit.resetInterval, limit.resetTime, now);
  const windowStart = String(window.periodStartAt);
  return {
    windowStart,
    didReset: false, // caller compares against the stored counter row to decide rollover
    periodStartAt: window.periodStartAt,
    nextResetAt: window.nextResetAt,
  };
}

/**
 * Read the stored total counter or aggregate directional usage for the current window.
 */
export function getWindowUsage(limit: TokenLimit, now = Date.now()): number {
  ensureSchema();
  const window = resetWindowIfElapsed(limit, now);
  if (limit.metric === "input" || limit.metric === "output") {
    return getDirectionalWindowUsage(limit, limit.metric, window);
  }
  const db = getDbInstance();
  const row = db
    .prepare(
      "SELECT tokens_used FROM api_key_token_counters WHERE limit_id = ? AND window_start = ?"
    )
    .get(limit.id, window.windowStart);
  return toNumber(asRecord(row).tokens_used);
}

/** Usage keeps the provider id that it was written with, also after that provider was merged. */
function providerUsageFilter(provider: string): { sql: string; args: string[] } {
  const names = mergedProviderNames(provider);
  return { sql: `provider IN (${names.map(() => "?").join(",")})`, args: names };
}

// Directional usage comes from the shared history so each completed usage row
// counts once, including endpoints that do not update the chat token counter.
function getDirectionalWindowUsage(
  limit: TokenLimit,
  metric: "input" | "output",
  window: TokenWindowState
): number {
  const tokens = metric === "input" ? "tokens_input" : "tokens_output";
  const db = getDbInstance();
  const scope =
    limit.scopeType === "model"
      ? modelUsageFilter(db, limit.scopeValue)
      : limit.scopeType === "provider"
        ? providerUsageFilter(limit.scopeValue)
        : null;
  const row = db
    .prepare(
      `SELECT SUM(MAX(COALESCE(${tokens}, 0), 0)) AS total FROM usage_history
       WHERE api_key_id = ? AND timestamp >= ? AND timestamp < ?${scope ? ` AND ${scope.sql}` : ""}`
    )
    .get(
      limit.apiKeyId,
      new Date(window.periodStartAt).toISOString(),
      new Date(window.nextResetAt).toISOString(),
      ...(scope?.args ?? [])
    );
  return toNumber(asRecord(row).total);
}

/** Newest reset-audit rows kept per limit (the table has no reader; this bounds its growth). */
const RESET_LOG_KEEP_PER_LIMIT = 100;

/**
 * Atomically add `tokens` to the counter for (limitId, windowStart) and return
 * the new running total. Uses UPSERT (no read-then-write) so concurrent
 * increments under WAL cannot lose updates. Counter rows of older windows of the
 * same limit are dropped: rollover detection reads the prior row before this runs,
 * and enforcement only reads the current window.
 */
export function incrementWindowTokens(
  limitId: string,
  windowStart: string,
  tokens: number
): number {
  ensureSchema();
  const db = getDbInstance();
  const delta = Math.max(0, Math.floor(toNumber(tokens)));
  const row = db
    .prepare(
      `INSERT INTO api_key_token_counters (limit_id, window_start, tokens_used, updated_at)
       VALUES (@limitId, @windowStart, @tokens, datetime('now'))
       ON CONFLICT(limit_id, window_start)
       DO UPDATE SET tokens_used = tokens_used + excluded.tokens_used,
                     updated_at  = datetime('now')
       RETURNING tokens_used`
    )
    .get({ limitId, windowStart, tokens: delta });
  db.prepare("DELETE FROM api_key_token_counters WHERE limit_id = ? AND window_start < ?").run(
    limitId,
    windowStart
  );
  return toNumber(asRecord(row).tokens_used);
}

/** Append a window-reset audit log row. */
export function logTokenLimitReset(limitId: string, prevTokens: number, windowStart: string): void {
  ensureSchema();
  const db = getDbInstance();
  db.prepare(
    `INSERT INTO api_key_token_limit_reset_logs (limit_id, reset_at, prev_tokens, window_start)
     VALUES (?, datetime('now'), ?, ?)`
  ).run(limitId, Math.max(0, Math.floor(toNumber(prevTokens))), windowStart);
  db.prepare(
    `DELETE FROM api_key_token_limit_reset_logs
     WHERE limit_id = @limitId
       AND id <= (SELECT id FROM api_key_token_limit_reset_logs
                  WHERE limit_id = @limitId ORDER BY id DESC LIMIT 1 OFFSET @keep)`
  ).run({ limitId, keep: RESET_LOG_KEEP_PER_LIMIT });
}

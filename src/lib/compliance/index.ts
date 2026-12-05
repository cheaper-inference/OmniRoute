/**
 * Compliance Controls — T-43
 *
 * Implements compliance features:
 * - APP_LOG_RETENTION_DAYS / CALL_LOG_RETENTION_DAYS: automatic log cleanup
 * - noLog opt-out per API key
 * - audit_log table for administrative actions
 *
 * @module lib/compliance
 */

import { getDbInstance } from "../db/core";
import type { SqliteAdapter } from "@/lib/db/adapters/types";
import { getClientIpFromRequest } from "../ipUtils";
import {
  getAppLogRetentionDays,
  getCallLogRetentionDays,
  getAppLogRetentionDaysOverride,
  getCallLogRetentionDaysOverride,
  getCallLogsTableMaxRows,
  getProxyLogsTableMaxRows,
} from "../logEnv";
import { getUserDatabaseSettings } from "../db/databaseSettings";
import { generateRequestId, getRequestId } from "@/shared/utils/requestId";
import { HIGH_LEVEL_ACTIONS } from "@/lib/audit/highLevelActions";
import { isNoLog } from "./noLog";

/** @returns {SqliteAdapter | null} */
function getDb() {
  try {
    return getDbInstance();
  } catch {
    return null;
  }
}

type AuditLogWriteEntry = {
  action: string;
  actor?: string;
  target?: string;
  details?: unknown;
  metadata?: unknown;
  ipAddress?: string;
  resourceType?: string;
  status?: string;
  requestId?: string;
  createdAt?: string;
};

type AuditLogFilter = {
  action?: string;
  actor?: string;
  target?: string;
  resourceType?: string;
  status?: string;
  requestId?: string;
  from?: string;
  to?: string;
  limit?: number;
  offset?: number;
  /** When "high", restricts results to HIGH_LEVEL_ACTIONS only (B7). */
  levelFilter?: "high";
};

type AuditLogRow = Record<string, unknown> & {
  id?: number | null;
  action?: string | null;
  actor?: string | null;
  target?: string | null;
  status?: string | null;
  details?: string | null;
  metadata?: string | null;
  ip_address?: string | null;
  resource_type?: string | null;
  request_id?: string | null;
  timestamp?: string | null;
};

/**
 * Public shape of a normalized audit-log entry returned by `getAuditLog` /
 * `normalizeAuditLogRow`. Includes the column-level fields callers (and
 * tests) reach into directly — `action`, `actor`, `target`, `id`, `status`,
 * `timestamp` — alongside the derived/parsed fields. The
 * `Record<string, unknown>` intersection preserves the existing behaviour of
 * spreading any extra DB columns (e.g. schema additions) without losing
 * compile-time access to the known ones.
 */
export type AuditLogEntry = Record<string, unknown> & {
  id?: number | null;
  action?: string | null;
  actor?: string | null;
  target?: string | null;
  status: string | null;
  timestamp: string;
  createdAt: string;
  details: unknown;
  metadata: unknown;
  ip_address: string | null;
  ip: string | null;
  resource_type: string | null;
  resourceType: string | null;
  request_id: string | null;
  requestId: string | null;
};

const AUDIT_LOG_REQUIRED_COLUMNS: Record<string, string> = {
  resource_type: "TEXT",
  status: "TEXT",
  request_id: "TEXT",
  metadata: "TEXT",
};

const SENSITIVE_AUDIT_KEYS = new Set([
  "apikey",
  "extraapikeys",
  "accesstoken",
  "refreshtoken",
  "idtoken",
  "authtoken",
  "jwttoken",
  "token",
  "secret",
  "password",
  "authorization",
  "cookie",
  "setcookie",
  "consoleapikey",
  "clientsecret",
]);

export const API_KEY_AUTH_TOUCH_ACTION = "api_key.auth.touch";
export const API_KEY_AUTH_TOUCH_MAX_ROWS = 1_000;
const API_KEY_AUTH_TOUCH_COALESCE_MS = 5 * 60 * 1_000;
/**
 * A coalesced row is only re-stamped once it is this old, so a hot metadata poll
 * (e.g. GET /v1/models) costs one indexed read per request instead of a write.
 */
const API_KEY_AUTH_TOUCH_REFRESH_MS = 60 * 1_000;
const API_KEY_AUTH_TOUCH_PATH_MAX_LENGTH = 256;
const API_KEY_AUTH_TOUCH_USER_AGENT_MAX_LENGTH = 256;

function normalizeAuditKey(key: string) {
  return key.replace(/[^a-z0-9]/gi, "").toLowerCase();
}

function isSensitiveAuditKey(key: string) {
  const normalized = normalizeAuditKey(key);
  if (!normalized) return false;
  if (SENSITIVE_AUDIT_KEYS.has(normalized)) return true;
  return (
    normalized.endsWith("apikey") ||
    normalized.endsWith("token") ||
    normalized.endsWith("secret") ||
    normalized.endsWith("password")
  );
}

function sanitizeAuditValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeAuditValue(item));
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, nestedValue]) => [
        key,
        isSensitiveAuditKey(key) ? "[redacted]" : sanitizeAuditValue(nestedValue),
      ])
    );
  }

  return value;
}

/** A string that holds a JSON object or array is parsed first, so its keys are redacted too. */
function parseStructuredAuditString(value: string): unknown {
  const trimmed = value.trim();
  if (trimmed[0] !== "{" && trimmed[0] !== "[") return value;
  try {
    return JSON.parse(trimmed);
  } catch {
    return value;
  }
}

function serializeAuditValue(value: unknown): string | null {
  if (value === undefined || value === null || value === "") return null;
  const sanitizedValue = sanitizeAuditValue(
    typeof value === "string" ? parseStructuredAuditString(value) : value
  );
  if (typeof sanitizedValue === "string") {
    return sanitizedValue;
  }
  try {
    return JSON.stringify(sanitizedValue);
  } catch {
    return String(sanitizedValue);
  }
}

function sanitizeBoundedAuditText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const sanitized = value
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return sanitized ? sanitized.slice(0, maxLength) : null;
}

function normalizeAuditPath(value: unknown): string {
  const raw = sanitizeBoundedAuditText(value, API_KEY_AUTH_TOUCH_PATH_MAX_LENGTH) || "/";
  const pathOnly = raw.split(/[?#]/, 1)[0] || "/";
  return (pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`).slice(
    0,
    API_KEY_AUTH_TOUCH_PATH_MAX_LENGTH
  );
}

// Redacted again on read: rows written before write-time redaction existed, or by another
// writer, can still hold secret-looking keys.
function parseAuditValue(value: unknown): unknown {
  if (value === undefined || value === null || value === "") return null;
  if (typeof value !== "string") return sanitizeAuditValue(value);

  try {
    return sanitizeAuditValue(JSON.parse(value));
  } catch {
    return value;
  }
}

function ensureAuditLogSchema(db: SqliteAdapter) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS audit_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp TEXT NOT NULL DEFAULT (datetime('now')),
      action TEXT NOT NULL,
      actor TEXT NOT NULL DEFAULT 'system',
      target TEXT,
      details TEXT,
      ip_address TEXT,
      resource_type TEXT,
      status TEXT,
      request_id TEXT,
      metadata TEXT
    );
  `);

  let columns: Array<{ name: string }> = [];
  try {
    columns = db.prepare("PRAGMA table_info(audit_log)").all() as Array<{ name: string }>;
  } catch {
    columns = [];
  }

  const existingColumns = new Set(columns.map((column) => column.name));
  for (const [columnName, columnType] of Object.entries(AUDIT_LOG_REQUIRED_COLUMNS)) {
    if (existingColumns.has(columnName)) continue;
    try {
      db.exec(`ALTER TABLE audit_log ADD COLUMN ${columnName} ${columnType}`);
    } catch {
      // Another worker may have upgraded the schema first. Ignore.
    }
  }

  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_audit_timestamp ON audit_log(timestamp);
    CREATE INDEX IF NOT EXISTS idx_audit_action ON audit_log(action);
    CREATE INDEX IF NOT EXISTS idx_audit_actor ON audit_log(actor);
    CREATE INDEX IF NOT EXISTS idx_audit_resource_type ON audit_log(resource_type);
    CREATE INDEX IF NOT EXISTS idx_audit_status ON audit_log(status);
    CREATE INDEX IF NOT EXISTS idx_audit_request_id ON audit_log(request_id);
  `);
}

type AuditLogQuery = {
  where: string;
  params: string[];
};

function buildAuditLogQuery(filter: AuditLogFilter = {}): AuditLogQuery {
  const conditions: string[] = [];
  const params: string[] = [];

  const addLikeFilter = (column: string, value?: string) => {
    if (!value) return;
    conditions.push(`${column} LIKE ?`);
    params.push(`%${value}%`);
  };

  addLikeFilter("action", filter.action);
  addLikeFilter("actor", filter.actor);
  addLikeFilter("target", filter.target);
  addLikeFilter("resource_type", filter.resourceType);
  addLikeFilter("status", filter.status);
  addLikeFilter("request_id", filter.requestId);

  if (filter.from) {
    conditions.push("datetime(timestamp) >= datetime(?)");
    params.push(filter.from);
  }
  if (filter.to) {
    conditions.push("datetime(timestamp) <= datetime(?)");
    params.push(filter.to);
  }

  // B7: level=high filter — restrict to HIGH_LEVEL_ACTIONS via parameterized IN clause
  if (filter.levelFilter === "high" && HIGH_LEVEL_ACTIONS.length > 0) {
    const placeholders = HIGH_LEVEL_ACTIONS.map(() => "?").join(", ");
    conditions.push(`action IN (${placeholders})`);
    // HIGH_LEVEL_ACTIONS is readonly — create a mutable copy for spread
    params.push(...Array.from(HIGH_LEVEL_ACTIONS));
  }

  return {
    where: conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "",
    params,
  };
}

function normalizeAuditLogRow(row: AuditLogRow): AuditLogEntry {
  const details = parseAuditValue(row.details);
  const metadata = parseAuditValue(row.metadata);
  const resourceType = typeof row.resource_type === "string" ? row.resource_type : null;
  const requestId = typeof row.request_id === "string" ? row.request_id : null;
  const ip = typeof row.ip_address === "string" ? row.ip_address : null;
  const timestamp = typeof row.timestamp === "string" ? row.timestamp : new Date().toISOString();

  return {
    ...(row as Record<string, unknown>),
    timestamp,
    createdAt: timestamp,
    details,
    metadata: metadata ?? (details && typeof details === "object" ? details : null),
    ip_address: ip,
    ip,
    resource_type: resourceType,
    resourceType,
    request_id: requestId,
    requestId,
    status: typeof row.status === "string" ? row.status : null,
  };
}

export function getAuditRequestContext(request?: {
  headers?: Headers | { get?: (name: string) => string | null };
  socket?: { remoteAddress?: string };
  ip?: string;
}) {
  return {
    ipAddress: request ? getClientIpFromRequest(request) : null,
    requestId: getRequestId() || request?.headers?.get?.("x-request-id") || generateRequestId(),
  };
}

/**
 * Initialize the audit_log table.
 */
export function initAuditLog() {
  const db = getDb();
  if (!db) return;

  ensureAuditLogSchema(db);
}

/**
 * Log an administrative action.
 *
 * @param {Object} entry
 * @param {string} entry.action - Action type (e.g. "settings.update", "apiKey.create", "password.reset")
 * @param {string} [entry.actor="system"] - Who performed the action
 * @param {string} [entry.target] - What was affected
 * @param {Object|string} [entry.details] - Additional details
 * @param {string} [entry.ipAddress] - Client IP
 * @returns {boolean} Whether the entry was written. It never throws: a failed write returns false.
 */
export function logAuditEvent(entry: {
  action: string;
  actor?: string;
  target?: string;
  details?: unknown;
  metadata?: unknown;
  ipAddress?: string;
  resourceType?: string;
  status?: string;
  requestId?: string;
  createdAt?: string;
}): boolean {
  const db = getDb();
  if (!db) return false;

  try {
    ensureAuditLogSchema(db);
    const createdAt = entry.createdAt || new Date().toISOString();
    const serializedDetails = serializeAuditValue(entry.details ?? entry.metadata);
    const metadataSource =
      entry.metadata !== undefined
        ? entry.metadata
        : entry.details && typeof entry.details === "object"
          ? entry.details
          : null;
    const stmt = db.prepare(`
      INSERT INTO audit_log (
        timestamp,
        action,
        actor,
        target,
        details,
        ip_address,
        resource_type,
        status,
        request_id,
        metadata
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      createdAt,
      entry.action,
      entry.actor || "system",
      entry.target || null,
      serializedDetails,
      entry.ipAddress || null,
      entry.resourceType || null,
      entry.status || null,
      entry.requestId || null,
      serializeAuditValue(metadataSource)
    );
    return true;
  } catch {
    // Audit logging must never break the main flow; the caller decides whether to warn.
    return false;
  }
}

/**
 * Per-DB-instance state for the auth-touch hot path (keyed by the adapter so a
 * reset/reopened database starts clean): the audit_log schema is ensured once
 * instead of on every request, and `lastStampMs` remembers when each identical
 * touch (key + ip + method/path/UA) last stamped its row, so a repeat inside the
 * refresh window returns before touching SQLite at all. Bounded LRU; if a
 * remembered row is pruned meanwhile (cap or retention) it is re-inserted on the
 * first touch after the refresh window.
 */
type ApiKeyAuthTouchDbState = { schemaReady: boolean; lastStampMs: Map<string, number> };
const API_KEY_AUTH_TOUCH_MEMO_MAX_ENTRIES = 1_000;
const apiKeyAuthTouchDbState = new WeakMap<SqliteAdapter, ApiKeyAuthTouchDbState>();

function getApiKeyAuthTouchDbState(db: SqliteAdapter): ApiKeyAuthTouchDbState {
  let state = apiKeyAuthTouchDbState.get(db);
  if (!state) {
    state = { schemaReady: false, lastStampMs: new Map() };
    apiKeyAuthTouchDbState.set(db, state);
  }
  return state;
}

function rememberApiKeyAuthTouchStamp(
  state: ApiKeyAuthTouchDbState,
  memoKey: string,
  stampMs: number
): void {
  state.lastStampMs.delete(memoKey);
  state.lastStampMs.set(memoKey, stampMs);
  if (state.lastStampMs.size > API_KEY_AUTH_TOUCH_MEMO_MAX_ENTRIES) {
    const oldest = state.lastStampMs.keys().next().value;
    if (oldest !== undefined) state.lastStampMs.delete(oldest);
  }
}

type ApiKeyAuthTouch = {
  apiKeyId: string;
  timestamp: string;
  timestampMs: number;
  ipAddress: string | null;
  requestId: string | null;
  serializedMetadata: string | null;
};

/**
 * Coalesce into the newest identical touch row when one exists. Returns the row's
 * stamp (ms) when the touch was absorbed (re-stamped, or left alone while still
 * fresh), or null when there is no row to coalesce into.
 */
function coalesceApiKeyAuthTouch(db: SqliteAdapter, touch: ApiKeyAuthTouch): number | null {
  const cutoff = new Date(touch.timestampMs - API_KEY_AUTH_TOUCH_COALESCE_MS).toISOString();
  const recent = db
    .prepare(
      `SELECT id, timestamp
       FROM audit_log
       WHERE action = ? AND target = ? AND status = 'success'
         AND ip_address IS ? AND metadata IS ? AND timestamp >= ?
       ORDER BY timestamp DESC, id DESC
       LIMIT 1`
    )
    .get(
      API_KEY_AUTH_TOUCH_ACTION,
      touch.apiKeyId,
      touch.ipAddress,
      touch.serializedMetadata,
      cutoff
    ) as { id?: number; timestamp?: string } | undefined;
  if (!recent?.id) return null;

  // Fresh enough: skip the write entirely (no per-request write amplification).
  const lastStampMs = Date.parse(recent.timestamp ?? "");
  if (
    Number.isFinite(lastStampMs) &&
    touch.timestampMs - lastStampMs < API_KEY_AUTH_TOUCH_REFRESH_MS
  ) {
    return lastStampMs;
  }
  db.prepare(`UPDATE audit_log SET timestamp = ?, request_id = ? WHERE id = ?`).run(
    touch.timestamp,
    touch.requestId,
    recent.id
  );
  return touch.timestampMs;
}

function insertApiKeyAuthTouch(db: SqliteAdapter, touch: ApiKeyAuthTouch): void {
  db.prepare(
    `INSERT INTO audit_log (
      timestamp, action, actor, target, details, ip_address,
      resource_type, status, request_id, metadata
    ) VALUES (?, ?, ?, ?, ?, ?, 'api_key', 'success', ?, ?)`
  ).run(
    touch.timestamp,
    API_KEY_AUTH_TOUCH_ACTION,
    "api_key",
    touch.apiKeyId,
    touch.serializedMetadata,
    touch.ipAddress,
    touch.requestId,
    touch.serializedMetadata
  );

  db.prepare(
    `DELETE FROM audit_log
     WHERE id IN (
       SELECT id FROM audit_log
       WHERE action = ?
       ORDER BY timestamp DESC, id DESC
       LIMIT -1 OFFSET ?
     )`
  ).run(API_KEY_AUTH_TOUCH_ACTION, API_KEY_AUTH_TOUCH_MAX_ROWS);
}

/** Write (or coalesce) one touch, skipping SQLite entirely for a remembered fresh hit. */
function persistApiKeyAuthTouch(db: SqliteAdapter, touch: ApiKeyAuthTouch): void {
  const state = getApiKeyAuthTouchDbState(db);
  const memoKey = [touch.apiKeyId, touch.ipAddress ?? "", touch.serializedMetadata ?? ""].join(
    "\u0000"
  );
  const rememberedMs = state.lastStampMs.get(memoKey);
  if (rememberedMs !== undefined) {
    const sinceStampMs = touch.timestampMs - rememberedMs;
    // Coalesced hit inside the refresh window: no SQLite read, write or DDL.
    if (sinceStampMs >= 0 && sinceStampMs < API_KEY_AUTH_TOUCH_REFRESH_MS) return;
  }
  if (!state.schemaReady) {
    ensureAuditLogSchema(db);
    state.schemaReady = true;
  }
  let stampMs = coalesceApiKeyAuthTouch(db, touch);
  if (stampMs === null) {
    insertApiKeyAuthTouch(db, touch);
    stampMs = touch.timestampMs;
  }
  rememberApiKeyAuthTouchStamp(state, memoKey, stampMs);
}

/**
 * Record a successful metadata/discovery API-key authentication without
 * creating an inference call-log row. Identical touches are coalesced for a
 * short window and the action has its own hard row cap in addition to normal
 * application-log retention.
 */
export function recordApiKeyAuthTouch(entry: {
  apiKeyId: string;
  method: string;
  normalizedPath: string;
  ipAddress?: string | null;
  userAgent?: string | null;
  requestId?: string | null;
  createdAt?: string;
}): void {
  const apiKeyId = sanitizeBoundedAuditText(entry.apiKeyId, 128);
  if (!apiKeyId || apiKeyId === "env-key" || isNoLog(apiKeyId)) return;

  const method = sanitizeBoundedAuditText(entry.method, 16)?.toUpperCase() || "GET";
  if (method !== "GET" && method !== "HEAD") return;

  const db = getDb();
  if (!db) return;

  try {
    const createdAtMs = Date.parse(entry.createdAt || "");
    const validCreatedAt = Number.isFinite(createdAtMs);
    const timestampMs = validCreatedAt ? createdAtMs : Date.now();
    const serializedMetadata = serializeAuditValue({
      method,
      path: normalizeAuditPath(entry.normalizedPath),
      userAgent: sanitizeBoundedAuditText(
        entry.userAgent,
        API_KEY_AUTH_TOUCH_USER_AGENT_MAX_LENGTH
      ),
    });
    const touch: ApiKeyAuthTouch = {
      apiKeyId,
      timestamp: validCreatedAt ? String(entry.createdAt) : new Date(timestampMs).toISOString(),
      timestampMs,
      ipAddress: sanitizeBoundedAuditText(entry.ipAddress, 64),
      requestId: sanitizeBoundedAuditText(entry.requestId, 128),
      serializedMetadata,
    };
    persistApiKeyAuthTouch(db, touch);
  } catch {
    // Authentication observability is best effort and must never block a request.
  }
}

/**
 * Query audit log entries.
 *
 * @param {Object} [filter={}]
 * @param {string} [filter.action] - Filter by action type
 * @param {string} [filter.actor] - Filter by actor
 * @param {number} [filter.limit=100] - Max results
 * @param {number} [filter.offset=0] - Pagination offset
 * @returns {Array<{ id: number, timestamp: string, action: string, actor: string, target: string, details: any, ip_address: string }>}
 */
export function getAuditLog(filter: AuditLogFilter = {}): AuditLogEntry[] {
  const db = getDb();
  if (!db) return [];

  ensureAuditLogSchema(db);

  const { where, params } = buildAuditLogQuery(filter);
  const limit = Number.isFinite(filter.limit)
    ? Math.max(1, Math.min(500, filter.limit || 100))
    : 100;
  const offset = Number.isFinite(filter.offset) ? Math.max(0, filter.offset || 0) : 0;

  const rows = db
    .prepare(`SELECT * FROM audit_log ${where} ORDER BY timestamp DESC, id DESC LIMIT ? OFFSET ?`)
    .all(...params, limit, offset) as AuditLogRow[];

  return rows.map((row) => normalizeAuditLogRow(row));
}

/**
 * Every row of one exact `action` written at or after `sinceIso`, newest first — no page
 * cap. For reads on a hot path (the banked-reset caps run on every Claude usage wall):
 * the equality seek on idx_audit_action touches only that action's rows, where
 * getAuditLog's LIKE / datetime() filters scan the table. INDEXED BY pins the index so
 * ANALYZE statistics cannot switch the plan to a scan of the day's timestamp range.
 *
 * `timestamp` is compared as text: logAuditEvent stamps `new Date().toISOString()`
 * (ISO-8601 UTC, which sorts lexically) unless a caller passes `createdAt`. Pass
 * `sinceIso` in that same format, and only use this for actions written without
 * `createdAt`.
 */
export function getAuditLogByActionSince(action: string, sinceIso: string): AuditLogEntry[] {
  const db = getDb();
  if (!db) return [];

  ensureAuditLogSchema(db);
  const rows = db
    .prepare(
      `SELECT * FROM audit_log INDEXED BY idx_audit_action
       WHERE action = ? AND timestamp >= ?
       ORDER BY timestamp DESC, id DESC`
    )
    .all(action, sinceIso) as AuditLogRow[];

  return rows.map((row) => normalizeAuditLogRow(row));
}

export function countAuditLog(filter: AuditLogFilter = {}) {
  const db = getDb();
  if (!db) return 0;

  ensureAuditLogSchema(db);
  const { where, params } = buildAuditLogQuery(filter);
  const row = db.prepare(`SELECT COUNT(*) as count FROM audit_log ${where}`).get(...params) as
    { count?: number } | undefined;
  return Number(row?.count || 0);
}

// ─── No-Log Opt-Out ────────────────
// Moved to ./noLog.ts to break the callLogs → compliance → callLogs ESM cycle
// that deadlocks the bundled MCP server under Node.js 24 (#2650). Re-exported
// here so downstream callers that import from "../compliance" keep working.
export { isNoLog, setNoLog } from "./noLog";

// ─── Log Retention / Cleanup ────────────────

/**
 * Get the configured retention periods.
 */
export function getRetentionDays() {
  return {
    app: getAppLogRetentionDays(),
    call: getCallLogRetentionDays(),
  };
}

/**
 * Clean up logs using split APP/CALL retention windows.
 * Should be called periodically (e.g. daily cron or on startup).
 *
 * @returns {{
 *   deletedUsage: number,
 *   deletedCallLogs: number,
 *   deletedProxyLogs: number,
 *   deletedRequestDetailLogs: number,
 *   deletedAuditLogs: number,
 *   deletedMcpAuditLogs: number,
 *   trimmedCallLogs: number,
 *   trimmedProxyLogs: number,
 *   appRetentionDays: number,
 *   callRetentionDays: number,
 *   callLogsMaxRows: number,
 *   proxyLogsMaxRows: number
 * }}
 */
export async function cleanupExpiredLogs() {
  const db = getDb();
  const appRetentionDays = getAppLogRetentionDays();
  const callRetentionDays = getCallLogRetentionDays();
  const callLogsMaxRows = getCallLogsTableMaxRows();
  const proxyLogsMaxRows = getProxyLogsTableMaxRows();

  if (!db) {
    return {
      deletedUsage: 0,
      deletedCallLogs: 0,
      deletedProxyLogs: 0,
      deletedRequestDetailLogs: 0,
      deletedAuditLogs: 0,
      deletedMcpAuditLogs: 0,
      trimmedCallLogs: 0,
      trimmedProxyLogs: 0,
      appRetentionDays,
      callRetentionDays,
      callLogsMaxRows,
      proxyLogsMaxRows,
    };
  }

  // #4354: retention precedence is explicit env override > dashboard DB setting > 7-day
  // default. Previously this path always used the env default (7d), silently overriding a
  // configured dashboard "Data Retention" (e.g. 90d) on every startup and trimming
  // usage_history before the dashboard-based runAutoCleanup() could run. We now honor the
  // dashboard retention per table when the operator did not set the env var, while still
  // letting an explicit env var win (and falling back to env for non-DB deployments).
  // NOTE (#16302): this startup pass reads the MERGED settings (DEFAULT_DATABASE_SETTINGS
  // fills in unsaved keys), whereas the periodic request-log rotation resolves through
  // resolveCallLogRetentionDays() (src/lib/usage/callLogRetention.ts), which honors only
  // the dashboard keys the operator actually persisted and otherwise falls back to the env
  // variable / 7 days. Both share the env-override-first precedence; they differ only when
  // nothing was saved in the dashboard. Keep this in mind before tightening either side.
  const callOverride = getCallLogRetentionDaysOverride();
  const appOverride = getAppLogRetentionDaysOverride();
  let dbRetention: { usageHistory: number; callLogs: number; mcpAudit: number } | null = null;
  try {
    const r = getUserDatabaseSettings().retention;
    dbRetention = { usageHistory: r.usageHistory, callLogs: r.callLogs, mcpAudit: r.mcpAudit };
  } catch {
    /* settings table unavailable (e.g. very early startup) — keep env fallback */
  }
  const usageHistoryRetentionDays = callOverride ?? dbRetention?.usageHistory ?? callRetentionDays;
  const callLogRetentionDays = callOverride ?? dbRetention?.callLogs ?? callRetentionDays;
  const mcpAuditRetentionDays = appOverride ?? dbRetention?.mcpAudit ?? appRetentionDays;

  const day = 24 * 60 * 60 * 1000;
  const usageCutoff = new Date(Date.now() - usageHistoryRetentionDays * day).toISOString();
  const callCutoff = new Date(Date.now() - callLogRetentionDays * day).toISOString();
  const appCutoff = new Date(Date.now() - appRetentionDays * day).toISOString();
  const mcpCutoff = new Date(Date.now() - mcpAuditRetentionDays * day).toISOString();

  let deletedUsage = 0;
  let usageRollupFailed = false;
  let deletedCallLogs = 0;
  let deletedProxyLogs = 0;
  let deletedRequestDetailLogs = 0;
  let deletedAuditLogs = 0;
  let deletedMcpAuditLogs = 0;
  let trimmedCallLogs = 0;
  let trimmedProxyLogs = 0;

  try {
    const { tableExists, deleteWholeDaysBefore } = await import("../db/cleanup/usagePurge");
    if (tableExists("usage_history")) {
      // This pass runs at boot, before the periodic retention job, and the rows it
      // removes are the only source daily_usage_summary and daily_team_usage_summary
      // are built from. Roll them up first, or that usage leaves the summaries with
      // the rows. A rollup that fails or reports errors leaves the rows alone instead
      // of dropping them uncounted; the next pass collects them once it can roll up.
      // Rollup and delete share cleanupUsageHistory()'s whole-day boundary: a rollup
      // replaces a day's totals, so deleting part of a day would let the next rollup
      // rebuild that day from the remaining rows only.
      const usageCutoffDate = usageCutoff.split("T")[0];
      let rolledUp = false;
      try {
        const { rollupUsageHistoryBeforeDate } = await import("../usage/aggregateHistory");
        const rollup = await rollupUsageHistoryBeforeDate(usageCutoffDate);
        rolledUp = rollup.errors === 0;
        if (!rolledUp) {
          console.error("[compliance] usage rollup reported errors; usage_history rows are kept");
        }
      } catch (error) {
        console.error("[compliance] usage rollup failed; usage_history rows are kept", error);
      }
      // A skipped deletion is audited as partial, not success.
      usageRollupFailed = !rolledUp;
      if (rolledUp) {
        try {
          deletedUsage = await deleteWholeDaysBefore("usage_history", "timestamp", usageCutoffDate);
        } catch (error) {
          console.error("[compliance] could not delete old usage_history rows", error);
        }
      }
    }
  } catch (error) {
    console.error("[compliance] could not reach usage_history", error);
  }

  try {
    const { deleteCallLogsBefore } = await import("../usage/callLogs");
    const r2 = deleteCallLogsBefore(callCutoff);
    deletedCallLogs = r2.deletedRows;
  } catch {
    /* table may not exist */
  }

  try {
    const r3 = db.prepare("DELETE FROM proxy_logs WHERE timestamp < ?").run(callCutoff);
    deletedProxyLogs = r3.changes;
  } catch {
    /* table may not exist */
  }

  try {
    const r4 = db.prepare("DELETE FROM request_detail_logs WHERE timestamp < ?").run(callCutoff);
    deletedRequestDetailLogs = r4.changes;
  } catch {
    /* legacy table may not exist */
  }

  try {
    const r5 = db.prepare("DELETE FROM audit_log WHERE timestamp < ?").run(appCutoff);
    deletedAuditLogs = r5.changes;
  } catch {
    /* table may not exist */
  }

  try {
    const r6 = db.prepare("DELETE FROM mcp_tool_audit WHERE created_at < ?").run(mcpCutoff);
    deletedMcpAuditLogs = r6.changes;
  } catch {
    /* table may not exist */
  }

  // Enforce row count limits to prevent unbounded DB growth (batched to avoid long locks)
  const BATCH_SIZE = 5000;
  if (callLogsMaxRows > 0) {
    try {
      const { trimCallLogsToMaxRows } = await import("../usage/callLogs");
      const trimmed = trimCallLogsToMaxRows(callLogsMaxRows);
      trimmedCallLogs = trimmed.deletedRows;
    } catch {
      /* best effort */
    }
  }

  if (proxyLogsMaxRows > 0) {
    try {
      let currentProxyCount = db.prepare("SELECT COUNT(*) as cnt FROM proxy_logs").get() as {
        cnt: number;
      };
      while (currentProxyCount.cnt > proxyLogsMaxRows) {
        const toDelete = Math.min(currentProxyCount.cnt - proxyLogsMaxRows, BATCH_SIZE);
        const trimmed = db
          .prepare(
            `DELETE FROM proxy_logs WHERE id IN (
              SELECT id FROM proxy_logs ORDER BY timestamp ASC LIMIT ?
            )`
          )
          .run(toDelete);
        trimmedProxyLogs += trimmed.changes;
        currentProxyCount.cnt -= trimmed.changes;
        if (trimmed.changes === 0) break;
      }
    } catch {
      /* best effort */
    }
  }

  logAuditEvent({
    action: "compliance.cleanup",
    actor: "system",
    target: "log-retention",
    resourceType: "maintenance",
    status: usageRollupFailed ? "partial" : "success",
    details: {
      usageRollupFailed,
      deletedUsage,
      deletedCallLogs,
      deletedProxyLogs,
      deletedRequestDetailLogs,
      deletedAuditLogs,
      deletedMcpAuditLogs,
      trimmedCallLogs,
      trimmedProxyLogs,
      appRetentionDays,
      callRetentionDays,
      callLogsMaxRows,
      proxyLogsMaxRows,
    },
  });

  return {
    deletedUsage,
    deletedCallLogs,
    deletedProxyLogs,
    deletedRequestDetailLogs,
    deletedAuditLogs,
    deletedMcpAuditLogs,
    trimmedCallLogs,
    trimmedProxyLogs,
    appRetentionDays,
    callRetentionDays,
    callLogsMaxRows,
    proxyLogsMaxRows,
  };
}

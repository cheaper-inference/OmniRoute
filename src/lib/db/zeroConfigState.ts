/**
 * DB helpers for zero-config auto-enable persistence (`key_value` state and
 * provider connection existence probes).
 */

import { getDbInstance } from "@/lib/db/core";
import {
  isProviderBlockedByIdOrAlias,
  normalizeBlockedProviderSet,
} from "@/shared/utils/noAuthProviders";

const NAMESPACE = "zero_config_auto_enable";
const KEY_OPTED_OUT = "optedOut";
const KEY_SEEDED = "seeded";

export interface ZeroConfigStatementLike<TRow = unknown> {
  all: (...params: unknown[]) => TRow[];
  get: (...params: unknown[]) => TRow | undefined;
  run: (...params: unknown[]) => { changes?: number };
}

export interface ZeroConfigDbLike {
  prepare: <TRow = unknown>(sql: string) => ZeroConfigStatementLike<TRow>;
}

interface KeyValueRow {
  key: string;
  value: string;
}

function parseJsonValue(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getZeroConfigOptedOut(): boolean {
  try {
    const db = getDbInstance() as unknown as ZeroConfigDbLike;
    const row = db
      .prepare<KeyValueRow>(`SELECT value FROM key_value WHERE namespace = ? AND key = ?`)
      .get(NAMESPACE, KEY_OPTED_OUT);
    if (!row) return false;
    return row.value === "true";
  } catch {
    return false;
  }
}

/**
 * Persist the zero-config opt-out flag on an explicit SQLite handle (e.g. inside
 * a deletion transaction) so deletion and opt-out durability are atomic.
 * Propagates any SQLite error so callers/transactions never silently drop opt-outs.
 */
export function recordZeroConfigOptOut(db: ZeroConfigDbLike, optedOut = true): void {
  db.prepare(`INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)`).run(
    NAMESPACE,
    KEY_OPTED_OUT,
    optedOut ? "true" : "false"
  );
}

export function setZeroConfigOptedOut(optedOut: boolean): void {
  const db = getDbInstance() as unknown as ZeroConfigDbLike;
  recordZeroConfigOptOut(db, optedOut);
}

export function getZeroConfigSeededProviderIds(): Set<string> {
  try {
    const db = getDbInstance() as unknown as ZeroConfigDbLike;
    const row = db
      .prepare<KeyValueRow>(`SELECT value FROM key_value WHERE namespace = ? AND key = ?`)
      .get(NAMESPACE, KEY_SEEDED);
    if (!row) return new Set();
    const parsed = parseJsonValue(row.value);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((id): id is string => typeof id === "string"));
    }
    return new Set();
  } catch {
    return new Set();
  }
}

export function setZeroConfigSeededProviderIds(ids: Set<string>): void {
  try {
    const db = getDbInstance() as unknown as ZeroConfigDbLike;
    db.prepare(`INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)`).run(
      NAMESPACE,
      KEY_SEEDED,
      JSON.stringify([...ids])
    );
  } catch {
    // Non-fatal.
  }
}

export type ZeroConfigSeedSkipReason = "opted_out" | "blocked_by_settings" | "connection_exists";

export class ZeroConfigSeedSkippedError extends Error {
  readonly reason: ZeroConfigSeedSkipReason;

  constructor(reason: ZeroConfigSeedSkipReason) {
    super(`Zero-config seed skipped: ${reason}`);
    this.name = "ZeroConfigSeedSkippedError";
    this.reason = reason;
  }
}

/**
 * Revalidate zero-config opt-out, settings block lists, and connection absence
 * synchronously against the active SQLite transaction handle at the write boundary.
 */
export function checkZeroConfigSeedAdmission(
  db: ZeroConfigDbLike,
  providerId: string
): ZeroConfigSeedSkipReason | null {
  const optOutRow = db
    .prepare<KeyValueRow>(`SELECT value FROM key_value WHERE namespace = ? AND key = ?`)
    .get(NAMESPACE, KEY_OPTED_OUT);
  if (optOutRow?.value === "true") {
    return "opted_out";
  }

  const settingRows = db
    .prepare<KeyValueRow>(
      `SELECT key, value FROM key_value WHERE namespace = 'settings' AND key IN ('blockedProviders', 'noAuthFallbackDisabledProviders')`
    )
    .all();
  for (const row of settingRows) {
    const parsed = parseJsonValue(row.value);
    const blockedSet = normalizeBlockedProviderSet(parsed);
    if (isProviderBlockedByIdOrAlias(providerId, blockedSet)) {
      return "blocked_by_settings";
    }
  }

  const existingRow = db
    .prepare("SELECT id FROM provider_connections WHERE provider = ? LIMIT 1")
    .get(providerId);
  if (existingRow !== undefined) {
    return "connection_exists";
  }

  return null;
}

export function hasProviderConnection(providerId: string): boolean {
  const db = getDbInstance() as unknown as ZeroConfigDbLike;
  const row = db
    .prepare("SELECT id FROM provider_connections WHERE provider = ? LIMIT 1")
    .get(providerId);
  return row !== undefined;
}

import { getDbInstance, rowToCamel } from "./core";
import type { QuotaSnapshotRow, ProviderUtilizationPoint } from "@/shared/types/utilization";
import {
  hasCodexScopeCooldown,
  liftCodexScopeCooldownOnHeadroom,
} from "./providers/codexAccountState";
import { isCodexSparkQuotaKey } from "@omniroute/open-sse/config/codexQuotaScopes";
import { bumpAvailabilityCacheVersion } from "./stateReset";

type JsonRecord = Record<string, unknown>;

interface StatementLike<TRow = unknown> {
  all: (...params: unknown[]) => TRow[];
  get: (...params: unknown[]) => TRow | undefined;
  run: (...params: unknown[]) => { changes: number };
}

interface DbLike {
  prepare: <TRow = unknown>(sql: string) => StatementLike<TRow>;
}

let lastCleanupAt = 0;

export function saveQuotaSnapshot(snapshot: Omit<QuotaSnapshotRow, "id" | "created_at">): void {
  const db = getDbInstance() as unknown as DbLike;
  const now = new Date().toISOString();

  try {
    db.prepare(
      `INSERT INTO quota_snapshots
       (provider, connection_id, window_key, remaining_percentage, is_exhausted,
        next_reset_at, window_duration_ms, raw_data, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      snapshot.provider,
      snapshot.connection_id,
      snapshot.window_key,
      snapshot.remaining_percentage,
      snapshot.is_exhausted,
      snapshot.next_reset_at,
      snapshot.window_duration_ms,
      snapshot.raw_data,
      now
    );
  } catch (err: any) {
    if (err?.message?.includes("no such table")) {
      console.warn(
        "[QuotaSnapshots] Skipping save: quota_snapshots table not found. Awaiting migration."
      );
      return;
    }
    throw err;
  }

  bumpAvailabilityCacheVersion();

  // #12860: When a new snapshot demonstrates headroom on a Codex connection,
  // lift any fallback-sourced scope cooldown parked by quota preflight.
  maybeLiftCodexCooldownOnHeadroom(snapshot);
}

/**
 * `rowToCamel` leaves snake_case keys intact on some driver paths, so accept
 * either casing rather than trusting one shape.
 */
type SnapshotShape = Partial<QuotaSnapshotRow> & {
  windowKey?: string;
  remainingPercentage?: number;
  isExhausted?: number;
};

function snapshotHasHeadroom(s: SnapshotShape): boolean {
  const pct = s.remainingPercentage ?? s.remaining_percentage ?? 0;
  const exhausted = s.isExhausted ?? s.is_exhausted ?? 0;
  return pct > 0 && exhausted !== 1;
}

function maybeLiftCodexCooldownOnHeadroom(
  snapshot: Omit<QuotaSnapshotRow, "id" | "created_at">
): void {
  if (
    snapshot.provider?.toLowerCase() !== "codex" ||
    typeof snapshot.connection_id !== "string" ||
    snapshot.connection_id.length === 0 ||
    (snapshot.remaining_percentage ?? 0) <= 0 ||
    snapshot.is_exhausted === 1
  ) {
    return;
  }

  try {
    const scope = isCodexSparkQuotaKey(snapshot.window_key) ? "spark" : "codex";
    // The scope-wide read is only worth paying for when a cooldown is
    // actually parked on this connection+scope; the common case is clean.
    if (!hasCodexScopeCooldown(snapshot.connection_id, scope)) return;

    const scopeWindows = getLatestQuotaSnapshotsForConnection(snapshot.connection_id).filter(
      (s: SnapshotShape) => {
        const key = s.windowKey ?? s.window_key;
        return scope === "spark" ? isCodexSparkQuotaKey(key) : !isCodexSparkQuotaKey(key);
      }
    );
    // Every window in the scope must be healthy: one exhausted window still
    // justifies the cooldown even when a sibling reports full headroom.
    if (scopeWindows.length > 0 && scopeWindows.every(snapshotHasHeadroom)) {
      const readings = scopeWindows.map((s: SnapshotShape) => ({
        name: String(s.windowKey ?? s.window_key ?? ""),
        remainingPercentage: Number(s.remainingPercentage ?? s.remaining_percentage ?? 0),
      }));
      liftCodexScopeCooldownOnHeadroom(snapshot.connection_id, scope, readings);
    }
  } catch (err) {
    console.debug("[QuotaSnapshots] Headroom evaluation skipped:", err);
  }
}

function snapshotMetadata(
  snapshot: QuotaSnapshotRow
): { fractionReported?: unknown; retired?: unknown } | null {
  const view = snapshot as unknown as { rawData?: unknown; raw_data?: unknown };
  const rawData = view.rawData ?? view.raw_data;
  if (rawData == null) return null;
  try {
    const metadata = typeof rawData === "string" ? JSON.parse(rawData) : rawData;
    return metadata && typeof metadata === "object" ? metadata : null;
  } catch {
    return null;
  }
}

/** `raw_data` of the record appended when a complete usage reading no longer reports a window. */
export const RETIRED_QUOTA_WINDOW_RAW_DATA = JSON.stringify({ retired: true });

/**
 * A provider stopped reporting this window (see `isCompleteUsageReading`). The row is appended,
 * never a deletion, so history stays; while it is a window's latest row the window is not current.
 */
export function isRetiredQuotaSnapshot(snapshot: QuotaSnapshotRow): boolean {
  return snapshotMetadata(snapshot)?.retired === true;
}

/**
 * #10095 — a window the upstream did not report a fraction for is persisted as
 * `remaining_percentage = 0` with `raw_data = {"fractionReported":false}`. That
 * 0 is a placeholder, not a reading: consumers that rank or average remaining
 * quota must skip these rows. A retirement record is no reading either.
 * Accepts raw and `rowToCamel` shapes.
 */
export function isUnreportedQuotaSnapshot(snapshot: QuotaSnapshotRow): boolean {
  const metadata = snapshotMetadata(snapshot);
  return metadata?.fractionReported === false || metadata?.retired === true;
}

export function getQuotaSnapshots(opts: {
  provider?: string;
  connectionId?: string;
  since: string;
  until?: string;
}): QuotaSnapshotRow[] {
  const db = getDbInstance() as unknown as DbLike;
  const conditions: string[] = ["created_at >= ?"];
  const params: unknown[] = [opts.since];

  if (opts.provider) {
    conditions.push("provider = ?");
    params.push(opts.provider);
  }

  if (opts.connectionId) {
    conditions.push("connection_id = ?");
    params.push(opts.connectionId);
  }

  if (opts.until) {
    conditions.push("created_at <= ?");
    params.push(opts.until);
  }

  try {
    const sql = `SELECT * FROM quota_snapshots WHERE ${conditions.join(" AND ")} ORDER BY created_at ASC`;
    const rows = db.prepare(sql).all(...params);
    return rows.map((r) => rowToCamel(r) as unknown as QuotaSnapshotRow);
  } catch (err: any) {
    if (err?.message?.includes("no such table")) {
      return [];
    }
    throw err;
  }
}

/**
 * Returns the single latest snapshot row for each distinct `window_key`
 * ever observed for this connection.
 *
 * Deliberately NOT a "most recent N rows across all windows" query: a
 * connection with many quota windows where only a subset actively churn
 * (frequent writes as they drain) and the rest stay idle/healthy (a single
 * old row each, thanks to the #4438 no-op-write dedup) would otherwise have
 * its recent-rows slice flooded entirely by the hot windows, silently
 * evicting the idle windows from rehydration (#8431). Scoping "latest" PER
 * window_key via an indexed lookup keeps every window visible regardless of
 * how skewed the write frequency is across windows.
 */
export function getLatestQuotaSnapshotsForConnection(connectionId: string): QuotaSnapshotRow[] {
  const db = getDbInstance() as unknown as DbLike;

  try {
    const rows = db
      .prepare(
        `SELECT snapshot.*, 1 AS rn
         FROM (
           WITH RECURSIVE windows(window_key) AS (
             SELECT (
               SELECT s.window_key FROM quota_snapshots s INDEXED BY idx_quota_snapshots_conn_window_latest
               WHERE s.connection_id = ? ORDER BY s.window_key LIMIT 1
             )
             UNION ALL
             SELECT (
               SELECT s.window_key FROM quota_snapshots s INDEXED BY idx_quota_snapshots_conn_window_latest
               WHERE s.connection_id = ? AND s.window_key > windows.window_key
               ORDER BY s.window_key LIMIT 1
             )
             FROM windows WHERE window_key IS NOT NULL
           )
           SELECT window_key FROM windows WHERE window_key IS NOT NULL
         ) AS windows
         JOIN quota_snapshots AS snapshot ON snapshot.id = (
           SELECT id FROM quota_snapshots INDEXED BY idx_quota_snapshots_conn_window_latest
           WHERE connection_id = ? AND window_key = windows.window_key
           ORDER BY created_at DESC, id DESC
           LIMIT 1
         )
         ORDER BY windows.window_key`
      )
      .all(connectionId, connectionId, connectionId);

    // A window whose latest row retires it is no longer one of the connection's windows.
    return rows
      .map((row) => rowToCamel(row) as unknown as QuotaSnapshotRow)
      .filter((row) => !isRetiredQuotaSnapshot(row));
  } catch (err: any) {
    if (err?.message?.includes("no such table")) {
      return [];
    }
    throw err;
  }
}

/**
 * Utilization series for the dashboard: ONE point per (bucket, provider-or-connection).
 *
 * A provider can report several quota windows at once (a 5h session plus a weekly
 * window, per-model pools, ...). The point therefore carries the TIGHTEST window of the
 * bucket (lowest remaining percentage, `windowKey` names it) and is exhausted when ANY
 * window is. Returning one row per window made consumers pick an arbitrary one, so a
 * provider whose weekly window was exhausted could be drawn from its half-empty session
 * window instead. Samples of the same window inside a bucket are still averaged first.
 */
export function getAggregatedSnapshots(opts: {
  provider?: string;
  since: string;
  until?: string;
  bucketMinutes: number;
  aggregateBy?: "provider" | "connection";
}): ProviderUtilizationPoint[] {
  const db = getDbInstance() as unknown as DbLike;
  // Retirement records mark a window's end; they are not utilization samples.
  const conditions: string[] = ["created_at >= ?", "(raw_data IS NULL OR raw_data <> ?)"];
  const params: unknown[] = [opts.since, RETIRED_QUOTA_WINDOW_RAW_DATA];

  if (opts.provider) {
    conditions.push("provider = ?");
    params.push(opts.provider);
  }

  if (opts.until) {
    conditions.push("created_at <= ?");
    params.push(opts.until);
  }

  const bucketSeconds = Number(opts.bucketMinutes) * 60;
  if (!Number.isFinite(bucketSeconds) || bucketSeconds <= 0) {
    throw new Error("Invalid bucket size");
  }

  const groupFields =
    opts.aggregateBy === "connection"
      ? "bucket, provider, connection_id, window_key"
      : "bucket, provider, window_key";
  const selectKey =
    opts.aggregateBy === "connection" ? "provider || ':' || connection_id as provider" : "provider";

  try {
    const sql = `
      WITH per_window AS (
        SELECT
          strftime('%Y-%m-%dT%H:%M:%SZ', (strftime('%s', created_at) / ${bucketSeconds}) * ${bucketSeconds}, 'unixepoch') as bucket,
          ${selectKey},
          AVG(remaining_percentage) as remainingPct,
          MAX(is_exhausted) as isExhausted,
          window_key
        FROM quota_snapshots
        WHERE ${conditions.join(" AND ")}
        GROUP BY ${groupFields}
      )
      SELECT bucket, provider, remainingPct, isExhausted, window_key AS windowKey
      FROM (
        SELECT
          bucket,
          provider,
          remainingPct,
          MAX(isExhausted) OVER (PARTITION BY bucket, provider) AS isExhausted,
          window_key,
          ROW_NUMBER() OVER (
            PARTITION BY bucket, provider
            ORDER BY remainingPct IS NULL, remainingPct ASC, window_key ASC
          ) AS rn
        FROM per_window
      )
      WHERE rn = 1
      ORDER BY bucket ASC
    `;

    const rows = db.prepare(sql).all(...params) as Array<{
      bucket: string;
      provider: string;
      remainingPct: number | null;
      isExhausted: number;
      windowKey: string;
    }>;

    return rows.map((r) => ({
      timestamp: r.bucket,
      provider: r.provider,
      remainingPct: r.remainingPct ?? 0,
      isExhausted: r.isExhausted === 1,
      windowKey: r.windowKey,
    }));
  } catch (err: any) {
    if (err?.message?.includes("no such table")) {
      return [];
    }
    throw err;
  }
}

const SNAPSHOT_DELETE_BATCH_SIZE = 10_000;

export async function cleanupOldSnapshots(
  retentionDays = 90,
  options: { batchSize?: number } = {}
): Promise<number> {
  const batchSize = options.batchSize ?? SNAPSHOT_DELETE_BATCH_SIZE;
  if (!Number.isInteger(batchSize) || batchSize < 1) {
    throw new RangeError(`batchSize must be a positive integer, got ${batchSize}`);
  }

  const now = Date.now();
  const cleanupThresholdMs = 6 * 60 * 60 * 1000;

  if (now - lastCleanupAt < cleanupThresholdMs) {
    return 0;
  }

  const db = getDbInstance() as unknown as DbLike;
  const cutoffDate = new Date(Date.now() - retentionDays * 24 * 60 * 60 * 1000).toISOString();

  let deleted = 0;
  try {
    const stmt = db.prepare(
      `DELETE FROM quota_snapshots
       WHERE rowid IN (
         SELECT rowid FROM quota_snapshots
         WHERE created_at < ?
         LIMIT ?
       )`
    );
    while (true) {
      const batch = stmt.run(cutoffDate, batchSize).changes;
      deleted += batch;
      if (batch < batchSize) break;
      await new Promise<void>((resolve) => setImmediate(resolve));
    }
    lastCleanupAt = now;
    return deleted;
  } catch (err: any) {
    if (err?.message?.includes("no such table")) {
      return 0;
    }
    throw err;
  } finally {
    if (deleted > 0) {
      bumpAvailabilityCacheVersion();
    }
  }
}

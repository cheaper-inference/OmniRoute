/**
 * db/usageAnalytics/rollup.ts — group the analytics rows once per compute (#22825).
 *
 * `/api/usage/analytics` ran about twenty queries, and each one re-read and re-grouped
 * every usage_history row in the window: 3 s for 30 days and 8 s for 90 days at 786k
 * rows, with the event loop blocked throughout. This groups the rows once, at the
 * finest grain any of those queries needs, into a temporary table of a few thousand
 * rows, and the queries read that table instead.
 *
 * The table has the columns of the unified source (./sources), and each query gives
 * the same answer on it as on event rows:
 * - sums and counts are summed per group; `requests` already counts events;
 * - `timestamp` is the group's latest time and `first_timestamp` its earliest. A group
 *   never spans two display dates or two UTC dates, so either one dates it correctly;
 * - the average latency is SUM(latency_ms) / SUM(latency_count);
 * - every column a query groups on, counts distinct values of, or reads from the
 *   latest row is a group key. The account label and its priority are keys only on
 *   rows without a stable account key, the only rows whose label a query ranks.
 */

import { getDbInstance } from "../core";
import { queryByDisplayDate } from "./displayDate";
import {
  buildRawRowsBeforeCutoff,
  buildUnifiedSource,
  type AnalyticsParams,
  type BuildUnifiedSourceOptions,
  type UnifiedSourceResult,
} from "./sources";

const LEGACY_LABEL_ROW =
  "COALESCE(account_key, '') = '' AND NULLIF(TRIM(account_label), '') IS NOT NULL";

const KEYS: Array<[column: string, expression: string]> = [
  ["utc_date", "DATE(timestamp)"],
  ["provider", "provider"],
  ["model", "model"],
  ["service_tier", "service_tier"],
  ["api_key_id", "api_key_id"],
  ["api_key_name", "api_key_name"],
  ["connection_id", "connection_id"],
  ["account_key", "account_key"],
  ["success", "success"],
  ["is_aggregated", "is_aggregated"],
  ["account_label", `CASE WHEN ${LEGACY_LABEL_ROW} THEN account_label END`],
  ["account_label_priority", `CASE WHEN ${LEGACY_LABEL_ROW} THEN account_label_priority END`],
];

const SUMS = [
  "requests",
  "tokens_input",
  "tokens_output",
  "tokens_total",
  "tokens_cache_creation",
  "tokens_reasoning",
  "cached_input_unknown_requests",
  "estimated_requests",
  "unknown_evidence_requests",
  "stored_cost",
  "reported_cost",
  "cost_tokens_input",
  "cost_tokens_output",
  "cost_tokens_cache_creation",
  "cost_tokens_reasoning",
  "latency_ms",
  "latency_count",
];

// Validated cache counters are exact within the safe integer range. Keep any
// overflow as a REAL for the downstream range checks instead of throwing when
// node:sqlite reads a wide INTEGER or SQLite exhausts its integer accumulator.
const CACHE_COUNTER_SUMS = [
  "tokens_cache_read",
  "cached_input_tokens",
  "known_fresh_input",
  "cost_tokens_cache_read",
];

// NULL marks a row that cannot prove its value. SUM would skip it and make the group look
// proven, so the group keeps the NULL.
const PROVEN_SUMS = ["unclassified_input_tokens"];

const COLUMNS = [
  "in_unified",
  "display_date",
  ...KEYS.map(([column]) => column),
  "first_timestamp",
  "timestamp",
  "label_rank_key",
  ...SUMS,
  ...CACHE_COUNTER_SUMS,
  ...PROVEN_SUMS,
];

// The raw readers revalidate tokens_cache_read as a SQLite INTEGER. Bound and
// restore its type at insertion, not before JavaScript binds the value again.
// The separate cached_input_tokens column keeps overflow for the evidence reader.
function rollupInsertValue(column: string): string {
  if (column !== "tokens_cache_read") return `@${column}`;
  return `CASE WHEN @tokens_cache_read <= ${Number.MAX_SAFE_INTEGER}
    THEN CAST(@tokens_cache_read AS INTEGER) END`;
}

let nextRollupId = 0;

export interface AnalyticsRollup extends UnifiedSourceResult {
  /**
   * The raw rows of the window, as queries that read usage_history directly see them:
   * no summaries, and rows older than the raw cutoff included.
   */
  rawSource: string;
  /** Grouped rows written. */
  rowCount: number;
  /** Drops the temporary table. Call it once the queries are done. */
  dispose(): void;
}

function groupRows(
  source: UnifiedSourceResult,
  timeZone: string | undefined
): Record<string, unknown>[] {
  const from = `FROM ${source.unifiedSource} AS _u`;
  return queryByDisplayDate<Record<string, unknown>>(
    getDbInstance(),
    from,
    source.unifiedParams,
    timeZone,
    (date) => `
      SELECT
        ${date} as display_date,
        ${KEYS.map(([column, expression]) => `${expression} as ${column}`).join(",\n        ")},
        MIN(first_timestamp) as first_timestamp,
        MAX(timestamp) as timestamp,
        MAX(CASE WHEN ${LEGACY_LABEL_ROW} THEN label_rank_key END) as label_rank_key,
        ${SUMS.map((column) => `SUM(${column}) as ${column}`).join(",\n        ")},
        ${CACHE_COUNTER_SUMS.map((column) => `SUM(CAST(${column} AS REAL)) as ${column}`).join(",\n        ")},
        ${PROVEN_SUMS.map((column) => `CASE WHEN COUNT(${column}) = COUNT(*) THEN SUM(CAST(${column} AS REAL)) END as ${column}`).join(",\n        ")}
      ${from}
      GROUP BY ${date}, ${KEYS.map(([, expression]) => expression).join(", ")}
    `
  );
}

/**
 * The window's rows as the rollup would give them, read straight from the sources: for
 * sql.js (#23647), where every save runs `Database.export()`, which closes and reopens
 * the database and so drops temp tables. A save is scheduled by any write, building the
 * rollup included. The queries give the same answer on event rows as on grouped rows.
 */
function directSources(options: BuildUnifiedSourceOptions): AnalyticsRollup {
  const unified = buildUnifiedSource(options);
  const older = buildRawRowsBeforeCutoff(options);
  const unifiedRaw = `SELECT * FROM ${unified.unifiedSource} WHERE is_aggregated = 0`;
  return {
    unifiedSource: unified.unifiedSource,
    // One params object serves both sources: the callers pass `unifiedParams` to each.
    unifiedParams: { ...unified.unifiedParams, ...older?.unifiedParams },
    rawSource: older
      ? `(${unifiedRaw} UNION ALL SELECT * FROM ${older.unifiedSource})`
      : `(${unifiedRaw})`,
    rowCount: 0,
    dispose: () => {},
  };
}

/**
 * Groups the window described by `options` once into a temporary table. Use
 * `unifiedSource` where a query took the unified source, and `rawSource` where it
 * read usage_history directly. Display dates are taken in `timeZone`, so pass the
 * same zone to the queries that read the rollup.
 */
export function materializeAnalyticsRollup(
  options: BuildUnifiedSourceOptions,
  timeZone?: string
): AnalyticsRollup {
  const db = getDbInstance();
  if (db.driver === "sql.js") return directSources(options);
  const unified = groupRows(buildUnifiedSource(options), timeZone);
  const beforeCutoff = buildRawRowsBeforeCutoff(options);
  const older = beforeCutoff ? groupRows(beforeCutoff, timeZone) : [];

  // Unique per compute, so a table left by a compute that never reached dispose cannot
  // collide with the next one.
  const name = `usage_analytics_rollup_${++nextRollupId}`;
  const table = `temp.${name}`;
  const dispose = () => db.exec(`DROP TABLE IF EXISTS ${table}`);
  db.exec(`CREATE TEMP TABLE ${name} (${COLUMNS.join(", ")})`);
  try {
    const insert = db.prepare(
      `INSERT INTO ${table} (${COLUMNS.join(", ")}) VALUES (${COLUMNS.map(rollupInsertValue).join(", ")})`
    );
    db.transaction(() => {
      for (const row of unified) insert.run({ ...row, in_unified: 1 });
      for (const row of older) insert.run({ ...row, in_unified: 0 });
    })();
  } catch (error) {
    // The caller gets no dispose when this throws, so drop the table here: otherwise it
    // stays on the shared connection after every failed compute.
    dispose();
    throw error;
  }

  const params: AnalyticsParams = {};
  return {
    unifiedSource: `(SELECT * FROM ${table} WHERE in_unified = 1)`,
    unifiedParams: params,
    rawSource: `(SELECT * FROM ${table} WHERE is_aggregated = 0)`,
    rowCount: unified.length + older.length,
    dispose,
  };
}

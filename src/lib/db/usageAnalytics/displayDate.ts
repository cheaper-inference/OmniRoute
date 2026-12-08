import { dateKeyInTimeZone } from "@/shared/utils/displayTimeZone";

import type { SqliteAdapter } from "../adapters/types";
import type { AnalyticsParams } from "./sources";

const SQL_FUNCTION = "usage_display_date";
const BUN_DATE_KEYS_TABLE = "temp.usage_display_date_keys";
const registered = new WeakSet<SqliteAdapter>();

function formatDate(instant: number | null, timeZone: string): string | null {
  if (instant === null) return null;
  return dateKeyInTimeZone(new Date(instant * 1000), timeZone);
}

function registerDisplayDate(db: SqliteAdapter) {
  if (registered.has(db)) return;
  if (db.driver === "sql.js") {
    const raw = db.raw as {
      create_function(name: string, callback: typeof formatDate): void;
    };
    raw.create_function(SQL_FUNCTION, formatDate);
  } else {
    const raw = db.raw as {
      function(
        name: string,
        options: { deterministic: boolean },
        callback: typeof formatDate
      ): void;
    };
    raw.function(SQL_FUNCTION, { deterministic: true }, formatDate);
  }
  registered.add(db);
}

function bunDateKeys(db: SqliteAdapter, from: string, params: AnalyticsParams, timeZone: string) {
  const timestamps = db
    .prepare<{ instant: number | null }>(`SELECT DISTINCT unixepoch(timestamp) AS instant ${from}`)
    .all(params);
  const dates: Record<number, string> = {};
  for (const { instant } of timestamps) {
    if (instant !== null) dates[instant] = dateKeyInTimeZone(new Date(instant * 1000), timeZone);
  }
  return JSON.stringify(dates);
}

/** Rollups retain their recorded UTC date because their per-event times have been discarded. */
export function queryByDisplayDate<Row>(
  db: SqliteAdapter,
  from: string,
  params: AnalyticsParams,
  timeZone: string | undefined,
  buildSql: (date: string) => string,
  hasRollups = true
): Row[] {
  if (!timeZone || timeZone === "UTC") {
    return db.prepare<Row>(buildSql("DATE(timestamp)")).all(params);
  }

  const isBun = db.driver === "bun:sqlite";
  const localDate = isBun
    ? `(SELECT date_key FROM ${BUN_DATE_KEYS_TABLE} WHERE instant = unixepoch(timestamp))`
    : `${SQL_FUNCTION}(unixepoch(timestamp), @usageTimeZone)`;
  const date = hasRollups
    ? `CASE WHEN is_aggregated = 1 THEN DATE(timestamp) ELSE ${localDate} END`
    : localDate;
  const sql = buildSql(date);

  if (!isBun) {
    registerDisplayDate(db);
    return db.prepare<Row>(sql).all({ ...params, usageTimeZone: timeZone });
  }

  // Bun cannot register scalar functions. Load the mapping once and let SQLite
  // resolve each event's date by primary key. Keep the table empty between queries.
  const dateKeys = bunDateKeys(db, from, params, timeZone);
  db.exec(`CREATE TEMP TABLE IF NOT EXISTS ${BUN_DATE_KEYS_TABLE} (
    instant INTEGER PRIMARY KEY, date_key TEXT NOT NULL
  )`);
  return db.transaction(() => {
    db.prepare(
      `INSERT INTO ${BUN_DATE_KEYS_TABLE} (instant, date_key) SELECT key, value FROM json_each(?)`
    ).run(dateKeys);
    const rows = db.prepare<Row>(sql).all(params);
    db.exec(`DELETE FROM ${BUN_DATE_KEYS_TABLE}`);
    return rows;
  })();
}

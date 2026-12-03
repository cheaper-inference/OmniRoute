import { dateKeyInTimeZone } from "@/shared/utils/displayTimeZone";

import type { SqliteAdapter } from "../adapters/types";
import type { AnalyticsParams } from "./sources";

const SQL_FUNCTION = "usage_display_date";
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
  // bun:sqlite doesn't expose SQLite scalar functions. Bind the date lookup for
  // the distinct UTC seconds in this query so SQLite can still aggregate.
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
export function displayDateQuery(
  db: SqliteAdapter,
  from: string,
  params: AnalyticsParams,
  timeZone: string | undefined,
  hasRollups = true
) {
  if (!timeZone || timeZone === "UTC") return { date: "DATE(timestamp)", params };

  const isBun = db.driver === "bun:sqlite";
  if (!isBun) registerDisplayDate(db);
  const localDate = isBun
    ? `json_extract(@usageDateKeys, '$."' || unixepoch(timestamp) || '"')`
    : `${SQL_FUNCTION}(unixepoch(timestamp), @usageTimeZone)`;
  const zoneParams = isBun
    ? { usageDateKeys: bunDateKeys(db, from, params, timeZone) }
    : { usageTimeZone: timeZone };

  return {
    date: hasRollups
      ? `CASE WHEN is_aggregated = 1 THEN DATE(timestamp) ELSE ${localDate} END`
      : localDate,
    params: { ...params, ...zoneParams },
  };
}

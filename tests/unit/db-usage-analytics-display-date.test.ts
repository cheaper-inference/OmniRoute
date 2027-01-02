import assert from "node:assert/strict";
import test from "node:test";

import Database from "better-sqlite3";

import { createBetterSqliteAdapter } from "../../src/lib/db/adapters/betterSqliteAdapter.ts";
import { createSqlJsAdapter } from "../../src/lib/db/adapters/sqljsAdapter.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { queryByDisplayDate } from "../../src/lib/db/usageAnalytics/displayDate.ts";

test.after(() => resetDbInstance());

for (const driver of ["better-sqlite3", "sql.js"]) {
  test(`${driver} converts raw timestamps per query and preserves archived UTC days`, async (t) => {
    const db =
      driver === "sql.js"
        ? await createSqlJsAdapter(":memory:")
        : createBetterSqliteAdapter(new Database(":memory:"));
    t.after(() => db.close());
    db.exec(`
      CREATE TABLE events (timestamp TEXT, is_aggregated INTEGER);
      INSERT INTO events VALUES
        ('2025-03-09', 1),
        ('2025-03-09T04:30:00Z', 0),
        ('2025-03-10T04:30:00Z', 0),
        ('invalid', 0);
    `);

    function days(zone: string, hasRollups = true) {
      const from = hasRollups
        ? "FROM events"
        : "FROM (SELECT rowid AS seq, timestamp FROM events WHERE is_aggregated = 0)";
      const order = hasRollups ? "rowid" : "seq";
      return queryByDisplayDate<{ day: string | null }>(
        db,
        from,
        {},
        zone,
        (date) => `SELECT ${date} AS day ${from} ORDER BY ${order}`,
        hasRollups
      ).map(({ day }) => day);
    }

    // At 04:30 UTC, New York is still on the previous day before the DST change.
    assert.deepEqual(days("America/New_York"), ["2025-03-09", "2025-03-08", "2025-03-10", null]);
    assert.deepEqual(days("Asia/Tokyo"), ["2025-03-09", "2025-03-09", "2025-03-10", null]);
    assert.deepEqual(days("UTC"), ["2025-03-09", "2025-03-09", "2025-03-10", null]);
    assert.deepEqual(days("America/New_York", false), ["2025-03-08", "2025-03-10", null]);
  });
}

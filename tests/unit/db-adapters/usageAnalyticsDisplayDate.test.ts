import assert from "node:assert/strict";
import { test } from "node:test";

import { createBunSqliteAdapter } from "../../../src/lib/db/adapters/bunSqliteAdapter";
import { setDbInstance } from "../../../src/lib/db/singleton";

const bunModules = process.versions.bun
  ? await import("../../_setup/isolateDataDir").then(() =>
      Promise.all([
        import("bun:sqlite"),
        import("../../../src/lib/db/core"),
        import("../../../src/lib/db/usageAnalytics"),
      ])
    )
  : null;

test("Bun daily analytics uses indexed date lookups and retains archived UTC dates", (t) => {
  if (!bunModules) {
    t.skip("bun:sqlite is only available under Bun");
    return;
  }
  const [{ Database }, { resetDbInstance }, { getDailyUsage }] = bunModules;
  const db = createBunSqliteAdapter(new Database(":memory:"), ":memory:");
  setDbInstance(db);
  t.after(() => {
    setDbInstance(null);
    db.close();
    resetDbInstance();
  });
  db.exec(`
    CREATE TABLE events (
      timestamp TEXT, requests INTEGER, tokens_input INTEGER, tokens_output INTEGER, tokens_total INTEGER,
      is_aggregated INTEGER
    );
    INSERT INTO events VALUES
      ('2020-01-10', 2, 20, 10, 30, 1),
      ('2025-03-09T04:30:00.000Z', 1, 10, 5, 15, 0),
      ('2025-03-09T04:30:00.500Z', 1, 10, 5, 15, 0),
      ('2025-03-09T07:30:00.000Z', 1, 10, 5, 15, 0);
  `);

  const plan: string[] = [];
  const prepare = db.prepare.bind(db);
  db.prepare = <Row>(sql: string) => {
    const statement = prepare<Row>(sql);
    return {
      ...statement,
      all(...params: unknown[]) {
        if (sql.includes("GROUP BY")) {
          const details = prepare<{ detail: string }>(`EXPLAIN QUERY PLAN ${sql}`).all(...params);
          plan.push(...details.map(({ detail }) => detail));
        }
        return statement.all(...params);
      },
    };
  };

  const daily = getDailyUsage("events", {}, "America/New_York");
  assert.deepEqual(
    daily.map(({ date, requests }) => [date, requests]),
    [
      ["2020-01-10", 2],
      ["2025-03-08", 2],
      ["2025-03-09", 1],
    ]
  );
  // The query plan catches a per-event scan of the date mapping without timing assertions.
  assert.match(plan.join("\n"), /SEARCH .* USING INTEGER PRIMARY KEY/);

  const utc = getDailyUsage("events", {}, "UTC");
  assert.deepEqual(
    utc.map(({ date, requests }) => [date, requests]),
    [
      ["2020-01-10", 2],
      ["2025-03-09", 3],
    ]
  );
});

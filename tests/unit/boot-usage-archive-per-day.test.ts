/**
 * The boot retention pass (cleanupExpiredLogs) must archive and delete the expired
 * usage_history backlog one UTC day at a time, like the scheduled pass does.
 *
 * It used to roll up the whole backlog in one rollupUsageHistoryBeforeDate call: one
 * group read for every expired day, nothing saved until the end, and one failure
 * discarded all of it. These tests check the per-day structure through the public
 * entry point only (group reads, DELETE statements, summaries, the audit event); they
 * say nothing about heap use.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-boot-usage-days-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "boot-usage-archive-per-day-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_RETENTION_DAYS = "10";

const core = await import("../../src/lib/db/core.ts");
const compliance = await import("../../src/lib/compliance/index.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");
const teams = await import("../../src/lib/db/teams.ts");
const { rollupUsageHistoryBeforeDate } = await import("../../src/lib/usage/aggregateHistory.ts");
const { getUsagePurgeMark, recordUsagePurgedBefore } =
  await import("../../src/lib/usage/usagePurgedBefore.ts");

type Db = ReturnType<typeof core.getDbInstance>;

const DAY_MS = 86_400_000;
const RETENTION_DAYS = 5;
const GROUP_QUERY = "GROUP BY LOWER(provider), LOWER(model), DATE(timestamp)";
const GROUP_PAGE = "FROM temp.usage_rollup_groups_";
const DELETE_USAGE = "DELETE FROM usage_history WHERE timestamp < ?";

/** UTC date (YYYY-MM-DD) `n` days before now. */
function daysAgo(n: number): string {
  return new Date(Date.now() - n * DAY_MS).toISOString().slice(0, 10);
}

function nextDay(day: string): string {
  return new Date(Date.parse(`${day}T00:00:00Z`) + DAY_MS).toISOString().slice(0, 10);
}

/** First day boot keeps; every day before it is expired. */
function bootCutoffDay(): string {
  return daysAgo(RETENTION_DAYS);
}

function resetDb() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  compliance.initAuditLog();
  updateDatabaseSettings({ retention: { usageHistory: RETENTION_DAYS } });
}

test.beforeEach(() => {
  resetDb();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** `shapes` distinct token shapes on `day`, `perShape` requests each. */
function seedDay(db: Db, day: string, shapes: number, perShape = 2): number {
  const insert = db.prepare(
    `INSERT INTO usage_history (provider, model, tokens_input, tokens_output, timestamp)
     VALUES ('openai', 'm', ?, 1, ?)`
  );
  for (let shape = 1; shape <= shapes; shape++) {
    for (let n = 0; n < perShape; n++) insert.run(shape, `${day}T12:00:00.000Z`);
  }
  return shapes * perShape;
}

/** Input tokens summed over one day seeded by seedDay. */
function seededInput(shapes: number, perShape = 2): number {
  return ((shapes * (shapes + 1)) / 2) * perShape;
}

function rawCount(db: Db, day?: string): number {
  const row = day
    ? db.prepare("SELECT COUNT(*) AS n FROM usage_history WHERE DATE(timestamp) = ?").get(day)
    : db.prepare("SELECT COUNT(*) AS n FROM usage_history").get();
  return (row as { n: number }).n;
}

function summaryByDay(db: Db): Array<[string, number, number]> {
  const rows = db
    .prepare(
      `SELECT date, SUM(total_requests) AS requests, SUM(total_input_tokens) AS input
       FROM daily_usage_summary GROUP BY date ORDER BY date`
    )
    .all() as Array<{ date: string; requests: number; input: number }>;
  return rows.map((row) => [row.date, row.requests, row.input]);
}

function expectedSummary(
  days: string[],
  shapes: number,
  perShape = 2
): Array<[string, number, number]> {
  return days.map((day) => [day, shapes * perShape, seededInput(shapes, perShape)]);
}

type PurgeSpy = {
  /** Row counts returned by each rollup group read, in call order. */
  groupReads: number[];
  /** Each usage_history DELETE that completed: its day bound and rows removed. */
  deletes: Array<{ before: string; changes: number }>;
  restore: () => void;
};

function spyOnUsagePurge(db: Db, onGroupRead?: (read: number) => void): PurgeSpy {
  const original = db.prepare.bind(db);
  const spy: PurgeSpy = {
    groupReads: [],
    deletes: [],
    restore: () => {
      db.prepare = original;
    },
  };
  db.prepare = ((sql: string) => {
    const stmt = original(sql);
    if (sql.includes(GROUP_QUERY) || sql.includes(GROUP_PAGE)) {
      return {
        ...stmt,
        all: (...params: unknown[]) => {
          const rows = stmt.all(...params);
          spy.groupReads.push(rows.length);
          onGroupRead?.(spy.groupReads.length);
          return rows;
        },
      };
    }
    if (sql.trim() === DELETE_USAGE) {
      return {
        ...stmt,
        run: (...params: unknown[]) => {
          const result = stmt.run(...params);
          spy.deletes.push({ before: String(params[0]), changes: Number(result.changes) });
          return result;
        },
      };
    }
    return stmt;
  }) as typeof db.prepare;
  return spy;
}

function cleanupAudit(): { status: string | undefined; details: Record<string, unknown> } {
  const entry = compliance.getAuditLog().find((row) => row.action === "compliance.cleanup");
  assert.ok(entry, "the boot cleanup is audited");
  return { status: entry.status, details: entry.details as Record<string, unknown> };
}

test("boot reads one day of token-shape groups per pass and deletes one day per statement", async () => {
  const db = core.getDbInstance();
  const SHAPES = 25;
  const days = [daysAgo(8), daysAgo(7), daysAgo(6)];
  let seeded = 0;
  for (const day of days) seeded += seedDay(db, day, SHAPES);

  const spy = spyOnUsagePurge(db);
  let result;
  try {
    result = await compliance.cleanupExpiredLogs();
  } finally {
    spy.restore();
  }

  assert.ok(
    Math.max(...spy.groupReads) <= SHAPES,
    `a group read returned ${Math.max(...spy.groupReads)} groups, wanted at most one day (${SHAPES}); reads: ${spy.groupReads}`
  );
  assert.ok(
    spy.groupReads.length >= days.length,
    `one group read per day, got ${spy.groupReads.length}: ${spy.groupReads}`
  );
  assert.deepEqual(
    spy.deletes.map((d) => d.before),
    days.map(nextDay),
    "one DELETE per whole day, oldest first"
  );
  assert.ok(spy.deletes.every((d) => d.changes === SHAPES * 2));
  assert.equal(result.deletedUsage, seeded);
  assert.equal(rawCount(db), 0);
  assert.deepEqual(summaryByDay(db), expectedSummary(days, SHAPES));
  assert.equal(cleanupAudit().status, "success");
});

test("an interrupted boot keeps the days it finished, audits partial, and resumes cleanly", async () => {
  const db = core.getDbInstance();
  const SHAPES = 5;
  const days = [daysAgo(10), daysAgo(9), daysAgo(8), daysAgo(7), daysAgo(6)];
  const perDay = SHAPES * 2;
  for (const day of days) seedDay(db, day, SHAPES);

  // The summary insert for the third day aborts, as a full disk or a lock would.
  db.exec(
    `CREATE TEMP TRIGGER fail_day_three BEFORE INSERT ON daily_usage_summary
     WHEN NEW.date = '${days[2]}'
     BEGIN SELECT RAISE(ABORT, 'injected rollup failure'); END`
  );
  try {
    const first = await compliance.cleanupExpiredLogs();

    assert.deepEqual(
      summaryByDay(db),
      expectedSummary(days.slice(0, 2), SHAPES),
      "days before the failing day are summarised"
    );
    assert.equal(rawCount(db, days[0]) + rawCount(db, days[1]), 0, "and deleted");
    assert.deepEqual(
      days.slice(2).map((day) => rawCount(db, day)),
      [perDay, perDay, perDay],
      "the failing day and the days after it are kept"
    );
    assert.equal(first.deletedUsage, perDay * 2, "deletedUsage counts the days actually deleted");
    const audit = cleanupAudit();
    assert.equal(audit.status, "partial");
    assert.equal(audit.details.usageRollupFailed, true);
    assert.equal(audit.details.deletedUsage, perDay * 2);
  } finally {
    db.exec("DROP TRIGGER IF EXISTS temp.fail_day_three");
  }

  const second = await compliance.cleanupExpiredLogs();

  assert.equal(second.deletedUsage, perDay * 3);
  assert.equal(rawCount(db), 0);
  assert.deepEqual(
    summaryByDay(db),
    expectedSummary(days, SHAPES),
    "every day is summarised exactly once"
  );
  assert.equal(cleanupAudit().status, "success");
});

test("a failed delete stops the pass; the audit reports the days actually deleted", async () => {
  const db = core.getDbInstance();
  const SHAPES = 5;
  const days = [daysAgo(10), daysAgo(9), daysAgo(8), daysAgo(7), daysAgo(6)];
  const perDay = SHAPES * 2;
  for (const day of days) seedDay(db, day, SHAPES);

  db.exec(
    `CREATE TEMP TRIGGER fail_day_three_delete BEFORE DELETE ON usage_history
     WHEN OLD.timestamp LIKE '${days[2]}%'
     BEGIN SELECT RAISE(ABORT, 'injected delete failure'); END`
  );
  const spy = spyOnUsagePurge(db);
  try {
    const first = await compliance.cleanupExpiredLogs();

    // Structure: base already stops at the failing day and keeps the mark behind it.
    assert.deepEqual(
      spy.deletes.map((d) => d.before),
      [nextDay(days[0]), nextDay(days[1])],
      "only the days before the failing one were deleted"
    );
    assert.equal(rawCount(db, days[0]) + rawCount(db, days[1]), 0);
    assert.deepEqual(
      days.slice(2).map((day) => rawCount(db, day)),
      [perDay, perDay, perDay],
      "the failing day and the days after it are kept"
    );
    assert.equal(getUsagePurgeMark().day, days[2], "the purge mark does not pass the failing day");

    // Behaviour change: the audit and the result describe the partial run.
    assert.equal(first.deletedUsage, perDay * 2, "deletedUsage counts the days actually deleted");
    const audit = cleanupAudit();
    assert.equal(audit.status, "partial");
    assert.equal(audit.details.usageRollupFailed, true);
    assert.equal(audit.details.deletedUsage, perDay * 2);
  } finally {
    spy.restore();
    db.exec("DROP TRIGGER IF EXISTS temp.fail_day_three_delete");
  }

  const second = await compliance.cleanupExpiredLogs();

  assert.equal(second.deletedUsage, perDay * 3);
  assert.equal(rawCount(db), 0);
  assert.deepEqual(summaryByDay(db), expectedSummary(days, SHAPES));
});

test("a restart after a rollup that was not followed by the delete does not double count", async () => {
  const db = core.getDbInstance();
  const SHAPES = 6;
  const days = [daysAgo(8), daysAgo(7), daysAgo(6)];
  let seeded = 0;
  for (const day of days) seeded += seedDay(db, day, SHAPES);

  // A boot that died after the rollup and before the delete.
  const rolled = await rollupUsageHistoryBeforeDate(bootCutoffDay());
  assert.equal(rolled.errors, 0);
  assert.deepEqual(summaryByDay(db), expectedSummary(days, SHAPES));
  assert.equal(rawCount(db), seeded);

  const result = await compliance.cleanupExpiredLogs();

  assert.equal(result.deletedUsage, seeded);
  assert.equal(rawCount(db), 0);
  assert.deepEqual(
    summaryByDay(db),
    expectedSummary(days, SHAPES),
    "each day replaced its summary instead of adding to it"
  );
});

type SummaryRow = Record<string, unknown>;

/** Mixed shapes over three expired days: unnamed, stored-cost, cached, failed and team rows. */
function seedMixed(db: Db, teamId: string) {
  const insert = db.prepare(
    `INSERT INTO usage_history (
       provider, model, api_key_id, api_key_name, tokens_input, tokens_output, tokens_cache_read,
       tokens_cache_creation, tokens_reasoning, service_tier, success, provider_cost_usd,
       billing_team_id, timestamp
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const providers: Array<[string | null, string | null]> = [
    ["openai", "gpt-4o"],
    ["OpenAI", "GPT-4o"],
    ["anthropic", "claude-sonnet-4-5"],
    [null, "gpt-4o"],
    ["openai", null],
    ["", ""],
    [null, null],
  ];
  const days = [daysAgo(9), daysAgo(8), daysAgo(7)];
  days.forEach((day, d) => {
    for (let i = 0; i < 40; i++) {
      const [provider, model] = providers[(i + d) % providers.length];
      insert.run(
        provider,
        model,
        i % 3 === 0 ? "key-a" : i % 3 === 1 ? "key-b" : null,
        i % 3 === 0 ? "Key A" : null,
        100 + (i % 11) * 7,
        10 + (i % 5),
        i % 4 === 0 ? null : (i % 6) * 3,
        i % 7 === 0 ? 5 : 0,
        i % 9 === 0 ? 2 : 0,
        i % 8 === 0 ? "priority" : "standard",
        i % 5 === 0 ? 0 : 1,
        i % 6 === 0 ? 0.0001 * (i + 1) : null,
        i % 2 === 0 ? teamId : null,
        `${day}T${String(8 + (i % 10)).padStart(2, "0")}:00:00.000Z`
      );
    }
  });
}

function snapshotSummaries(db: Db, teamId: string) {
  const usage = db
    .prepare(
      `SELECT provider, model, date, total_requests, total_input_tokens, total_output_tokens,
         total_cache_read_tokens, total_cost, estimated_requests, unknown_evidence_requests,
         cached_input_unknown_requests
       FROM daily_usage_summary ORDER BY provider, model, date`
    )
    .all() as SummaryRow[];
  const team = (
    db
      .prepare(
        "SELECT * FROM daily_team_usage_summary ORDER BY api_key_id, provider, model, service_tier, date"
      )
      .all() as SummaryRow[]
  ).map((row) => ({
    ...row,
    team_id: row.team_id === teamId ? "team" : row.team_id,
    token_shapes_json: JSON.parse(String(row.token_shapes_json)),
    successful_token_shapes_json: JSON.parse(String(row.successful_token_shapes_json)),
  }));
  return { usage, team };
}

function withoutCost(rows: SummaryRow[]): SummaryRow[] {
  return rows.map((row) =>
    Object.fromEntries(Object.entries(row).filter(([k]) => k !== "total_cost"))
  );
}

test("boot totals equal a single-shot rollup of the same data", async () => {
  // Boot, per day.
  let db = core.getDbInstance();
  let team = teams.createTeam({ name: "Boot totals" });
  seedMixed(db, team.id);
  const seeded = rawCount(db);
  const booted = await compliance.cleanupExpiredLogs();
  assert.equal(booted.deletedUsage, seeded);
  const viaBoot = snapshotSummaries(db, team.id);

  // The same rows through one rollup call, on a fresh database.
  resetDb();
  db = core.getDbInstance();
  team = teams.createTeam({ name: "Boot totals" });
  seedMixed(db, team.id);
  const single = await rollupUsageHistoryBeforeDate(bootCutoffDay());
  assert.equal(single.errors, 0);
  const viaSingle = snapshotSummaries(db, team.id);

  assert.ok(viaBoot.usage.length > 6, "the fixture produces several summary rows");
  assert.ok(viaBoot.team.length > 3, "and several team rows");
  assert.deepEqual(
    withoutCost(viaBoot.usage),
    withoutCost(viaSingle.usage),
    "counts match exactly"
  );
  assert.equal(viaBoot.usage.length, viaSingle.usage.length);
  viaBoot.usage.forEach((row, i) => {
    const expected = Number(viaSingle.usage[i].total_cost);
    assert.ok(
      Math.abs(Number(row.total_cost) - expected) <= 1e-9,
      `total_cost for ${String(row.provider)}/${String(row.model)}/${String(row.date)}: ${String(row.total_cost)} vs ${expected}`
    );
  });
  assert.deepEqual(viaBoot.team, viaSingle.team, "the team summary matches");
});

test("a late row for a purged day is counted once when the next boot has a multi-day backlog", async () => {
  const db = core.getDbInstance();
  const SHAPES = 4;
  const purged = [daysAgo(12), daysAgo(11)];
  for (const day of purged) seedDay(db, day, SHAPES);
  const first = await compliance.cleanupExpiredLogs();
  assert.equal(first.deletedUsage, SHAPES * 2 * 2);
  assert.equal(rawCount(db), 0);

  // A delayed write for a purged day, plus three newly expired days.
  const backlog = [daysAgo(9), daysAgo(8), daysAgo(7)];
  db.prepare(
    `INSERT INTO usage_history (provider, model, tokens_input, tokens_output, timestamp)
     VALUES ('openai', 'm', 1000, 1, ?)`
  ).run(`${purged[0]}T20:00:00.000Z`);
  for (const day of backlog) seedDay(db, day, SHAPES);

  const second = await compliance.cleanupExpiredLogs();

  assert.equal(second.deletedUsage, 1 + backlog.length * SHAPES * 2);
  assert.equal(rawCount(db), 0);
  const summary = new Map(
    summaryByDay(db).map(([day, requests, input]) => [day, { requests, input }])
  );
  assert.deepEqual(
    summary.get(purged[0]),
    { requests: SHAPES * 2 + 1, input: seededInput(SHAPES) + 1000 },
    "the late row was added to its day once"
  );
  assert.deepEqual(summary.get(purged[1]), { requests: SHAPES * 2, input: seededInput(SHAPES) });
  for (const day of backlog) {
    assert.deepEqual(
      summary.get(day),
      { requests: SHAPES * 2, input: seededInput(SHAPES) },
      `${day} is counted exactly once`
    );
  }
});

test("a row between a raised cutoff and the purge mark is counted once, not lost", async () => {
  const db = core.getDbInstance();
  const SHAPES = 4;
  // An old day is purged, and a purge has reached the 5-day cutoff (a scheduled pass, or a
  // boot before retention was raised), so the purge mark sits on that cutoff.
  const purged = daysAgo(12);
  seedDay(db, purged, SHAPES);
  await compliance.cleanupExpiredLogs();
  recordUsagePurgedBefore(bootCutoffDay());
  assert.equal(getUsagePurgeMark().day, bootCutoffDay());

  // A row for a day before that mark, but inside a longer retention window.
  const between = daysAgo(7);
  db.prepare(
    `INSERT INTO usage_history (provider, model, tokens_input, tokens_output, timestamp)
     VALUES ('openai', 'm', 500, 1, ?)`
  ).run(`${between}T09:00:00.000Z`);

  // Retention is raised to 8 days: the mark is later than that cutoff and nothing is expired.
  updateDatabaseSettings({ retention: { usageHistory: 8 } });
  try {
    const raised = await compliance.cleanupExpiredLogs();
    assert.equal(raised.deletedUsage, 0);
    assert.equal(rawCount(db, between), 1, "the row is inside the longer window and stays");
    assert.deepEqual(
      summaryByDay(db).find(([day]) => day === between),
      [between, 1, 500],
      "the late row is counted on this boot, although nothing is expired"
    );
  } finally {
    updateDatabaseSettings({ retention: { usageHistory: RETENTION_DAYS } });
  }

  // Back at 5 days the row is expired and goes through the boot rollup.
  const back = await compliance.cleanupExpiredLogs();

  assert.equal(back.deletedUsage, 1);
  assert.equal(rawCount(db), 0);
  const summary = new Map(
    summaryByDay(db).map(([day, requests, input]) => [day, { requests, input }])
  );
  assert.deepEqual(summary.get(between), { requests: 1, input: 500 }, "counted once");
  assert.deepEqual(
    summary.get(purged),
    { requests: SHAPES * 2, input: seededInput(SHAPES) },
    "the earlier purged day is unchanged"
  );
});

test("a late row inside the retention window is counted once when boot has nothing expired", async () => {
  const db = core.getDbInstance();
  const SHAPES = 4;
  // An old day is purged, then a purge reaches a day later than boot's cutoff.
  const purged = daysAgo(12);
  seedDay(db, purged, SHAPES);
  await compliance.cleanupExpiredLogs();
  recordUsagePurgedBefore(daysAgo(3));
  const mark = getUsagePurgeMark();
  assert.equal(mark.day, daysAgo(3));
  assert.ok(mark.day > bootCutoffDay());

  // A delayed write for a day between boot's cutoff and the mark: not expired for boot.
  const late = daysAgo(4);
  assert.ok(late > bootCutoffDay() && late < mark.day);
  db.prepare(
    `INSERT INTO usage_history (provider, model, tokens_input, tokens_output, timestamp)
     VALUES ('openai', 'm', 700, 1, ?)`
  ).run(`${late}T09:00:00.000Z`);

  const first = await compliance.cleanupExpiredLogs();

  assert.equal(first.deletedUsage, 0, "nothing is expired, so nothing is deleted");
  assert.equal(rawCount(db, late), 1, "the raw row stays");
  assert.deepEqual(
    summaryByDay(db).find(([day]) => day === late),
    [late, 1, 700],
    "the late row is counted on this boot"
  );
  assert.equal(getUsagePurgeMark().day, mark.day, "no purge mark is recorded for the day");
  assert.ok(getUsagePurgeMark().id > mark.id, "the counted-through id moved past the late row");
  assert.equal(cleanupAudit().status, "success");

  const second = await compliance.cleanupExpiredLogs();

  assert.equal(second.deletedUsage, 0);
  assert.deepEqual(
    summaryByDay(db).find(([day]) => day === late),
    [late, 1, 700],
    "a second boot does not count it again"
  );
  assert.equal(rawCount(db, late), 1);
});

test("rows on the cutoff day and after it survive boot", async () => {
  const db = core.getDbInstance();
  const SHAPES = 3;
  const expired = daysAgo(8);
  const expiredRows = seedDay(db, expired, SHAPES);
  const kept = [bootCutoffDay(), daysAgo(RETENTION_DAYS - 2), daysAgo(0)];
  for (const day of kept) seedDay(db, day, SHAPES);

  const result = await compliance.cleanupExpiredLogs();

  assert.equal(result.deletedUsage, expiredRows);
  assert.equal(rawCount(db, expired), 0);
  for (const day of kept) assert.equal(rawCount(db, day), SHAPES * 2, `${day} is kept`);
  assert.deepEqual(
    summaryByDay(db),
    expectedSummary([expired], SHAPES),
    "only the expired day is summarised"
  );
  assert.equal(cleanupAudit().status, "success");
});

test("an empty backlog does no rollup, writes no purge mark and audits success", async () => {
  const db = core.getDbInstance();
  const SHAPES = 3;
  const kept = [bootCutoffDay(), daysAgo(1)];
  for (const day of kept) seedDay(db, day, SHAPES);
  const markBefore = getUsagePurgeMark();

  const spy = spyOnUsagePurge(db);
  let result;
  try {
    result = await compliance.cleanupExpiredLogs();
  } finally {
    spy.restore();
  }

  assert.equal(result.deletedUsage, 0);
  assert.deepEqual(spy.groupReads, [], "nothing is expired, so no rollup runs");
  assert.deepEqual(spy.deletes, []);
  assert.deepEqual(getUsagePurgeMark(), markBefore, "the purge mark is not written");
  assert.equal(rawCount(db), SHAPES * 2 * kept.length);
  assert.equal(cleanupAudit().status, "success");
  assert.equal(cleanupAudit().details.usageRollupFailed, false);
});

test("boot transfers one UTC day of high-cardinality shapes in bounded pages", async () => {
  const db = core.getDbInstance();
  const SHAPES = 1201;
  const day = daysAgo(8);
  const seeded = seedDay(db, day, SHAPES);

  const spy = spyOnUsagePurge(db);
  let result;
  try {
    result = await compliance.cleanupExpiredLogs();
  } finally {
    spy.restore();
  }

  assert.deepEqual(spy.groupReads, [500, 500, 201], "each read transfers at most 500 groups");
  assert.equal(result.deletedUsage, seeded);
  assert.deepEqual(summaryByDay(db), expectedSummary([day], SHAPES));
});

function usageGroupSnapshots(db: Db) {
  return db
    .prepare("SELECT name FROM sqlite_temp_master WHERE name GLOB 'usage_rollup_groups_*'")
    .all();
}

test("usage rollup prices a fixed group snapshot even when a writer runs between pages", async () => {
  const db = core.getDbInstance();
  const day = daysAgo(8);
  const shapes = 601;
  db.transaction(() => seedDay(db, day, shapes, 1))();
  const before = nextDay(day);
  const mark = getUsagePurgeMark();
  let inserted = false;
  const spy = spyOnUsagePurge(db, (read) => {
    if (read !== 1) return;
    setImmediate(() => {
      db.prepare(
        `INSERT INTO usage_history (provider, model, tokens_input, tokens_output, timestamp)
         VALUES ('openai', 'm', 9000, 1, ?)`
      ).run(`${day}T12:00:00.000Z`);
      inserted = true;
    });
  });

  let result;
  try {
    result = await rollupUsageHistoryBeforeDate(before);
  } finally {
    spy.restore();
  }
  assert.equal(inserted, true, "the writer ran before the paged rollup finished");
  assert.equal(result.errors, 0);
  assert.equal(result.processed, shapes);
  assert.deepEqual(spy.groupReads, [500, 101]);
  assert.deepEqual(summaryByDay(db), expectedSummary([day], shapes, 1));
  assert.equal(rawCount(db, day), shapes + 1, "the rollup itself never deletes raw rows");
  assert.deepEqual(getUsagePurgeMark(), mark);
  assert.deepEqual(usageGroupSnapshots(db), []);

  const retry = await rollupUsageHistoryBeforeDate(before);
  assert.equal(retry.errors, 0);
  assert.deepEqual(summaryByDay(db), [[day, shapes + 1, seededInput(shapes, 1) + 9000]]);
});

test("a failed page publishes nothing and drops its snapshot before the next boot", async () => {
  const db = core.getDbInstance();
  const day = daysAgo(8);
  const shapes = 601;
  const seeded = db.transaction(() => seedDay(db, day, shapes, 1))();
  const mark = getUsagePurgeMark();
  const spy = spyOnUsagePurge(db, (read) => {
    if (read === 2) throw new Error("injected group read failure");
  });

  let result;
  try {
    result = await compliance.cleanupExpiredLogs();
  } finally {
    spy.restore();
  }
  assert.deepEqual(spy.groupReads, [500, 101]);
  assert.equal(result.deletedUsage, 0);
  assert.deepEqual(summaryByDay(db), []);
  assert.deepEqual(getUsagePurgeMark(), mark);
  assert.equal(rawCount(db, day), seeded);
  assert.deepEqual(usageGroupSnapshots(db), []);

  const retry = await compliance.cleanupExpiredLogs();
  assert.equal(retry.deletedUsage, seeded);
  assert.equal(rawCount(db, day), 0);
  assert.deepEqual(summaryByDay(db), expectedSummary([day], shapes, 1));
  assert.deepEqual(usageGroupSnapshots(db), []);
});

test("sql.js retains the existing rollup without staging groups in TEMP", async () => {
  const smoke = process.env.OMNIROUTE_PACK_BOOT_SMOKE;
  const force = process.env.OMNIROUTE_PACK_BOOT_FORCE_SQLJS;
  process.env.OMNIROUTE_PACK_BOOT_SMOKE = "1";
  process.env.OMNIROUTE_PACK_BOOT_FORCE_SQLJS = "1";
  core.resetDbInstance();
  try {
    await core.ensureDbInitialized();
    const db = core.getDbInstance();
    assert.equal(db.driver, "sql.js");
    const day = daysAgo(8);
    const shapes = 601;
    const seeded = db.transaction(() => seedDay(db, day, shapes, 1))();
    const spy = spyOnUsagePurge(db);
    let result;
    try {
      result = await compliance.cleanupExpiredLogs();
    } finally {
      spy.restore();
    }
    assert.deepEqual(spy.groupReads, [shapes], "the fallback does not stage a native snapshot");
    assert.equal(result.deletedUsage, seeded);
    assert.deepEqual(summaryByDay(db), expectedSummary([day], shapes, 1));
    assert.deepEqual(usageGroupSnapshots(db), []);
  } finally {
    core.resetDbInstance();
    if (smoke === undefined) delete process.env.OMNIROUTE_PACK_BOOT_SMOKE;
    else process.env.OMNIROUTE_PACK_BOOT_SMOKE = smoke;
    if (force === undefined) delete process.env.OMNIROUTE_PACK_BOOT_FORCE_SQLJS;
    else process.env.OMNIROUTE_PACK_BOOT_FORCE_SQLJS = force;
  }
});

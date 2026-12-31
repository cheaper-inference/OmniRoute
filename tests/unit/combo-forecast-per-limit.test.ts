/**
 * The quota forecast of a combo target must follow each limit by itself. It took the first and
 * the last reading of an account whatever limit they belonged to, so a weekly limit about to run
 * out was hidden by a session limit read after it.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-forecast-limits-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const { RETIRED_QUOTA_WINDOW_RAW_DATA } = await import("../../src/lib/db/quotaSnapshots.ts");
const { buildComboForecastResponse } = await import("../../src/lib/usage/comboForecast.ts");

const HOUR = 60 * 60 * 1000;
const NOW = Date.parse("2026-12-31T12:00:00.000Z");
const at = (hours: number) => new Date(NOW + hours * HOUR).toISOString();

type Reading = {
  hours: number;
  remaining: number;
  resetsIn?: number;
  account?: string;
  exhausted?: boolean;
  raw?: string;
};

type TargetOptions = { provider?: string; model?: string; allowed?: string[] };

const session = (reading: Reading) => ({ ...reading, window: "session (5h)" });
const weekly = (reading: Reading) => ({ ...reading, window: "weekly (7d)" });
const named = (window: string, reading: Reading) => ({ ...reading, window });

/** The forecast of a combo with one target per account, over the last 24 hours. */
async function forecastCombo(
  readings: ReturnType<typeof session>[],
  accounts: (string | null)[] = ["acc-1"],
  { provider = "claude", model = "claude-sonnet-5", allowed }: TargetOptions = {}
) {
  const db = core.getDbInstance();
  db.prepare("DELETE FROM quota_snapshots").run();
  const insert = db.prepare(
    `INSERT INTO quota_snapshots (provider, connection_id, window_key, remaining_percentage,
       is_exhausted, next_reset_at, window_duration_ms, raw_data, created_at)
     VALUES (?, ?, ?, ?, ?, ?, NULL, ?, ?)`
  );
  for (const reading of readings) {
    insert.run(
      provider,
      reading.account ?? "acc-1",
      reading.window,
      reading.remaining,
      reading.exhausted ? 1 : 0,
      reading.resetsIn === undefined ? null : at(reading.resetsIn),
      reading.raw ?? null,
      at(reading.hours)
    );
  }
  const combo = await combosDb.createCombo({
    name: `limits-${Math.random().toString(36).slice(2)}`,
    strategy: "priority",
    models: accounts.map((account) => ({
      kind: "model",
      providerId: provider,
      model: `${provider}/${model}`,
      ...(account ? { connectionId: account } : {}),
      ...(allowed ? { allowedConnectionIds: allowed } : {}),
    })),
  });
  const response = await buildComboForecastResponse({
    range: "24h",
    horizon: "7d",
    comboId: String(combo.id),
    now: NOW,
  });
  return response.combos[0];
}

/** The forecast of the only target. */
async function forecast(
  readings: ReturnType<typeof session>[],
  { account = "acc-1", ...target }: TargetOptions & { account?: string | null } = {}
) {
  const { quotaRisk, targets } = await forecastCombo(readings, [account], target);
  assert.equal(quotaRisk.level, targets[0].quota.risk);
  return targets[0].quota;
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
});

const WEEKLY_RUNS_OUT = {
  scope: "connection",
  remainingPct: 25,
  depletionPctPerDay: 20,
  projectedRemainingPct: 0,
  timeToExhaustDays: 1.3,
  risk: "critical",
};

test("a session limit read last does not hide a weekly limit that runs out", async () => {
  const quota = await forecast([
    weekly({ hours: -23, remaining: 45, resetsIn: 96 }),
    weekly({ hours: -2, remaining: 25, resetsIn: 96 }),
    session({ hours: -1, remaining: 80, resetsIn: 3 }),
  ]);
  assert.deepEqual(quota, WEEKLY_RUNS_OUT);
});

test("a session limit read first does not add to the weekly use", async () => {
  const quota = await forecast([
    session({ hours: -23.5, remaining: 95, resetsIn: -20 }),
    weekly({ hours: -23, remaining: 45, resetsIn: 96 }),
    session({ hours: -22, remaining: 90, resetsIn: 3 }),
    weekly({ hours: -2, remaining: 25, resetsIn: 96 }),
  ]);
  assert.deepEqual(quota, WEEKLY_RUNS_OUT);
});

test("readings of two accounts are not subtracted from each other", async () => {
  const quota = await forecast(
    [
      weekly({ hours: -23, remaining: 90, account: "acc-1" }),
      weekly({ hours: -1, remaining: 60, account: "acc-2" }),
    ],
    { account: null }
  );
  assert.equal(quota.scope, "provider");
  assert.equal(quota.depletionPctPerDay, 0);
  assert.equal(quota.remainingPct, 90);
  assert.equal(quota.risk, "low");
});

/** acc-1 is used up. acc-2 has 90% left in its session limit and 70% in its weekly one. */
const ONE_USED_UP = [
  weekly({ hours: -3, remaining: 0, exhausted: true, resetsIn: 96 }),
  weekly({ hours: -2, remaining: 70, resetsIn: 96, account: "acc-2" }),
  session({ hours: -1, remaining: 90, resetsIn: 3, account: "acc-2" }),
];

test("with no pinned account, the account with the most left is shown by its tightest limit", async () => {
  const quota = await forecast(ONE_USED_UP, { account: null });
  assert.equal(quota.remainingPct, 70);
  assert.equal(quota.risk, "low");
  assert.equal((await forecast(ONE_USED_UP)).risk, "critical");
});

test("an account without a current reading does not take the place of one that has it", async () => {
  const quota = await forecast(
    [
      weekly({ hours: -5, remaining: 0, resetsIn: -1, exhausted: true }),
      weekly({ hours: -1, remaining: 15, resetsIn: 96, account: "acc-2" }),
    ],
    { account: null }
  );
  assert.equal(quota.remainingPct, 15);
  assert.equal(quota.risk, "medium");
});

test("an account the target cannot use does not hide that the others are used up", async () => {
  assert.equal(
    (await forecast(ONE_USED_UP, { account: null, allowed: ["acc-1"] })).risk,
    "critical"
  );

  const insert = core.getDbInstance().prepare(
    `INSERT INTO provider_connections (id, provider, name, auth_type, is_active, test_status,
       created_at, updated_at) VALUES ('acc-2', 'claude', 'acc-2', 'oauth', ?, ?, ?, ?)`
  );
  for (const [isActive, status] of [
    [0, "active"],
    [1, "banned"],
  ]) {
    insert.run(isActive, status, at(-48), at(-48));
    assert.equal((await forecast(ONE_USED_UP, { account: null })).risk, "critical");
    await providersDb.deleteProviderConnection("acc-2");
  }
});

test("a pinned account without readings does not borrow the best of the other accounts", async () => {
  const quota = await forecast(ONE_USED_UP, { account: "acc-3" });
  assert.equal(quota.scope, "provider");
  assert.equal(quota.risk, "critical");
});

test("the Spark limits of a Codex account count only for the Spark model", async () => {
  const readings = [
    named("weekly", { hours: -2, remaining: 80, resetsIn: 96 }),
    named("gpt_5_3_codex_spark_weekly", { hours: -1, remaining: 0, exhausted: true, resetsIn: 96 }),
  ];
  const other = await forecast(readings, { provider: "codex", model: "gpt-5.5" });
  assert.equal(other.remainingPct, 80);
  assert.equal(other.risk, "low");
  const spark = await forecast(readings, { provider: "codex", model: "gpt-5.3-codex-spark" });
  assert.equal(spark.risk, "critical");
});

test("an Antigravity limit counts only for the models that draw from it", async () => {
  const readings = [
    named("gemini-3-flash", { hours: -3, remaining: 80, resetsIn: 96 }),
    named("claude-opus-4-6-thinking", { hours: -2, remaining: 0, exhausted: true, resetsIn: 96 }),
  ];
  const flash = await forecast(readings, { provider: "antigravity", model: "gemini-3-flash" });
  assert.equal(flash.remainingPct, 80);
  assert.equal(flash.risk, "low");
  const claude = await forecast(readings, {
    provider: "antigravity",
    model: "claude-opus-4-6-thinking",
  });
  assert.equal(claude.risk, "critical");
});

test("a limit that is full with no reset ahead has no use to project", async () => {
  for (const resetsIn of [undefined, -4]) {
    const quota = await forecast([
      session({ hours: -20, remaining: 100, resetsIn: -15 }),
      weekly({ hours: -19, remaining: 80, resetsIn: 96 }),
      session({ hours: -16, remaining: 10, resetsIn: -15 }),
      weekly({ hours: -15, remaining: 78, resetsIn: 96 }),
      session({ hours: -9, remaining: 100, resetsIn }),
    ]);
    // The idle session is out of the way, so the weekly limit is the tightest one.
    assert.equal(quota.remainingPct, 78);
    assert.equal(quota.risk, "low");
  }
});

test("use before and after a reset both count", async () => {
  // 30 used, reset, 20 used: 50% in the day, and 80% last 1.6 days.
  const quota = await forecast([
    weekly({ hours: -23, remaining: 40 }),
    weekly({ hours: -12, remaining: 10 }),
    weekly({ hours: -11, remaining: 100 }),
    weekly({ hours: -1, remaining: 80 }),
  ]);
  assert.equal(quota.depletionPctPerDay, 50);
  assert.equal(quota.timeToExhaustDays, 1.6);
  assert.equal(quota.risk, "critical");
});

test("a session limit that resets in time is no risk, however fast it is used", async () => {
  // 120% a day, but the 70% left only have to last three hours.
  const quota = await forecast([
    session({ hours: -20, remaining: 100, resetsIn: -15 }),
    session({ hours: -16, remaining: 10, resetsIn: -15 }),
    session({ hours: -2, remaining: 100, resetsIn: 3 }),
    session({ hours: -1, remaining: 70, resetsIn: 3 }),
  ]);
  assert.equal(quota.depletionPctPerDay, 120);
  assert.equal(quota.projectedRemainingPct, 55);
  assert.equal(quota.timeToExhaustDays, null);
  assert.equal(quota.risk, "low");
});

test("a session limit that runs out before its reset is critical", async () => {
  const quota = await forecast([
    session({ hours: -3, remaining: 100, resetsIn: 3 }),
    session({ hours: -1, remaining: 5, resetsIn: 3 }),
  ]);
  assert.equal(quota.projectedRemainingPct, 0);
  assert.equal(quota.risk, "critical");
});

test("an exhausted limit counts even when another one was read later", async () => {
  const quota = await forecast([
    weekly({ hours: -2, remaining: 0, exhausted: true }),
    session({ hours: -1, remaining: 80, resetsIn: 3 }),
  ]);
  assert.equal(quota.remainingPct, 0);
  assert.equal(quota.risk, "critical");
});

test("of two critical limits, the one that runs out first is shown", async () => {
  const quota = await forecast([
    weekly({ hours: -20, remaining: 90 }),
    session({ hours: -19, remaining: 50 }),
    weekly({ hours: -2, remaining: 60 }),
    session({ hours: -1, remaining: 10 }),
  ]);
  assert.equal(quota.remainingPct, 10);
  assert.equal(quota.timeToExhaustDays, 0.3);
});

test("a used-up limit comes before one that will run out", async () => {
  const quota = await forecast([
    session({ hours: -20, remaining: 50 }),
    weekly({ hours: -3, remaining: 0, exhausted: true }),
    session({ hours: -1, remaining: 10 }),
  ]);
  assert.equal(quota.remainingPct, 0);
  assert.equal(quota.risk, "critical");
});

test("a higher risk comes first, whatever the days left", async () => {
  const quota = await forecast([
    session({ hours: -20, remaining: 50 }),
    weekly({ hours: -3, remaining: 5, exhausted: true }),
    session({ hours: -1, remaining: 45 }),
  ]);
  assert.equal(quota.remainingPct, 5);
  assert.equal(quota.risk, "critical");
});

test("a limit used beyond 100% has 0% left and comes before one that still has some", async () => {
  const quota = await forecast([
    weekly({ hours: -20, remaining: 90 }),
    session({ hours: -2, remaining: -10, exhausted: true }),
    weekly({ hours: -1, remaining: 10 }),
  ]);
  assert.equal(quota.remainingPct, 0);
  assert.equal(quota.risk, "critical");
});

test("of two critical accounts, the combo names the one that runs out first", async () => {
  const { quotaRisk, targets } = await forecastCombo(
    [
      weekly({ hours: -20, remaining: 90, account: "acc-1" }),
      weekly({ hours: -19, remaining: 50, account: "acc-2" }),
      weekly({ hours: -2, remaining: 60, account: "acc-1" }),
      weekly({ hours: -1, remaining: 10, account: "acc-2" }),
    ],
    ["acc-1", "acc-2"]
  );
  assert.equal(quotaRisk.timeToExhaustDays, 0.3);
  assert.equal(quotaRisk.worstTargetExecutionKey, targets[1].executionKey);
});

test("a limit that was not used up keeps its last reading after the reset", async () => {
  const quota = await forecast([weekly({ hours: -5, remaining: 70, resetsIn: -1 })]);
  assert.equal(quota.remainingPct, 70);
});

test("a used-up limit is no risk once its reset has passed", async () => {
  const renewed = [
    { hours: -5, remaining: 0, resetsIn: -1, exhausted: true },
    { hours: -5, remaining: 0, resetsIn: -1 },
    { hours: -5, remaining: 4, resetsIn: -1, exhausted: true },
  ];
  for (const reading of renewed) {
    const quota = await forecast([
      weekly(reading),
      session({ hours: -1, remaining: 80, resetsIn: 3 }),
    ]);
    assert.equal(quota.remainingPct, 80);
    assert.equal(quota.risk, "low");
    assert.equal((await forecast([weekly(reading)])).risk, "unknown");
  }
});

test("a limit that will be almost used up at its reset is still a high risk", async () => {
  const quota = await forecast([
    session({ hours: -3, remaining: 20, resetsIn: 3 }),
    session({ hours: -1, remaining: 8, resetsIn: 3 }),
  ]);
  assert.equal(quota.projectedRemainingPct, 6.5);
  assert.equal(quota.timeToExhaustDays, null);
  assert.equal(quota.risk, "high");
});

test("a limit the provider no longer reports is left out", async () => {
  const quota = await forecast([
    weekly({ hours: -5, remaining: 0, exhausted: true }),
    weekly({ hours: -4, remaining: 0, raw: RETIRED_QUOTA_WINDOW_RAW_DATA }),
    session({ hours: -1, remaining: 80, resetsIn: 3 }),
  ]);
  assert.equal(quota.remainingPct, 80);
  assert.equal(quota.risk, "low");
});

test("one limit without a reset time is forecast as before", async () => {
  const quota = await forecast([
    weekly({ hours: -20, remaining: 90 }),
    weekly({ hours: -1, remaining: 84 }),
  ]);
  assert.deepEqual(quota, {
    scope: "connection",
    remainingPct: 84,
    depletionPctPerDay: 6,
    projectedRemainingPct: 42,
    timeToExhaustDays: 14,
    risk: "medium",
  });
});

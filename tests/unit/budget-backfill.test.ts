import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-budget-backfill-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const rules = await import("../../src/lib/db/budgetRules.ts");
const counters = await import("../../src/lib/db/budgetCounters.ts");
const ledger = await import("../../src/lib/db/costLedger.ts");
const enforce = await import("../../src/lib/budget/enforce.ts");
const backfill = await import("../../src/lib/budget/backfill.ts");
const windows = await import("../../src/lib/budget/windows.ts");
const cache = await import("../../src/lib/budget/planCache.ts");
const groups = await import("../../src/lib/db/apiKeyGroups.ts");

const NOW = Date.parse("2030-01-15T12:00:00Z");
const clock = { now: () => NOW };
const db = () => core.getDbInstance();
const store = counters.sqliteBudgetCounterStore;

test.beforeEach(() => {
  process.env.UNPRICED_USAGE_BUDGET_POLICY = "count_as_zero";
  cache.invalidateBudgetPlans();
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

function addKey(id: string) {
  db()
    .prepare("INSERT INTO api_keys (id, name, key, created_at) VALUES (?, ?, ?, datetime('now'))")
    .run(id, id, `sk-${id}`);
}
function addGroup(id: string, members: string[]) {
  db().prepare("INSERT INTO key_groups (id, name, is_active) VALUES (?, ?, 1)").run(id, id);
  for (const k of members) {
    db().prepare("INSERT INTO key_group_members (key_id, group_id) VALUES (?, ?)").run(k, id);
  }
}
function spend(keyId: string, amountUsd: number, timestamp: string) {
  ledger.recordLedgerEntry({
    apiKeyId: keyId,
    provider: "openai",
    model: "gpt-4o",
    amountUsd,
    success: true,
    timestamp,
  });
}
const ck = (type: "key" | "group", id: string, period: "daily" | "monthly" | "total") => ({
  subjectType: type,
  subjectId: id,
  period,
  windowStart: windows.windowStartMs(period, NOW),
});

test("seeding reflects ledger spend in the current window", () => {
  addKey("bf-k1");
  addGroup("bf-g1", ["bf-k1"]);
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "bf-g1", kind: "per_member", period: "monthly", amountUsd: 10 },
    null
  );
  spend("bf-k1", 4, "2030-01-10T00:00:00Z");
  spend("bf-k1", 3, "2030-01-14T00:00:00Z");
  spend("bf-k1", 50, "2029-12-31T00:00:00Z");
  backfill.seedBudgetCounters({ keyId: "bf-k1" }, clock);
  assert.equal(store.read(ck("key", "bf-k1", "monthly")).spentUsd, 7);
});

test("group seeding sets member counters and the pooled counter to the member sum", () => {
  addKey("bf-a");
  addKey("bf-b");
  addGroup("bf-g2", ["bf-a", "bf-b"]);
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "bf-g2", kind: "per_member", period: "monthly", amountUsd: 10 },
    null
  );
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "bf-g2", kind: "pooled", period: "monthly", amountUsd: 100 },
    null
  );
  spend("bf-a", 2, "2030-01-05T00:00:00Z");
  spend("bf-b", 3, "2030-01-06T00:00:00Z");
  backfill.seedBudgetCounters({ groupId: "bf-g2" }, clock);
  assert.equal(store.read(ck("key", "bf-a", "monthly")).spentUsd, 2);
  assert.equal(store.read(ck("key", "bf-b", "monthly")).spentUsd, 3);
  assert.equal(store.read(ck("group", "bf-g2", "monthly")).spentUsd, 5);
});

test("override expiry falls back to a group allowance whose counter already holds earlier spend", () => {
  addKey("bf-ov");
  addGroup("bf-g3", ["bf-ov"]);
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "bf-g3", kind: "per_member", period: "total", amountUsd: 10 },
    null
  );
  const o = rules.upsertBudgetRule(
    {
      scopeType: "key",
      scopeId: "bf-ov",
      kind: "per_member",
      period: "total",
      amountUsd: 100,
      endsAt: "2030-01-15T13:00:00Z",
    },
    null
  );
  assert.ok(o.id);
  enforce.recordBudgetRuleSpend("bf-ov", 12, clock);
  assert.equal(enforce.checkBudgetRules("bf-ov", clock).allowed, true);
  const later = { now: () => NOW + 2 * 3600_000 };
  const v = enforce.checkBudgetRules("bf-ov", later);
  assert.equal(v.allowed, false);
  assert.equal(v.reason, "allowance_exceeded");
});

test("deleting and recreating a rule keeps a person's spend", () => {
  addKey("bf-del");
  addGroup("bf-g4", ["bf-del"]);
  const r = rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "bf-g4", kind: "per_member", period: "monthly", amountUsd: 10 },
    null
  );
  enforce.recordBudgetRuleSpend("bf-del", 6, clock);
  rules.deleteBudgetRules([r.id]);
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "bf-g4", kind: "per_member", period: "monthly", amountUsd: 5 },
    null
  );
  const v = enforce.checkBudgetRules("bf-del", clock);
  assert.equal(v.allowed, false);
  assert.equal(v.spentUsd, 6);
});

test("seeding keeps an existing counter row unless forced", () => {
  addKey("bf-keep");
  addGroup("bf-g5", ["bf-keep"]);
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "bf-g5", kind: "per_member", period: "monthly", amountUsd: 10 },
    null
  );
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "bf-g5", kind: "pooled", period: "monthly", amountUsd: 100 },
    null
  );
  spend("bf-keep", 7, "2030-01-10T00:00:00Z");
  store.set(ck("key", "bf-keep", "monthly"), 3);
  store.set(ck("group", "bf-g5", "monthly"), 4);
  backfill.seedBudgetCounters({ groupId: "bf-g5" }, clock);
  assert.equal(store.read(ck("key", "bf-keep", "monthly")).spentUsd, 3);
  assert.equal(store.read(ck("group", "bf-g5", "monthly")).spentUsd, 4);
  backfill.seedBudgetCounters({ groupId: "bf-g5" }, clock, { force: true });
  assert.equal(store.read(ck("key", "bf-keep", "monthly")).spentUsd, 7);
  assert.equal(store.read(ck("group", "bf-g5", "monthly")).spentUsd, 7);
});

test("seeding limited to some periods leaves the other periods alone", () => {
  addKey("bf-per");
  addGroup("bf-g6", ["bf-per"]);
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "bf-g6", kind: "per_member", period: "daily", amountUsd: 10 },
    null
  );
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "bf-g6", kind: "pooled", period: "monthly", amountUsd: 100 },
    null
  );
  spend("bf-per", 2, "2030-01-15T01:00:00Z");
  backfill.seedBudgetCounters({ groupId: "bf-g6" }, clock, { periods: ["daily"] });
  assert.equal(store.read(ck("key", "bf-per", "daily")).spentUsd, 2);
  assert.equal(store.has(ck("group", "bf-g6", "monthly")), false);
});

test("a group switched back on starts its counters from the ledger", () => {
  const nowIso = new Date().toISOString();
  const live = (type: "key" | "group", id: string) => ({
    subjectType: type,
    subjectId: id,
    period: "monthly" as const,
    windowStart: windows.windowStartMs("monthly", Date.now()),
  });
  addKey("bf-re");
  const g = groups.createKeyGroup("bf-reactivated", "");
  groups.addKeyToGroup("bf-re", g.id);
  spend("bf-re", 50, nowIso);
  // A counter left over from before the group was switched off.
  store.set(live("key", "bf-re"), 3);
  groups.updateKeyGroup(g.id, { isActive: false });
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: g.id, kind: "per_member", period: "monthly", amountUsd: 10 },
    null
  );
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: g.id, kind: "pooled", period: "monthly", amountUsd: 100 },
    null
  );
  backfill.seedBudgetCounters({ groupId: g.id });

  groups.updateKeyGroup(g.id, { isActive: true });
  const v = enforce.checkBudgetRules("bf-re");
  assert.equal(v.allowed, false);
  assert.equal(v.spentUsd, 50);
  assert.equal(store.read(live("group", g.id)).spentUsd, 50);
});

test("a failed seed never breaks switching a group back on", () => {
  addKey("bf-fail");
  const g = groups.createKeyGroup("bf-fail-group", "");
  groups.addKeyToGroup("bf-fail", g.id);
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: g.id, kind: "per_member", period: "monthly", amountUsd: 10 },
    null
  );
  groups.updateKeyGroup(g.id, { isActive: false });
  db().exec("ALTER TABLE request_cost_ledger RENAME TO request_cost_ledger_hidden");
  try {
    const updated = groups.updateKeyGroup(g.id, { isActive: true });
    assert.equal(updated?.isActive, true);
  } finally {
    db().exec("ALTER TABLE request_cost_ledger_hidden RENAME TO request_cost_ledger");
  }
});

function bigGroup(id: string, size: number) {
  const members = Array.from({ length: size }, (_, i) => `${id}-m${i}`);
  for (const m of members) addKey(m);
  addGroup(id, members);
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: id, kind: "per_member", period: "monthly", amountUsd: 50 },
    null
  );
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: id, kind: "pooled", period: "monthly", amountUsd: 5000 },
    null
  );
  members.forEach((m, i) => spend(m, i + 1, "2030-01-10T00:00:00Z"));
  return members;
}

test("chunked seeding gives the same counters as the synchronous seed", async () => {
  const members = bigGroup("bf-chunk", 35);
  await backfill.seedBudgetCountersChunked({ groupId: "bf-chunk" }, clock, { force: true });
  const chunked = members.map((m) => store.read(ck("key", m, "monthly")).spentUsd);
  const pool = store.read(ck("group", "bf-chunk", "monthly")).spentUsd;
  assert.deepEqual(
    chunked,
    members.map((_, i) => i + 1)
  );
  assert.equal(
    pool,
    members.reduce((t, _, i) => t + i + 1, 0)
  );
  backfill.seedBudgetCounters({ groupId: "bf-chunk" }, clock, { force: true });
  assert.deepEqual(
    members.map((m) => store.read(ck("key", m, "monthly")).spentUsd),
    chunked
  );
  assert.equal(store.read(ck("group", "bf-chunk", "monthly")).spentUsd, pool);
});

test("chunked seeding gives the event loop turns while it reads a large group", async () => {
  bigGroup("bf-yield", 40);
  let turns = 0;
  let running = true;
  const tick = () => {
    turns++;
    if (running) setImmediate(tick);
  };
  setImmediate(tick);
  try {
    await backfill.seedBudgetCountersChunked({ groupId: "bf-yield" }, clock, { force: true });
  } finally {
    running = false;
  }
  assert.ok(turns >= 6, `expected the event loop to run during seeding, got ${turns} turns`);
});

test("chunked seeding without force keeps counters that already have a row", async () => {
  const members = bigGroup("bf-keep", 12);
  store.set(ck("key", members[0], "monthly"), 7.5);
  await backfill.seedBudgetCountersChunked({ groupId: "bf-keep" }, clock, {});
  assert.equal(store.read(ck("key", members[0], "monthly")).spentUsd, 7.5);
  assert.equal(store.read(ck("key", members[1], "monthly")).spentUsd, 2);
});

function ledgerAfterSeedStart(keyId: string, amountUsd: number) {
  spend(keyId, amountUsd, new Date(Date.now() + 60_000).toISOString());
}

test("spend recorded while a chunked seed runs is kept next to the ledger history (member and pool)", async () => {
  const members = bigGroup("bf-race", 30);
  const live = (type: "key" | "group", id: string) => ({
    subjectType: type,
    subjectId: id,
    period: "monthly" as const,
    windowStart: windows.windowStartMs("monthly", Date.now()),
  });
  // History sits in the ledger at the start of this month, before the seed begins.
  for (const m of members) {
    db().prepare("DELETE FROM request_cost_ledger WHERE api_key_id = ?").run(m);
    spend(m, 60, new Date(live("key", m).windowStart + 1000).toISOString());
  }
  const seeding = backfill.seedBudgetCountersChunked(
    { groupId: "bf-race" },
    {},
    {
      periods: ["monthly"],
    }
  );
  // A member finishes a request while the seed is reading other members' ledgers.
  await new Promise((resolve) => setImmediate(resolve));
  enforce.recordBudgetRuleSpend(members[25], 0.1);
  ledgerAfterSeedStart(members[25], 0.1);
  await seeding;
  assert.equal(store.read(live("key", members[25])).spentUsd.toFixed(2), "60.10");
  assert.equal(store.read(live("key", members[0])).spentUsd, 60);
  assert.equal(store.read(live("group", "bf-race")).spentUsd.toFixed(2), "1800.10");
  const verdict = enforce.checkBudgetRules(members[25]);
  assert.equal(verdict.allowed, false);
});

test("a switched-on group (force) keeps spend recorded during its chunked seed", async () => {
  const members = bigGroup("bf-race-force", 30);
  const live = (type: "key" | "group", id: string) => ({
    subjectType: type,
    subjectId: id,
    period: "monthly" as const,
    windowStart: windows.windowStartMs("monthly", Date.now()),
  });
  for (const m of members) {
    db().prepare("DELETE FROM request_cost_ledger WHERE api_key_id = ?").run(m);
    spend(m, 60, new Date(live("key", m).windowStart + 1000).toISOString());
  }
  const seeding = backfill.seedBudgetCountersChunked(
    { groupId: "bf-race-force" },
    {},
    {
      force: true,
      periods: ["monthly"],
    }
  );
  await new Promise((resolve) => setImmediate(resolve));
  enforce.recordBudgetRuleSpend(members[2], 5);
  ledgerAfterSeedStart(members[2], 5);
  await seeding;
  assert.equal(store.read(live("key", members[2])).spentUsd, 65);
  assert.equal(store.read(live("group", "bf-race-force")).spentUsd, 1805);
});

test("a group deleted while its seed runs gets no counter rows back", async () => {
  bigGroup("bf-gone", 30);
  const seeding = backfill.seedBudgetCountersChunked(
    { groupId: "bf-gone" },
    {},
    {
      periods: ["monthly"],
    }
  );
  await new Promise((resolve) => setImmediate(resolve));
  groups.deleteKeyGroup("bf-gone");
  await seeding;
  const rows = db()
    .prepare(
      "SELECT COUNT(*) AS n FROM budget_spend_counters WHERE subject_type = 'group' AND subject_id = ?"
    )
    .get("bf-gone") as { n: number };
  assert.equal(rows.n, 0);
});

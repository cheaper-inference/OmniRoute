import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-budget-routes-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.OMNIROUTE_DISABLE_REDIS_AUTH_CACHE = "1";
process.env.JWT_SECRET = "budget-routes-jwt-secret";
process.env.API_KEY_SECRET = "budget-routes-api-key-secret";

const core = await import("../../src/lib/db/core.ts");
const settings = await import("../../src/lib/db/settings.ts");
const rules = await import("../../src/lib/db/budgetRules.ts");
const counters = await import("../../src/lib/db/budgetCounters.ts");
const cache = await import("../../src/lib/budget/planCache.ts");
const windows = await import("../../src/lib/budget/windows.ts");
const enforce = await import("../../src/lib/budget/enforce.ts");
const ledger = await import("../../src/lib/db/costLedger.ts");
const { inferRequiredScope } = await import("../../src/server/authz/accessScopes.ts");
const { makeManagementSessionRequest } = await import("../helpers/managementSession.ts");
const rulesRoute = await import("../../src/app/api/budget-rules/rules/route.ts");
const ruleIdRoute = await import("../../src/app/api/budget-rules/rules/[id]/route.ts");
const peopleRoute = await import("../../src/app/api/budget-rules/people/route.ts");
const overridesRoute = await import("../../src/app/api/budget-rules/overrides/route.ts");
const effectiveRoute = await import("../../src/app/api/budget-rules/effective/[keyId]/route.ts");

const db = () => core.getDbInstance();
type Json = Record<string, unknown>;

test.beforeEach(async () => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
  fs.mkdirSync(dataDir, { recursive: true });
  cache.invalidateBudgetPlans();
  await settings.updateSettings({ requireLogin: true });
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
const url = (p: string) => `http://localhost${p}`;
const req = (p: string, method = "GET", body?: unknown) =>
  makeManagementSessionRequest(url(p), { method, body: body as Record<string, unknown> });
const idParams = (id: string) => ({ params: Promise.resolve({ id }) });
async function json(res: Response): Promise<Json> {
  return (await res.json()) as Json;
}
function setSpent(keyId: string, period: "daily" | "monthly" | "total", usd: number) {
  counters.sqliteBudgetCounterStore.set(
    {
      subjectType: "key",
      subjectId: keyId,
      period,
      windowStart: windows.windowStartMs(period, Date.now()),
    },
    usd
  );
}
const future = () => new Date(Date.now() + 86_400_000 * 30).toISOString();
function keyRules(keyId: string) {
  return db()
    .prepare(
      "SELECT period, amount_usd FROM budget_rules WHERE scope_type = 'key' AND scope_id = ? ORDER BY period"
    )
    .all(keyId) as Array<{ period: string; amount_usd: number | null }>;
}
async function personRow(keyId: string): Promise<Json> {
  const res = await json(await peopleRoute.GET(await req("/api/budget-rules/people")));
  return (res.rows as Array<Json>).find((r) => r.keyId === keyId)!;
}
async function effective(keyId: string): Promise<Json> {
  return json(
    await effectiveRoute.GET(await req(`/api/budget-rules/effective/${keyId}`), {
      params: Promise.resolve({ keyId }),
    })
  );
}

test("write-scope token cannot reach mutations; unauthenticated is refused even without login", async () => {
  assert.equal(inferRequiredScope("POST", "/api/budget-rules/overrides"), "admin");
  assert.equal(inferRequiredScope("GET", "/api/budget-rules/people"), "read");
  await settings.updateSettings({ requireLogin: false });
  const anon = new Request(url("/api/budget-rules/rules"));
  assert.ok([401, 403].includes((await rulesRoute.GET(anon)).status));
  const anonPost = new Request(url("/api/budget-rules/overrides"), {
    method: "POST",
    body: "{}",
  });
  assert.ok([401, 403].includes((await overridesRoute.POST(anonPost)).status));
});

test("group rules: validation, create, list, patch, duplicate, delete, audit", async () => {
  addKey("k1");
  addGroup("g1", ["k1"]);
  assert.equal(
    (await rulesRoute.POST(await req("/api/budget-rules/rules", "POST", { nope: 1 }))).status,
    400
  );
  assert.equal(
    (
      await rulesRoute.POST(
        await req("/api/budget-rules/rules", "POST", {
          groupId: "g1",
          kind: "per_member",
          period: "daily",
          amountUsd: 0,
        })
      )
    ).status,
    400
  );
  assert.equal(
    (
      await rulesRoute.POST(
        await req("/api/budget-rules/rules", "POST", {
          groupId: "nope",
          kind: "per_member",
          period: "daily",
          amountUsd: 5,
        })
      )
    ).status,
    404
  );
  const body = { groupId: "g1", kind: "per_member", period: "daily", amountUsd: 5 };
  const created = await rulesRoute.POST(await req("/api/budget-rules/rules", "POST", body));
  assert.equal(created.status, 201);
  const rule = (await json(created)).rule as { id: string };
  const dup = await rulesRoute.POST(await req("/api/budget-rules/rules", "POST", body));
  assert.equal(dup.status, 409);

  const listed = await json(await rulesRoute.GET(await req("/api/budget-rules/rules")));
  const arr = listed.rules as Array<Json>;
  assert.equal(arr.length, 1);
  assert.equal(arr[0].groupName, "g1");
  assert.equal(arr[0].memberCount, 1);

  const patched = await ruleIdRoute.PATCH(
    await req(`/api/budget-rules/rules/${rule.id}`, "PATCH", { amountUsd: 9 }),
    idParams(rule.id)
  );
  assert.equal(patched.status, 200);
  assert.equal(((await json(patched)).rule as Json).amountUsd, 9);
  assert.equal(
    (
      await ruleIdRoute.PATCH(
        await req(`/api/budget-rules/rules/${rule.id}`, "PATCH", { amountUsd: -1 }),
        idParams(rule.id)
      )
    ).status,
    400
  );
  assert.equal(
    (
      await ruleIdRoute.PATCH(
        await req("/api/budget-rules/rules/missing", "PATCH", { amountUsd: 1 }),
        idParams("missing")
      )
    ).status,
    404
  );
  const audit = db()
    .prepare("SELECT COUNT(*) AS c FROM audit_log WHERE action LIKE 'budget_rule.%'")
    .get() as { c: number };
  assert.ok(audit.c >= 2);

  const del = await ruleIdRoute.DELETE(
    await req(`/api/budget-rules/rules/${rule.id}`, "DELETE"),
    idParams(rule.id)
  );
  assert.equal(del.status, 200);
  assert.equal(
    (
      await ruleIdRoute.DELETE(
        await req(`/api/budget-rules/rules/${rule.id}`, "DELETE"),
        idParams(rule.id)
      )
    ).status,
    404
  );
});

test("overrides: skipped unknown keys, add stacks on group allowance, exempt, zero, past endsAt", async () => {
  addKey("k1");
  addKey("k2");
  addGroup("g1", ["k1", "k2"]);
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "g1", kind: "per_member", period: "daily", amountUsd: 10 },
    null
  );
  const res = await overridesRoute.POST(
    await req("/api/budget-rules/overrides", "POST", {
      keyIds: ["k1", "k2", "ghost"],
      op: "add",
      amountUsd: 5,
      period: "daily",
    })
  );
  assert.equal(res.status, 200);
  const out = await json(res);
  assert.equal(out.updated, 2);
  assert.deepEqual(out.skipped, [{ keyId: "ghost", reason: "unknown_key" }]);
  const eff = await json(
    await effectiveRoute.GET(await req("/api/budget-rules/effective/k1"), {
      params: Promise.resolve({ keyId: "k1" }),
    })
  );
  const allowances = eff.allowances as Array<Json>;
  assert.equal(allowances[0].amountUsd, 15);
  assert.equal(allowances[0].source, "override");
  assert.equal((eff.replaced as Array<Json>)[0].amountUsd, 10);

  const exempt = await overridesRoute.POST(
    await req("/api/budget-rules/overrides", "POST", {
      keyIds: ["k2"],
      op: "exempt",
      period: "total",
    })
  );
  assert.equal(exempt.status, 200);
  const zero = await overridesRoute.POST(
    await req("/api/budget-rules/overrides", "POST", {
      keyIds: ["k1"],
      op: "set",
      amountUsd: 0,
      period: "daily",
    })
  );
  assert.equal(zero.status, 200);

  for (const bad of [
    { keyIds: ["k1"], op: "set", amountUsd: 1, period: "daily", endsAt: "2000-01-01T00:00:00Z" },
    { keyIds: ["k1"], op: "set", amountUsd: 1, period: "daily", endsAt: "not-a-date" },
    { keyIds: ["k1"], op: "set", amountUsd: -1, period: "daily" },
    { keyIds: ["k1"], op: "set", period: "daily" },
    { keyIds: [], op: "exempt", period: "total" },
  ]) {
    const r = await overridesRoute.POST(await req("/api/budget-rules/overrides", "POST", bad));
    assert.equal(r.status, 400, JSON.stringify(bad));
  }
  const ok = await overridesRoute.POST(
    await req("/api/budget-rules/overrides", "POST", {
      keyIds: ["k1"],
      op: "set",
      amountUsd: 2,
      period: "weekly",
      endsAt: future(),
    })
  );
  assert.equal(ok.status, 200);
  const audit = db()
    .prepare("SELECT COUNT(*) AS c FROM audit_log WHERE action = 'budget_override.bulk'")
    .get() as { c: number };
  assert.ok(audit.c >= 1);
});

test("DELETE overrides removes key-scope rows only", async () => {
  addKey("k1");
  addGroup("g1", ["k1"]);
  const groupRule = rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "g1", kind: "per_member", period: "daily", amountUsd: 10 },
    null
  );
  const keyRule = rules.upsertBudgetRule(
    { scopeType: "key", scopeId: "k1", kind: "per_member", period: "weekly", amountUsd: 3 },
    null
  );
  assert.equal(
    (await overridesRoute.DELETE(await req("/api/budget-rules/overrides", "DELETE", {}))).status,
    400
  );
  const res = await overridesRoute.DELETE(
    await req("/api/budget-rules/overrides", "DELETE", { ruleIds: [groupRule.id, keyRule.id] })
  );
  assert.equal(res.status, 200);
  assert.equal((await json(res)).deleted, 1);
  assert.ok(rules.getBudgetRule(groupRule.id));
  assert.equal(rules.getBudgetRule(keyRule.id), undefined);
});

test("people: status filter, query validation, pageSize cap", async () => {
  for (const id of ["a", "b", "c"]) addKey(id);
  addGroup("g1", ["a", "b", "c"]);
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "g1", kind: "per_member", period: "daily", amountUsd: 10 },
    null
  );
  setSpent("a", "daily", 10);
  setSpent("b", "daily", 8.5);
  setSpent("c", "daily", 1);

  const blocked = await json(
    await peopleRoute.GET(await req("/api/budget-rules/people?status=blocked"))
  );
  assert.deepEqual(
    (blocked.rows as Array<Json>).map((r) => r.keyId),
    ["a"]
  );
  assert.equal(blocked.total, 1);
  const near = await json(await peopleRoute.GET(await req("/api/budget-rules/people?status=near")));
  assert.deepEqual(
    (near.rows as Array<Json>).map((r) => r.keyId),
    ["b"]
  );
  const all = await json(await peopleRoute.GET(await req("/api/budget-rules/people")));
  assert.equal(all.total, 3);
  assert.equal(((all.rows as Array<Json>)[0].allowance as Json).amountUsd, 10);

  assert.equal(
    (await peopleRoute.GET(await req("/api/budget-rules/people?status=bogus"))).status,
    400
  );
  assert.equal(
    (await peopleRoute.GET(await req("/api/budget-rules/people?pageSize=1000"))).status,
    400
  );
  assert.equal((await peopleRoute.GET(await req("/api/budget-rules/people?page=0"))).status, 400);
  const paged = await json(
    await peopleRoute.GET(await req("/api/budget-rules/people?pageSize=2&page=2"))
  );
  assert.equal((paged.rows as Array<Json>).length, 1);
  assert.equal(paged.total, 3);
  const found = await json(await peopleRoute.GET(await req("/api/budget-rules/people?search=%25")));
  assert.equal(found.total, 0);
});

test("effective: unknown key 404 and otherLimits reported", async () => {
  addKey("k1");
  assert.equal(
    (
      await effectiveRoute.GET(await req("/api/budget-rules/effective/nope"), {
        params: Promise.resolve({ keyId: "nope" }),
      })
    ).status,
    404
  );
  db().prepare("UPDATE api_keys SET usage_limit_enabled = 1 WHERE id = 'k1'").run();
  const eff = await json(
    await effectiveRoute.GET(await req("/api/budget-rules/effective/k1"), {
      params: Promise.resolve({ keyId: "k1" }),
    })
  );
  assert.deepEqual(eff.otherLimits, ["key_usage_limit"]);
  assert.equal(eff.exempt, false);
});

test("people: expiring and override filters consider every live override of a key", async () => {
  addKey("x");
  addKey("y");
  const soon = new Date(Date.now() + 3 * 86_400_000).toISOString();
  const later = new Date(Date.now() + 30 * 86_400_000).toISOString();
  // Insert the non-expiring row first so it is the first scan result.
  rules.upsertBudgetRule(
    { scopeType: "key", scopeId: "x", kind: "per_member", period: "total", amountUsd: 50 },
    null
  );
  rules.upsertBudgetRule(
    {
      scopeType: "key",
      scopeId: "x",
      kind: "per_member",
      period: "daily",
      amountUsd: 5,
      endsAt: soon,
    },
    null
  );
  rules.upsertBudgetRule(
    {
      scopeType: "key",
      scopeId: "y",
      kind: "per_member",
      period: "daily",
      amountUsd: 5,
      endsAt: later,
    },
    null
  );
  const expiring = await json(
    await peopleRoute.GET(await req("/api/budget-rules/people?status=expiring"))
  );
  const rows = expiring.rows as Array<Json>;
  assert.deepEqual(
    rows.map((r) => r.keyId),
    ["x"]
  );
  assert.equal((rows[0].override as Json).period, "daily");
  const overridden = await json(
    await peopleRoute.GET(await req("/api/budget-rules/people?status=override"))
  );
  assert.equal(overridden.total, 2);
});

test("rules GET also returns every group with its member count, including groups without a rule", async () => {
  addKey("a1");
  addKey("a2");
  addGroup("with-rule", ["a1"]);
  addGroup("no-rule", ["a1", "a2"]);
  addGroup("off", []);
  db().prepare("UPDATE key_groups SET is_active = 0 WHERE id = 'off'").run();
  rules.upsertBudgetRule(
    {
      scopeType: "group",
      scopeId: "with-rule",
      kind: "per_member",
      period: "monthly",
      amountUsd: 5,
    },
    null
  );
  const res = await json(await rulesRoute.GET(await req("/api/budget-rules/rules")));
  assert.equal((res.rules as Array<Json>).length, 1);
  const groups = res.groups as Array<Json>;
  const byId = (id: string) => groups.find((g) => g.id === id)!;
  assert.equal(byId("no-rule").memberCount, 2);
  assert.equal(byId("with-rule").memberCount, 1);
  assert.equal(byId("off").isActive, false);
  assert.equal(byId("no-rule").isActive, true);
});

test("people: overrideIds lists every live override of a key, and DELETE removes them all", async () => {
  addKey("m");
  addKey("n");
  const a = rules.upsertBudgetRule(
    { scopeType: "key", scopeId: "m", kind: "per_member", period: "total", amountUsd: 50 },
    null
  );
  const b = rules.upsertBudgetRule(
    { scopeType: "key", scopeId: "m", kind: "per_member", period: "daily", amountUsd: 5 },
    null
  );
  rules.upsertBudgetRule(
    {
      scopeType: "key",
      scopeId: "m",
      kind: "per_member",
      period: "weekly",
      amountUsd: 9,
      endsAt: new Date(Date.now() - 1000).toISOString(),
    },
    null
  );
  const people = await json(await peopleRoute.GET(await req("/api/budget-rules/people")));
  const rows = people.rows as Array<Json>;
  const m = rows.find((r) => r.keyId === "m")!;
  assert.deepEqual([...(m.overrideIds as string[])].sort(), [a.id, b.id].sort());
  assert.deepEqual(rows.find((r) => r.keyId === "n")!.overrideIds, []);
  const del = await overridesRoute.DELETE(
    await req("/api/budget-rules/overrides", "DELETE", { ruleIds: m.overrideIds })
  );
  assert.equal(del.status, 200);
  const after = await json(await peopleRoute.GET(await req("/api/budget-rules/people")));
  assert.deepEqual((after.rows as Array<Json>).find((r) => r.keyId === "m")!.overrideIds, []);
});

test("overrides: exempt stores null/total and zero blocks", async () => {
  addKey("k1");
  addKey("k2");
  const ex = await overridesRoute.POST(
    await req("/api/budget-rules/overrides", "POST", {
      keyIds: ["k1"],
      op: "exempt",
      period: "daily",
    })
  );
  assert.equal(ex.status, 200);
  const stored = db()
    .prepare("SELECT period, amount_usd FROM budget_rules WHERE scope_id = 'k1'")
    .all() as Array<{ period: string; amount_usd: number | null }>;
  assert.deepEqual(stored, [{ period: "total", amount_usd: null }]);
  const eff = await json(
    await effectiveRoute.GET(await req("/api/budget-rules/effective/k1"), {
      params: Promise.resolve({ keyId: "k1" }),
    })
  );
  assert.equal(eff.exempt, true);
  assert.deepEqual(eff.allowances, []);

  await overridesRoute.POST(
    await req("/api/budget-rules/overrides", "POST", {
      keyIds: ["k2"],
      op: "set",
      amountUsd: 0,
      period: "daily",
    })
  );
  const blocked = await json(
    await peopleRoute.GET(await req("/api/budget-rules/people?status=blocked"))
  );
  assert.deepEqual(
    (blocked.rows as Array<Json>).map((r) => r.keyId),
    ["k2"]
  );
  const people = await json(await peopleRoute.GET(await req("/api/budget-rules/people")));
  const k1 = (people.rows as Array<Json>).find((r) => r.keyId === "k1");
  assert.equal(k1?.status, "exempt");
});

test("overrides: exempt replaces every numeric override, so the person really has no limit", async () => {
  addKey("ex1");
  rules.upsertBudgetRule(
    { scopeType: "key", scopeId: "ex1", kind: "per_member", period: "monthly", amountUsd: 5 },
    null
  );
  setSpent("ex1", "monthly", 6);
  assert.equal(enforce.checkBudgetRules("ex1").allowed, false);

  const res = await overridesRoute.POST(
    await req("/api/budget-rules/overrides", "POST", {
      keyIds: ["ex1"],
      op: "exempt",
      period: "total",
    })
  );
  assert.equal(res.status, 200);
  assert.deepEqual(keyRules("ex1"), [{ period: "total", amount_usd: null }]);
  assert.equal(enforce.checkBudgetRules("ex1").allowed, true);
  assert.equal((await personRow("ex1")).status, "exempt");
  const eff = await effective("ex1");
  assert.equal(eff.exempt, true);
  assert.deepEqual(eff.allowances, []);
});

test("overrides: set and add on an exempt person remove the exempt row; add starts from 0", async () => {
  addKey("ex2");
  addKey("ex3");
  addGroup("gx", ["ex3"]);
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "gx", kind: "per_member", period: "daily", amountUsd: 10 },
    null
  );
  for (const keyId of ["ex2", "ex3"]) {
    rules.upsertBudgetRule(
      { scopeType: "key", scopeId: keyId, kind: "per_member", period: "total", amountUsd: null },
      null
    );
  }

  const set = await overridesRoute.POST(
    await req("/api/budget-rules/overrides", "POST", {
      keyIds: ["ex2"],
      op: "set",
      amountUsd: 3,
      period: "daily",
    })
  );
  assert.equal(set.status, 200);
  assert.deepEqual(keyRules("ex2"), [{ period: "daily", amount_usd: 3 }]);
  setSpent("ex2", "daily", 3);
  assert.equal(enforce.checkBudgetRules("ex2").allowed, false);
  assert.equal((await personRow("ex2")).status, "blocked");
  const eff = await effective("ex2");
  assert.equal(eff.exempt, false);
  assert.equal((eff.allowances as Array<Json>)[0].amountUsd, 3);

  const add = await overridesRoute.POST(
    await req("/api/budget-rules/overrides", "POST", {
      keyIds: ["ex3"],
      op: "add",
      amountUsd: 4,
      period: "daily",
    })
  );
  assert.equal(add.status, 200);
  assert.deepEqual(keyRules("ex3"), [{ period: "daily", amount_usd: 4 }]);
  assert.notEqual((await personRow("ex3")).status, "exempt");
});

test("people: an exempt person whose shared pool is used up is blocked", async () => {
  addKey("ex4");
  addGroup("gp", ["ex4"]);
  rules.upsertBudgetRule(
    { scopeType: "group", scopeId: "gp", kind: "pooled", period: "monthly", amountUsd: 20 },
    null
  );
  rules.upsertBudgetRule(
    { scopeType: "key", scopeId: "ex4", kind: "per_member", period: "total", amountUsd: null },
    null
  );
  assert.equal((await personRow("ex4")).status, "exempt");
  counters.sqliteBudgetCounterStore.set(
    {
      subjectType: "group",
      subjectId: "gp",
      period: "monthly",
      windowStart: windows.windowStartMs("monthly", Date.now()),
    },
    20
  );
  assert.equal((await personRow("ex4")).status, "blocked");
  const blocked = await json(
    await peopleRoute.GET(await req("/api/budget-rules/people?status=blocked"))
  );
  assert.deepEqual(
    (blocked.rows as Array<Json>).map((r) => r.keyId),
    ["ex4"]
  );
});

// ---------------------------------------------------------------------------
// Rule edits seed counters only for what is new, and never overwrite a counter
// ---------------------------------------------------------------------------

type Counted = "key" | "group";
function counterKey(type: Counted, id: string, period: "daily" | "monthly") {
  return {
    subjectType: type,
    subjectId: id,
    period,
    windowStart: windows.windowStartMs(period, Date.now()),
  };
}
const readCounter = (type: Counted, id: string, period: "daily" | "monthly") =>
  counters.sqliteBudgetCounterStore.read(counterKey(type, id, period)).spentUsd;
const writeCounter = (type: Counted, id: string, period: "daily" | "monthly", usd: number) =>
  counters.sqliteBudgetCounterStore.set(counterKey(type, id, period), usd);
const counterRowExists = (type: Counted, id: string, period: "daily" | "monthly") =>
  db()
    .prepare(
      "SELECT 1 FROM budget_spend_counters WHERE subject_type = ? AND subject_id = ? AND period = ? AND window_start = ?"
    )
    .get(type, id, period, windows.windowStartMs(period, Date.now())) !== undefined;
function ledgerSpend(keyId: string, amountUsd: number) {
  ledger.recordLedgerEntry({
    apiKeyId: keyId,
    provider: "openai",
    model: "gpt-4o",
    amountUsd,
    success: true,
    timestamp: new Date().toISOString(),
  });
}
async function createRule(body: Json): Promise<{ id: string }> {
  const res = await rulesRoute.POST(await req("/api/budget-rules/rules", "POST", body));
  assert.equal(res.status, 201);
  return (await json(res)).rule as { id: string };
}

test("an amount-only PATCH keeps the pool's spend after a member left", async () => {
  addKey("pa");
  addKey("pb");
  addGroup("gpool", ["pa", "pb"]);
  const pool = await createRule({
    groupId: "gpool",
    kind: "pooled",
    period: "monthly",
    amountUsd: 100,
  });
  enforce.recordBudgetRuleSpend("pa", 40);
  ledgerSpend("pa", 40);
  assert.equal(readCounter("group", "gpool", "monthly"), 40);
  db().prepare("DELETE FROM key_group_members WHERE key_id = 'pa'").run();
  cache.invalidateBudgetPlans();

  const res = await ruleIdRoute.PATCH(
    await req(`/api/budget-rules/rules/${pool.id}`, "PATCH", { amountUsd: 120 }),
    idParams(pool.id)
  );
  assert.equal(res.status, 200);
  assert.equal(readCounter("group", "gpool", "monthly"), 40);
});

test("deleting one rule leaves every other counter alone", async () => {
  addKey("da");
  addGroup("gdel", ["da"]);
  await createRule({ groupId: "gdel", kind: "per_member", period: "monthly", amountUsd: 50 });
  await createRule({ groupId: "gdel", kind: "pooled", period: "monthly", amountUsd: 500 });
  const daily = await createRule({
    groupId: "gdel",
    kind: "per_member",
    period: "daily",
    amountUsd: 5,
  });
  // Counters ahead of the ledger: the ledger is written asynchronously.
  writeCounter("key", "da", "monthly", 9);
  writeCounter("group", "gdel", "monthly", 9);
  ledgerSpend("da", 2);

  const res = await ruleIdRoute.DELETE(
    await req(`/api/budget-rules/rules/${daily.id}`, "DELETE"),
    idParams(daily.id)
  );
  assert.equal(res.status, 200);
  assert.equal(readCounter("key", "da", "monthly"), 9);
  assert.equal(readCounter("group", "gdel", "monthly"), 9);
});

test("creating a daily rule does not touch the monthly pool counter", async () => {
  addKey("ca");
  addGroup("gcreate", ["ca"]);
  await createRule({ groupId: "gcreate", kind: "pooled", period: "monthly", amountUsd: 100 });
  writeCounter("group", "gcreate", "monthly", 40);
  ledgerSpend("ca", 5);

  await createRule({ groupId: "gcreate", kind: "per_member", period: "daily", amountUsd: 10 });
  assert.equal(readCounter("group", "gcreate", "monthly"), 40);
  assert.equal(readCounter("key", "ca", "daily"), 5);
});

test("creating a rule keeps an existing counter row and seeds a missing one from the ledger", async () => {
  addKey("sa");
  addKey("sb");
  addGroup("gseed", ["sa", "sb"]);
  writeCounter("key", "sa", "monthly", 9);
  ledgerSpend("sa", 2);
  ledgerSpend("sb", 3);
  assert.equal(counterRowExists("key", "sb", "monthly"), false);

  await createRule({ groupId: "gseed", kind: "per_member", period: "monthly", amountUsd: 50 });
  assert.equal(readCounter("key", "sa", "monthly"), 9);
  assert.equal(readCounter("key", "sb", "monthly"), 3);
  assert.equal(counterRowExists("group", "gseed", "monthly"), false);

  await createRule({ groupId: "gseed", kind: "pooled", period: "monthly", amountUsd: 500 });
  assert.equal(readCounter("group", "gseed", "monthly"), 5);
});

test("a PATCH that changes the period seeds only the new period", async () => {
  addKey("ma");
  addGroup("gmove", ["ma"]);
  const rule = await createRule({
    groupId: "gmove",
    kind: "per_member",
    period: "daily",
    amountUsd: 10,
  });
  await createRule({ groupId: "gmove", kind: "pooled", period: "daily", amountUsd: 100 });
  writeCounter("key", "ma", "daily", 7);
  writeCounter("group", "gmove", "daily", 7);
  ledgerSpend("ma", 4);

  const res = await ruleIdRoute.PATCH(
    await req(`/api/budget-rules/rules/${rule.id}`, "PATCH", { period: "monthly" }),
    idParams(rule.id)
  );
  assert.equal(res.status, 200);
  assert.equal(readCounter("key", "ma", "monthly"), 4);
  assert.equal(readCounter("key", "ma", "daily"), 7);
  assert.equal(readCounter("group", "gmove", "daily"), 7);
});

test("overrides: adding to a personal budget without a date keeps its end date", async () => {
  addKey("ke1");
  const future = new Date(Date.now() + 10 * 86_400_000).toISOString();
  await overridesRoute.POST(
    await req("/api/budget-rules/overrides", "POST", {
      keyIds: ["ke1"],
      op: "set",
      amountUsd: 70,
      period: "monthly",
      endsAt: future,
    })
  );
  const res = await overridesRoute.POST(
    await req("/api/budget-rules/overrides", "POST", {
      keyIds: ["ke1"],
      op: "add",
      amountUsd: 10,
      period: "monthly",
    })
  );
  assert.equal(res.status, 200);
  const stored = core
    .getDbInstance()
    .prepare(
      "SELECT amount_usd, ends_at FROM budget_rules WHERE scope_type = 'key' AND scope_id = ?"
    )
    .get("ke1") as { amount_usd: number; ends_at: string | null };
  assert.equal(stored.amount_usd, 80);
  assert.equal(new Date(stored.ends_at as string).toISOString(), future);
});

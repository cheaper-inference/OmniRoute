import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

type Period = "daily" | "weekly" | "monthly" | "total";
type Kind = "per_member" | "pooled";
type ErrorBody = { type?: string; error: { type?: string; code?: string; message: string } };

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-budget-wiring-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "budget-wiring-test-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const apiKeys = await import("../../src/lib/db/apiKeys.ts");
const groups = await import("../../src/lib/db/apiKeyGroups.ts");
const rules = await import("../../src/lib/db/budgetRules.ts");
const counters = await import("../../src/lib/db/budgetCounters.ts");
const ledger = await import("../../src/lib/db/costLedger.ts");
const teams = await import("../../src/lib/db/teams.ts");
const cleanup = await import("../../src/lib/db/cleanup.ts");
const policyCore = await import("../../src/lib/db/keyTemplates/policyCore.ts");
const windows = await import("../../src/lib/budget/windows.ts");
const planCache = await import("../../src/lib/budget/planCache.ts");
const resolver = await import("../../src/lib/budget/resolver.ts");
const costRules = await import("../../src/domain/costRules.ts");
const usageHistory = await import("../../src/lib/usage/usageHistory.ts");
const metered = await import("../../src/lib/usage/meteredBudgetPolicy.ts");
const apiKeyPolicy = await import("../../src/shared/utils/apiKeyPolicy.ts");
const errors = await import("../../open-sse/utils/error.ts");
const rateLimiter = await import("../../src/shared/utils/rateLimiter.ts");

rateLimiter.setRateLimiterTestMode(true);

const db = () => core.getDbInstance();
const store = counters.sqliteBudgetCounterStore;
const FLAT_RATE_PROVIDER = "opencode-go";
let seq = 0;

test.beforeEach(() => {
  delete process.env.BUDGET_RULES_MODE;
  delete process.env.BUDGET_RULES_ERROR_POLICY;
  delete process.env.USAGE_LIMIT_IGNORE_UNPRICED;
  process.env.UNPRICED_USAGE_BUDGET_POLICY = "fail_closed";
  planCache.invalidateBudgetPlans();
});

test.after(() => {
  apiKeys.resetApiKeyState();
  costRules.resetCostData();
  usageHistory.clearPendingRequests();
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function newKey() {
  return apiKeys.createApiKey(`wiring-key-${++seq}`, `machine-${seq}`);
}
function newGroup(name = `Group ${++seq}`) {
  return groups.createKeyGroup(name);
}
function groupRule(groupId: string, period: Period, amountUsd: number, kind: Kind = "per_member") {
  return rules.upsertBudgetRule(
    { scopeType: "group", scopeId: groupId, kind, period, amountUsd },
    null
  );
}
function override(keyId: string, period: Period, amountUsd: number | null) {
  return rules.upsertBudgetRule(
    { scopeType: "key", scopeId: keyId, kind: "per_member", period, amountUsd },
    null
  );
}
const ck = (subjectType: "key" | "group", subjectId: string, period: Period) => ({
  subjectType,
  subjectId,
  period,
  windowStart: windows.windowStartMs(period, Date.now()),
});
function counterRows(subjectType: "key" | "group", subjectId: string): number {
  const row = db()
    .prepare(
      "SELECT count(*) AS n FROM budget_spend_counters WHERE subject_type = ? AND subject_id = ?"
    )
    .get(subjectType, subjectId) as { n: number };
  return row.n;
}
function post(url: string, apiKey: string, headers: Record<string, string> = {}) {
  return new Request(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, ...headers },
  });
}
async function body(response: Response): Promise<ErrorBody> {
  return (await response.json()) as ErrorBody;
}

/** A key in a group whose per-member monthly allowance of $10 is used up. */
async function overAllowanceKey(groupName = `Spent ${++seq}`) {
  const key = await newKey();
  const group = newGroup(groupName);
  groupRule(group.id, "monthly", 10);
  groups.addKeyToGroup(key.id, group.id);
  store.set(ck("key", key.id, "monthly"), 10);
  return { key, group };
}

// ── Policy stage ──────────────────────────────────────────────────────────

test("over-allowance key gets 400 budget_allowance_exceeded on an OpenAI path", async () => {
  const { key } = await overAllowanceKey("Engineering");
  const result = await apiKeyPolicy.enforceApiKeyPolicy(
    post("http://localhost/v1/chat/completions", key.key),
    "gpt-4o"
  );
  assert.ok(result.rejection, "the request is rejected");
  assert.equal(result.rejection.status, 400);
  const payload = await body(result.rejection);
  assert.equal(payload.error.code, "budget_allowance_exceeded");
  assert.match(payload.error.message, /Engineering/);
  assert.match(payload.error.message, /resets at \d{4}-\d{2}-\d{2}T/);
});

test("the three budget error codes survive buildErrorBody", () => {
  for (const code of [
    "budget_allowance_exceeded",
    "budget_pool_exceeded",
    "budget_unpriced_usage",
  ]) {
    assert.equal(errors.buildErrorBody(400, "x", undefined, { code }).error.code, code);
  }
});

test("a used-up shared pool gets 400 budget_pool_exceeded", async () => {
  const key = await newKey();
  const group = newGroup("Pool Team");
  groupRule(group.id, "monthly", 50, "pooled");
  groups.addKeyToGroup(key.id, group.id);
  store.set(ck("group", group.id, "monthly"), 50);
  const result = await apiKeyPolicy.enforceApiKeyPolicy(
    post("http://localhost/v1/chat/completions", key.key),
    "gpt-4o"
  );
  assert.equal(result.rejection?.status, 400);
  const payload = await body(result.rejection!);
  assert.equal(payload.error.code, "budget_pool_exceeded");
  assert.match(payload.error.message, /Pool Team/);
});

test("unpriced usage under fail_closed gets 400 budget_unpriced_usage", async () => {
  const key = await newKey();
  override(key.id, "daily", 5);
  store.markUnpriced([ck("key", key.id, "daily")], Date.now() + 1000);
  const result = await apiKeyPolicy.enforceApiKeyPolicy(
    post("http://localhost/v1/chat/completions", key.key),
    "gpt-4o"
  );
  assert.equal(result.rejection?.status, 400);
  assert.equal((await body(result.rejection!)).error.code, "budget_unpriced_usage");
});

test("an Anthropic messages path gets the Anthropic error envelope", async () => {
  const { key } = await overAllowanceKey();
  const result = await apiKeyPolicy.enforceApiKeyPolicy(
    post("http://localhost/v1/messages", key.key),
    "claude-sonnet"
  );
  assert.equal(result.rejection?.status, 400);
  const payload = await body(result.rejection!);
  assert.equal(payload.type, "error");
  assert.equal(payload.error.type, "invalid_request_error");
  assert.match(payload.error.message, /budget/i);
});

test("GET /v1/files/x/content is never rejected by budget rules", async () => {
  const { key } = await overAllowanceKey();
  const request = new Request("http://localhost/v1/files/x/content", {
    method: "GET",
    headers: { Authorization: `Bearer ${key.key}` },
  });
  const result = await apiKeyPolicy.enforceApiKeyPolicy(request, null);
  assert.equal(result.rejection, null);
});

test("a deferred chat request passes the stage; the metered candidate gate rejects, flat-rate stays usable", async () => {
  const { key } = await overAllowanceKey();
  const result = await apiKeyPolicy.enforceApiKeyPolicy(
    post("http://localhost/v1/chat/completions", key.key),
    "gpt-4o",
    { meteredBudget: "defer-to-candidate" }
  );
  assert.equal(result.rejection, null);

  const rejection = metered.rejectIfMeteredBudgetExceeded(key.id, "openai", "openai/gpt-4o");
  assert.equal(rejection?.status, 429);
  assert.equal((await body(rejection!)).error.code, "BUDGET_EXCEEDED");
  assert.equal(
    metered.rejectIfMeteredBudgetExceeded(key.id, FLAT_RATE_PROVIDER, "opencode-go/model"),
    null
  );
});

test("store failure with fail_closed produces a sanitized 503 on non-deferred policy paths", async (t) => {
  const key = await newKey();
  override(key.id, "monthly", 10);
  t.mock.method(store, "read", () => {
    throw new Error("synthetic private store detail");
  });
  process.env.BUDGET_RULES_ERROR_POLICY = "fail_closed";
  const result = await apiKeyPolicy.enforceApiKeyPolicy(
    post("http://localhost/v1/chat/completions", key.key),
    "gpt-4o"
  );
  assert.equal(result.rejection?.status, 503);
  const payload = await body(result.rejection!);
  assert.equal(payload.error.code, "budget_unavailable");
  assert.match(payload.error.message, /budget.*unavailable/i);
  assert.doesNotMatch(payload.error.message, /private store detail/);

  const anthropic = await apiKeyPolicy.enforceApiKeyPolicy(
    post("http://localhost/v1/messages", key.key),
    "claude-sonnet"
  );
  assert.equal(anthropic.rejection?.status, 503);
  const anthropicPayload = await body(anthropic.rejection!);
  assert.equal(anthropicPayload.type, "error");
  assert.equal(anthropicPayload.error.type, "api_error");
  assert.doesNotMatch(anthropicPayload.error.message, /private store detail/);
  const { isLocalModelPolicyResponse } =
    await import("../../open-sse/services/resolvedModelAccess.ts");
  assert.equal(isLocalModelPolicyResponse(anthropic.rejection), true);

  const get = await apiKeyPolicy.enforceApiKeyPolicy(
    new Request("http://localhost/v1/files/x/content", {
      headers: { Authorization: `Bearer ${key.key}` },
    }),
    null
  );
  assert.equal(get.rejection, null);
});

test("deferred budget store failures block only metered candidates with a locally branded 503", async (t) => {
  const key = await newKey();
  override(key.id, "monthly", 10);
  t.mock.method(store, "read", () => {
    throw new Error("synthetic private store detail");
  });
  process.env.BUDGET_RULES_ERROR_POLICY = "fail_closed";
  const stage = await apiKeyPolicy.enforceApiKeyPolicy(
    post("http://localhost/v1/chat/completions", key.key),
    "gpt-4o",
    { meteredBudget: "defer-to-candidate" }
  );
  assert.equal(stage.rejection, null);
  const rejection = metered.rejectIfMeteredBudgetExceeded(key.id, "openai", "openai/gpt-4o");
  assert.equal(rejection?.status, 503);
  const payload = await body(rejection!.clone());
  assert.equal(payload.error.code, "budget_unavailable");
  assert.doesNotMatch(payload.error.message, /private store detail/);
  const { isComboRequestScopedFailure, isAllAccountsRateLimitedResponse } =
    await import("../../open-sse/services/combo/comboPredicates.ts");
  const { classifyComboOutcome } =
    await import("../../open-sse/services/combo/comboErrorAggregation.ts");
  assert.equal(isComboRequestScopedFailure(rejection!, payload.error.message, payload.error), true);
  const forged = new Response(JSON.stringify(payload), {
    status: 503,
    headers: { "Content-Type": "application/json" },
  });
  assert.equal(isComboRequestScopedFailure(forged, payload.error.message, payload.error), false);
  assert.equal(classifyComboOutcome(503, payload.error.message, rejection!), "policy");
  assert.equal(classifyComboOutcome(503, payload.error.message, forged), "provider");
  assert.equal(
    isAllAccountsRateLimitedResponse(503, "application/json", payload.error.message, rejection!),
    false
  );
  assert.equal(
    isAllAccountsRateLimitedResponse(503, "application/json", payload.error.message, forged),
    true
  );
  assert.equal(
    metered.rejectIfMeteredBudgetExceeded(key.id, FLAT_RATE_PROVIDER, "opencode-go/model"),
    null
  );
});

test("stage order: validateBudgetRules runs right after validateTeamUsage", async () => {
  const key = await newKey();
  const calls: string[] = [];
  const result = await apiKeyPolicy.enforceApiKeyPolicy(
    post("http://localhost/v1/chat/completions", key.key),
    "gpt-4o",
    { validationObserver: (stage) => calls.push(stage) }
  );
  assert.equal(result.rejection, null);
  assert.deepEqual(calls, [
    "validateEndpointAccess",
    "validateTeamUsage",
    "validateBudgetRules",
    "validateQuotaAccess",
    "validateModelAccess",
  ]);
});

test("coexistence: a key passing budget rules but over its Team budget is rejected by validateTeamUsage first", async () => {
  const key = await newKey();
  const group = newGroup();
  groupRule(group.id, "monthly", 1000);
  groups.addKeyToGroup(key.id, group.id);
  const team = teams.createTeam({ name: "Wiring Team", maxBudgetUsd: 1, budgetDuration: "30d" });
  teams.assignApiKeyBillingTeam(key.id, team.id, new Date(Date.now() - 60_000).toISOString());
  await usageHistory.saveRequestUsage(
    {
      provider: "openai",
      model: "synthetic-team-model",
      apiKeyId: key.id,
      success: true,
      tokens: { input: 10, output: 0, cost_usd: 5 },
      timestamp: new Date().toISOString(),
    },
    { deduplicate: false }
  );
  const calls: string[] = [];
  const result = await apiKeyPolicy.enforceApiKeyPolicy(
    post("http://localhost/v1/chat/completions", key.key),
    "gpt-4o",
    { validationObserver: (stage) => calls.push(stage) }
  );
  assert.equal(result.rejection?.status, 400);
  // `team_budget_exceeded` is not on the public-identifier allowlist, so the code is
  // projected away; the message identifies the Team budget.
  assert.match((await body(result.rejection!)).error.message, /team reached its shared usage/);
  assert.deepEqual(calls, ["validateEndpointAccess", "validateTeamUsage"]);
});

test("coexistence: a key over its usage_limit_* is rejected independently of budget rules", async () => {
  const key = await newKey();
  const group = newGroup();
  groupRule(group.id, "monthly", 1000);
  groups.addKeyToGroup(key.id, group.id);
  await apiKeys.updateApiKeyPermissions(key.id, {
    usageLimitEnabled: true,
    dailyUsageLimitUsd: 1,
  });
  apiKeys.clearApiKeyCaches();
  await usageHistory.saveRequestUsage(
    {
      provider: "cursor",
      model: "auto",
      apiKeyId: key.id,
      success: true,
      tokens: { input: 1_000_000, output: 1_000_000 },
      timestamp: new Date().toISOString(),
    },
    { deduplicate: false }
  );
  const calls: string[] = [];
  const result = await apiKeyPolicy.enforceApiKeyPolicy(
    post("http://localhost/v1/chat/completions", key.key),
    "gpt-4o",
    { validationObserver: (stage) => calls.push(stage) }
  );
  assert.ok(result.rejection, "the usage limit rejects");
  assert.doesNotMatch(String((await body(result.rejection)).error.code), /^budget_/);
  assert.deepEqual(calls, [], "the usage limit rejects before any access stage runs");
});

// ── Cost recording ─────────────────────────────────────────────────────────

test("recordCost increments the plan's key and pool counters", async () => {
  const key = await newKey();
  const group = newGroup();
  groupRule(group.id, "monthly", 10);
  groupRule(group.id, "daily", 100, "pooled");
  groups.addKeyToGroup(key.id, group.id);
  const before = store.read(ck("key", key.id, "monthly")).spentUsd;
  costRules.recordCost(key.id, 2.5);
  assert.equal(store.read(ck("key", key.id, "monthly")).spentUsd, before + 2.5);
  assert.equal(store.read(ck("group", group.id, "daily")).spentUsd, 2.5);
});

test("the unpriced recording site marks the key's counters", async () => {
  const key = await newKey();
  override(key.id, "weekly", 20);
  assert.equal(store.read(ck("key", key.id, "weekly")).unpricedAt, null);
  costRules.recordUnpricedBudgetUsage(key.id, { provider: "cursor", model: "auto" });
  assert.notEqual(store.read(ck("key", key.id, "weekly")).unpricedAt, null);
});

// ── Group lifecycle: invalidation, seeding, cleanup ─────────────────────────

test("addKeyToGroup invalidates the cached plan", async () => {
  const key = await newKey();
  const group = newGroup();
  groupRule(group.id, "monthly", 10);
  assert.equal(resolver.resolveBudgetPlan(key.id).allowances.length, 0);
  groups.addKeyToGroup(key.id, group.id);
  assert.equal(resolver.resolveBudgetPlan(key.id).allowances.length, 1);
});

test("removeKeyFromGroup invalidates the cached plan", async () => {
  const key = await newKey();
  const group = newGroup();
  groupRule(group.id, "monthly", 10);
  groups.addKeyToGroup(key.id, group.id);
  assert.equal(resolver.resolveBudgetPlan(key.id).allowances.length, 1);
  groups.removeKeyFromGroup(key.id, group.id);
  assert.equal(resolver.resolveBudgetPlan(key.id).allowances.length, 0);
});

test("updateKeyGroup (rename and deactivation) invalidates the cached plan", async () => {
  const key = await newKey();
  const group = newGroup("Before");
  groupRule(group.id, "monthly", 10);
  groups.addKeyToGroup(key.id, group.id);
  assert.equal(resolver.resolveBudgetPlan(key.id).allowances[0]?.label, "Before");
  groups.updateKeyGroup(group.id, { name: "After" });
  assert.equal(resolver.resolveBudgetPlan(key.id).allowances[0]?.label, "After");
  groups.updateKeyGroup(group.id, { isActive: false });
  assert.equal(resolver.resolveBudgetPlan(key.id).allowances.length, 0);
});

test("deleteKeyGroup invalidates the plan and leaves no rule or counter", async () => {
  const key = await newKey();
  const group = newGroup();
  groupRule(group.id, "monthly", 10);
  groupRule(group.id, "monthly", 100, "pooled");
  groups.addKeyToGroup(key.id, group.id);
  costRules.recordCost(key.id, 1);
  assert.equal(resolver.resolveBudgetPlan(key.id).allowances.length, 1);
  assert.ok(counterRows("group", group.id) > 0);

  assert.equal(groups.deleteKeyGroup(group.id), true);
  assert.equal(resolver.resolveBudgetPlan(key.id).allowances.length, 0);
  const left = db()
    .prepare("SELECT count(*) AS n FROM budget_rules WHERE scope_type = 'group' AND scope_id = ?")
    .get(group.id) as { n: number };
  assert.equal(left.n, 0);
  assert.equal(counterRows("group", group.id), 0);
});

test("addKeyToGroup seeds the new member's counters from the ledger, once, and never the pool", async () => {
  const key = await newKey();
  const group = newGroup();
  groupRule(group.id, "monthly", 10);
  groupRule(group.id, "monthly", 100, "pooled");
  ledger.recordLedgerEntry({ apiKeyId: key.id, provider: "openai", model: "m", amountUsd: 3 });

  assert.equal(groups.addKeyToGroup(key.id, group.id), true);
  assert.equal(store.read(ck("key", key.id, "monthly")).spentUsd, 3);
  assert.equal(store.read(ck("group", group.id, "monthly")).spentUsd, 0, "pool not seeded");

  store.set(ck("key", key.id, "monthly"), 7);
  assert.equal(groups.addKeyToGroup(key.id, group.id), true, "already a member");
  assert.equal(store.read(ck("key", key.id, "monthly")).spentUsd, 7, "no reseed when no row");
});

test("a seeding failure never breaks the group membership change", async () => {
  const key = await newKey();
  const group = newGroup();
  groupRule(group.id, "monthly", 10);
  db().exec("ALTER TABLE request_cost_ledger RENAME TO request_cost_ledger_hidden");
  try {
    assert.equal(groups.addKeyToGroup(key.id, group.id), true);
  } finally {
    db().exec("ALTER TABLE request_cost_ledger_hidden RENAME TO request_cost_ledger");
  }
  assert.deepEqual(
    groups.getGroupMembers(group.id).map((m) => m.keyId),
    [key.id]
  );
});

test("deleteApiKey removes the key's overrides and counters", async () => {
  const key = await newKey();
  override(key.id, "monthly", 10);
  costRules.recordCost(key.id, 1);
  assert.ok(counterRows("key", key.id) > 0);

  assert.equal(await apiKeys.deleteApiKey(key.id), true);
  const left = db()
    .prepare("SELECT count(*) AS n FROM budget_rules WHERE scope_type = 'key' AND scope_id = ?")
    .get(key.id) as { n: number };
  assert.equal(left.n, 0);
  assert.equal(counterRows("key", key.id), 0);
});

test("cleanupBudgetCounters prunes windows older than the retained ones and runs in auto-cleanup", async () => {
  const key = await newKey();
  const old = windows.windowStartMs("daily", Date.now() - 10 * 86_400_000);
  store.set({ subjectType: "key", subjectId: key.id, period: "daily", windowStart: old }, 1);
  store.set(ck("key", key.id, "daily"), 2);

  const result = await cleanup.cleanupBudgetCounters();
  assert.equal(result.errors, 0);
  assert.ok(result.deleted >= 1);
  assert.equal(counterRows("key", key.id), 1, "the current window survives");

  store.set({ subjectType: "key", subjectId: key.id, period: "daily", windowStart: old }, 1);
  const auto = await cleanup.runAutoCleanup();
  assert.equal(auto.results.budgetCounters?.deleted, 1, "auto-cleanup prunes budget counters");
});

// ── Key templates ────────────────────────────────────────────────────────────

test("key templates disclose personal budget overrides as excluded, like the billing team", async () => {
  const key = await newKey();
  override(key.id, "monthly", 25);
  const rows = policyCore.readKeyPolicyRows(db(), key.id);
  assert.ok(rows);
  assert.equal(rows.unclassified.length, 0);
  assert.equal(rows.excluded.budgetOverrides, 1);
  const { warnings } = policyCore.snapshotToTemplatePolicy(rows, Date.now());
  const warning = warnings.find((w) => w.code === "BUDGET_OVERRIDE_EXCLUDED");
  assert.ok(warning, "the override is disclosed");
  assert.equal(warning.requiresAcknowledgement, true);
});

// tests/integration/combo-matrix/metered-budget-eligibility.test.ts
//
// End-to-end routing proof for the metered dollar budget as a CANDIDATE
// constraint rather than a pre-routing verdict.
//
// The budget is scoped by apiKeyId and used to be enforced before any provider
// was resolved, so a spent allowance rejected the whole request — taking down
// flat-rate subscription capacity that the allowance does not pay for. These
// tests drive the real chat pipeline and assert on WHICH upstream was actually
// dispatched, so they fail if the budget ever regains routing authority or
// loses its power to stop unbudgeted metered spend.
//
// openai is metered. claude (the Claude Code plan) is flat-rate — see
// FLAT_RATE_SUBSCRIPTION_PROVIDER_IDS in src/lib/usage/flatRateProviders.ts.
import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import { createComboRoutingHarness } from "../_comboRoutingHarness.ts";

// This suite covers budget eligibility. B6's background handoff summary can
// outlive the harness reset and be counted by the next case's recording fetch.
const previousUniversalHandoffEnabled = process.env.UNIVERSAL_CONTEXT_HANDOFF_ENABLED;
process.env.UNIVERSAL_CONTEXT_HANDOFF_ENABLED = "false";

const h = await createComboRoutingHarness("combo-metered-budget");
const {
  BaseExecutor,
  combosDb,
  handleChat,
  buildRequest,
  seedApiKey,
  seedConnection,
  resetStorage,
} = h;
const costRules = await import("../../../src/domain/costRules.ts");
const providersDb = await import("../../../src/lib/db/providers.ts");

function body(model: string) {
  return { model, stream: false, messages: [{ role: "user", content: `route ${model}` }] };
}

/** A key whose daily allowance is configured, and optionally already spent. */
async function keyWithBudget({ limitUsd, spentUsd }: { limitUsd: number; spentUsd: number }) {
  const key = await seedApiKey({ name: "budgeted" });
  costRules.setBudget(key.id, { dailyLimitUsd: limitUsd, resetInterval: "daily" });
  if (spentUsd > 0) costRules.recordCost(key.id, spentUsd);
  return key;
}

async function seedMixedCombo(name: string) {
  await seedConnection("openai", { apiKey: "sk-openai-budget" });
  await seedConnection("claude", { apiKey: "sk-claude-budget" });
  await combosDb.createCombo({
    name,
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0 },
    // Metered first: if the budget ever selected a provider instead of merely
    // filtering, this ordering is what would expose it.
    models: ["openai/gpt-4o-mini", "claude/claude-sonnet-4-6"],
  });
}

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await resetStorage();
  costRules.resetCostData();
});
test.afterEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = h.originalRetryDelayMs;
  costRules.resetCostData();
  await resetStorage();
});
test.after(async () => {
  try {
    await h.cleanup();
  } finally {
    if (previousUniversalHandoffEnabled === undefined) {
      delete process.env.UNIVERSAL_CONTEXT_HANDOFF_ENABLED;
    } else {
      process.env.UNIVERSAL_CONTEXT_HANDOFF_ENABLED = previousUniversalHandoffEnabled;
    }
  }
});

test("B1: with allowance remaining, normal routing is unchanged — the metered target still wins", async () => {
  await seedMixedCombo("b-budget-ok");
  const key = await keyWithBudget({ limitUsd: 100, spentUsd: 1 });
  h.installRecordingFetch();

  const r = await handleChat(buildRequest({ body: body("b-budget-ok"), authKey: key.key }));
  assert.equal(r.status, 200);
  assert.deepEqual(h.providersSeen(), ["openai"]);
});

test("B4: with the allowance spent, the metered target is filtered out and normal routing selects the flat-rate one", async () => {
  await seedMixedCombo("b-budget-spent");
  const key = await keyWithBudget({ limitUsd: 10, spentUsd: 25 });
  h.installRecordingFetch();

  const r = await handleChat(buildRequest({ body: body("b-budget-spent"), authKey: key.key }));

  assert.equal(r.status, 200, "flat-rate capacity must still serve the request");
  assert.deepEqual(h.providersSeen(), ["claude"]);
  assert.ok(
    !h.providersSeen().includes("openai"),
    "no metered transport may occur once the allowance is spent"
  );
});

test("B3: with the allowance spent and only metered candidates, the request fails closed and nothing is dispatched", async () => {
  await seedConnection("openai", { apiKey: "sk-openai-only" });
  await combosDb.createCombo({
    name: "b-metered-only",
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0 },
    models: ["openai/gpt-4o-mini"],
  });
  const key = await keyWithBudget({ limitUsd: 10, spentUsd: 25 });
  h.installRecordingFetch();

  const r = await handleChat(buildRequest({ body: body("b-metered-only"), authKey: key.key }));

  assert.notEqual(r.status, 200);
  assert.deepEqual(h.providersSeen(), [], "not one metered upstream call may be made");
});

test("B5: with the allowance spent and the flat-rate candidate unhealthy, the request fails closed", async () => {
  await seedConnection("openai", { apiKey: "sk-openai-unhealthy" });
  await seedConnection("claude", { apiKey: "sk-claude-unhealthy", isActive: false });
  await combosDb.createCombo({
    name: "b-flat-rate-down",
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0 },
    models: ["openai/gpt-4o-mini", "claude/claude-sonnet-4-6"],
  });
  const key = await keyWithBudget({ limitUsd: 10, spentUsd: 25 });
  h.installRecordingFetch();

  const r = await handleChat(buildRequest({ body: body("b-flat-rate-down"), authKey: key.key }));

  assert.notEqual(r.status, 200);
  assert.deepEqual(
    h.providersSeen(),
    [],
    "a spent allowance must never fall through to metered capacity"
  );
});

test("B6: once the allowance is raised, the metered target is routed to again", async () => {
  await seedMixedCombo("b-budget-restored");
  const key = await keyWithBudget({ limitUsd: 10, spentUsd: 25 });
  h.installRecordingFetch();

  const blocked = await handleChat(
    buildRequest({ body: body("b-budget-restored"), authKey: key.key })
  );
  assert.equal(blocked.status, 200);
  assert.deepEqual(h.providersSeen(), ["claude"]);

  costRules.setBudget(key.id, { dailyLimitUsd: 1000, resetInterval: "daily" });
  const restored = await handleChat(
    buildRequest({ body: body("b-budget-restored"), authKey: key.key })
  );
  assert.equal(restored.status, 200);
  assert.deepEqual(h.providersSeen(), ["claude", "openai"]);
});

test("a single metered model outside any combo still fails closed when the allowance is spent", async () => {
  await seedConnection("openai", { apiKey: "sk-openai-direct" });
  const key = await keyWithBudget({ limitUsd: 10, spentUsd: 25 });
  h.installRecordingFetch();

  const r = await handleChat(buildRequest({ body: body("openai/gpt-4o-mini"), authKey: key.key }));

  assert.equal(r.status, 429);
  assert.deepEqual(h.providersSeen(), []);
});

test("a single FLAT-RATE model outside any combo is served while the allowance is spent", async () => {
  await seedConnection("claude", { apiKey: "sk-claude-direct" });
  const key = await keyWithBudget({ limitUsd: 10, spentUsd: 25 });
  h.installRecordingFetch();

  const r = await handleChat(
    buildRequest({ body: body("claude/claude-sonnet-4-6"), authKey: key.key })
  );

  assert.equal(r.status, 200);
  assert.deepEqual(h.providersSeen(), ["claude"]);
});

test("a budget refusal leaves the provider connection healthy — it is a local verdict, not an upstream one", async () => {
  const conn = await seedConnection("openai", { apiKey: "sk-openai-health" });
  const key = await keyWithBudget({ limitUsd: 10, spentUsd: 25 });
  h.installRecordingFetch();

  const refused = await handleChat(
    buildRequest({ body: body("openai/gpt-4o-mini"), authKey: key.key })
  );
  assert.equal(refused.status, 429);

  // The account was never even selected, so nothing about it may have changed.
  // Reading the row is the assertion that matters: a behavioural retry can pass
  // while the connection is quietly cooling, because an all-accounts-cooled
  // provider still gets a last-resort attempt.
  const after = (await providersDb.getProviderConnectionById(
    (conn as { id: string }).id
  )) as Record<string, unknown> | null;
  assert.ok(after);
  assert.equal(
    after!.rateLimitedUntil ?? null,
    null,
    "a local budget refusal must not cool the account"
  );
  assert.equal(after!.lastErrorType ?? null, null);
  assert.equal(after!.testStatus, "active");

  // And it is usable the moment the allowance returns.
  costRules.setBudget(key.id, { dailyLimitUsd: 1000, resetInterval: "daily" });
  const served = await handleChat(
    buildRequest({ body: body("openai/gpt-4o-mini"), authKey: key.key })
  );
  assert.equal(served.status, 200);
  assert.deepEqual(h.providersSeen(), ["openai"]);
});

test("B7/B8: a served flat-rate request stays visible in telemetry and still does not move the allowance", async () => {
  await seedConnection("claude", { apiKey: "sk-claude-accounting" });
  const key = await seedApiKey({ name: "accounting" });
  costRules.setBudget(key.id, { dailyLimitUsd: 10, resetInterval: "daily" });
  h.installRecordingFetch();

  const before = costRules.getCostSummary(key.id).totalCostPeriod;
  const r = await handleChat(
    buildRequest({ body: body("claude/claude-sonnet-4-6"), authKey: key.key })
  );
  assert.equal(r.status, 200);

  // Observability: the request is still recorded, with its provider and model.
  await h.callLogsDb.waitForCallLogSaves(10_000);
  const logged = await h.getLatestCallLog();
  assert.ok(logged, "flat-rate traffic must not disappear from the request log");
  assert.equal((logged as { provider?: string }).provider, "claude");

  // Budget consumption: unchanged. The subscription is not paid for out of the
  // metered allowance, so the allowance must not move.
  assert.equal(costRules.getCostSummary(key.id).totalCostPeriod, before);
});

async function keyWithUnavailableRules(t: TestContext) {
  const { upsertBudgetRule } = await import("../../../src/lib/db/budgetRules.ts");
  const { sqliteBudgetCounterStore } = await import("../../../src/lib/db/budgetCounters.ts");
  const key = await seedApiKey({ name: "store-unavailable" });
  upsertBudgetRule(
    { scopeType: "key", scopeId: key.id, kind: "per_member", period: "monthly", amountUsd: 10 },
    null
  );
  const previous = process.env.BUDGET_RULES_ERROR_POLICY;
  process.env.BUDGET_RULES_ERROR_POLICY = "fail_closed";
  t.after(() => {
    if (previous === undefined) delete process.env.BUDGET_RULES_ERROR_POLICY;
    else process.env.BUDGET_RULES_ERROR_POLICY = previous;
  });
  const read = sqliteBudgetCounterStore.read.bind(sqliteBudgetCounterStore);
  const failure = t.mock.method(
    sqliteBudgetCounterStore,
    "read",
    (counter: Parameters<typeof read>[0]) => {
      if (counter.subjectId === key.id) throw new Error("synthetic private store detail");
      return read(counter);
    }
  );
  return { key, failure };
}

test("strict Budget Rules store outage skips the metered target but preserves flat-rate fallback", async (t) => {
  await seedMixedCombo("b-rule-store-outage");
  const { key, failure } = await keyWithUnavailableRules(t);
  h.installRecordingFetch();

  const result = await handleChat(
    buildRequest({ body: body("b-rule-store-outage"), authKey: key.key })
  );
  assert.equal(result.status, 200, await result.clone().text());
  assert.deepEqual(h.providersSeen(), ["claude"], "only the flat-rate candidate may be dispatched");
  assert.ok(failure.mock.callCount() > 0, "the metered counter actually failed");
});

test("strict Budget Rules store outage on metered-only priority and round-robin combos is a local 503", async (t) => {
  const conn = await seedConnection("openai", { apiKey: "sk-openai-store-outage" });
  assert.ok(conn);
  for (const strategy of ["priority", "round-robin"] as const) {
    await combosDb.createCombo({
      name: `b-rule-store-${strategy}`,
      strategy,
      config: { maxRetries: 0, retryDelayMs: 0 },
      models: ["openai/gpt-4o-mini"],
    });
  }
  const { key, failure } = await keyWithUnavailableRules(t);
  h.installRecordingFetch();
  for (const strategy of ["priority", "round-robin"] as const) {
    const result = await handleChat(
      buildRequest({ body: body(`b-rule-store-${strategy}`), authKey: key.key })
    );
    assert.equal(result.status, 503, await result.clone().text());
    const payload = await result.json();
    assert.equal(payload.error.code, "budget_unavailable");
    assert.doesNotMatch(payload.error.message, /private store detail/);
    assert.doesNotMatch(payload.error.message, /provider —/i);
    if (strategy === "round-robin") assert.match(payload.error.message, /local policy —/i);
  }
  assert.ok(failure.mock.callCount() >= 2);
  assert.deepEqual(h.providersSeen(), []);
  const after = await providersDb.getProviderConnectionById(String(conn.id));
  assert.ok(after);
  assert.equal(after.rateLimitedUntil ?? null, null);
  assert.equal(after.lastErrorType ?? null, null);
  assert.equal(after.testStatus, "active");
});

// A child in execute mode is a black-box target. Its 503 must retain the trusted
// provenance across both terminal aggregation and the parent's response wrapper.
for (const strategy of ["priority", "round-robin"] as const) {
  test(`nested ${strategy} Budget Rules outage retains local policy provenance`, async (t) => {
    const { isLocalModelPolicyResponse } =
      await import("../../../open-sse/services/resolvedModelAccess.ts");
    await seedConnection("openai", { apiKey: "sk-openai-nested-store-outage" });
    const child = await combosDb.createCombo({
      name: `b-store-child-${strategy}`,
      strategy,
      config: { maxRetries: 0, retryDelayMs: 0 },
      models: ["openai/gpt-4o-mini"],
    });
    const parent = await combosDb.createCombo({
      name: `b-store-parent-${strategy}`,
      strategy: "priority",
      config: { nestedComboMode: "execute", maxRetries: 0, retryDelayMs: 0 },
      models: [{ kind: "combo-ref", comboName: child.name }],
    });
    const { key, failure } = await keyWithUnavailableRules(t);
    h.installRecordingFetch();
    const response = await handleChat(
      buildRequest({ body: body(String(parent.name)), authKey: key.key })
    );
    assert.equal(response.status, 503, await response.clone().text());
    assert.ok(
      isLocalModelPolicyResponse(response),
      "nested terminal 503 must keep the trusted marker"
    );
    assert.equal((await response.json()).error.code, "budget_unavailable");
    assert.ok(failure.mock.callCount() > 0);
    assert.deepEqual(h.providersSeen(), []);
  });
}

test("deferred budget rejection through Messages POST uses the Anthropic envelope and trusted marker", async (t) => {
  const { POST } = await import("../../../src/app/api/v1/messages/route.ts");
  const { isLocalModelPolicyResponse } =
    await import("../../../open-sse/services/resolvedModelAccess.ts");
  await seedConnection("openai", { apiKey: "sk-openai-messages-store-outage" });
  const { key, failure } = await keyWithUnavailableRules(t);
  h.installRecordingFetch();
  const models = ["openai/gpt-4o-mini"];
  for (const strategy of ["priority", "round-robin"] as const) {
    const comboName = `b-messages-${strategy}`;
    await combosDb.createCombo({
      name: comboName,
      strategy,
      config: { maxRetries: 0, retryDelayMs: 0 },
      models: ["openai/gpt-4o-mini"],
    });
    models.push(comboName);
  }
  for (const model of models) {
    const request = buildRequest({
      url: "http://localhost/v1/messages",
      headers: { "anthropic-version": "2023-06-01" },
      body: { ...body(model), max_tokens: 128 },
      authKey: key.key,
    });
    const response = await POST(request, {});
    assert.equal(response.status, 503, await response.clone().text());
    const payload = await response.json();
    assert.equal(payload.type, "error");
    assert.equal(payload.error.type, "api_error");
    assert.equal(payload.error.code, "budget_unavailable");
    assert.doesNotMatch(payload.error.message, /private store detail/);
    assert.ok(isLocalModelPolicyResponse(response));
  }
  assert.ok(failure.mock.callCount() > 0);
  assert.deepEqual(h.providersSeen(), []);
});

// Mixed outcomes must not acquire a local marker merely because their final
// failing unit was a trusted refusal or an upstream copied its public code.
test("mixed execute-mode failures cannot inherit the final local policy marker", async () => {
  const { handleComboChat } = await import("../../../open-sse/services/combo.ts");
  const { isLocalModelPolicyResponse } =
    await import("../../../open-sse/services/resolvedModelAccess.ts");
  const { budgetRulesUnavailableResponse } =
    await import("../../../src/lib/usage/budgetRuleLimits.ts");
  const calls: string[] = [];
  const child = {
    name: "b-mixed-child",
    strategy: "priority",
    models: ["openai/gpt-4o-mini"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const parent = {
    name: "b-mixed-parent",
    strategy: "priority",
    models: ["claude/claude-sonnet-4-6", { kind: "combo-ref", comboName: child.name }],
    config: { nestedComboMode: "execute", maxRetries: 0, retryDelayMs: 0 },
  };
  const noop = () => {};
  const response = await handleComboChat({
    body: { messages: [{ role: "user", content: "test" }] },
    combo: parent,
    allCombos: [parent, child],
    handleSingleModel: async (_body, model) => {
      calls.push(model);
      const local = budgetRulesUnavailableResponse();
      // Copy body and status, NOT the process-local marker.
      return model.startsWith("claude/")
        ? new Response(await local.text(), {
            status: 503,
            headers: { "Content-Type": "application/json" },
          })
        : local;
    },
    isModelAvailable: async () => true,
    log: { info: noop, warn: noop, debug: noop, error: noop },
    settings: {},
  });
  assert.deepEqual(calls, ["claude/claude-sonnet-4-6", "openai/gpt-4o-mini"]);
  assert.equal(response.status, 503);
  assert.equal(isLocalModelPolicyResponse(response), false);
  const payload = await response.json();
  assert.match(payload.error.message, /provider —/i);
  assert.match(payload.error.message, /local policy —/i);
});

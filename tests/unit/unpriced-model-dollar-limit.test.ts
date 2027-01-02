/**
 * A model without a price is refused for a key under a dollar limit, and only that model. Before,
 * one request to it closed the whole key, its budget or its team (#12341, #14604).
 */
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("unpriced-model-limit");
const { apiKeysDb, buildOpenAIResponse, buildRequest, combosDb, handleChat, seedConnection } =
  harness;
const costRules = await import("../../src/domain/costRules.ts");
const teams = await import("../../src/lib/db/teams.ts");
const keyQuota = await import("../../src/lib/db/keyQuota.ts");
const budgetRules = await import("../../src/lib/db/budgetRules.ts");
const keyGroups = await import("../../src/lib/db/apiKeyGroups.ts");
const planCache = await import("../../src/lib/budget/planCache.ts");
const usageHistory = await import("../../src/lib/usage/usageHistory.ts");
const { calculateCostDetailed } = await import("../../src/lib/usage/costCalculator.ts");

const UNPRICED = "siliconflow/deepseek-ai/DeepSeek-V3";
const UNPRICED_TOO = "mistral/mistral-large-latest";
const PRICED = "groq/openai/gpt-oss-120b";
const REPORTS_ITS_COST = "xai/grok-4.3";
const FREE_NO_SIGN_IN = "aihorde/koboldcpp/Llama-3.2-3B-Instruct";
const FLAT_PLAN = "opencode-go/glm-5.3";
const USAGE_LIMIT = { usageLimitEnabled: true, dailyUsageLimitUsd: 50 };

type Key = { id: string; key: string };
type Reply = {
  status: number;
  type?: string;
  code?: string;
  errorType?: string;
  message: string;
  sent: string[];
};

let sent: string[] = [];
let failing = "";

/** xAI answers in the Responses format and sends the cost of the request with the usage. */
function xaiResponse(model: string): Response {
  const content = [{ type: "output_text", text: "ok", annotations: [] }];
  return Response.json({
    id: "resp_xai",
    object: "response",
    status: "completed",
    model,
    output: [{ id: "msg_xai", type: "message", role: "assistant", status: "completed", content }],
    usage: {
      input_tokens: 1000,
      output_tokens: 100,
      total_tokens: 1100,
      cost_in_usd_ticks: 20_000_000,
    },
  });
}

async function start(providers: string[]) {
  await harness.resetStorage();
  delete process.env.USAGE_LIMIT_IGNORE_UNPRICED;
  delete process.env.BUDGET_RULES_MODE;
  process.env.UNPRICED_USAGE_BUDGET_POLICY = "fail_closed";
  costRules.resetCostData();
  planCache.invalidateBudgetPlans();
  for (const provider of providers) await seedConnection(provider);
  sent = [];
  failing = "";
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const host = new URL(input instanceof Request ? input.url : String(input)).host;
    const { model } = JSON.parse(String(init?.body ?? "{}")) as { model?: string };
    if (!model) return new Response("{}", { status: 404 });
    sent.push(model);
    if (failing && model === failing) {
      return Response.json({ error: { message: "Internal error" } }, { status: 500 });
    }
    if (host.endsWith("x.ai")) return xaiResponse(model);
    const usage = { prompt_tokens: 1000, completion_tokens: 100, total_tokens: 1100 };
    return buildOpenAIResponse("ok", model, usage);
  }) as typeof fetch;
}

test.beforeEach(() => start(["siliconflow", "mistral", "groq", "xai", "opencode-go"]));

test.after(() => harness.cleanup());

async function newKey(permissions: Record<string, unknown> = {}): Promise<Key> {
  const key = await apiKeysDb.createApiKey(`key-${crypto.randomUUID()}`, "machine-test");
  await apiKeysDb.updateApiKeyPermissions(key.id, permissions);
  apiKeysDb.clearApiKeyCaches();
  return key;
}

function usageRows(key: Key): number {
  const row = harness.core
    .getDbInstance()
    .prepare("SELECT COUNT(*) AS n FROM usage_history WHERE api_key_id = ?")
    .get(key.id) as { n: number };
  return row.n;
}

async function ask(key: Key, model: string, path = "chat/completions"): Promise<Reply> {
  const before = sent.length;
  const rows = usageRows(key);
  const prompt = `hello ${crypto.randomUUID()}`;
  const input =
    path === "responses" ? { input: prompt } : { messages: [{ role: "user", content: prompt }] };
  const response = await handleChat(
    buildRequest({
      url: `http://localhost/v1/${path}`,
      authKey: key.key,
      body: { model, stream: false, max_tokens: 64, ...input },
    })
  );
  const body = (await response.json()) as {
    type?: string;
    error?: { type?: string; code?: string; message?: string };
  };
  // Usage is written after the response; the next request must see it.
  if (response.ok) assert.ok(await harness.waitFor(() => usageRows(key) > rows), "usage is saved");
  return {
    status: response.status,
    type: body.type,
    code: body.error?.code,
    errorType: body.error?.type,
    message: body.error?.message ?? "",
    sent: sent.slice(before),
  };
}

function assertRefused(reply: Reply, ...models: string[]) {
  assert.equal(reply.status, 400);
  assert.equal(reply.code, "model_price_missing");
  assert.equal(reply.errorType, "invalid_request_error");
  for (const model of models) assert.ok(reply.message.includes(model), reply.message);
  assert.match(reply.message, /no configured price/);
  assert.match(reply.message, /Choose another model, or ask an administrator to add a price/);
  assert.deepEqual(reply.sent, []);
}

function assertServed(reply: Reply, model: string) {
  assert.equal(reply.status, 200, reply.message);
  assert.deepEqual(reply.sent, [model.slice(model.indexOf("/") + 1)]);
}

/** Each dollar limit a key can be under, and the key of a colleague who shares it. */
const LIMITS: Record<string, () => Promise<{ key: Key; colleague?: Key }>> = {
  "daily usage limit": async () => ({ key: await newKey(USAGE_LIMIT) }),
  "weekly usage limit": async () => ({
    key: await newKey({ usageLimitEnabled: true, weeklyUsageLimitUsd: 50 }),
  }),
  "five-hour usage limit": async () => ({
    key: await newKey({ usageLimitEnabled: true, fiveHourUsageLimitUsd: 50 }),
  }),
  "team budget": async () => {
    const team = teams.createTeam({ name: "Team", maxBudgetUsd: 50, budgetDuration: "1d" });
    const [key, colleague] = [await newKey(), await newKey()];
    for (const { id } of [key, colleague]) teams.assignApiKeyBillingTeam(id, team.id);
    return { key, colleague };
  },
  "key budget": async () => {
    const key = await newKey();
    costRules.setBudget(key.id, { dailyLimitUsd: 50 });
    return { key };
  },
  "monthly quota": async () => {
    const key = await newKey();
    keyQuota.upsertKeyQuotaLimits(key.id, { monthlyAmountUsd: 50 });
    return { key };
  },
  "budget rule": async () => {
    const key = await newKey();
    const group = keyGroups.createKeyGroup("Group");
    keyGroups.addGroupPermission(group.id, "*", "allow");
    budgetRules.upsertBudgetRule(
      {
        scopeType: "group",
        scopeId: group.id,
        kind: "per_member",
        period: "monthly",
        amountUsd: 50,
      },
      null
    );
    keyGroups.addKeyToGroup(key.id, group.id);
    planCache.invalidateBudgetPlans();
    return { key };
  },
};

for (const [name, setUp] of Object.entries(LIMITS)) {
  test(`${name}: only the model without a price is refused`, async () => {
    const { key, colleague } = await setUp();
    assertRefused(await ask(key, UNPRICED), UNPRICED);
    assertServed(await ask(key, PRICED), PRICED);
    assertRefused(await ask(key, UNPRICED), UNPRICED);
    if (colleague) assertServed(await ask(colleague, PRICED), PRICED);
  });
}

test("a key without a dollar limit keeps every model", async () => {
  const key = await newKey();
  assertServed(await ask(key, UNPRICED), UNPRICED);
  assertServed(await ask(key, UNPRICED), UNPRICED);
  const switchedOff = await newKey({ usageLimitEnabled: false, dailyUsageLimitUsd: 50 });
  assertServed(await ask(switchedOff, UNPRICED), UNPRICED);
});

test("the refusal follows the shape of the client's API", async () => {
  const key = await newKey(USAGE_LIMIT);
  const messages = await ask(key, UNPRICED, "messages");
  assertRefused(messages, UNPRICED);
  assert.equal(messages.type, "error");
  const responses = await ask(key, UNPRICED, "responses");
  assertRefused(responses, UNPRICED);
  assert.equal(responses.type, undefined);
});

test("a refused request is logged once, for the key that sent it", async () => {
  const key = await newKey(USAGE_LIMIT);
  await combosDb.createCombo({
    name: "no-price",
    strategy: "priority",
    models: [UNPRICED, UNPRICED_TOO],
  });
  for (const model of [UNPRICED, "no-price"]) {
    const rows = usageRows(key);
    assertRefused(await ask(key, model), UNPRICED);
    assert.ok(await harness.waitFor(() => usageRows(key) > rows), "the refusal is saved");
    assert.equal(usageRows(key), rows + 1);
  }
  const saved = harness.core
    .getDbInstance()
    .prepare("SELECT model, status, success FROM usage_history WHERE api_key_id = ? ORDER BY id")
    .all(key.id);
  assert.deepEqual(
    saved.map((row: unknown) => ({ ...(row as object) })),
    [
      { model: UNPRICED, status: "400", success: 0 },
      { model: "no-price", status: "400", success: 0 },
    ]
  );
});

test("a combo skips the model without a price and serves the next one", async () => {
  await combosDb.createCombo({ name: "mixed", strategy: "priority", models: [UNPRICED, PRICED] });
  await combosDb.createCombo({
    name: "rotation",
    strategy: "round-robin",
    models: [UNPRICED, PRICED],
  });
  const key = await newKey(USAGE_LIMIT);
  for (const combo of ["mixed", "rotation", "mixed", "rotation"]) {
    const reply = await ask(key, combo);
    assert.equal(reply.status, 200, reply.message);
    assert.deepEqual(reply.sent, ["openai/gpt-oss-120b"]);
  }
  // The refusal says nothing about the provider: a key without a limit still reaches it.
  const unlimited = await ask(await newKey(), "mixed");
  assert.deepEqual(unlimited.sent, ["deepseek-ai/DeepSeek-V3"]);
});

test("a combo with no priced model names the models that need a price", async () => {
  await combosDb.createCombo({
    name: "unpriced",
    strategy: "priority",
    models: [UNPRICED, UNPRICED_TOO],
  });
  assertRefused(await ask(await newKey(USAGE_LIMIT), "unpriced"), UNPRICED, UNPRICED_TOO);
});

test("a fusion judge or a pipeline step without a price is refused before anything is sent", async () => {
  const PRICED_TOO = "groq/llama-3.3-70b-versatile";
  const config = { judgeModel: UNPRICED };
  const combos = [
    { name: "judged", strategy: "fusion", models: [PRICED, PRICED_TOO], config },
    { name: "chained", strategy: "pipeline", models: [PRICED, UNPRICED] },
  ];
  const key = await newKey(USAGE_LIMIT);
  for (const combo of combos) {
    await combosDb.createCombo(combo);
    const rows = usageRows(key);
    assertRefused(await ask(key, combo.name), UNPRICED);
    assert.ok(await harness.waitFor(() => usageRows(key) > rows), "the refusal is saved");
    assert.equal((await ask(await newKey(), combo.name)).status, 200);
  }

  // A panel member without a price is only left out, and the judge still answers.
  const models = [UNPRICED, PRICED, PRICED_TOO];
  await combosDb.createCombo({
    name: "panel",
    strategy: "fusion",
    models,
    config: { judgeModel: PRICED },
  });
  const reply = await ask(key, "panel");
  assert.equal(reply.status, 200, reply.message);
  assert.equal(reply.sent.length, 3);
  assert.ok(!reply.sent.includes("deepseek-ai/DeepSeek-V3"));
});

test("a shadow copy does not change the answer of the request it copies", async () => {
  const gate = await import("../../src/sse/handlers/chat/unpricedModelGate.ts");
  const key = await newKey(USAGE_LIMIT);
  const apiKeyInfo = await apiKeysDb.getApiKeyMetadata(key.key);
  const priced = { provider: "groq", model: "openai/gpt-oss-120b", modelStr: PRICED };
  const unpriced = { provider: "mistral", model: "mistral-large-latest", modelStr: UNPRICED_TOO };
  const failed = () => Response.json({ error: { message: "All targets failed" } }, { status: 503 });

  // The combo's only target is refused, and its copy has a price.
  const request = {};
  assert.equal(await gate.refusesUnpricedModel({ request, apiKeyInfo, ...unpriced }, true), true);
  assert.equal(await gate.refusesUnpricedModel({ request, apiKeyInfo, ...priced }, false), false);
  const body = (await gate.settleUnpricedCombo(request, failed()).json()) as Record<
    string,
    unknown
  >;
  assert.equal((body.error as { code?: string }).code, "model_price_missing");

  // Nothing of the combo was checked, and its copy is refused.
  const other = {};
  assert.equal(
    await gate.refusesUnpricedModel({ request: other, apiKeyInfo, ...unpriced }, false),
    true
  );
  assert.equal(gate.settleUnpricedCombo(other, failed()).status, 503);
});

test("a combo whose priced model fails keeps that model's error", async () => {
  await combosDb.createCombo({ name: "down", strategy: "priority", models: [UNPRICED, PRICED] });
  failing = "openai/gpt-oss-120b";
  const reply = await ask(await newKey(USAGE_LIMIT), "down");
  assert.equal(reply.status, 500);
  assert.notEqual(reply.code, "model_price_missing");
});

test("auto picks a priced model for a key under a limit", async () => {
  // One priced model, and every Mistral model ahead of it has no price.
  await start(["mistral", "groq"]);
  const key = await newKey(USAGE_LIMIT);
  for (let request = 0; request < 2; request++) {
    const reply = await ask(key, "auto");
    assert.equal(reply.status, 200, reply.message);
    assert.deepEqual(reply.sent, ["openai/gpt-oss-120b"]);
  }
});

test("a provider that sends its cost with the response needs no configured price", async () => {
  const key = await newKey(USAGE_LIMIT);
  assertServed(await ask(key, REPORTS_ITS_COST), REPORTS_ITS_COST);
  assertServed(await ask(key, REPORTS_ITS_COST), REPORTS_ITS_COST);
  assertServed(await ask(key, PRICED), PRICED);
});

test("the latest requests tell whether any other provider sends its cost", async () => {
  let clock = Date.now();
  const record = (tokens: Record<string, number>, success = true) =>
    usageHistory.saveRequestUsage({
      provider: "siliconflow",
      model: "another-model",
      success,
      status: success ? "200" : "500",
      tokens: { input: 10, output: 10, ...tokens },
      timestamp: new Date((clock += 1000)).toISOString(),
    });
  await record({ cost_usd: 0.002 });
  await record({}, false);
  assertServed(await ask(await newKey(USAGE_LIMIT), UNPRICED), UNPRICED);

  for (let i = 0; i < 5; i++) await record({});
  assertRefused(await ask(await newKey(USAGE_LIMIT), UNPRICED), UNPRICED);
});

test("counting unpriced usage as zero leaves every model open", async () => {
  process.env.UNPRICED_USAGE_BUDGET_POLICY = "count_as_zero";
  const key = await newKey(USAGE_LIMIT);
  assertServed(await ask(key, UNPRICED), UNPRICED);
  assertServed(await ask(key, UNPRICED), UNPRICED);

  delete process.env.UNPRICED_USAGE_BUDGET_POLICY;
  process.env.USAGE_LIMIT_IGNORE_UNPRICED = "true";
  const budgeted = await newKey();
  costRules.setBudget(budgeted.id, { dailyLimitUsd: 50 });
  keyQuota.upsertKeyQuotaLimits(budgeted.id, { monthlyAmountUsd: 50 });
  assertServed(await ask(budgeted, UNPRICED), UNPRICED);
  assertServed(await ask(budgeted, UNPRICED), UNPRICED);
});

test("budget rules in shadow mode refuse nothing", async () => {
  process.env.BUDGET_RULES_MODE = "shadow";
  const { key } = await LIMITS["budget rule"]();
  assertServed(await ask(key, UNPRICED), UNPRICED);
  assertServed(await ask(key, UNPRICED), UNPRICED);
});

test("a flat plan stays outside the key budget and inside the usage limit", async () => {
  const { key } = await LIMITS["key budget"]();
  assertServed(await ask(key, FLAT_PLAN), FLAT_PLAN);
  assertServed(await ask(key, FLAT_PLAN), FLAT_PLAN);
  assertRefused(await ask(await newKey(USAGE_LIMIT), FLAT_PLAN), FLAT_PLAN);
});

test("a free provider without sign-in costs zero and closes nothing", async () => {
  for (const name of ["daily usage limit", "team budget", "key budget", "monthly quota"]) {
    const { key } = await LIMITS[name]();
    assertServed(await ask(key, FREE_NO_SIGN_IN), FREE_NO_SIGN_IN);
    assertServed(await ask(key, FREE_NO_SIGN_IN), FREE_NO_SIGN_IN);
    assertServed(await ask(key, PRICED), PRICED);
  }
  // A local CLI has no sign-in here either, but it signs in to an account with a plan.
  const { priced } = await calculateCostDetailed("auggie", "sonnet4.6", { input: 1 });
  assert.equal(priced, false);
});

test("unpriced usage that is already in the window still closes the key", async () => {
  const key = await newKey(USAGE_LIMIT);
  await usageHistory.saveRequestUsage({
    apiKeyId: key.id,
    provider: "siliconflow",
    model: "deepseek-ai/DeepSeek-V3",
    success: true,
    status: "200",
    tokens: { input: 10, output: 10 },
    timestamp: new Date().toISOString(),
  });
  const reply = await ask(key, PRICED);
  assert.equal(reply.status, 400);
  assert.match(reply.message, /usage includes models with no configured price/);
});

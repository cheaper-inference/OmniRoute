import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-auto-budget-"));
process.env.DATA_DIR = dataDir;
process.env.HOME = dataDir;

const { handleComboChat } = await import("@omniroute/open-sse/services/combo");
const { resetDbInstance } = await import("@/lib/db/core");
const { createCombo } = await import("@/lib/db/combos");
const { createProviderConnection } = await import("@/lib/db/providers");
const { setLKGP, updatePricing, updateSettings } = await import("@/lib/db/settings");
const { flushProxyLogsSync } = await import("@/lib/proxyLogger");
const { closeCallLogSaves } = await import("@/lib/usage/callLogs");
const { NOAUTH_PROVIDERS } = await import("@/shared/constants/providers");
const { getCircuitBreaker } = await import("@/shared/utils/circuitBreaker");
const { getSelfHealingManager } =
  await import("@omniroute/open-sse/services/autoCombo/selfHealing");
const { POST } = await import("@/app/api/v1/chat/completions/handler");

const cheap = "openai/gpt-4o-mini";
const pricey = "claude/claude-sonnet-4-6";
const between = 0.001;
const belowAll = 0.0000001;

test.before(async () => {
  await updatePricing({
    openai: { "gpt-4o-mini": { input: 2, output: 2 } },
    claude: { "claude-sonnet-4-6": { input: 1_000, output: 1_000 } },
    cheaperinference: { "deepseek-v4-flash": { input: 1_000, output: 1_000 } },
  });
});

test.after(async () => {
  await closeCallLogSaves();
  flushProxyLogsSync();
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

async function dispatch(
  name: string,
  options: {
    routerStrategy?: "rules" | "lkgp";
    budgetCap?: number;
    budgetFallback?: "cheapest" | "strict";
    storedBudget?: boolean;
    failModel?: string;
    candidatePool?: string[];
  } = {}
) {
  const routerStrategy = options.routerStrategy ?? "rules";
  if (routerStrategy === "lkgp") await setLKGP(name, name, "claude");
  const budget = { budgetCap: options.budgetCap, budgetFallback: options.budgetFallback };
  const attempts: string[] = [];
  const response = await handleComboChat({
    body: { messages: [{ role: "user", content: "Please answer with OK." }], stream: false },
    combo: {
      id: name,
      name,
      strategy: "auto",
      models: [pricey, cheap],
      config: { maxRetries: 0 },
      autoConfig: {
        routerStrategy,
        explorationRate: 0,
        ...(options.storedBudget ? budget : {}),
        ...(options.candidatePool ? { candidatePool: options.candidatePool } : {}),
      },
    },
    handleSingleModel: async (_body, model) => {
      attempts.push(model);
      if (options.failModel === model) {
        return Response.json({ error: { message: "Fixture unavailable" } }, { status: 503 });
      }
      return Response.json({
        choices: [{ message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
      });
    },
    isModelAvailable: async () => true,
    log: { debug() {}, info() {}, warn() {}, error() {} },
    settings: null,
    relayOptions: options.storedBudget ? null : budget,
    allCombos: null,
  });
  return { status: response.status, attempts };
}

test("no cap preserves explicit last-known-good provider selection", async () => {
  assert.deepEqual(await dispatch("no-cap-lkgp", { routerStrategy: "lkgp" }), {
    status: 200,
    attempts: [pricey],
  });
});

test("a stored soft cap beats an over-budget last-known-good provider", async () => {
  assert.deepEqual(
    await dispatch("stored-cap-lkgp", {
      routerStrategy: "lkgp",
      budgetCap: between,
      budgetFallback: "cheapest",
      storedBudget: true,
    }),
    { status: 200, attempts: [cheap] }
  );
});

test("an implicit soft request cap excludes expensive retries after the rules pick", async () => {
  const result = await dispatch("request-cap-rules", { budgetCap: between, failModel: cheap });
  assert.equal(result.status, 503);
  assert.ok(result.attempts.length > 0);
  assert.ok(
    result.attempts.every((model) => model === cheap),
    JSON.stringify(result.attempts)
  );
});

test("the soft cap picks the cheapest candidate when all exceed it", async () => {
  assert.deepEqual(
    await dispatch("all-over-lkgp", {
      routerStrategy: "lkgp",
      budgetCap: belowAll,
      budgetFallback: "cheapest",
    }),
    { status: 200, attempts: [cheap] }
  );
});

test("a cheaper model outside the configured pool cannot suppress its eligible provider", async () => {
  assert.deepEqual(
    await dispatch("candidate-pool", { budgetCap: between, candidatePool: ["claude"] }),
    { status: 200, attempts: [pricey] }
  );
});

test("retries can use a second eligible model when both fit the cap", async () => {
  assert.deepEqual(
    await dispatch("both-affordable", {
      routerStrategy: "lkgp",
      budgetCap: 1,
      failModel: pricey,
    }),
    { status: 200, attempts: [pricey, cheap] }
  );
});

test("the cost rule stays active through the all-excluded recovery path", async () => {
  assert.deepEqual(
    await dispatch("pool-recovery", {
      routerStrategy: "lkgp",
      budgetCap: belowAll,
      candidatePool: ["mistral"],
    }),
    { status: 200, attempts: [cheap] }
  );
});

test("an over-budget half-open candidate does not participate in Rules healing", async (t) => {
  const breaker = getCircuitBreaker("claude");
  const state = breaker.getStatus();
  t.mock.method(breaker, "getStatus", () => ({ ...state, state: "HALF_OPEN" }));
  const healer = getSelfHealingManager();
  const evaluate = t.mock.method(healer, "evaluate");

  assert.deepEqual(await dispatch("half-open", { budgetCap: between }), {
    status: 200,
    attempts: [cheap],
  });
  assert.ok(!evaluate.mock.calls.some(({ arguments: [provider] }) => provider === "claude"));
});

test("an all-over strict request still rejects before dispatch", async () => {
  assert.deepEqual(
    await dispatch("strict-cap-lkgp", {
      routerStrategy: "lkgp",
      budgetCap: belowAll,
      budgetFallback: "strict",
    }),
    { status: 402, attempts: [] }
  );
});

test("chat completions applies the request cap to fallback dispatches", async (t) => {
  await updateSettings({ blockedProviders: Object.keys(NOAUTH_PROVIDERS) });
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "Fixture connection",
    apiKey: "fixture-only",
    isActive: true,
    testStatus: "active",
  });
  await createProviderConnection({
    provider: "cheaperinference",
    authType: "apikey",
    name: "Second fixture connection",
    apiKey: "fixture-only",
    isActive: true,
    testStatus: "active",
  });
  const name = "auto/soft-budget-fixture";
  await createCombo({
    name,
    strategy: "auto",
    models: ["cheaperinference/deepseek-v4-flash", cheap],
    config: { maxRetries: 0, auto: { explorationRate: 0 } },
  });

  const attempts: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const { model } = JSON.parse(String(init?.body));
    const host = model === "gpt-4o-mini" ? "api.openai.com" : "api.cheaperinference.com";
    assert.equal(String(input), `https://${host}/v1/chat/completions`);
    attempts.push(model);
    if (model === "gpt-4o-mini") {
      return Response.json({ error: { message: "Fixture unavailable" } }, { status: 503 });
    }
    return Response.json({
      id: "chatcmpl-budget-fixture",
      choices: [{ message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 5, completion_tokens: 1, total_tokens: 6 },
    });
  });

  const response = await POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-OmniRoute-Budget": String(between),
        "X-OmniRoute-Budget-Fallback": "cheapest",
      },
      body: JSON.stringify({
        model: name,
        messages: [{ role: "user", content: "Please answer with OK." }],
        max_tokens: 16,
        stream: false,
      }),
    })
  );
  assert.equal(response.status, 503, await response.text());
  assert.ok(attempts.length > 0);
  assert.ok(
    attempts.every((model) => model === "gpt-4o-mini"),
    JSON.stringify(attempts)
  );
});

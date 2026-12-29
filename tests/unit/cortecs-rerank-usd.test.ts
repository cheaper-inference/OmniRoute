import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const fixture = fs.mkdtempSync(path.join(os.tmpdir(), "rerank-accounting-"));
const savedEnv = { ...process.env };
process.env.DATA_DIR = fixture;
process.env.APP_LOG_TO_FILE = "false";
process.env.RERANK_REMOTE_PROVIDER_NODES = "true";
process.env.API_KEY_SECRET = "synthetic-rerank-secret";
const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const keys = await import("../../src/lib/db/apiKeys.ts");
const costs = await import("../../src/domain/costRules.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { POST } = await import("../../src/app/api/v1/rerank/route.ts");
const originalFetch = globalThis.fetch;
const model = "ranked/bge-reranker-v2-m3";
const responseBody = {
  results: [{ index: 0, relevance_score: 0.9 }],
  usage: { prompt_tokens: 1234, completion_tokens: 0, total_tokens: 1234, cost: 0.34 },
};

test.beforeEach(async () => {
  await waitForCallLogSaves(10000);
  globalThis.fetch = originalFetch;
  costs.resetCostData();
  keys.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(fixture, { recursive: true, force: true });
  fs.mkdirSync(fixture, { recursive: true });
});
test.after(async () => {
  globalThis.fetch = originalFetch;
  await waitForCallLogSaves(10000);
  keys.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(fixture, { recursive: true, force: true });
  for (const key of Object.keys(process.env)) if (!(key in savedEnv)) delete process.env[key];
  Object.assign(process.env, savedEnv);
});

async function seed(limit = 10, origin = "https://api.cortecs.ai/v1", prefix = "ranked") {
  await providers.createProviderNode({
    id: "openai-compatible-rerank-fixture",
    type: "openai-compatible",
    apiType: "chat",
    name: "Synthetic reranker",
    prefix,
    baseUrl: origin,
  });
  const connection = await providers.createProviderConnection({
    provider: "openai-compatible-rerank-fixture",
    authType: "apikey",
    name: "Synthetic connection",
    apiKey: "synthetic-upstream-key",
    isActive: true,
  });
  invalidateDbCache("nodes");
  invalidateDbCache("connections");
  const key = await keys.createApiKey("Synthetic rerank caller", "synthetic-machine");
  keys.clearApiKeyCaches();
  costs.setBudget(key.id, { dailyLimitUsd: limit, resetInterval: "daily" });
  return { key, connection };
}

function request(secret: string, selectedModel = model) {
  return new Request("http://localhost/v1/rerank", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${secret}` },
    body: JSON.stringify({
      model: selectedModel,
      query: "Query alpha",
      documents: ["Passage alpha", "Passage beta"],
    }),
  });
}

function mockUpstream(
  body: unknown = responseBody,
  status = 200,
  url = "https://api.cortecs.ai/v1/rerank"
) {
  let calls = 0;
  globalThis.fetch = async (input, init) => {
    assert.equal(String(input), url, "no unmocked HTTP request is allowed");
    assert.equal(new Headers(init?.headers).get("authorization"), "Bearer synthetic-upstream-key");
    assert.equal(
      new Headers(init?.headers).get("x-cortecs-cost-unit"),
      url.startsWith("https://api.cortecs.ai/") ? "USD" : null
    );
    calls++;
    return Response.json(body, { status });
  };
  return () => calls;
}

test("the serialized Cortecs HTTP request asks for USD and records the returned fraction once", async () => {
  const { key } = await seed();
  const cost = 0.000004466;
  let calls = 0;
  globalThis.fetch = async (url, init) => {
    calls++;
    assert.equal(String(url), "https://api.cortecs.ai/v1/rerank");
    assert.equal(init?.method, "POST");
    assert.equal(new Headers(init?.headers).get("x-cortecs-cost-unit"), "USD");
    const serialized = JSON.parse(String(init?.body));
    assert.equal(serialized.model, "bge-reranker-v2-m3");
    assert.deepEqual(serialized.documents, ["Passage alpha", "Passage beta"]);
    assert.equal(serialized.query, "Query alpha");
    return Response.json({ ...responseBody, usage: { ...responseBody.usage, cost } });
  };
  const response = await POST(request(key.key), {});
  assert.equal(response.status, 200);
  assert.equal(Number(response.headers.get("x-omniroute-response-cost")), cost);
  const row = core
    .getDbInstance()
    .prepare<{
      provider_cost_usd: number;
      provider_credits: number | null;
      billing_unit: string;
      billing_quantity: number;
    }>("SELECT provider_cost_usd,provider_credits,billing_unit,billing_quantity FROM usage_history")
    .get();
  assert.equal(row?.provider_cost_usd, cost);
  assert.equal(row?.provider_credits, null);
  assert.equal(row?.billing_unit, "request");
  assert.equal(row?.billing_quantity, 1);
  await waitForCallLogSaves(10000);
  const ledger = core
    .getDbInstance()
    .prepare<{ amount_usd: number; service_tier: string }>(
      "SELECT amount_usd, service_tier FROM request_cost_ledger"
    )
    .all();
  assert.deepEqual(ledger, [{ amount_usd: cost, service_tier: "modal" }]);
  assert.equal(calls, 1);
});

test("the existing /rerank fallback retains the USD header and charges its success once", async () => {
  const { key } = await seed();
  const targets: string[] = [];
  globalThis.fetch = async (url, init) => {
    targets.push(String(url));
    assert.equal(new Headers(init?.headers).get("x-cortecs-cost-unit"), "USD");
    if (String(url) === "https://api.cortecs.ai/v1/rerank") {
      return Response.json({ message: "not found" }, { status: 404 });
    }
    assert.equal(String(url), "https://api.cortecs.ai/rerank");
    return Response.json(responseBody);
  };
  const response = await POST(request(key.key), {});
  assert.equal(response.status, 200);
  assert.equal(Number(response.headers.get("x-omniroute-response-cost")), responseBody.usage.cost);
  assert.deepEqual(targets, ["https://api.cortecs.ai/v1/rerank", "https://api.cortecs.ai/rerank"]);
  await waitForCallLogSaves(10000);
  assert.deepEqual(
    core.getDbInstance().prepare("SELECT amount_usd FROM request_cost_ledger").all(),
    [{ amount_usd: responseBody.usage.cost }]
  );
});

test("a whole-dollar USD cost is not mistaken for integer credits", async () => {
  const { key } = await seed(100);
  mockUpstream({ ...responseBody, usage: { ...responseBody.usage, cost: 17 } });
  const response = await POST(request(key.key), {});
  assert.equal(response.status, 200);
  assert.equal(Number(response.headers.get("x-omniroute-response-cost")), 17);
  assert.deepEqual(
    core
      .getDbInstance()
      .prepare("SELECT provider_credits,provider_cost_usd FROM usage_history")
      .get(),
    { provider_credits: null, provider_cost_usd: 17 }
  );
});

test("missing USD does not create a priced usage row or ledger debit", async () => {
  const { key } = await seed();
  mockUpstream({ ...responseBody, usage: { prompt_tokens: 1234, cost_usd: 10 } });
  const result = await POST(request(key.key), {});
  assert.equal(result.status, 200);
  assert.equal(result.headers.get("x-omniroute-response-cost"), null);
  assert.equal(result.headers.get("x-omniroute-cost-status"), "unknown");
  const db = core.getDbInstance();
  assert.deepEqual(db.prepare("SELECT provider_cost_usd,tokens_input FROM usage_history").get(), {
    provider_cost_usd: null,
    tokens_input: 0,
  });
  assert.equal(
    db.prepare<{ n: number }>("SELECT COUNT(*) AS n FROM request_cost_ledger").get()?.n,
    0
  );
});

test("a Cortecs-shaped response from another host does not activate the USD contract", async () => {
  const { key } = await seed(10, "https://rerank.example.com/v1");
  mockUpstream(responseBody, 200, "https://rerank.example.com/v1/rerank");
  assert.equal((await POST(request(key.key), {})).status, 200);
  const db = core.getDbInstance();
  assert.deepEqual(db.prepare("SELECT provider_cost_usd FROM usage_history").get(), {
    provider_cost_usd: null,
  });
  assert.equal(
    db.prepare<{ n: number }>("SELECT COUNT(*) AS n FROM request_cost_ledger").get()?.n,
    0
  );
});

test("the built-in Cortecs route uses the same reported USD accounting", async () => {
  await providers.createProviderConnection({
    provider: "cortecs",
    authType: "apikey",
    name: "Synthetic built-in connection",
    apiKey: "synthetic-upstream-key",
    isActive: true,
  });
  const key = await keys.createApiKey("Synthetic built-in caller", "synthetic-machine");
  const calls = mockUpstream();
  const response = await POST(request(key.key, "cortecs/bge-reranker-v2-m3"), {});
  assert.equal(response.status, 200, await response.clone().text());
  assert.equal(Number(response.headers.get("x-omniroute-response-cost")), 0.34);
  assert.equal(calls(), 1);
  assert.equal(await waitForCallLogSaves(10000), true);
  const db = core.getDbInstance();
  assert.deepEqual(db.prepare("SELECT provider_cost_usd FROM usage_history").all(), [
    { provider_cost_usd: 0.34 },
  ]);
  assert.deepEqual(db.prepare("SELECT amount_usd FROM request_cost_ledger").all(), [
    { amount_usd: 0.34 },
  ]);
});

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-systemone-eu-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "systemone-eu-fixture-secret";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection, createProviderNode } =
  await import("../../src/lib/db/providers.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { getUsageHistory } = await import("../../src/lib/usage/usageHistory.ts");
const { POST } = await import("../../src/app/api/v1/systemone/route.ts");

const EU_NODE = "openai-compatible-chat-decisions-eu";
const EU_BASE = "https://eu.openrouter.ai/api/v1";
const EU_DECISIONS = "https://eu.openrouter.ai/api/alpha/decisions";
const GLOBAL_BASE = "https://openrouter.ai/api/v1";
const MODEL = "microsoft/microsoft-decision-1.1";
const EU_MODEL = "eu-openrouter/" + MODEL;
const GLOBAL_MODEL = "openrouter/" + MODEL;
const EU_KEY = "fixture-regional-decisions-key";
const GLOBAL_KEY = "fixture-global-decisions-key";
const questions = {
  category: {
    type: "choice",
    instructions: "Classify the request.",
    criteria: { planning: "Schedule or move a meeting.", billing: "An invoice or a payment." },
  },
};
const answer = {
  model: MODEL,
  answers: { category: { type: "choice", choice: "planning", confidence: 0.97 } },
  usage: { input_tokens: 31, output_tokens: 1, cost: 0.000001302 },
};
const fetchAnswer: typeof fetch = async () => Response.json(answer);

function seedConnection(provider: string, apiKey: string, baseUrl: string) {
  return createProviderConnection({
    provider,
    apiKey,
    authType: "apikey",
    name: apiKey,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl },
  });
}

async function seedCallerKey(name: string, connection: { id: string }, allowedModel: string) {
  const { key } = await createApiKey(name, "systemone-eu-test", [], {
    allowedConnections: [connection.id],
    allowedModels: [allowedModel],
  });
  return key;
}

let euCaller: string;
let wrongConnectionCaller: string;
let wrongModelCaller: string;
let wrongBaseCaller: string;
let globalCaller: string;

test.before(async () => {
  const node = {
    type: "openai-compatible",
    apiType: "chat",
    name: "Regional OpenRouter",
    id: EU_NODE,
    prefix: "eu-openrouter",
    baseUrl: EU_BASE + "/",
  };
  await createProviderNode(node);
  await createProviderNode({
    ...node,
    id: "openai-compatible-chat-decisions-global",
    prefix: "other-openrouter",
    baseUrl: GLOBAL_BASE,
  });
  const eu = await seedConnection(EU_NODE, EU_KEY, EU_BASE);
  const global = await seedConnection("openrouter", GLOBAL_KEY, GLOBAL_BASE);
  const wrongBase = await seedConnection(EU_NODE, "fixture-wrong-base-key", GLOBAL_BASE);
  euCaller = await seedCallerKey("regional", eu, EU_MODEL);
  wrongConnectionCaller = await seedCallerKey("wrong-connection", global, EU_MODEL);
  wrongModelCaller = await seedCallerKey("wrong-model", eu, GLOBAL_MODEL);
  wrongBaseCaller = await seedCallerKey("wrong-base", wrongBase, EU_MODEL);
  globalCaller = await seedCallerKey("global", global, GLOBAL_MODEL);
});

test.after(async () => {
  await waitForCallLogSaves(2_000);
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function request(
  model: string,
  key: string,
  state: unknown = "Classify this request",
  signal?: AbortSignal
) {
  return new Request("http://localhost/v1/systemone", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: "Bearer " + key },
    body: JSON.stringify({ model, state, questions, provider: { zdr: true } }),
    signal,
  });
}

test("System One sends typed English and French decisions to the EU endpoint", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", fetchAnswer);
  const states = [
    "Move the planning meeting to Tuesday.",
    { demande: "Décaler la réunion à mardi." },
  ];
  for (const [index, state] of states.entries()) {
    const response = await POST(request(EU_MODEL, euCaller, state));
    assert.equal(response.status, 200, await response.clone().text());
    assert.deepEqual(await response.json(), answer);
    const [url, init] = upstream.mock.calls[index].arguments;
    assert.equal(String(url), EU_DECISIONS);
    assert.ok(init);
    assert.equal(init.method, "POST");
    assert.equal(init.redirect, "error");
    assert.equal(new Headers(init.headers).get("authorization"), "Bearer " + EU_KEY);
    assert.deepEqual(JSON.parse(String(init.body)), {
      model: MODEL,
      state,
      questions,
      provider: { zdr: true },
    });
  }
  assert.equal(upstream.mock.callCount(), states.length);
  const usage = await getUsageHistory({ provider: EU_NODE, model: MODEL });
  assert.equal(usage.length, states.length);
  for (const row of usage) {
    assert.equal(row.apiKeyName, "regional");
    assert.equal(row.providerCostUsd, answer.usage.cost);
  }
});

test("regional Decisions rejects wrong scopes, base URLs and unqualified models", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", fetchAnswer);
  const rejected = [
    { model: EU_MODEL, key: wrongConnectionCaller, status: 403 },
    { model: EU_MODEL, key: wrongModelCaller, status: 403 },
    { model: EU_MODEL, key: wrongBaseCaller, status: 400 },
    { model: "other-openrouter/" + MODEL, key: euCaller, status: 400 },
    { model: "missing-regional-provider/" + MODEL, key: euCaller, status: 400 },
    { model: "eu-openrouter/openai/gpt-6-luna-decisions", key: euCaller, status: 400 },
  ];
  for (const { model, key, status } of rejected) {
    const response = await POST(request(model, key));
    assert.equal(response.status, status, await response.text());
  }
  assert.equal(upstream.mock.callCount(), 0);
});

test("regional Decisions reports an upstream failure without falling back globally", async (t) => {
  const fetchFailure: typeof fetch = async () =>
    Response.json(
      { error: { message: "Regional provider unavailable: " + EU_KEY } },
      { status: 503 }
    );
  const upstream = t.mock.method(globalThis, "fetch", fetchFailure);
  const response = await POST(request(EU_MODEL, euCaller));
  assert.equal(response.status, 503);
  const message = await response.text();
  assert.match(message, /Regional provider unavailable/);
  assert.ok(!message.includes(EU_KEY));
  assert.equal(upstream.mock.callCount(), 1);
  assert.equal(String(upstream.mock.calls[0].arguments[0]), EU_DECISIONS);
});

test("System One rejects empty, invalid and refused regional answers", async (t) => {
  const inputs = [
    {},
    { answers: { other: answer.answers.category } },
    { answers: { category: { type: "choice" } } },
    { answers: { category: { type: "refusal", message: EU_KEY } } },
  ];
  const upstream = t.mock.method(globalThis, "fetch", async () => Response.json(inputs.shift()));
  for (let i = 0; i < 4; i++) {
    const response = await POST(request(EU_MODEL, euCaller));
    assert.equal(response.status, 502);
    assert.ok(!(await response.text()).includes(EU_KEY));
  }
  assert.equal(upstream.mock.callCount(), 4);
});

test("a caller cancellation reaches the regional upstream transport", async (t) => {
  const abort = new AbortController();
  let upstreamAborted = false;
  const upstream = t.mock.method(
    globalThis,
    "fetch",
    async (_input: unknown, init?: RequestInit) => {
      abort.abort();
      upstreamAborted = init?.signal?.aborted === true;
      throw new DOMException("Cancelled", "AbortError");
    }
  );
  const response = await POST(request(EU_MODEL, euCaller, "Classify this request", abort.signal));
  assert.equal(response.ok, false);
  assert.equal(upstream.mock.callCount(), 1);
  assert.equal(upstreamAborted, true);
});

test("the explicit global Decisions route still uses the global connection", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch", fetchAnswer);
  const response = await POST(request(GLOBAL_MODEL, globalCaller));
  assert.equal(response.status, 200, await response.clone().text());
  assert.equal(upstream.mock.callCount(), 1);
  const [url, init] = upstream.mock.calls[0].arguments;
  assert.equal(String(url), "https://openrouter.ai/api/alpha/decisions");
  assert.ok(init);
  assert.equal(new Headers(init.headers).get("authorization"), "Bearer " + GLOBAL_KEY);
});

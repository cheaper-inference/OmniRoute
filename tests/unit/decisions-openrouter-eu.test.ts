import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-eu-predicates-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "regional-predicate-test-secret";

import type { DecisionTransport } from "../../open-sse/services/decision/transport.ts";

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection, createProviderNode } =
  await import("../../src/lib/db/providers.ts");
const { createApiKey, updateApiKeyPermissions } = await import("../../src/lib/db/apiKeys.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { getUsageHistory } = await import("../../src/lib/usage/usageHistory.ts");
const { createDecisionsRouteHandlers } =
  await import("../../src/app/api/v1/_shared/decisionsRoute.ts");

const NODE = "openai-compatible-chat-regional-predicates";
const BASE = "https://eu.openrouter.ai/api/v1";
const URL = "https://eu.openrouter.ai/api/alpha/decisions";
const MODEL = "microsoft/microsoft-decision-1.1";
const QUALIFIED = "eu-openrouter/" + MODEL;
const KEY = "fixture-regional-predicates";
const questions = [
  {
    type: "predicate",
    name: "route_3",
    instructions: "Condition:\nIs the user scheduling a meeting?",
  },
  {
    type: "predicate",
    name: "route_7",
    instructions: "Condition:\nIs the user asking about a payment?",
  },
];
const ANSWER = {
  model: MODEL,
  answers: { q_1: { type: "noul", noul: 0 }, q_0: { type: "noul", noul: 1 } },
  usage: { input_tokens: 31, output_tokens: 2, cost: 0.00000314 },
};

let allowed: string;
let wrongModel: string;
let wrongConnection: string;
let wrongEndpoint: string;
let wrongBase: string;

function connection(provider: string, key: string, baseUrl: string) {
  return createProviderConnection({
    provider,
    apiKey: key,
    authType: "apikey",
    name: key,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl },
  });
}

test.before(async () => {
  await createProviderNode({
    type: "openai-compatible",
    apiType: "chat",
    name: "Regional OpenRouter",
    id: NODE,
    prefix: "eu-openrouter",
    baseUrl: BASE,
  });
  const eu = await connection(NODE, KEY, BASE);
  const disjoint = await connection(
    "openrouter",
    "fixture-global-key",
    "https://openrouter.ai/api/v1"
  );
  const mismatched = await connection(NODE, "fixture-wrong-base", "https://openrouter.ai/api/v1");
  async function key(name: string, connectionId: unknown, model = QUALIFIED) {
    assert.ok(typeof connectionId === "string");
    return createApiKey(name, "predicates-test", [], {
      allowedModels: [model],
      allowedConnections: [connectionId],
    });
  }
  allowed = (await key("eu-router", eu.id)).key;
  wrongModel = (await key("wrong-model", eu.id, "openai/gpt-6-luna")).key;
  wrongConnection = (await key("wrong-connection", disjoint.id)).key;
  wrongBase = (await key("wrong-base", mismatched.id)).key;
  const chatOnly = await key("chat-only", eu.id);
  await updateApiKeyPermissions(chatOnly.id, { allowedEndpoints: ["chat"] });
  wrongEndpoint = chatOnly.key;
});

test.after(async () => {
  await waitForCallLogSaves(2000);
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function payload(input = "Could you move the meeting to Thursday?") {
  return { model: QUALIFIED, input, questions };
}

function request(body: unknown = payload(), key = allowed) {
  return new Request("http://localhost/v1/decisions", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: "Bearer " + key },
    body: JSON.stringify(body),
  });
}

function recordingTransport(
  respond: () => Response | Promise<Response> = () => Response.json(ANSWER)
) {
  const calls: Parameters<DecisionTransport>[] = [];
  const handlers = createDecisionsRouteHandlers({
    transport: async (...args) => {
      calls.push(args);
      return respond();
    },
  });
  return { calls, POST: handlers.POST };
}

test("Agent-style text predicates use one bounded EU request and preserve answer names and order", async () => {
  const { calls, POST } = recordingTransport();
  const inputs = [
    "Could you move the meeting to Thursday?",
    "Peux-tu d\u00e9placer la r\u00e9union \u00e0 jeudi ?",
  ];
  for (const [index, input] of inputs.entries()) {
    const response = await POST(request(payload(input)));
    assert.equal(response.status, 200, await response.clone().text());
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.deepEqual((await response.json()).answers, [
      { type: "predicate", name: "route_3", probability: 1 },
      { type: "predicate", name: "route_7", probability: 0 },
    ]);
    const [url, init] = calls[index];
    assert.equal(url, URL);
    assert.equal(init.redirect, "error");
    assert.equal(init.method, "POST");
    assert.ok(init.timeoutMs > 0 && init.timeoutMs <= 5000);
    assert.equal(new Headers(init.headers).get("authorization"), "Bearer " + KEY);
    assert.deepEqual(JSON.parse(init.body), {
      model: MODEL,
      state: input,
      questions: {
        q_0: { type: "noul", instructions: questions[0].instructions },
        q_1: { type: "noul", instructions: questions[1].instructions },
      },
      provider: { zdr: true },
    });
  }
  assert.equal(calls.length, 2);
  const usage = await getUsageHistory({ provider: NODE });
  assert.equal(usage.length, 2);
  for (const row of usage) {
    assert.equal(row.apiKeyName, "eu-router");
    assert.equal(row.providerCostUsd, ANSWER.usage.cost);
  }
  const savedEndpoints = getDbInstance()
    .prepare("SELECT endpoint FROM usage_history WHERE provider = ?")
    .all(NODE);
  assert.deepEqual(savedEndpoints, [{ endpoint: "/v1/decisions" }, { endpoint: "/v1/decisions" }]);
});

test("model, endpoint and connection restrictions apply before EU dispatch", async () => {
  const { calls, POST } = recordingTransport();
  for (const key of [wrongModel, wrongConnection, wrongEndpoint]) {
    const response = await POST(request(payload(), key));
    assert.equal(response.status, 403, await response.clone().text());
    if (key === wrongConnection) {
      // #25145: the connection refusal carries its code, and does not name the provider.
      const refusal = await response.text();
      assert.ok(refusal.includes("blocked_by_key_policy"), refusal);
      assert.ok(!refusal.includes(NODE), refusal);
    }
  }
  assert.equal((await POST(request(payload(), wrongBase))).status, 400);
  assert.equal(calls.length, 0);
});

test("unrelated models, non-predicate questions and unsupported input are refused without dispatch", async () => {
  const { calls, POST } = recordingTransport();
  for (const body of [
    { ...payload(), model: "openrouter/" + MODEL },
    { ...payload(), model: "eu-openrouter/openai/gpt-6-luna-decisions" },
    { ...payload(), input: [{ role: "user", content: "structured request" }] },
    { ...payload(), safety_identifier: "routing-fixture" },
    {
      ...payload(),
      questions: [
        {
          type: "choice",
          instructions: "Choose a route",
          choices: [{ value: "billing" }, { value: "scheduling" }],
        },
      ],
    },
  ]) {
    assert.equal((await POST(request(body))).status, 400);
  }
  assert.equal(calls.length, 0);
});

test("missing, refused or malformed positive probabilities fail instead of guessing a route", async () => {
  for (const answers of [
    { q_0: { type: "noul", noul: 0.7 } },
    { q_0: { type: "noul", noul: 1.1 }, q_1: { type: "noul", noul: 0.2 } },
    { q_0: { type: "refusal", message: KEY }, q_1: { type: "noul", noul: 0.2 } },
  ]) {
    const { calls, POST } = recordingTransport(() => Response.json({ ...ANSWER, answers }));
    const response = await POST(request());
    assert.equal(response.status, 502);
    assert.ok(!(await response.text()).includes(KEY));
    assert.deepEqual(
      calls.map(([url]) => url),
      [URL]
    );
  }
});

test("upstream failure and timeout never retry with a global key or leak a provider body", async () => {
  const denied = recordingTransport(() =>
    Response.json({ error: { message: KEY } }, { status: 503 })
  );
  const first = await denied.POST(request());
  assert.equal(first.status, 502);
  assert.ok(!(await first.text()).includes(KEY));
  assert.deepEqual(
    denied.calls.map(([url]) => url),
    [URL]
  );

  const timeout = recordingTransport(() => {
    throw new DOMException("fixture timeout", "AbortError");
  });
  assert.equal((await timeout.POST(request())).status, 504);
  assert.deepEqual(
    timeout.calls.map(([url]) => url),
    [URL]
  );
});

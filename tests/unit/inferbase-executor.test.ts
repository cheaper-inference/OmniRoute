import assert from "node:assert/strict";
import test from "node:test";

import { deriveConfigFromRegistryModelsUrl } from "@/app/api/providers/[id]/models/discoveryConfig.ts";
import { resetDbInstance } from "@/lib/db/core.ts";

import { getProviderModels } from "../../open-sse/config/providerModels.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { getExecutor, hasSpecializedExecutor } from "../../open-sse/executors/index.ts";
import { normalizeExecutorResult } from "../../open-sse/handlers/chatCore/upstreamTimeouts.ts";
import {
  assertCatalogWave,
  assertContributionsMatch,
  assertRegistryWave,
  assertRiskNoticeWave,
  type WaveFixture,
} from "./_helpers/freeProviderWave.ts";

const PROVIDER = "inferbase";
const API_ROOT = "https://api.inferbase.ai/v1";
const CHAT_URL = `${API_ROOT}/chat/completions`;
const API_KEY = "test-key";
const MESSAGES = [{ role: "user", content: "Hello" }];
const WAVE: WaveFixture = {
  expectations: {
    inferbase: {
      live: [],
      absent: ["auto"],
      hasFree: false,
      freeNote: /50 managed requests.*\$0\.50.*per day/i,
      contribution: {
        real: 0,
        firstMonth: 0,
        gated: 0,
        socialGated: 0,
        boost: 0,
        rowSumLive: 0,
        publishedPools: 0,
      },
      lastWave: "W10",
    },
  },
};

test.after(resetDbInstance);

async function execute(model = "auto", body = { model, messages: MESSAGES, stream: false }) {
  const executor = await getExecutor(PROVIDER);
  return normalizeExecutorResult(
    await executor.execute({ model, body, stream: false, credentials: { apiKey: API_KEY } })
  ).response;
}

test("W10 registers Inferbase's specialized executor and only the documented Auto routing model", () => {
  assertRegistryWave([
    {
      id: PROVIDER,
      alias: PROVIDER,
      chatUrl: CHAT_URL,
      modelsUrl: `${API_ROOT}/models`,
      executor: PROVIDER,
      aggregator: true,
      endpoint: CHAT_URL,
    },
  ]);
  assert.equal(hasSpecializedExecutor(PROVIDER), true);
  assert.deepEqual(
    getProviderModels(PROVIDER).map(({ id }) => id),
    ["auto"]
  );
  assertRiskNoticeWave([{ id: PROVIDER, tos: "caution" }]);
});

test("W10 leaves Inferbase out of the free catalog after the documented allowance changed", () => {
  assertCatalogWave([PROVIDER], WAVE);
  assertContributionsMatch([PROVIDER], WAVE);
});

test("Inferbase lists Auto from the public model endpoint and validates keys using a protected endpoint", () => {
  const discovery = deriveConfigFromRegistryModelsUrl(PROVIDER);
  assert.ok(discovery);
  assert.equal(discovery.url, `${API_ROOT}/models`);
  const auto = { id: "auto", name: "Inferbase Auto" };
  assert.deepEqual(discovery.parseResponse({ data: [auto, { id: "other-model" }, null] }), [auto]);
  assert.equal(
    REGISTRY[PROVIDER].testKeyModelsUrl,
    "https://api.inferbase.ai/api/v1/inference/credits"
  );
});

test("Inferbase sends Auto chat requests with Bearer authentication", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [] })
  );

  const response = await execute("auto", {
    model: "other-model",
    messages: MESSAGES,
    stream: false,
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { choices: [] });
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), CHAT_URL);
  assert.equal(init?.method, "POST");
  const headers = new Headers(init?.headers);
  assert.equal(headers.get("authorization"), `Bearer ${API_KEY}`);
  assert.equal(headers.get("content-type"), "application/json");
  assert.deepEqual(JSON.parse(String(init?.body)), {
    model: "auto",
    messages: MESSAGES,
    stream: false,
  });
});

test("Inferbase rejects unsupported model selections before sending a request", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json({ choices: [] }));

  const response = await execute("other-model");

  assert.equal(response.status, 400);
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("Inferbase returns a safe 402 when the upstream rejects a free-plan request", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json(
      {
        error: {
          code: "free_plan_limit",
          message: "Internal billing error with private context",
          stack: "Error: billing\n    at /srv/inferbase/billing.js:32:5",
        },
      },
      { status: 402 }
    )
  );

  const response = await execute();

  assert.equal(response.status, 402);
  const body = await response.text();
  const { error } = JSON.parse(body);
  assert.equal(error.code, "payment_required");
  assert.match(error.message, /Inferbase.*limit/i);
  assert.doesNotMatch(body, /private context|\/srv\/inferbase|stack/);
});

test("Inferbase preserves the 429 code and Retry-After for account fallback", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json(
      { error: { message: "Too many requests", code: "rate_limited" } },
      { status: 429, headers: { "Retry-After": "60" } }
    )
  );

  const response = await execute();

  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), "60");
  assert.equal((await response.json()).error.code, "rate_limited");
});

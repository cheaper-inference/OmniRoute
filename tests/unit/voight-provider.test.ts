import assert from "node:assert/strict";
import test from "node:test";
import { setImmediate } from "node:timers/promises";

import { deriveConfigFromRegistryModelsUrl } from "../../src/app/api/providers/[id]/models/discoveryConfig.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { closeCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers/apikey/index.ts";
import { getExecutor } from "../../open-sse/executors/index.ts";
import { parseModel } from "../../open-sse/services/model.ts";

const API_URL = "https://gateway.voight.xyz/v1";
const CHAT_MODEL = "z-ai/glm-5.3-flash";
const API_KEY = "unit-test-key";

test.after(async () => {
  try {
    await closeCallLogSaves(5_000);
    // A completed save can have queued log rotation for the next turn.
    await setImmediate();
  } finally {
    resetDbInstance();
  }
});

test("Voight routes chat with a Bearer credential and keeps the catalog id", async (t) => {
  const calls: Array<{ url: string; method: string; authorization: string | null; body: unknown }> =
    [];
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request, init?: RequestInit) => {
    const request = new Request(input, init);
    calls.push({
      url: request.url,
      method: request.method,
      authorization: request.headers.get("authorization"),
      body: await request.json(),
    });
    return Response.json({ choices: [{ message: { role: "assistant", content: "Hello" } }] });
  });

  const { provider, model } = parseModel(`vgt/${CHAT_MODEL}`);
  assert.equal(provider, "voight");
  assert.equal(model, CHAT_MODEL);
  const body = { model, messages: [{ role: "user", content: "Hello" }] };
  const executor = await getExecutor(provider);
  const chat = await executor.execute({
    model,
    body,
    stream: false,
    credentials: { apiKey: API_KEY },
  });
  const response = chat instanceof Response ? chat : chat.response;
  assert.equal(response.status, 200);
  await response.json();
  assert.deepEqual(calls, [
    {
      url: `${API_URL}/chat/completions`,
      method: "POST",
      authorization: `Bearer ${API_KEY}`,
      body,
    },
  ]);
});

test("Voight discovers its live catalog", () => {
  assert.deepEqual(APIKEY_PROVIDERS.voight?.serviceKinds, ["llm"]);

  const config = deriveConfigFromRegistryModelsUrl("voight");
  assert.equal(config?.url, `${API_URL}/models`);
  const models = [{ id: CHAT_MODEL }, { id: "qwen/qwen4-35b-a3b" }];
  assert.deepEqual(config?.parseResponse({ data: models }), models);
});

test("Voight validates keys against the authenticated key endpoint", async (t) => {
  const calls: Array<{ url: string; method: string; authorization: string | null }> = [];
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request, init?: RequestInit) => {
    const request = new Request(input, init);
    const authorization = request.headers.get("authorization");
    calls.push({ url: request.url, method: request.method, authorization });
    if (request.url !== `${API_URL}/key`) return Response.json({ data: [] });
    if (authorization === `Bearer ${API_KEY}`) return Response.json({ data: { label: "test" } });
    if (authorization === "Bearer unavailable") return new Response(null, { status: 404 });
    return new Response(null, { status: 401 });
  });

  const invalid = await validateProviderApiKey({
    provider: "voight",
    apiKey: "invalid",
    providerSpecificData: { modelsUrl: `${API_URL}/models` },
  });
  assert.equal(invalid.valid, false);
  assert.equal(invalid.error, "Invalid API key");

  const valid = await validateProviderApiKey({ provider: "vgt", apiKey: API_KEY });
  assert.equal(valid.valid, true);

  const unavailable = await validateProviderApiKey({ provider: "voight", apiKey: "unavailable" });
  assert.equal(unavailable.valid, false);

  assert.deepEqual(
    calls,
    ["invalid", API_KEY, "unavailable"].map((key) => ({
      url: `${API_URL}/key`,
      method: "GET",
      authorization: `Bearer ${key}`,
    }))
  );
});

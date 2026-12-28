import assert from "node:assert/strict";
import test from "node:test";
import { setImmediate } from "node:timers/promises";

import { deriveConfigFromRegistryModelsUrl } from "../../src/app/api/providers/[id]/models/discoveryConfig.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { closeCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers/apikey/index.ts";
import { getAllImageModels } from "../../open-sse/config/imageRegistry.ts";
import { getExecutor } from "../../open-sse/executors/index.ts";
import { handleImageGeneration } from "../../open-sse/handlers/imageGeneration.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { filterChatSelectableModels } from "../../open-sse/services/modelEndpointPolicy.ts";

const API_URL = "https://api.martllm.com/v1";
const CHAT_MODEL = "deepseek/deepseek-v4.1-flash";
const IMAGE_MODEL = "black-forest-labs/flux.2-klein-4b";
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

test("MartLLM routes chat and images with a single Bearer credential", async (t) => {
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
    return request.url.endsWith("/images/generations")
      ? Response.json({ created: 123, data: [{ url: "https://cdn.example.com/result.png" }] })
      : Response.json({ choices: [{ message: { role: "assistant", content: "Hello" } }] });
  });

  const { provider, model } = parseModel(`mll/${CHAT_MODEL}`);
  assert.equal(provider, "martllm");
  assert.equal(model, CHAT_MODEL);
  const credentials = { apiKey: API_KEY };
  const chatBody = {
    model,
    messages: [{ role: "user", content: "Hello" }],
    reasoning_effort: "low",
  };
  const executor = await getExecutor(provider);
  const chat = await executor.execute({
    model,
    body: chatBody,
    stream: false,
    credentials,
  });
  const chatResponse = chat instanceof Response ? chat : chat.response;
  assert.equal(chatResponse.status, 200);
  await chatResponse.json();

  const image = await handleImageGeneration({
    body: { model: `mll/${IMAGE_MODEL}`, prompt: "City skyline", size: "1024x1024", n: 1 },
    credentials,
    log: null,
  });
  assert.equal(image.success, true);
  assert.deepEqual(calls, [
    {
      url: `${API_URL}/chat/completions`,
      method: "POST",
      authorization: `Bearer ${API_KEY}`,
      body: chatBody,
    },
    {
      url: `${API_URL}/images/generations`,
      method: "POST",
      authorization: `Bearer ${API_KEY}`,
      body: { model: IMAGE_MODEL, prompt: "City skyline", size: "1024x1024", n: 1 },
    },
  ]);
});

test("MartLLM discovers its live catalog and keeps image models out of chat selection", () => {
  assert.deepEqual(APIKEY_PROVIDERS.martllm?.serviceKinds, ["llm", "image"]);

  const config = deriveConfigFromRegistryModelsUrl("martllm");
  assert.equal(config?.url, `${API_URL}/models`);
  const models = [{ id: CHAT_MODEL }, { id: IMAGE_MODEL }];
  assert.deepEqual(config?.parseResponse({ data: models }), models);
  assert.deepEqual(filterChatSelectableModels("martllm", models), [{ id: CHAT_MODEL }]);
  assert.ok(getAllImageModels().some(({ id }) => id === `martllm/${IMAGE_MODEL}`));
});

test("MartLLM validates keys against the authenticated balance endpoint", async (t) => {
  const calls: Array<{ url: string; method: string; authorization: string | null }> = [];
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request, init?: RequestInit) => {
    const request = new Request(input, init);
    const authorization = request.headers.get("authorization");
    calls.push({ url: request.url, method: request.method, authorization });
    if (request.url === `${API_URL}/models`) return Response.json({ data: [] });
    if (request.url === `${API_URL}/balance`) {
      if (authorization === `Bearer ${API_KEY}`) return Response.json({ balance: 0 });
      if (authorization === "Bearer unavailable") return new Response(null, { status: 404 });
      return new Response(null, { status: 401 });
    }
    return new Response(null, { status: 404 });
  });

  const invalid = await validateProviderApiKey({
    provider: "martllm",
    apiKey: "invalid",
    providerSpecificData: { modelsUrl: `${API_URL}/models` },
  });
  assert.equal(invalid.valid, false);
  assert.equal(invalid.error, "Invalid API key");

  const valid = await validateProviderApiKey({ provider: "mll", apiKey: API_KEY });
  assert.equal(valid.valid, true);

  const unavailable = await validateProviderApiKey({ provider: "martllm", apiKey: "unavailable" });
  assert.equal(unavailable.valid, false);

  assert.deepEqual(
    calls,
    ["invalid", API_KEY, "unavailable"].map((key) => ({
      url: `${API_URL}/balance`,
      method: "GET",
      authorization: `Bearer ${key}`,
    }))
  );
});

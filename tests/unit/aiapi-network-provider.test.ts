import assert from "node:assert/strict";
import test from "node:test";

import { getRegistryEntry } from "../../open-sse/config/providerRegistry.ts";
import { getExecutor } from "../../open-sse/executors/index.ts";
import { getModelInfoCore } from "../../open-sse/services/model.ts";
import { GET as discoverModels } from "../../src/app/api/providers/[id]/models/route.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { AGGREGATOR_PROVIDER_IDS, APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";
import { getModelInfo } from "../../src/sse/services/model.ts";

const apiKey = "aiapi-test-key";
const modelId = "aiapi-fixture-model";
const modelsUrl = "https://api.aiapi.network/v1/models";
const chatUrl = "https://api.aiapi.network/v1/chat/completions";

test.after(() => resetDbInstance());

test("AI API is available in the dashboard as a native API-key provider", () => {
  const entry = Object.entries(APIKEY_PROVIDERS).find(([id]) => id === "aiapi-network")?.[1];
  assert.ok(entry, "AI API must be available in the API-key provider catalog");
  assert.equal(entry.name, "AI API (aiapi.network)");
  assert.equal(entry.alias, "aiapi-network");
  assert.ok(AGGREGATOR_PROVIDER_IDS.has("aiapi-network"));
});

// Runs before the test below adds a connection: the bare name must not reach AI API for a user
// who never set it up.
test("a bare seed model name does not route to AI API", async () => {
  const seeds = getRegistryEntry("aiapi-network")?.models ?? [];
  assert.equal(seeds.length, 3);
  for (const { id, requiresProviderPrefix } of seeds) {
    assert.equal(requiresProviderPrefix, true, id);
    const bare = await getModelInfoCore(id, null);
    assert.notEqual(bare.provider, "aiapi-network", id);
    assert.ok(
      !("candidateProviders" in bare) || !bare.candidateProviders?.includes("aiapi-network"),
      id
    );
    const explicit = await getModelInfoCore(`aiapi-network/${id}`, null);
    assert.equal(explicit.provider, "aiapi-network");
    assert.equal(explicit.model, id);
  }
});

test("AI API discovers models with Bearer auth and dispatches a discovered ID verbatim", async (t) => {
  const calls: Array<{ url: string; method: string; authorization: string | null }> = [];
  const sentModels: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = new Request(input, init);
    if (new URL(request.url).pathname.includes("__readiness_probe__")) {
      return new Response(null, { status: 404 });
    }
    calls.push({
      url: request.url,
      method: request.method,
      authorization: request.headers.get("Authorization"),
    });
    if (request.url === modelsUrl) {
      return Response.json({ object: "list", data: [{ id: modelId }] });
    }
    if (request.url === chatUrl) {
      sentModels.push((await request.json()).model);
      return Response.json({
        object: "chat.completion",
        choices: [
          { index: 0, message: { role: "assistant", content: "OK" }, finish_reason: "stop" },
        ],
      });
    }
    return new Response(null, { status: 404 });
  });

  const connection = await createProviderConnection({
    provider: "aiapi-network",
    authType: "apikey",
    name: "AI API fixture",
    apiKey,
  });
  const connectionId = connection.id;
  assert.ok(typeof connectionId === "string");
  const response = await discoverModels(
    new Request(`http://localhost/api/providers/${connectionId}/models?refresh=true`),
    { params: { id: connectionId } }
  );
  assert.equal(response.status, 200, "AI API must support live model discovery");
  const catalog: { source: string; models: Array<{ id: string }> } = await response.json();
  assert.equal(catalog.source, "api");
  assert.deepEqual(
    catalog.models.map(({ id }) => id),
    [modelId]
  );

  const entry = getRegistryEntry("aiapi-network");
  assert.ok(entry?.models.length, "AI API must have a seed catalog");
  assert.ok(!entry.models.some(({ id }) => id === modelId));
  assert.equal(isValidModel("aiapi-network", modelId), true);
  // The id comes from the constant the catalog was just checked against (lines above), not from the
  // route response: that keeps the discovery result out of the executor input in this test.
  const resolved = await getModelInfo(`aiapi-network/${modelId}`);
  assert.equal(resolved.provider, "aiapi-network");
  assert.equal(resolved.model, modelId);

  const executor = await getExecutor(resolved.provider);
  const result = await executor.execute({
    model: resolved.model,
    body: { model: resolved.model, messages: [{ role: "user", content: "Hi" }] },
    stream: false,
    credentials: { apiKey },
  });
  const upstreamResponse = result instanceof Response ? result : result.response;
  assert.equal(upstreamResponse.status, 200);
  assert.deepEqual(sentModels, [modelId]);
  assert.deepEqual(calls, [
    { url: modelsUrl, method: "GET", authorization: `Bearer ${apiKey}` },
    { url: chatUrl, method: "POST", authorization: `Bearer ${apiKey}` },
  ]);
});

test("AI API surfaces an upstream 401 to the caller", async (t) => {
  const badKey = "aiapi-invalid-key";
  const upstreamError = { error: { message: "Invalid API key", type: "authentication_error" } };
  const calls: Array<{ url: string; authorization: string | null }> = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = new Request(input, init);
    if (new URL(request.url).pathname.includes("__readiness_probe__")) {
      return new Response(null, { status: 404 });
    }
    calls.push({ url: request.url, authorization: request.headers.get("Authorization") });
    return Response.json(upstreamError, { status: 401 });
  });

  const validation = await validateProviderApiKey({ provider: "aiapi-network", apiKey: badKey });
  assert.equal(validation.valid, false);
  assert.equal(validation.error, "Invalid API key");

  const executor = await getExecutor("aiapi-network");
  const result = await executor.execute({
    model: modelId,
    body: { model: modelId, messages: [{ role: "user", content: "Hi" }] },
    stream: false,
    credentials: { apiKey: badKey },
  });
  const upstreamResponse = result instanceof Response ? result : result.response;
  assert.equal(upstreamResponse.status, 401);
  assert.deepEqual(await upstreamResponse.json(), upstreamError);
  assert.ok(calls.length > 0);
  for (const call of calls) assert.equal(call.authorization, `Bearer ${badKey}`);
  assert.ok(calls.some(({ url }) => url === chatUrl));
});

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

const apiKey = "atlara-test-key";
const modelId = "qwen/atlara-fixture-model";
const modelsUrl = "https://api.atlara.ai/v1/models";
const chatUrl = "https://api.atlara.ai/v1/chat/completions";

test.after(() => resetDbInstance());

test("Atlara is available in the dashboard as a native API-key provider", () => {
  const entry = Object.entries(APIKEY_PROVIDERS).find(([id]) => id === "atlara")?.[1];
  assert.ok(entry, "Atlara must be available in the API-key provider catalog");
  assert.equal(entry.name, "Atlara");
  assert.equal(entry.alias, "atl");
  assert.ok(AGGREGATOR_PROVIDER_IDS.has("atlara"));
});

// Runs before the test below adds an Atlara connection: the bare name must not reach Atlara for a
// user who never set it up.
test("a bare seed model name does not route to Atlara", async () => {
  const seeds = getRegistryEntry("atlara")?.models ?? [];
  assert.equal(seeds.length, 6);
  for (const model of seeds) assert.equal(model.requiresProviderPrefix, true, model.id);

  for (const id of ["claude-haiku-5.5", "sonnet-5.5", "gpt-sol-6.2"]) {
    const bare = await getModelInfoCore(id, null);
    assert.notEqual(bare.provider, "atlara", id);
    assert.ok(!("candidateProviders" in bare) || !bare.candidateProviders?.includes("atlara"), id);
    for (const prefix of ["atlara", "atl"]) {
      const explicit = await getModelInfoCore(`${prefix}/${id}`, null);
      assert.equal(explicit.provider, "atlara");
      assert.equal(explicit.model, id);
    }
  }
});

test("Atlara discovers models with Bearer auth and dispatches a discovered ID verbatim", async (t) => {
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
    provider: "atlara",
    authType: "apikey",
    name: "Atlara fixture",
    apiKey,
  });
  const connectionId = connection.id;
  assert.ok(typeof connectionId === "string");
  const response = await discoverModels(
    new Request(`http://localhost/api/providers/${connectionId}/models?refresh=true`),
    { params: { id: connectionId } }
  );
  assert.equal(response.status, 200, "Atlara must support live model discovery");
  const catalog: { source: string; models: Array<{ id: string }> } = await response.json();
  assert.equal(catalog.source, "api");
  assert.deepEqual(
    catalog.models.map(({ id }) => id),
    [modelId]
  );

  const entry = getRegistryEntry("atlara");
  assert.ok(entry?.models.length, "Atlara must have a seed catalog");
  assert.ok(!entry.models.some(({ id }) => id === modelId));
  assert.equal(isValidModel("atl", modelId), true);
  // The id comes from the constant the catalog was just checked against (lines above), not from the
  // route response: that keeps the discovery result out of the executor input in this test.
  const resolved = await getModelInfo(`atl/${modelId}`);
  assert.equal(resolved.provider, "atlara");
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

test("Atlara surfaces an upstream 401 to the caller", async (t) => {
  const badKey = "atlara-invalid-key";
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

  const validation = await validateProviderApiKey({ provider: "atlara", apiKey: badKey });
  assert.equal(validation.valid, false);
  assert.equal(validation.error, "Invalid API key");

  const executor = await getExecutor("atlara");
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

import assert from "node:assert/strict";
import test from "node:test";

import { getRegistryEntry } from "../../open-sse/config/providerRegistry.ts";
import { getExecutor } from "../../open-sse/executors/index.ts";
import { GET as discoverModels } from "../../src/app/api/providers/[id]/models/route.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { AGGREGATOR_PROVIDER_IDS, APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";
import { getModelInfo } from "../../src/sse/services/model.ts";

const apiKey = "iteracompute-test-key";
const modelId = "qwen/iteracompute-fixture-model";
const modelsUrl = "https://api.iteracompute.com/v1/models";
const chatUrl = "https://api.iteracompute.com/v1/chat/completions";

test.after(() => resetDbInstance());

test("IteraCompute is available in the dashboard as a native API-key provider", () => {
  const entry = Object.entries(APIKEY_PROVIDERS).find(([id]) => id === "iteracompute")?.[1];
  assert.ok(entry, "IteraCompute must be available in the API-key provider catalog");
  assert.equal(entry.name, "IteraCompute");
  assert.equal(entry.alias, "ic");
  assert.ok(AGGREGATOR_PROVIDER_IDS.has("iteracompute"));
});

test("IteraCompute requires explicit provider prefix for Auto and dispatches discovered IDs verbatim", async (t) => {
  const entry = getRegistryEntry("iteracompute");
  assert.ok(entry?.models.length, "IteraCompute must have a seed catalog");
  assert.ok(!entry.models.some(({ id }) => id === modelId));

  // Prefix-only route for Auto keeps generic bare names from inferring IteraCompute.
  const bareAuto = await getModelInfo("Auto");
  assert.equal(bareAuto.provider, null);
  const autoResolved = await getModelInfo("ic/Auto");
  assert.equal(autoResolved.provider, "iteracompute");
  assert.equal(autoResolved.model, "Auto");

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
    provider: "iteracompute",
    authType: "apikey",
    name: "IteraCompute fixture",
    apiKey,
  });
  const connectionId = connection.id;
  assert.ok(typeof connectionId === "string");
  const response = await discoverModels(
    new Request(`http://localhost/api/providers/${connectionId}/models?refresh=true`),
    { params: { id: connectionId } }
  );
  assert.equal(response.status, 200, "IteraCompute must support live model discovery");
  const catalog: { source: string; models: Array<{ id: string }> } = await response.json();
  assert.equal(catalog.source, "api");
  assert.deepEqual(
    catalog.models.map(({ id }) => id),
    [modelId]
  );

  assert.equal(isValidModel("ic", modelId), true);
  // The id comes from the constant the catalog was just checked against (lines above), not from the
  // route response: that keeps the discovery result out of the executor input in this test.
  const resolved = await getModelInfo(`ic/${modelId}`);
  assert.equal(resolved.provider, "iteracompute");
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

test("IteraCompute surfaces upstream authentication failures during discovery and completion", async (t) => {
  const authErrorBody = {
    error: { message: "Invalid IteraCompute API key", type: "authentication_error" },
  };
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    const url = new URL(input instanceof Request ? input.url : String(input));
    if (url.pathname.includes("__readiness_probe__")) {
      return new Response(null, { status: 404 });
    }
    if (url.href === modelsUrl || url.href === chatUrl) {
      return Response.json(authErrorBody, { status: 401 });
    }
    return new Response(null, { status: 404 });
  });

  const connection = await createProviderConnection({
    provider: "iteracompute",
    authType: "apikey",
    name: "IteraCompute invalid-key fixture",
    apiKey: "invalid-iteracompute-key",
  });
  const connectionId = connection.id;
  assert.ok(typeof connectionId === "string");

  const discoveryResponse = await discoverModels(
    new Request(`http://localhost/api/providers/${connectionId}/models?refresh=true`),
    { params: { id: connectionId } }
  );
  assert.equal(discoveryResponse.status, 200);
  const discoveryBody: { source: string; models: Array<{ id: string }>; error?: string } =
    await discoveryResponse.json();
  assert.notEqual(discoveryBody.source, "api");

  const executor = await getExecutor("iteracompute");
  const result = await executor.execute({
    model: modelId,
    body: { model: modelId, messages: [{ role: "user", content: "Hi" }] },
    stream: false,
    credentials: { apiKey: "invalid-iteracompute-key" },
  });
  const upstreamResponse = result instanceof Response ? result : result.response;
  assert.equal(upstreamResponse.status, 401);
  const errorPayload = await upstreamResponse.json();
  assert.equal(errorPayload.error.message, "Invalid IteraCompute API key");
});

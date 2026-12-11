import assert from "node:assert/strict";
import test from "node:test";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import {
  addCustomModel,
  getCustomModels,
  getSyncedAvailableModelsForConnection,
  replaceSyncedAvailableModelsForConnection,
} from "../../src/lib/db/models.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import { GET as discoverModels } from "../../src/app/api/providers/[id]/models/route.ts";
import { POST as addModel } from "../../src/app/api/provider-models/route.ts";

const provider = "openai-compatible-selective-import";
const originalFetch = globalThis.fetch;

test.after(() => {
  globalThis.fetch = originalFetch;
  resetDbInstance();
});

test("a discovery preview leaves the catalog alone and selected models can be registered twice", async () => {
  const { id } = await createProviderConnection({
    provider,
    name: "preview",
    authType: "apikey",
    apiKey: "test-key",
    providerSpecificData: { baseUrl: "https://proxy.example.com/custom/v1" },
  });
  assert.ok(typeof id === "string");
  await replaceSyncedAvailableModelsForConnection(provider, id, [
    { id: "already-synced", name: "Already synced" },
  ]);
  await addCustomModel(provider, "manual", "Operator name");
  globalThis.fetch = async () =>
    Response.json({ data: [{ id: "vendor/chosen" }, { id: "unselected" }, { id: "manual" }] });

  const preview = await discoverModels(
    new Request(`http://localhost/api/providers/${id}/models?preview=true`),
    { params: { id } }
  );
  assert.equal(preview.status, 200);
  const { models } = (await preview.json()) as { models: Array<{ id: string }> };
  assert.deepEqual(
    models.map((model) => model.id),
    ["vendor/chosen", "unselected", "manual"]
  );
  assert.deepEqual(
    (await getSyncedAvailableModelsForConnection(provider, id)).map((model) => model.id),
    ["already-synced"]
  );

  for (const modelId of ["vendor/chosen", "manual", "vendor/chosen"]) {
    const result = await addModel(
      new Request("http://localhost/api/provider-models", {
        method: "POST",
        body: JSON.stringify({ provider, modelId, modelName: "Discovered name", source: "manual" }),
      })
    );
    assert.equal(result.status, 200);
  }
  const stored: Array<{ id: string; name: string }> = await getCustomModels(provider);
  assert.deepEqual(
    stored.map(({ id, name }) => ({ id, name })),
    [
      { id: "manual", name: "Operator name" },
      { id: "vendor/chosen", name: "Discovered name" },
    ]
  );
});

test("OpenAI compatible discovery uses the configured models path", async () => {
  const { id } = await createProviderConnection({
    provider,
    name: "custom models path",
    authType: "apikey",
    apiKey: "test-key",
    providerSpecificData: {
      baseUrl: "https://proxy.example.com/gateway",
      chatPath: "/inference",
      modelsPath: "/catalog",
    },
  });
  assert.ok(typeof id === "string");
  const calls: string[] = [];
  globalThis.fetch = async (input) => {
    calls.push(String(input));
    return Response.json({ data: [{ id: "model-a" }] });
  };
  const response = await discoverModels(
    new Request(`http://localhost/api/providers/${id}/models?refresh=true`),
    { params: { id } }
  );
  assert.equal(response.status, 200);
  assert.deepEqual(calls, ["https://proxy.example.com/gateway/catalog"]);
});

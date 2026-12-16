import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-realtime-models-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "realtime-catalog-test-secret";
process.env.CATALOG_BUILD_TIMEOUT_MS = "120000";
const { targetSupportsEndpoint } =
  await import("../../open-sse/services/combo/endpointCapabilities.ts");
const { isChatSelectableModel } = await import("../../open-sse/services/modelEndpointPolicy.ts");
const { getRegisteredEndpointAdapterStatuses } =
  await import("../../src/lib/providerModels/endpointAdapterAvailability.ts");
const { resolveModelEndpointDisplay } =
  await import("../../src/shared/utils/modelEndpointDisplay.ts");
const core = await import("../../src/lib/db/core.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { normalizeDiscoveredModels } =
  await import("../../src/lib/providerModels/modelDiscovery.ts");
const { aiHordeImageCatalog } = await import("../../open-sse/services/aihordeImageCatalog.ts");
const { getUnifiedModelsResponse } = await import("../../src/app/api/v1/models/catalog.ts");

test.after(() => {
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

test("exposes endpoint-specific evidence for registered OpenAI model IDs", () => {
  const model = "gpt-realtime-2.1-mini";
  const discovered = normalizeDiscoveredModels(
    [{ id: model, supportedEndpoints: ["chat"] }],
    "openai"
  );
  assert.deepEqual(discovered[0].supportedEndpoints, ["realtime"]);
  assert.equal(discovered[0].endpointCapabilitySource, "inferred");
  assert.equal(discovered[0].apiFormat, "realtime");
  assert.deepEqual(resolveModelEndpointDisplay("openai", "openai/" + model, ["chat"]), {
    endpoints: ["realtime"],
    source: "inferred",
  });
  assert.deepEqual(resolveModelEndpointDisplay("openai", model, ["responses"], "operator"), {
    endpoints: ["responses"],
    source: "operator",
  });
  assert.equal(getRegisteredEndpointAdapterStatuses("openai", model).realtime, "available");
  assert.equal(getRegisteredEndpointAdapterStatuses("openai", "gpt-4o").realtime, "unavailable");
  assert.equal(
    getRegisteredEndpointAdapterStatuses("openai-compatible", model).realtime,
    "unavailable"
  );
  assert.equal(isChatSelectableModel("openai", { id: model, supportedEndpoints: ["chat"] }), false);
  assert.equal(targetSupportsEndpoint("openai/" + model, "chat"), false);
  assert.equal(
    normalizeDiscoveredModels([{ id: model, supportedEndpoints: ["chat"] }], "openai-compatible")[0]
      .supportedEndpoints?.[0],
    "chat"
  );
});

test("publishes configured OpenAI Realtime entries in /v1/models, including legacy synced rows", async (t) => {
  t.mock.method(aiHordeImageCatalog, "ensureFresh", async () => {});
  const connection = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "Realtime catalog fixture",
    apiKey: "sk-local-fixture",
    isActive: true,
    testStatus: "active",
  });
  assert.ok(connection?.id);
  await modelsDb.replaceSyncedAvailableModelsForConnection("openai", String(connection.id), [
    { id: "gpt-realtime", name: "GPT-Realtime", source: "imported", supportedEndpoints: ["chat"] },
  ]);
  const response = await getUnifiedModelsResponse(new Request("http://localhost/v1/models"));
  assert.equal(response.status, 200);
  const body = (await response.json()) as { data: Array<Record<string, unknown>> };
  const rows = body.data.filter((model) => model.id === "openai/gpt-realtime");
  assert.equal(rows.length, 1);
  assert.equal(rows[0].type, "realtime");
  assert.equal(rows[0].api_format, "realtime");
  assert.deepEqual(rows[0].supported_endpoints, ["realtime"]);
  assert.equal(
    body.data.some((model) => model.id === "openai/gpt-realtime-2.1-mini"),
    false
  );
});

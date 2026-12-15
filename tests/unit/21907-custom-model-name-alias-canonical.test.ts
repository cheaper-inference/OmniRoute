/**
 * #21907 — a custom `modelName` set with `PUT /api/provider-models` never
 * reached `GET /v1/models` for providers whose short alias differs from their
 * canonical id (codex/cx, kilocode/kc, nous-research/nous, cloudflare-ai/cf).
 *
 * The custom-model loop overlays an existing alias/canonical row when one was
 * already emitted, but for providers whose rows are created by the
 * missing-alias emission path the pushed rows carried no `name` at all. The
 * later display-name enrichment then filled the registry name, silently
 * discarding the operator's custom label.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-21907-custom-name-"));
process.env.DATA_DIR = TEST_DATA_DIR;

await import("../_helpers/offlineCatalogDiscovery.ts");

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const v1ModelsCatalog = await import("../../src/app/api/v1/models/catalog.ts");

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  v1ModelsCatalog.__resetCatalogBuilderRunsForTest();
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function catalogRows(): Promise<Array<{ id: string; name?: string }>> {
  const response = await v1ModelsCatalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models")
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { data: Array<{ id: string; name?: string }> };
  return body.data;
}

const CASES = [
  { provider: "kilocode", modelId: "reflection/beam-free" },
  { provider: "nous-research", modelId: "stepfun/step-3.7-flash:free" },
];

for (const { provider, modelId } of CASES) {
  test(`#21907: custom modelName is served by /v1/models for ${provider}`, async () => {
    await providersDb.createProviderConnection({
      provider,
      authType: "apikey",
      name: `${provider}-21907`,
      apiKey: "sk-test-21907",
      isActive: true,
      testStatus: "active",
      providerSpecificData: {},
    });
    const customName = `Operator label ${provider}`;
    await modelsDb.addCustomModel(provider, modelId, customName);

    const rows = await catalogRows();
    const matches = rows.filter((row) => row.id === `${provider}/${modelId}`);
    assert.equal(matches.length, 1, `expected one ${provider}/${modelId} catalog row`);

    assert.ok(
      matches[0].name?.includes(customName),
      `#21907 RED: /v1/models must serve the custom modelName, got ${JSON.stringify(matches[0].name)}`
    );
  });
}

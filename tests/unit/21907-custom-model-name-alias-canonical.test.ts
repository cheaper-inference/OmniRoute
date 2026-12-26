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
 *
 * Every row this path emits is checked in each catalog prefix mode: the exact
 * custom name on the alias row (alias-only) and on the canonical row
 * (canonical-only), and the provider-qualified names on both rows in dual mode.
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
const readCache = await import("../../src/lib/db/readCache.ts");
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

type Row = { id: string; name?: string };

async function catalogRows(prefix: "alias" | "canonical" | "dual"): Promise<Row[]> {
  readCache.invalidateModelCatalogCache();
  v1ModelsCatalog.__resetCatalogBuilderRunsForTest();
  const response = await v1ModelsCatalog.getUnifiedModelsResponse(
    new Request(`http://localhost/api/v1/models?prefix=${prefix}`)
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { data: Row[] };
  return body.data;
}

/** The name of every catalog row with this id (one entry per row). */
function namesOf(rows: Row[], id: string): Array<string | undefined> {
  return rows.filter((row) => row.id === id).map((row) => row.name);
}

const CASES = [
  { provider: "kilocode", alias: "kc", modelId: "reflection/beam-free" },
  { provider: "nous-research", alias: "nous", modelId: "stepfun/step-3.7-flash:free" },
];

for (const { provider, alias, modelId } of CASES) {
  test(`#21907: every catalog row of a custom ${provider} model serves the custom modelName`, async () => {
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
    const aliasId = `${alias}/${modelId}`;
    const canonicalId = `${provider}/${modelId}`;

    const aliasOnly = await catalogRows("alias");
    assert.deepEqual(namesOf(aliasOnly, aliasId), [customName], aliasId);
    assert.deepEqual(namesOf(aliasOnly, canonicalId), [], canonicalId);

    const canonicalOnly = await catalogRows("canonical");
    assert.deepEqual(namesOf(canonicalOnly, canonicalId), [customName], canonicalId);
    assert.deepEqual(namesOf(canonicalOnly, aliasId), [], aliasId);

    // Dual mode lists both rows, and the catalog qualifies the shared name with each row's prefix.
    const dual = await catalogRows("dual");
    assert.deepEqual(namesOf(dual, aliasId), [`${alias}/${customName}`], aliasId);
    assert.deepEqual(namesOf(dual, canonicalId), [`${provider}/${customName}`], canonicalId);
  });
}

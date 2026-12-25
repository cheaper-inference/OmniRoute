import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { installOfflineCatalogNetwork } from "../_helpers/offlineCatalogNetwork.ts";

const network = installOfflineCatalogNetwork();
const dataDir = mkdtempSync(join(tmpdir(), "omniroute-custom-overlay-"));
process.env.DATA_DIR = dataDir;
process.env.CATALOG_BUILD_TIMEOUT_MS = "120000";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { addCustomModel } = await import("../../src/lib/db/models.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { invalidateModelCatalogCache } = await import("../../src/lib/db/readCache.ts");
const { __flushCatalogBackgroundRefreshForTest, __resetCatalogBuilderRunsForTest } =
  await import("../../src/app/api/v1/models/catalog.ts");
const { GET } = await import("../../src/app/api/v1/models/handler.ts");

network.activate();

const model = "gpt-6.2-sol";
const alias = `cx/${model}`;
const canonical = `codex/${model}`;
const customName = "Operator-selected Codex model name";
const customLimits = { inputTokenLimit: 123456, outputTokenLimit: 2345 };

type Row = {
  id: string;
  name?: string;
  parent?: string | null;
  root?: string | null;
  context_length?: number;
  max_output_tokens?: number;
};

async function rows(prefix: "alias" | "canonical" | "dual") {
  invalidateModelCatalogCache();
  __resetCatalogBuilderRunsForTest();
  const response = await GET(new Request(`http://localhost/api/v1/models?prefix=${prefix}`));
  const body = (await response.json()) as { data: Row[] };
  assert.equal(response.status, 200, JSON.stringify(body));
  return body.data;
}

function find(list: Row[], id: string) {
  const matches = list.filter((row) => row.id === id);
  assert.equal(matches.length, 1, id);
  return matches[0];
}

function checkOverride(row: Row, expectedName = customName) {
  assert.equal(row.name, expectedName, row.id);
  assert.equal(row.context_length, customLimits.inputTokenLimit, row.id);
  assert.equal(row.max_output_tokens, customLimits.outputTokenLimit, row.id);
}

test.before(async () => {
  await updateSettings({ hideAutoCombos: true });
  await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "catalog-overlay-fixture",
    accessToken: "test-access-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
});

test.after(async () => {
  try {
    await __flushCatalogBackgroundRefreshForTest();
    assert.deepEqual(network.unexpectedRequests, []);
  } finally {
    resetDbInstance();
    rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    await network.restore();
  }
});

test("operator metadata is consistent across alias, canonical and dual catalog rows", async () => {
  const before = await rows("dual");
  assert.notEqual(find(before, alias).name, customName);
  assert.notEqual(find(before, canonical).name, customName);

  await addCustomModel(
    "codex",
    model,
    customName,
    "manual",
    "responses",
    ["responses"],
    undefined,
    customLimits
  );

  const aliasOnly = await rows("alias");
  checkOverride(find(aliasOnly, alias));
  assert.ok(!aliasOnly.some((row) => row.id === canonical));

  const canonicalOnly = await rows("canonical");
  checkOverride(find(canonicalOnly, canonical));
  assert.ok(!canonicalOnly.some((row) => row.id === alias));

  const dual = await rows("dual");
  // The catalog labels duplicate display names with their respective prefixes.
  checkOverride(find(dual, alias), `cx/${customName}`);
  checkOverride(find(dual, canonical), `codex/${customName}`);
  for (const id of [alias, canonical]) {
    assert.equal(find(dual, id).parent, find(before, id).parent);
    assert.equal(find(dual, id).root, find(before, id).root);
  }
  assert.deepEqual(dual.map((row) => row.id).sort(), before.map((row) => row.id).sort());
});

test("the overlay does not restore rows excluded by the catalog's visibility rules", async () => {
  await updateSettings({ modelVisibilityDenylist: [alias, canonical] });
  const dual = await rows("dual");
  assert.ok(!dual.some((row) => row.id === alias || row.id === canonical));
});

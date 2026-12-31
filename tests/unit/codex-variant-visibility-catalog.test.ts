import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// The setting has to reach the /v1/models listing and not only the helper that filters rows.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-codex-fixed-levels-"));
process.env.DATA_DIR = TEST_DATA_DIR;

await import("../_helpers/offlineCatalogDiscovery.ts");

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const catalog = await import("../../src/app/api/v1/models/catalog.ts");
const { updateSettingsSchema } = await import("../../src/shared/validation/settingsSchemas.ts");

type Row = { id: string; owned_by?: string };

async function listModels(): Promise<Row[]> {
  const response = await catalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models")
  );
  assert.equal(response.status, 200);
  return ((await response.json()) as { data: Row[] }).data;
}

const ids = (rows: Row[]) => rows.map(({ id }) => id).sort();

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("the setting is off by default and the settings schema accepts it", async () => {
  assert.equal((await settingsDb.getSettings()).codexHideForcedReasoningModels, false);
  const parsed = updateSettingsSchema.safeParse({ codexHideForcedReasoningModels: true });
  assert.equal(parsed.success && parsed.data.codexHideForcedReasoningModels, true);
});

test("/v1/models leaves out the Codex models with a fixed level only while the setting is on", async () => {
  await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "codex-main",
    accessToken: "codex-fixture-access",
    isActive: true,
    testStatus: "active",
  });

  const before = await listModels();
  for (const id of ["codex/gpt-6-sol", "codex/gpt-6-sol-high", "codex/gpt-6-sol-ultra"]) {
    assert.ok(ids(before).includes(id), `${id} is listed while the setting is off`);
  }

  await settingsDb.updateSettings({ codexHideForcedReasoningModels: true });
  const hidden = await listModels();
  assert.ok(ids(hidden).includes("codex/gpt-6-sol"));
  for (const id of ["codex/gpt-6-sol-high", "codex/gpt-6-sol-ultra"]) {
    assert.equal(ids(hidden).includes(id), false, `${id} is left out`);
  }
  const others = (rows: Row[]) => ids(rows.filter((row) => row.owned_by !== "codex"));
  assert.deepEqual(others(hidden), others(before), "other providers and combos do not change");

  await settingsDb.updateSettings({ codexHideForcedReasoningModels: false });
  assert.deepEqual(ids(await listModels()), ids(before));
});

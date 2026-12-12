import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-acp-live-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { getComboBuilderOptions } = await import("../../src/lib/combos/builderOptions.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("agy-acp combo picker only offers models the account's live catalog has", async () => {
  const connection = await providersDb.createProviderConnection({
    provider: "agy-acp",
    authType: "oauth",
    name: "agy-acp-live-22461",
    isActive: true,
    testStatus: "active",
  });

  await modelsDb.replaceSyncedAvailableModelsForConnection("agy-acp", connection.id, [
    { id: "gemini-4-hydrogen-high", name: "Gemini 4 Hydrogen (High)" },
    { id: "gemini-4-hydrogen", name: "Gemini 4 Hydrogen" },
  ]);

  const payload = await getComboBuilderOptions();
  const provider = payload.providers.find((p) => p.providerId === "agy-acp");
  assert.ok(provider, "agy-acp must appear in the combo builder output");

  const ids = provider.models.map((model) => model.id);
  assert.ok(ids.includes("gemini-4-hydrogen"), "the synced bare id must be offered");
  assert.ok(ids.includes("gemini-4-hydrogen-high"), "synced effort variants must be offered");
  assert.ok(
    !ids.some((id) => id.startsWith("gemini-4-carbon")),
    "a family the account never syncs must not be offered"
  );
  assert.ok(
    !ids.some((id) => id.startsWith("claude-opus-5-5")),
    "unoffered Claude families must not be offered"
  );
});

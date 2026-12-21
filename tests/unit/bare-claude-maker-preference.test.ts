/**
 * A bare Claude id (claude-sonnet-5) reaches Anthropic directly through its catalog id.
 * Connecting a second provider that serves the model must not turn that request into
 * "ambiguous model": the model maker's own provider keeps it.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-bare-claude-maker-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const deletion = await import("../../src/lib/db/providers/deletion.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { getModelInfoCore } = await import("../../open-sse/services/model.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

async function connect(provider: string, syncedModelIds?: string[]) {
  const connection = (await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-conn`,
    apiKey: "sk-test",
    isActive: true,
    testStatus: "active",
  })) as { id: string };
  if (syncedModelIds) {
    await modelsDb.replaceSyncedAvailableModelsForConnection(
      provider,
      connection.id,
      syncedModelIds.map((id) => ({ id, name: id, source: "imported" }))
    );
  }
}

const errorType = (info: unknown) => (info as Record<string, unknown>).errorType;

test("with only Anthropic connected, a bare claude-sonnet-5 goes to Anthropic", async () => {
  await connect("anthropic");
  const info = await getModelInfoCore("claude-sonnet-5", null);
  assert.equal(errorType(info), undefined);
  assert.equal(info.provider, "anthropic");
  assert.equal(info.model, "claude-sonnet-5");
});

test("connecting Cheaper Inference too keeps a bare claude-sonnet-5 on Anthropic", async () => {
  await connect("cheaperinference");
  const info = await getModelInfoCore("claude-sonnet-5", null);
  assert.equal(errorType(info), undefined, String((info as Record<string, unknown>).errorMessage));
  assert.equal(info.provider, "anthropic");
  assert.equal(info.model, "claude-sonnet-5");
});

test("the same holds when Cheaper Inference has synced the same id", async () => {
  await deletion.deleteProviderConnectionsByProvider("cheaperinference");
  await connect("cheaperinference", ["claude-sonnet-5"]);
  const info = await getModelInfoCore("claude-sonnet-5", null);
  assert.equal(info.provider, "anthropic");
  assert.equal(info.model, "claude-sonnet-5");
});

test("an explicit provider prefix still picks the provider", async () => {
  const info = await getModelInfoCore("cinf/claude-sonnet-5", null);
  assert.equal(info.provider, "cheaperinference");
  assert.equal(info.model, "claude-sonnet-5");
});

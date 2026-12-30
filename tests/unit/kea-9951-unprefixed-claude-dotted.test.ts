/**
 * KEA-9951: Claude Code sends bare, hyphenated Claude ids (claude-opus-5-5). With neither
 * anthropic nor cc connected, the two static candidates made the id "ambiguous" (400), even
 * when exactly one active connection serves the same model under its dotted id
 * (claude-opus-5.5). One active dotted server resolves; with several, the one connected first
 * keeps it (KEA-6305); with none, the id stays ambiguous.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kea-9951-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { getModelInfoCore } = await import("../../open-sse/services/model.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

async function connectWithModels(provider: string, modelIds: string[]) {
  const connection = (await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-conn`,
    apiKey: "sk-test",
    isActive: true,
    testStatus: "active",
  })) as { id: string };
  await modelsDb.replaceSyncedAvailableModelsForConnection(
    provider,
    connection.id,
    modelIds.map((id) => ({ id, name: id, source: "imported" }))
  );
  return connection;
}

const errorType = (info: unknown) => (info as Record<string, unknown>).errorType;

test("with no active connection serving it, a bare hyphenated Claude id stays ambiguous", async () => {
  const info = await getModelInfoCore("claude-opus-5-5", null);
  assert.equal(info.provider, null);
  assert.equal(errorType(info), "ambiguous_model");
});

test("exactly one active connection serving the dotted id resolves the bare hyphenated id to it", async () => {
  await connectWithModels("cheaperinference", ["claude-opus-5.5", "claude-sonnet-5.5"]);

  const opus = await getModelInfoCore("claude-opus-5-5", null);
  assert.equal(errorType(opus), undefined);
  assert.equal(opus.provider, "cheaperinference");
  assert.equal(opus.model, "claude-opus-5.5");

  const sonnet = await getModelInfoCore("claude-sonnet-5-5", null);
  assert.equal(sonnet.provider, "cheaperinference");
  assert.equal(sonnet.model, "claude-sonnet-5.5");
});

test("an explicit provider prefix is never rewritten", async () => {
  const info = await getModelInfoCore("cc/claude-opus-5-5", null);
  assert.equal(info.provider, "claude");
  assert.equal(info.model, "claude-opus-5-5");
});

test("two active connections serving the dotted id: the one connected first keeps the bare id", async () => {
  await connectWithModels("openrouter", ["claude-opus-5.5"]);
  const info = await getModelInfoCore("claude-opus-5-5", null);
  assert.equal(errorType(info), undefined);
  assert.equal(info.provider, "cheaperinference");
  assert.equal(info.model, "claude-opus-5.5");
  assert.deepEqual((info as Record<string, unknown>).failoverTargets, [
    "openrouter/claude-opus-5.5",
  ]);
});

import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-client-presets-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createCombo, getComboByName } = await import("../../src/lib/db/combos.ts");
const { getModelAliases, setModelAlias, replaceSyncedAvailableModelsForConnection } =
  await import("../../src/lib/db/models.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { POST } = await import("../../src/app/api/combos/presets/route.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

function postPreset(body: string) {
  return POST(
    new Request("http://localhost/api/combos/presets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    })
  );
}

async function applyPreset(preset: string) {
  const response = await postPreset(JSON.stringify({ preset }));
  assert.equal(response.status, 200);
  return response.json();
}

async function targetOf(name: string) {
  const combo = await getComboByName(name);
  const [target] = (combo?.models ?? []) as { kind: string; model: string }[];
  assert.equal(target?.kind, "model", name);
  return target?.model;
}

test("preset application rejects malformed JSON, unknown clients and extra fields", async () => {
  for (const body of [
    "{",
    JSON.stringify({ preset: "other" }),
    JSON.stringify({ preset: "cursor", strategy: "fusion" }),
  ]) {
    const response = await postPreset(body);
    assert.equal(response.status, 400);
    assert.match((await response.json()).error.message, /Expected a Cursor or Claude preset/);
  }
  assert.equal(await getComboByName("composer-2.5"), null);
});

test("Claude defaults create native model IDs and free aliases while skipping occupied names", async () => {
  await createCombo({ name: "opus", models: ["openai/gpt-4o"], strategy: "round-robin" });
  await setModelAlias("sonnet", "custom/sonnet");
  await updateSettings({
    modelAliases: { "claude-sonnet-5": "custom/settings-sonnet" },
    wildcardAliases: [{ pattern: "claude-fable-5-*", target: "custom/fable" }],
  });

  const result = await applyPreset("claude");
  assert.ok(result.skipped.includes("opus"));
  assert.ok(result.skipped.includes("sonnet"));
  assert.ok(result.skipped.includes("claude-sonnet-5"));
  assert.ok(result.skipped.includes("claude-fable-5-2"));
  assert.deepEqual(result.failed, []);
  assert.equal(await targetOf("opus"), "openai/gpt-4o");
  assert.equal((await getComboByName("opus"))?.strategy, "round-robin");
  assert.equal((await getModelAliases()).sonnet, "custom/sonnet");
  assert.equal(await getComboByName("sonnet"), null);
  assert.equal(await getComboByName("claude-sonnet-5"), null);
  assert.equal(await getComboByName("claude-fable-5-2"), null);
  assert.equal(await targetOf("claude-opus-5"), "cc/claude-opus-5");
  assert.equal(await targetOf("opusplan"), "cc/claude-opus-5");
  assert.match(await targetOf("default"), /^cc\/claude-sonnet-/);
  assert.match(await targetOf("haiku"), /^cc\/claude-haiku-/);
  assert.match(await targetOf("fable"), /^cc\/claude-fable-/);

  const repeated = await applyPreset("claude");
  assert.deepEqual(repeated.created, []);
  assert.deepEqual(repeated.failed, []);
  assert.ok(repeated.skipped.includes("opusplan"));
});

test("Cursor defaults use the static registry until an active connection has synced models", async () => {
  const staticResult = await applyPreset("cursor");
  assert.ok(staticResult.created.includes("composer-2.5"));
  assert.equal(await targetOf("composer-2.5"), "cu/composer-2.5");
  assert.equal(await getComboByName("auto"), null);

  const { id } = await createProviderConnection({
    provider: "cursor",
    authType: "oauth",
    name: "Cursor fixture",
    isActive: true,
  });
  await replaceSyncedAvailableModelsForConnection("cursor", String(id), [
    { id: "cursor-live-fixture", name: "Fixture" },
  ]);

  const liveResult = await applyPreset("cursor");
  assert.ok(liveResult.created.includes("cursor-live-fixture"));
  assert.ok(!liveResult.skipped.includes("composer-2.5"));
  assert.equal(await targetOf("cursor-live-fixture"), "cu/cursor-live-fixture");
});

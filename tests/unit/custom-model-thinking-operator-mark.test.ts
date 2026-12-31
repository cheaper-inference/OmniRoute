/**
 * The "Thinking capable" mark of a custom model is the operator's word. Model discovery stores a
 * `supportsThinking` of its own on imported rows, so the mark carries its origin: a value that came
 * from a provider listing never counts as one, and a later import never erases one.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-thinking-mark-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const core = await import("../../src/lib/db/core.ts");
const models = await import("../../src/lib/db/models.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const route = await import("../../src/app/api/provider-models/route.ts");
const { getResolvedModelCapabilities } = await import("../../src/lib/modelCapabilities.ts");
const { createModelCapabilityResolutionSnapshot } =
  await import("../../src/lib/modelCapabilityResolutionSnapshot.ts");

const node = "openai-compatible-chat-mark";
const put = (modelId: string, supportsThinking: boolean | null) =>
  route.PUT(
    new Request("http://localhost/api/provider-models", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider: node, modelId, supportsThinking }),
    })
  );
const importRow = (id: string, supportsThinking: boolean) =>
  models.replaceCustomModels(node, [{ id, source: "imported", supportsThinking }]);
const row = async (id: string) =>
  ((await models.getCustomModels(node)) as Array<Record<string, unknown>>).find(
    (item) => item.id === id
  );
const resolved = (provider: string, model: string) =>
  getResolvedModelCapabilities({ provider, model }).supportsThinking;

test.beforeEach(async () => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
  fs.mkdirSync(dataDir, { recursive: true });
  await providersDb.createProviderNode({
    id: node,
    type: "openai-compatible",
    name: "Gateway",
    prefix: "selfhost",
    baseUrl: "https://gw.example.com",
    chatPath: "/v1/chat/completions",
    modelsPath: "/v1/models",
  });
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test("a value stored by model discovery is not an operator mark", async () => {
  await importRow("imported-r1", true);

  assert.equal(models.getCustomModelThinkingFlag(node, "imported-r1"), false);
  assert.equal(resolved(node, "imported-r1"), null, "nobody marked it: still unknown");
});

test("marking an imported model counts, and clearing the mark takes it back", async () => {
  await importRow("imported-r1", false);

  assert.equal((await put("imported-r1", true)).status, 200);
  assert.equal(resolved(node, "imported-r1"), true);

  assert.equal((await put("imported-r1", null)).status, 200);
  assert.equal(resolved(node, "imported-r1"), null);
});

test("saving an imported model without the mark keeps what discovery stored", async () => {
  await importRow("imported-r1", true);

  assert.equal((await put("imported-r1", null)).status, 200);

  assert.equal((await row("imported-r1"))?.supportsThinking, true);
});

test("a later import does not erase the operator's mark", async () => {
  await importRow("imported-r1", false);
  assert.equal((await put("imported-r1", true)).status, 200);

  await importRow("imported-r1", false);

  assert.equal(resolved(node, "imported-r1"), true);
});

test("an exact id decides before one that differs only by case", async () => {
  await models.replaceCustomModels(node, [
    { id: "Case-R1", source: "manual" },
    { id: "case-r1", source: "manual" },
  ]);
  assert.equal((await put("Case-R1", true)).status, 200);

  assert.equal(resolved(node, "Case-R1"), true);
  assert.equal(resolved(node, "case-r1"), null);
});

test("the mark is found when the model is addressed by the node's own prefix", async () => {
  await importRow("vendor/marked-r1", false);
  assert.equal((await put("vendor/marked-r1", true)).status, 200);
  const snapshot = createModelCapabilityResolutionSnapshot();

  assert.equal(resolved("selfhost", "vendor/marked-r1"), true);
  assert.equal(getResolvedModelCapabilities("selfhost/vendor/marked-r1").supportsThinking, true);
  assert.equal(
    getResolvedModelCapabilities(
      { provider: "selfhost", model: "vendor/marked-r1" },
      undefined,
      snapshot
    ).supportsThinking,
    true,
    "the bulk snapshot answers the same"
  );
  assert.equal(resolved("selfhost", "vendor/plain-r1"), null);
});

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// #23363: the "Vision capable" checkbox on a built-in catalog row sends a
// vision-only PUT for a model that has no customModels row yet. Like an
// endpoint-only edit, that is an overlay: the synthetic row must not carry a
// guessed apiFormat or a ["chat"] endpoint list that would replace the
// discovered protocol and endpoint tags of the model it only marks as
// vision-capable.

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-vision-overlay-23363-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const core = await import("../../src/lib/db/core.ts");
const models = await import("../../src/lib/db/models.ts");
const compat = await import("../../src/lib/db/models/compat.ts");
const route = await import("../../src/app/api/provider-models/route.ts");
const { mergeCustomModelMetadata } =
  await import("../../src/lib/providers/modelMetadataPrecedence.ts");
const { getResolvedModelCapabilities } = await import("../../src/lib/modelCapabilities.ts");

const provider = "tokenrouter";
const modelId = "deepseek/deepseek-v4.1-flash-1214-free";

/**
 * Sends PUT /api/provider-models for the fixture model.
 *
 * @param fields - Body fields next to provider and modelId.
 * @returns The route response.
 */
function put(fields: Record<string, unknown>): Promise<Response> {
  return route.PUT(
    new Request("http://localhost/api/provider-models", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider, modelId, ...fields }),
    })
  );
}

/**
 * The stored customModels row of the fixture model.
 *
 * @returns The row, or undefined when none is stored.
 */
async function storedRow(): Promise<Record<string, unknown> | undefined> {
  const rows = (await models.getCustomModels(provider)) as Array<Record<string, unknown>>;
  return rows.find((row) => row.id === modelId);
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
  fs.mkdirSync(dataDir, { recursive: true });
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test("a vision-only PUT stores a bare overlay row without guessed protocol or endpoints", async () => {
  assert.equal((await put({ supportsVision: true })).status, 200);
  const row = await storedRow();
  assert.ok(row, "the override row must exist");
  assert.equal(row.source, "manual");
  assert.equal(row.name, modelId);
  assert.equal(row.supportsVision, true);
  assert.equal("apiFormat" in row, false);
  assert.equal("supportedEndpoints" in row, false);
  assert.equal(getResolvedModelCapabilities({ provider, model: modelId }).supportsVision, true);
});

test("the overlay keeps the discovered protocol and endpoint tags", async () => {
  assert.equal((await put({ supportsVision: true })).status, 200);
  const discovered = {
    id: modelId,
    source: "imported",
    apiFormat: "responses",
    supportedEndpoints: ["chat", "responses"],
  };
  const merged = mergeCustomModelMetadata(discovered, (await storedRow()) ?? {});
  assert.equal(merged.apiFormat, "responses");
  assert.deepEqual(merged.supportedEndpoints, ["chat", "responses"]);
  assert.equal(merged.supportsVision, true);
  assert.equal(merged.source, "imported");
});

test("clearing the override keeps the row bare", async () => {
  assert.equal((await put({ supportsVision: true })).status, 200);
  assert.equal((await put({ supportsVision: null })).status, 200);
  const row = await storedRow();
  assert.equal(row?.supportsVision, undefined);
  assert.equal(row && "apiFormat" in row, false);
});

test("clearing a compat-only override does not create a custom row", async () => {
  // A vision override stored only in modelCompatOverrides (no customModels row).
  compat.mergeModelCompatOverride(provider, modelId, { supportsVision: true });
  assert.equal(compat.getModelCompatVisionOverride(provider, [modelId]), true);
  assert.deepEqual(await models.getCustomModels(provider), []);
  assert.equal((await put({ supportsVision: null })).status, 200);
  assert.deepEqual(await models.getCustomModels(provider), []);
  assert.equal(compat.getModelCompatVisionOverride(provider, [modelId]), null);
});

test("an edit with more than vision still creates the full default row", async () => {
  assert.equal((await put({ supportsVision: true, isFree: true })).status, 200);
  const row = await storedRow();
  assert.equal(row?.apiFormat, "chat-completions");
  assert.deepEqual(row?.supportedEndpoints, ["chat"]);
});

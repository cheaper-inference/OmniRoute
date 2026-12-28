// GET /v1/models rows for the Codex media models and effort variants.
//  - Codex image models accept reference images on /v1/images/edits, so their rows list image input.
//  - `codex/transcribe` is a transcription endpoint: no chat tools or reasoning.
//  - `<model>-<effort>` variants keep the input/output modalities of the model they route to.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "codex-media-catalog-"));
process.env.DATA_DIR = dataDir;

await import("../_helpers/offlineCatalogDiscovery.ts");

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { getUnifiedModelsResponse } = await import("../../src/app/api/v1/models/catalog.ts");
const { CODEX_IMAGE_PROVIDER } =
  await import("../../open-sse/config/providers/registry/codex/imageModels.ts");

type Row = {
  id: string;
  input_modalities?: string[];
  output_modalities?: string[];
  capabilities?: Record<string, unknown>;
};

let rows: Map<string, Row>;

test.before(async () => {
  const connection = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "codex-main",
    accessToken: "test-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  await modelsDb.replaceSyncedAvailableModelsForConnection(
    "codex",
    (connection as { id: string }).id,
    ["gpt-reserve", "codex-auto-review", "gpt-6-luna"].map((id) => ({
      id,
      name: id,
      source: "imported",
      visibility: "list",
      supportedInApi: true,
      apiFormat: "responses",
      supportedEndpoints: ["responses"],
      supportedThinkingEfforts: ["low", "medium", "high", "xhigh", "max"],
      inputTokenLimit: 872000,
      supportsThinking: true,
      supportsVision: true,
    }))
  );
  const response = await getUnifiedModelsResponse(new Request("http://localhost/api/v1/models"));
  assert.equal(response.status, 200);
  const body = (await response.json()) as { data: Row[] };
  rows = new Map(body.data.map((row) => [row.id, row]));
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

function row(id: string): Row {
  const found = rows.get(id);
  assert.ok(found, `${id} must be listed`);
  return found;
}

test("every Codex image model lists text and image input", () => {
  for (const model of CODEX_IMAGE_PROVIDER.models) {
    const id = `codex/${model.catalogId ?? model.id}`;
    assert.deepEqual(row(id).input_modalities, ["text", "image"], id);
    assert.deepEqual(row(id).output_modalities, ["image"], id);
  }
});

test("codex/transcribe lists no chat tools or reasoning", () => {
  const { capabilities } = row("codex/transcribe");
  assert.equal(capabilities?.tool_calling, false);
  assert.equal(capabilities?.reasoning, false);
});

test("effort variants keep the modalities of their base model", () => {
  for (const base of ["gpt-reserve", "codex-auto-review", "gpt-6-luna"]) {
    const baseRow = row(`cx/${base}`);
    assert.ok(baseRow.input_modalities?.includes("image"), base);
    const variant = row(`cx/${base}-high`);
    assert.deepEqual(variant.input_modalities, baseRow.input_modalities, variant.id);
    assert.deepEqual(variant.output_modalities, baseRow.output_modalities, variant.id);
  }
});

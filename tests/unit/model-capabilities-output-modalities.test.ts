import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-output-modalities-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "output-modalities-test";

await import("../_helpers/offlineCatalogDiscovery.ts");
const core = await import("../../src/lib/db/core.ts");
const { transformModelsDevToCapabilities, saveModelsDevCapabilities } =
  await import("../../src/lib/modelsDevSync.ts");
const { getResolvedModelCapabilities } = await import("../../src/lib/modelCapabilities.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

function generationModel(output: string, input = ["text"]) {
  const id = "generate-" + output;
  return transformModelsDevToCapabilities({
    openai: {
      id: "openai",
      models: {
        [id]: { id, name: id, attachment: false, modalities: { input, output: [output] } },
      },
    },
  }).openai[id];
}

for (const output of ["image", "video"]) {
  test(`sync preserves attachment=false for text-to-${output}`, () => {
    const row = generationModel(output);
    assert.equal(row.attachment, false);
    assert.deepEqual(JSON.parse(row.modalities_output), [output]);
  });
}

for (const attachment of [false, null]) {
  test(`image output is not evidence of vision input with attachment=${attachment}`, () => {
    const model = "text-to-image";
    saveModelsDevCapabilities({ openai: { [model]: { ...generationModel("image"), attachment } } });
    const caps = getResolvedModelCapabilities({ provider: "openai", model });
    assert.equal(caps.supportsVision, false);
    assert.deepEqual(caps.modalitiesInput, ["text"]);
    assert.deepEqual(caps.modalitiesOutput, ["image"]);
  });
}

test("output-only models stay excluded from image fallback, unlike unknown models", () => {
  saveModelsDevCapabilities({
    openai: {
      "video-output": { ...generationModel("video", []), attachment: null },
      "image-output": { ...generationModel("image", []), attachment: null },
    },
  });
  // Combo dispatch can try a null verdict after confirmed vision targets fail.
  assert.equal(getResolvedModelCapabilities("openai/video-output").supportsVision, false);
  assert.equal(getResolvedModelCapabilities("openai/image-output").supportsVision, false);
  assert.equal(getResolvedModelCapabilities("openai/no-modalities").supportsVision, null);
});

test("combo catalog does not infer image input from an output-only declaration", async () => {
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const { createCombo } = await import("../../src/lib/db/combos.ts");
  const { getUnifiedModelsResponse } = await import("../../src/app/api/v1/models/catalog.ts");
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "output-only",
    apiKey: "test-output-only",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  saveModelsDevCapabilities({
    openai: { render: { ...generationModel("image", []), attachment: null } },
  });
  await createCombo({ name: "render-combo", strategy: "priority", models: ["openai/render"] });
  const response = await getUnifiedModelsResponse(new Request("http://localhost/api/v1/models"));
  assert.equal(response.status, 200);
  const body = await response.json();
  const entry = body.data.find((row: { id: string }) => row.id === "render-combo");
  assert.ok(entry);
  assert.deepEqual(entry.output_modalities, ["image"]);
  assert.ok(!entry.input_modalities?.includes("image"));
  assert.notEqual(entry.capabilities?.vision, true);
});

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #2905 follow-up: the provider-model editor used to omit targetFormat when the
// user picked "Default (auto)" and the schema rejected null, so a stored
// targetFormat override could never be cleared from the UI. PUT targetFormat:null
// must remove the key from the customModels row (or clear the compat override
// when no custom row exists) without creating a synthetic custom row.

const TEST_DATA_DIR = fs.mkdtempSync(
  path.join(os.tmpdir(), "omniroute-provider-models-target-format-clear-")
);
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const providerModelsRoute = await import("../../src/app/api/provider-models/route.ts");
const { providerModelMutationSchema } = await import("../../src/shared/validation/schemas.ts");

test.beforeEach(async () => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(async () => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function put(body: unknown) {
  return providerModelsRoute.PUT(
    new Request("http://localhost/api/provider-models", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
}

function get(provider: string) {
  return providerModelsRoute.GET(
    new Request(`http://localhost/api/provider-models?provider=${encodeURIComponent(provider)}`)
  );
}

test("mutation schema accepts null targetFormat (clear) and rejects unknown values", () => {
  const cleared = providerModelMutationSchema.safeParse({
    provider: "openai",
    modelId: "m",
    targetFormat: null,
  });
  assert.equal(cleared.success, true);
  assert.equal(cleared.success && cleared.data.targetFormat, null);

  assert.equal(
    providerModelMutationSchema.safeParse({
      provider: "openai",
      modelId: "m",
      targetFormat: "bogus",
    }).success,
    false
  );
});

test("PUT targetFormat:null clears the customModels override and preserves the rest of the row", async () => {
  await modelsDb.addCustomModel(
    "openai",
    "gpt-target-format",
    "GPT Target Format",
    "manual",
    "chat-completions",
    ["chat", "images"],
    "openai-responses",
    { outputTokenLimit: 4096 },
    true
  );

  const res = await put({ provider: "openai", modelId: "gpt-target-format", targetFormat: null });
  assert.equal(res.status, 200);

  const rows = (await modelsDb.getCustomModels("openai")) as Array<Record<string, unknown>>;
  const row = rows.find((m) => m.id === "gpt-target-format");
  assert.ok(row, "custom model row must remain");
  assert.equal(
    Object.prototype.hasOwnProperty.call(row, "targetFormat"),
    false,
    "targetFormat key must be removed, not stored as null"
  );
  assert.equal(row.name, "GPT Target Format");
  assert.deepEqual(row.supportedEndpoints, ["chat", "images"]);
  assert.equal(row.outputTokenLimit, 4096);
  assert.equal(row.supportsVision, true);

  const getRes = await get("openai");
  assert.equal(getRes.status, 200);
  const body = (await getRes.json()) as {
    models: Array<Record<string, unknown>>;
  };
  const listed = body.models.find((m) => m.id === "gpt-target-format");
  assert.ok(listed);
  assert.equal(listed.targetFormat, undefined);
});

test("PUT targetFormat:null clears a compat-only override without creating a customModels row", async () => {
  await modelsDb.mergeModelCompatOverride("openai", "gpt-5", {
    targetFormat: "openai-responses",
  });
  assert.equal(
    modelsDb.getModelCompatOverrides("openai").find((e) => e.id === "gpt-5")?.targetFormat,
    "openai-responses"
  );

  const res = await put({ provider: "openai", modelId: "gpt-5", targetFormat: null });
  assert.equal(res.status, 200);

  assert.equal(
    modelsDb.getModelCompatOverrides("openai").find((e) => e.id === "gpt-5")?.targetFormat,
    undefined
  );
  assert.deepEqual(await modelsDb.getCustomModels("openai"), []);
});

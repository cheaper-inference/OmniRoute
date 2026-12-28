import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-openrouter-gen-combo-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "synthetic-generation-combo-key-secret";
process.env.JWT_SECRET = "synthetic-generation-combo-jwt-secret";

const core = await import("../../src/lib/db/core.ts");
const combos = await import("../../src/lib/db/combos.ts");
const providers = await import("../../src/lib/db/providers.ts");
const { executeImageCombo } = await import("../../open-sse/services/imageCombo.ts");
const { projectComboForEndpoint } =
  await import("../../open-sse/services/combo/endpointCapabilities.ts");
const { IMAGE_PROVIDERS, getImageModelEntry } =
  await import("../../open-sse/config/imageRegistry.ts");

const NANO_BANANA = "google/gemini-2.5-flash-image";
const GPT_IMAGE = "openai/gpt-image-2";
const NANO_BANANA_PRO = "google/gemini-3-pro-image";
const KREA = "krea/k3-edit";
const COMBO = "image-provider";
const PNG =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a7x0AAAAASUVORK5CYII=";
const PROMPT = "A red fox in snow.";
const savedFetch = globalThis.fetch;

test.before(async () => {
  await providers.createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    name: "synthetic-openrouter-generation",
    apiKey: "sk-or-synthetic-generation",
    isActive: true,
    testStatus: "active",
  });
  await combos.createCombo({
    name: COMBO,
    strategy: "priority",
    models: [],
    routes: {
      images: {
        strategy: "priority",
        models: [`openrouter/${NANO_BANANA}`, `openrouter/${GPT_IMAGE}`],
      },
    },
  } as never);
});

test.afterEach(() => {
  globalThis.fetch = savedFetch;
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function mockOpenRouter({ failModel }: { failModel?: string } = {}) {
  const attempts: Array<{ model: string; prompt: string }> = [];
  globalThis.fetch = async (url, init) => {
    assert.equal(String(url), "https://openrouter.ai/api/v1/images/generations");
    assert.equal(init?.method, "POST");
    const body = JSON.parse(String(init?.body));
    attempts.push({ model: body.model, prompt: body.prompt });
    if (body.model === failModel) {
      return Response.json({ error: { message: "Synthetic upstream failure" } }, { status: 502 });
    }
    return Response.json({ data: [{ b64_json: PNG }] });
  };
  return attempts;
}

function executeGeneration(body: Record<string, unknown> = {}) {
  return executeImageCombo(
    COMBO,
    { model: COMBO, prompt: PROMPT, n: 1, ...body },
    {
      request: new Request("http://localhost/v1/images/generations", { method: "POST" }),
      policy: { apiKeyInfo: null },
    },
    Date.now(),
    { info() {}, warn() {}, error() {}, debug() {} } as never
  );
}

test("every OpenRouter image-registry model resolves as an image entry", () => {
  for (const model of IMAGE_PROVIDERS.openrouter.models) {
    const entry = getImageModelEntry(`openrouter/${model.id}`);
    assert.notEqual(entry, null, `openrouter/${model.id} must resolve in the image registry`);
    assert.equal(entry?.provider, "openrouter");
  }
});

test("new OpenRouter image models survive generation and edit combo projection; Krea stays edit-only", () => {
  const combo = {
    name: "openrouter-image-mix",
    strategy: "priority",
    models: [`openrouter/${KREA}`, `openrouter/${NANO_BANANA}`, `openrouter/${NANO_BANANA_PRO}`],
  };
  const generation = projectComboForEndpoint(combo, [combo], "images");
  assert.deepEqual(
    generation.combo.models.map((step) => step.model),
    [`openrouter/${NANO_BANANA}`, `openrouter/${NANO_BANANA_PRO}`]
  );
  const edits = projectComboForEndpoint(combo, [combo], "image-edits");
  assert.deepEqual(
    edits.combo.models.map((step) => step.model),
    [`openrouter/${KREA}`, `openrouter/${NANO_BANANA}`, `openrouter/${NANO_BANANA_PRO}`]
  );
});

test("image-required OpenRouter models stay off images projection but remain edit targets", () => {
  const combo = {
    name: "openrouter-image-required",
    strategy: "priority",
    models: [
      `openrouter/recraft/recraft-v4-styles`,
      `openrouter/recraft/remove-background`,
      `openrouter/${NANO_BANANA}`,
    ],
  };
  const generation = projectComboForEndpoint(combo, [combo], "images");
  assert.deepEqual(
    generation.combo.models.map((step) => step.model),
    [`openrouter/${NANO_BANANA}`]
  );
  const edits = projectComboForEndpoint(combo, [combo], "image-edits");
  assert.deepEqual(
    edits.combo.models.map((step) => step.model),
    combo.models
  );
});

test("an images-only image-provider combo dispatches its OpenRouter image models", async () => {
  const attempts = mockOpenRouter();
  const response = await executeGeneration();
  assert.equal(response.status, 200, await response.clone().text());
  assert.equal((await response.json()).data[0].b64_json, PNG);
  assert.deepEqual(attempts, [{ model: NANO_BANANA, prompt: PROMPT }]);
});

test("a failing first OpenRouter image target falls back to the second", async () => {
  const attempts = mockOpenRouter({ failModel: NANO_BANANA });
  const response = await executeGeneration();
  assert.equal(response.status, 200, await response.clone().text());
  assert.equal((await response.json()).data[0].b64_json, PNG);
  assert.deepEqual(attempts, [
    { model: NANO_BANANA, prompt: PROMPT },
    { model: GPT_IMAGE, prompt: PROMPT },
  ]);
});

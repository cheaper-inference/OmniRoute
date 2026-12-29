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
const keys = await import("../../src/lib/db/apiKeys.ts");
const combos = await import("../../src/lib/db/combos.ts");
const providers = await import("../../src/lib/db/providers.ts");
const edits = await import("../../src/app/api/v1/images/edits/route.ts");
const { resolveImageRouteModel } = await import("../../src/lib/images/imageRouteModel.ts");
const { executeImageCombo } = await import("../../open-sse/services/imageCombo.ts");
const { projectComboForEndpoint } =
  await import("../../open-sse/services/combo/endpointCapabilities.ts");
const { IMAGE_PROVIDERS, getImageModelEntry } =
  await import("../../open-sse/config/imageRegistry.ts");

const NANO_BANANA = "google/gemini-2.5-flash-image";
const GPT_IMAGE = "openai/gpt-image-2";
const NANO_BANANA_PRO = "google/gemini-3-pro-image";
const KREA = "krea/k3-edit";
const TEXT_ONLY = "recraft/recraft-v2";
const COMBO = "image-provider";
const EDIT_SKIP_COMBO = "openrouter-edit-skip-text-only";
const PNG =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a7x0AAAAASUVORK5CYII=";
const PROMPT = "A red fox in snow.";
const savedFetch = globalThis.fetch;
let key: string;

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
  await combos.createCombo({
    name: EDIT_SKIP_COMBO,
    strategy: "priority",
    models: [`openrouter/${TEXT_ONLY}`, `openrouter/${NANO_BANANA_PRO}`],
  });
  const created = await keys.createApiKey(
    "synthetic-generation-key",
    "image-combo-tests",
    ["self:usage"],
    {
      modelAccessMode: "restricted",
      allowedModels: [`openrouter/${TEXT_ONLY}`],
      allowedCombos: [EDIT_SKIP_COMBO],
    }
  );
  await keys.updateApiKeyPermissions(created.id, {
    allowedEndpoints: ["images"],
    allowAutoCombos: false,
    autoResolve: false,
    noLog: true,
  });
  key = created.key;
});

test.afterEach(() => {
  globalThis.fetch = savedFetch;
});

test.after(() => {
  keys.resetApiKeyState();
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

function executeGeneration(body: Record<string, unknown> = {}, comboName = COMBO) {
  return executeImageCombo(
    comboName,
    { model: comboName, prompt: PROMPT, n: 1, ...body },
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

test("edit-only OpenRouter models stay off images projection but remain edit targets", () => {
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

test("text-only OpenRouter models stay off image-edits projection", () => {
  const combo = {
    name: "openrouter-text-only",
    strategy: "priority",
    models: [`openrouter/${TEXT_ONLY}`, `openrouter/${NANO_BANANA}`],
  };
  const generation = projectComboForEndpoint(combo, [combo], "images");
  assert.deepEqual(
    generation.combo.models.map((step) => step.model),
    combo.models
  );
  const editsProjection = projectComboForEndpoint(combo, [combo], "image-edits");
  assert.deepEqual(
    editsProjection.combo.models.map((step) => step.model),
    [`openrouter/${NANO_BANANA}`]
  );
});

test("custom provider prefix wins over a newly registered OpenRouter model id", async () => {
  await providers.createProviderNode({
    id: "custom-sourceful-id",
    type: "openai-compatible",
    name: "Custom Sourceful",
    prefix: "sourceful",
    apiType: "chat",
    baseUrl: "https://images.example.com/v1",
  });
  assert.equal(
    await resolveImageRouteModel("sourceful/riverflow-v2.7-pro"),
    "custom-sourceful-id/riverflow-v2.7-pro"
  );
  assert.equal(
    await resolveImageRouteModel("openrouter/sourceful/riverflow-v2.7-pro"),
    "openrouter/sourceful/riverflow-v2.7-pro"
  );
});

test("direct edit rejects a text-only OpenRouter model before dispatch", async () => {
  globalThis.fetch = async () => {
    throw new Error("Text-only OpenRouter edit target must not reach upstream");
  };
  const response = await edits.POST(
    new Request("http://localhost/api/v1/images/edits", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: `openrouter/${TEXT_ONLY}`,
        prompt: PROMPT,
        image: `data:image/png;base64,${PNG}`,
      }),
    })
  );
  assert.equal(response.status, 400, await response.clone().text());
  assert.match(await response.text(), /does not support image edits/);
});

test("image-required generation targets remain eligible when the caller supplies a reference", async () => {
  const combo = {
    name: "inpaint-generation",
    strategy: "priority",
    models: ["stability-ai/inpaint"],
  };
  assert.deepEqual(
    projectComboForEndpoint(combo, [combo], "images").combo.models.map((step) => step.model),
    []
  );
  assert.deepEqual(
    projectComboForEndpoint(combo, [combo], "images", Date.now(), {
      hasImageInput: true,
    }).combo.models.map((step) => step.model),
    ["stability-ai/inpaint"]
  );
  await combos.createCombo(combo);
  const response = await executeGeneration(
    { image_url: "https://example.com/ref.png" },
    combo.name
  );
  assert.equal(response.status, 400);
  const bodyText = await response.text();
  assert.ok(!bodyText.includes("No images-capable targets"), bodyText);
  assert.ok(!bodyText.includes("no usable targets"), bodyText);
});

test("edit combos skip text-only OpenRouter targets before sending the reference", async () => {
  const attempts: Array<{ model: string; input_references?: unknown[] }> = [];
  globalThis.fetch = async (url, init) => {
    assert.equal(String(url), "https://openrouter.ai/api/v1/images");
    assert.equal(init?.method, "POST");
    const body = JSON.parse(String(init?.body));
    attempts.push(body);
    return Response.json({ data: [{ b64_json: PNG }] });
  };
  const form = new FormData();
  form.set("model", EDIT_SKIP_COMBO);
  form.set("prompt", PROMPT);
  form.append("image[]", new Blob([Buffer.from(PNG, "base64")], { type: "image/png" }), "ref.png");
  const response = await edits.POST(
    new Request("http://localhost/api/v1/images/edits", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}` },
      body: form,
    })
  );
  assert.equal(response.status, 200, await response.clone().text());
  assert.equal(attempts.length, 1);
  assert.equal(attempts[0].model, NANO_BANANA_PRO);
  assert.equal(attempts[0].input_references?.length, 1);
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

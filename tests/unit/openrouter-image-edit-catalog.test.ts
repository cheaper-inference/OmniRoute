import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-openrouter-edit-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "synthetic-image-edit-key-secret";
process.env.JWT_SECRET = "synthetic-image-edit-jwt-secret";

const core = await import("../../src/lib/db/core.ts");
const keys = await import("../../src/lib/db/apiKeys.ts");
const combos = await import("../../src/lib/db/combos.ts");
const providers = await import("../../src/lib/db/providers.ts");
const edits = await import("../../src/app/api/v1/images/edits/route.ts");
const generations = await import("../../src/app/api/v1/images/generations/route.ts");
const { projectComboForEndpoint } =
  await import("../../open-sse/services/combo/endpointCapabilities.ts");

const KREA = "krea/k3-edit";
const NANO_BANANA = "google/gemini-nano-banana-2.1";
const COMBO = "reference-image-edit";
const TARGETS = [`openrouter/${KREA}`, `openrouter/${NANO_BANANA}`];
const SUNBURST = "openai/gpt-image-2.6-sunburst";
const NANO_BANANA_3 = "google/gemini-nano-banana-3";
const DUAL_COMBO = "generate-and-edit";
const DUAL_TARGETS = [`openrouter/${SUNBURST}`, `openrouter/${NANO_BANANA_3}`];
const PROMPT = "Make the background blue.";
const PNG =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a7x0AAAAASUVORK5CYII=";
const REFERENCE = `data:image/png;base64,${PNG}`;

let key: string;
const savedFetch = globalThis.fetch;

test.before(async () => {
  await providers.createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    name: "synthetic-openrouter",
    apiKey: "sk-or-synthetic-image-edit",
    isActive: true,
    testStatus: "active",
  });
  await combos.createCombo({ name: COMBO, strategy: "priority", models: TARGETS });
  await combos.createCombo({ name: DUAL_COMBO, strategy: "priority", models: DUAL_TARGETS });
  const created = await keys.createApiKey(
    "synthetic-edit-key",
    "image-edit-tests",
    ["self:usage"],
    {
      modelAccessMode: "restricted",
      allowedModels: [],
      allowedCombos: [COMBO, DUAL_COMBO],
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

function edit(model: string) {
  const form = new FormData();
  form.set("model", model);
  form.set("prompt", PROMPT);
  form.append("image[]", new Blob([Buffer.from(PNG, "base64")], { type: "image/png" }), "ref.png");
  return edits.POST(
    new Request("http://localhost/api/v1/images/edits", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}` },
      body: form,
    })
  );
}

function generate(model: string) {
  return generations.POST(
    new Request("http://localhost/api/v1/images/generations", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({ model, prompt: PROMPT, n: 1, size: "1024x1024" }),
    })
  );
}

function mockOpenRouter({
  failModel,
  operation = "edit",
}: {
  failModel?: string;
  operation?: "edit" | "generate";
} = {}) {
  const attempts: unknown[] = [];
  globalThis.fetch = async (url, init) => {
    const suffix = operation === "generate" ? "/generations" : "";
    assert.equal(String(url), `https://openrouter.ai/api/v1/images${suffix}`);
    assert.equal(init?.method, "POST");
    assert.equal(
      new Headers(init?.headers).get("authorization"),
      "Bearer sk-or-synthetic-image-edit"
    );
    assert.equal(typeof init?.body, "string");
    const body = JSON.parse(String(init?.body));
    attempts.push({
      model: body.model,
      prompt: body.prompt,
      references: body.input_references,
    });
    if (body.model === failModel) {
      return Response.json({ error: { message: "Synthetic upstream failure" } }, { status: 502 });
    }
    return Response.json({ data: [{ b64_json: PNG }] });
  };
  return attempts;
}

function expectedAttempt(model: string) {
  return {
    model,
    prompt: PROMPT,
    references: [{ type: "image_url", image_url: { url: REFERENCE } }],
  };
}

test("both OpenRouter models survive edit combo projection in priority order", () => {
  const combo = { name: COMBO, strategy: "priority", models: TARGETS };
  const edits = projectComboForEndpoint(combo, [combo], "image-edits");
  assert.deepEqual(
    edits.combo.models.map((step) => step.model),
    TARGETS
  );
  const generation = projectComboForEndpoint(combo, [combo], "images");
  assert.deepEqual(
    generation.combo.models.map((step) => step.model),
    [TARGETS[1]]
  );
});

test("a multipart image[] request reaches Krea with the exact reference", async () => {
  const attempts = mockOpenRouter();
  const response = await edit(COMBO);
  assert.equal(response.status, 200, await response.clone().text());
  assert.equal((await response.json()).data[0].b64_json, PNG);
  assert.deepEqual(attempts, [expectedAttempt(KREA)]);
});

test("a Krea 502 falls back to Nano Banana 2.1 with the same reference", async () => {
  const attempts = mockOpenRouter({ failModel: KREA });
  const response = await edit(COMBO);
  assert.equal(response.status, 200, await response.clone().text());
  assert.equal((await response.json()).data[0].b64_json, PNG);
  assert.deepEqual(attempts, [expectedAttempt(KREA), expectedAttempt(NANO_BANANA)]);
});

test("the same OpenRouter combo keeps both dual-capability models on both image endpoints", () => {
  const combo = { name: DUAL_COMBO, strategy: "priority", models: DUAL_TARGETS };
  for (const endpoint of ["images", "image-edits"] as const) {
    const projected = projectComboForEndpoint(combo, [combo], endpoint);
    assert.deepEqual(
      projected.combo.models.map((step) => step.model),
      DUAL_TARGETS
    );
  }
});

for (const [operation, requestImage] of [
  ["generate", generate],
  ["edit", edit],
] as const) {
  test(`one images-only combo key can ${operation} through Sunburst`, async () => {
    const attempts = mockOpenRouter({ operation });
    const response = await requestImage(DUAL_COMBO);
    assert.equal(response.status, 200, await response.clone().text());
    assert.equal((await response.json()).data[0].b64_json, PNG);
    assert.deepEqual(attempts, [
      operation === "edit"
        ? expectedAttempt(SUNBURST)
        : {
            model: SUNBURST,
            prompt: PROMPT,
            references: undefined,
          },
    ]);
  });

  test(`an upstream 502 falls back to Nano Banana 3 for ${operation}`, async () => {
    const attempts = mockOpenRouter({ operation, failModel: SUNBURST });
    const response = await requestImage(DUAL_COMBO);
    assert.equal(response.status, 200, await response.clone().text());
    assert.equal((await response.json()).data[0].b64_json, PNG);
    assert.deepEqual(
      attempts,
      [SUNBURST, NANO_BANANA_3].map((model) =>
        operation === "edit"
          ? expectedAttempt(model)
          : { model, prompt: PROMPT, references: undefined }
      )
    );
  });
}

test("the key still cannot invoke either new model directly", async () => {
  const attempts = mockOpenRouter();
  for (const model of DUAL_TARGETS) {
    for (const requestImage of [generate, edit]) {
      const response = await requestImage(model);
      assert.equal(response.status, 403, await response.clone().text());
    }
  }
  assert.deepEqual(attempts, []);
});

test("the combo-scoped key cannot edit through either direct model ID", async () => {
  const attempts = mockOpenRouter();
  for (const model of TARGETS) {
    const response = await edit(model);
    assert.equal(response.status, 403, await response.clone().text());
  }
  assert.deepEqual(attempts, []);
});

test("Krea K3 Edit is not dispatched for direct text-only generation", async () => {
  const attempts = mockOpenRouter();
  const response = await generations.POST(
    new Request("http://localhost/api/v1/images/generations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: TARGETS[0], prompt: PROMPT }),
    })
  );
  assert.equal(response.status, 400);
  assert.match((await response.json()).error.message, /image edits/i);
  assert.deepEqual(attempts, []);
});

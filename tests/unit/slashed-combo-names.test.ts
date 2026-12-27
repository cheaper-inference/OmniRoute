/**
 * A stored combo runs on every endpoint that runs combos, whatever its name looks like.
 *
 * Combo names may contain "/" and /v1/models advertises them, but the media, rerank, OCR and
 * embeddings endpoints looked a combo up only when the name had no "/". "team/speech" was then
 * read as provider "team" and refused. Each endpoint is driven through its real POST handler
 * here, down to the (mocked) upstream request.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-slashed-combo-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "slashed-combo-names-fixture-only";
process.env.JWT_SECRET = "slashed-combo-names-jwt-fixture-only";

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const speech = await import("../../src/app/api/v1/audio/speech/route.ts");
const transcriptions = await import("../../src/app/api/v1/audio/transcriptions/route.ts");
const translations = await import("../../src/app/api/v1/audio/translations/route.ts");
const imageGenerations = await import("../../src/app/api/v1/images/generations/route.ts");
const imageEdits = await import("../../src/app/api/v1/images/edits/route.ts");
const videos = await import("../../src/app/api/v1/videos/generations/route.ts");
const musicGenerations = await import("../../src/app/api/v1/music/generations/route.ts");
const nativeMusic = await import("../../src/app/api/v1/music/route.ts");
const nativeSound = await import("../../src/app/api/v1/sound-generation/route.ts");
const rerank = await import("../../src/app/api/v1/rerank/route.ts");
const ocr = await import("../../src/app/api/v1/ocr/route.ts");
const embeddings = await import("../../src/app/api/v1/embeddings/route.ts");

type Endpoint = {
  path: string;
  post: (request: Request) => Promise<Response>;
  /** The model the combo points at. */
  target: string;
  /** The first upstream request that proves the target was reached. */
  upstream: string;
  body: (model: string) => Record<string, unknown> | FormData;
};

const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1]).toString("base64");
const IMAGE_MODEL = "openrouter/google/gemini-3.1-flash-image-preview";

function audioForm(model: string): FormData {
  const form = new FormData();
  form.set("model", model);
  form.set("file", new Blob([Buffer.from("RIFF----WAVE")], { type: "audio/wav" }), "t.wav");
  return form;
}

const ENDPOINTS: Endpoint[] = [
  {
    path: "/v1/audio/speech",
    post: (request) => speech.POST(request),
    target: "openai/tts-1",
    upstream: "https://api.openai.com/v1/audio/speech",
    body: (model) => ({ model, input: "hello", voice: "alloy" }),
  },
  {
    path: "/v1/audio/transcriptions",
    post: (request) => transcriptions.POST(request),
    target: "openai/whisper-1",
    upstream: "https://api.openai.com/v1/audio/transcriptions",
    body: audioForm,
  },
  {
    path: "/v1/audio/translations",
    post: (request) => translations.POST(request),
    target: "openai/whisper-1",
    upstream: "https://api.openai.com/v1/audio/translations",
    body: audioForm,
  },
  {
    path: "/v1/images/generations",
    post: (request) => imageGenerations.POST(request),
    target: IMAGE_MODEL,
    upstream: "https://openrouter.ai/api/v1/",
    body: (model) => ({ model, prompt: "a red cube" }),
  },
  {
    path: "/v1/images/edits",
    post: (request) => imageEdits.POST(request),
    target: IMAGE_MODEL,
    upstream: "https://openrouter.ai/api/v1/",
    body: (model) => ({ model, prompt: "a hat", images: [`data:image/png;base64,${PNG}`] }),
  },
  {
    path: "/v1/videos/generations",
    post: (request) => videos.POST(request),
    target: "comfyui/animatediff",
    upstream: "http://custom-comfy:9999/prompt",
    body: (model) => ({ model, prompt: "a red cube" }),
  },
  {
    path: "/v1/music/generations",
    post: (request) => musicGenerations.POST(request),
    target: "elevenlabs/music_v1",
    upstream: "https://api.elevenlabs.io/v1/music",
    body: (model) => ({ model, prompt: "Calm piano", duration: 3 }),
  },
  {
    path: "/v1/music",
    post: (request) => nativeMusic.POST(request),
    target: "elevenlabs/music_v1",
    upstream: "https://api.elevenlabs.io/v1/music",
    body: (model) => ({ model_id: model, prompt: "Calm piano" }),
  },
  {
    path: "/v1/sound-generation",
    post: (request) => nativeSound.POST(request),
    target: "elevenlabs/eleven_text_to_sound_v2",
    upstream: "https://api.elevenlabs.io/v1/sound-generation",
    body: (model) => ({ model_id: model, text: "rain", duration_seconds: 1 }),
  },
  {
    path: "/v1/rerank",
    post: (request) => rerank.POST(request),
    target: "cohere/rerank-v3.5",
    upstream: "https://api.cohere.com/v2/rerank",
    body: (model) => ({ model, query: "q", documents: ["a", "b"] }),
  },
  {
    path: "/v1/ocr",
    post: (request) => ocr.POST(request),
    target: "mistral/mistral-ocr-latest",
    upstream: "https://api.mistral.ai/v1/ocr",
    body: (model) => ({
      model,
      document: { type: "document_url", document_url: "https://example.com/a.pdf" },
    }),
  },
  {
    path: "/v1/embeddings",
    post: (request) => embeddings.POST(request),
    target: "openai/text-embedding-3-small",
    upstream: "https://api.openai.com/v1/embeddings",
    body: (model) => ({ model, input: "hello" }),
  },
];

const comboNameFor = (endpoint: Endpoint) => `team${endpoint.path}`;
const TARGETS = [...new Set(ENDPOINTS.map((endpoint) => endpoint.target))];

const originalFetch = globalThis.fetch;
const originalSetTimeout = globalThis.setTimeout;
let grantedKey = "";
let blockedTargetKey = "";
let noCombosKey = "";

test.before(async () => {
  for (const provider of ["openai", "openrouter", "elevenlabs", "cohere", "mistral"]) {
    await providersDb.createProviderConnection({
      provider,
      authType: "apikey",
      name: `${provider} slashed combo`,
      apiKey: `${provider}-fixture-key`,
      isActive: true,
      testStatus: "active",
    });
  }
  await providersDb.createProviderConnection({
    provider: "comfyui",
    authType: "none",
    providerSpecificData: { baseUrl: "http://custom-comfy:9999" },
  });
  for (const endpoint of ENDPOINTS) {
    await combosDb.createCombo({
      name: comboNameFor(endpoint),
      strategy: "priority",
      models: [endpoint.target],
    });
  }
  const keyWith = async (name: string, options: Parameters<typeof apiKeysDb.createApiKey>[3]) =>
    (await apiKeysDb.createApiKey(name, "fixture-machine", [], options)).key;
  // Granting a combo grants its targets, so the model list does not have to name them.
  grantedKey = await keyWith("slashed-combo-granted", {
    modelAccessMode: "restricted",
    allowedModels: ["openai/gpt-4o-mini"],
    allowedCombos: ENDPOINTS.map(comboNameFor),
  });
  noCombosKey = await keyWith("slashed-combo-none", { allowedCombos: [] });
  blockedTargetKey = await keyWith("slashed-combo-blocked", {});
  const blocked = await apiKeysDb.getApiKeyMetadata(blockedTargetKey);
  assert.ok(blocked);
  await apiKeysDb.updateApiKeyPermissions(blocked.id, { blockedModels: TARGETS });
});

test.beforeEach(() => {
  // ComfyUI polls its history endpoint on a timer; do not wait for real seconds.
  globalThis.setTimeout = ((callback: () => void, ms?: number, ...args: unknown[]) =>
    originalSetTimeout(
      callback,
      ms === 2_000 || ms === 5_000 || ms === 20_000 ? 0 : ms,
      ...(args as [])
    )) as typeof setTimeout;
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  globalThis.setTimeout = originalSetTimeout;
});

test.after(() => {
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function upstreamResponse(url: string): Response {
  if (url.endsWith("/prompt")) return Response.json({ prompt_id: "p1" });
  if (url.includes("/history/")) {
    const outputs = { 1: { gifs: [{ filename: "o.webp", subfolder: "", type: "output" }] } };
    return Response.json({ p1: { outputs } });
  }
  if (url.includes("elevenlabs.io") || url.endsWith("/audio/speech") || url.includes("/view?")) {
    return new Response(new Uint8Array([1, 2, 3]), { headers: { "content-type": "audio/mpeg" } });
  }
  if (url.endsWith("/ocr")) {
    return Response.json({
      model: "mistral-ocr-latest",
      pages: [{ index: 0, markdown: "ok" }],
      usage_info: { pages_processed: 1 },
    });
  }
  if (url.endsWith("/rerank")) {
    return Response.json({ id: "r", results: [{ index: 0, relevance_score: 0.9 }], meta: {} });
  }
  if (url.endsWith("/embeddings")) {
    return Response.json({
      object: "list",
      data: [{ object: "embedding", index: 0, embedding: [0.1, 0.2] }],
      model: "text-embedding-3-small",
      usage: { prompt_tokens: 1, total_tokens: 1 },
    });
  }
  if (url.includes("/audio/")) return Response.json({ text: "ok" });
  return Response.json({ data: [{ b64_json: PNG }] });
}

/** Send one request and report the status, the body and the upstream calls it caused. */
async function send(endpoint: Endpoint, model: string, key?: string) {
  const calls: Array<{ url: string; body: string }> = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init: RequestInit = {}) => {
    const url = String(input instanceof Request ? input.url : input);
    const body = init.body;
    calls.push({ url, body: body ? await new Response(body).text() : "" });
    assert.ok(calls.length < 20, `${endpoint.path} keeps calling upstream`);
    return upstreamResponse(url);
  }) as typeof fetch;

  const body = endpoint.body(model);
  const headers = new Headers(key ? { authorization: `Bearer ${key}` } : {});
  if (!(body instanceof FormData)) headers.set("content-type", "application/json");
  const response = await endpoint.post(
    new Request(`http://localhost${endpoint.path}`, {
      method: "POST",
      headers,
      body: body instanceof FormData ? body : JSON.stringify(body),
    })
  );
  const text = await response.text();
  const generations = calls.filter((call) => call.url.startsWith(endpoint.upstream));
  return { status: response.status, text, calls, generations };
}

/** The upstream request names the target's own model, never the combo. */
function assertReachedTarget(
  endpoint: Endpoint,
  model: string,
  result: Awaited<ReturnType<typeof send>>
) {
  assert.equal(result.status, 200, `${endpoint.path} ${model}: ${result.text}`);
  assert.equal(result.generations.length, 1, `${endpoint.path}: ${JSON.stringify(result.calls)}`);
  // ComfyUI receives a workflow graph, which carries no model id.
  if (!endpoint.target.startsWith("comfyui/")) {
    const upstreamModel = endpoint.target.slice(endpoint.target.indexOf("/") + 1);
    assert.ok(result.generations[0].body.includes(upstreamModel), result.generations[0].body);
  }
  assert.ok(!result.generations[0].body.includes(comboNameFor(endpoint)));
}

for (const endpoint of ENDPOINTS) {
  const comboName = comboNameFor(endpoint);

  test(`${endpoint.path} runs a stored combo whose name contains "/"`, async () => {
    assertReachedTarget(endpoint, comboName, await send(endpoint, comboName));
  });

  test(`${endpoint.path} applies the API key's rules to a slashed combo`, async () => {
    assertReachedTarget(endpoint, comboName, await send(endpoint, comboName, grantedKey));

    for (const key of [noCombosKey, blockedTargetKey]) {
      const refused = await send(endpoint, comboName, key);
      assert.ok(refused.status >= 400, `${endpoint.path}: ${refused.status}`);
      assert.deepEqual(refused.calls, []);
    }
  });

  test(`${endpoint.path} does not dispatch the name when the combo lookup fails`, async (t) => {
    const db = core.getDbInstance();
    const prepare = db.prepare.bind(db);
    t.mock.method(db, "prepare", (sql: string) => {
      if (/\bFROM combos\b/i.test(sql)) throw new Error("combo storage unavailable");
      return prepare(sql);
    });
    const result = await send(endpoint, comboName).catch(() => null);
    if (result) {
      assert.ok(result.status >= 400, `${endpoint.path}: ${result.status}`);
      assert.deepEqual(result.calls, []);
      assert.ok(!result.text.includes("combo storage unavailable"));
    }
  });
}

test("a provider/model id that is not a combo is still dispatched directly", async () => {
  for (const endpoint of ENDPOINTS) {
    // The native ElevenLabs endpoints take a bare model_id and never accepted a prefix.
    if (endpoint.path === "/v1/music" || endpoint.path === "/v1/sound-generation") continue;
    assertReachedTarget(endpoint, endpoint.target, await send(endpoint, endpoint.target));
  }
});

// Runs last: from here on the target ids are combo names too.
test("a combo named after its own target runs it once instead of looping", async () => {
  for (const target of TARGETS) {
    // An explicit model step: a plain string equal to a combo name is a reference to that combo.
    const models = [{ kind: "model", model: target }];
    await combosDb.createCombo({ name: target, strategy: "priority", models });
  }
  for (const endpoint of ENDPOINTS) {
    assertReachedTarget(endpoint, endpoint.target, await send(endpoint, endpoint.target));
  }
});

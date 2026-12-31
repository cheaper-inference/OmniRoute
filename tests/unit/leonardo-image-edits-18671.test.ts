/**
 * #18671: /v1/images/edits rejected every Leonardo model ("Image edit is not supported for
 * built-in provider"), although Leonardo does image-to-image on its generations call. The
 * reference is uploaded through POST /init-image (a presigned S3 form upload) and the
 * generation is guided by `init_image_id` + `init_strength`.
 */

import assert from "node:assert/strict";
import dns from "node:dns";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-leonardo-edits-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "leonardo-edits-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const imageGenerationRoute = await import("../../src/app/api/v1/images/generations/route.ts");
const providerGenerationRoute =
  await import("../../src/app/api/v1/providers/[provider]/images/generations/route.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const imageEditRoute = await import("../../src/app/api/v1/images/edits/route.ts");
const { handleLeonardoImageGeneration } =
  await import("../../open-sse/handlers/imageGeneration/providers/leonardo.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { setPinnedFetchTestOverride } = await import("../../src/shared/network/remoteImageFetch.ts");

const GENERATIONS_URL = "https://cloud.leonardo.ai/api/rest/v1/generations";
const INIT_IMAGE_URL = "https://cloud.leonardo.ai/api/rest/v1/init-image";
const S3_URL = "https://s3.example.test/upload";
const PHOENIX_1_0 = "de7d3faf-762f-48e0-b3b7-9d0ac3a3fcf3";
const IMAGE_ID = "ec3b7544-f042-4f55-b024-569f1ba25cb8";
const EDITED_IMAGE_ID = "9f36fb90-9ba3-43b3-b4a6-8b80e08cad95";
const REFERENCE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1]);

const originalFetch = globalThis.fetch;
// The result download goes through the guarded media fetch, which resolves the host and then
// connects through a pinned agent. Resolve cdn.leonardo.ai to a public address and send the
// pinned request to the mocked globalThis.fetch.
const originalLookup = dns.promises.lookup;
(dns.promises as { lookup: unknown }).lookup = (async () => [
  { address: "93.184.216.34", family: 4 },
]) as typeof dns.promises.lookup;
setPinnedFetchTestOverride(((input: string | URL | Request, init?: RequestInit) =>
  globalThis.fetch(input, init)) as typeof fetch);

test.before(async () => {
  await providersDb.createProviderConnection({
    provider: "leonardo",
    authType: "apikey",
    name: "leonardo-test",
    apiKey: "leo-test-key",
    isActive: true,
    testStatus: "active",
  });
  await combosDb.createCombo({
    name: "leonardo-only-edits",
    strategy: "priority",
    models: ["leonardo/phoenix"],
  });
  await combosDb.createCombo({
    name: "team/leonardo-only-edits",
    strategy: "priority",
    models: ["leonardo/phoenix"],
  });
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  (dns.promises as { lookup: unknown }).lookup = originalLookup;
  setPinnedFetchTestOverride(undefined);
  await waitForCallLogSaves(1_000);
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function json(payload: unknown, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json" },
  });
}

interface FakeLeonardo {
  initImageBody: Record<string, unknown> | null;
  s3Fields: Record<string, string>;
  s3File: { size: number; type: string } | null;
  s3Auth: string | null;
  generationBody: Record<string, unknown> | null;
  generationAuth: string | null;
  generatedImageId: string | null;
  referenceStatus: number;
  requests: string[];
}

/** Fake Leonardo + S3. `s3Status` lets a test fail the presigned upload. */
function installFakeLeonardo(s3Status = 204): FakeLeonardo {
  const seen: FakeLeonardo = {
    initImageBody: null,
    s3Fields: {},
    s3File: null,
    s3Auth: null,
    generationBody: null,
    generationAuth: null,
    generatedImageId: IMAGE_ID,
    referenceStatus: 200,
    requests: [],
  };
  globalThis.fetch = (async (url: unknown, options: RequestInit = {}) => {
    const href = String(url);
    seen.requests.push(href);
    if (href === INIT_IMAGE_URL) {
      seen.initImageBody = JSON.parse(String(options.body));
      return json({
        uploadInitImage: {
          id: "init-1",
          url: S3_URL,
          fields: JSON.stringify({ key: "uploads/init-1.png", policy: "p0licy" }),
        },
      });
    }
    if (href === S3_URL) {
      const form = await new Response(options.body, {
        headers: { "content-type": new Headers(options.headers).get("content-type") || "" },
      }).formData();
      for (const [key, value] of form.entries()) {
        if (typeof value === "string") seen.s3Fields[key] = value;
        else seen.s3File = { size: value.size, type: value.type };
      }
      seen.s3Auth = new Headers(options.headers).get("authorization");
      return new Response(null, { status: s3Status });
    }
    if (href === GENERATIONS_URL) {
      seen.generationBody = JSON.parse(String(options.body));
      seen.generationAuth = new Headers(options.headers).get("authorization");
      if (seen.referenceStatus !== 200) {
        return json({ error: "couldn't access image" }, seen.referenceStatus);
      }
      return json({ sdGenerationJob: { generationId: "gen-1" } });
    }
    if (href === `${GENERATIONS_URL}/gen-1`) {
      return json({
        generations_by_pk: {
          status: "COMPLETE",
          generated_images: [
            { url: "https://cdn.leonardo.ai/edited.jpg", id: seen.generatedImageId },
          ],
        },
      });
    }
    if (href === "https://cdn.leonardo.ai/edited.jpg") return new Response(new Uint8Array([7, 7]));
    throw new Error(`unexpected fetch ${href}`);
  }) as typeof fetch;
  return seen;
}

function edit(initImage: { bytes: Buffer; mime: string }) {
  return handleLeonardoImageGeneration({
    model: "phoenix",
    provider: "leonardo",
    providerConfig: { baseUrl: GENERATIONS_URL },
    body: { prompt: "make the apple green" },
    credentials: { apiKey: "test-key" },
    log: null,
    pollIntervalMs: 0,
    initImage,
  });
}

test("an edit uploads the reference to Leonardo and guides the generation with it", async () => {
  const seen = installFakeLeonardo();
  const result = await edit({ bytes: REFERENCE, mime: "image/png" });

  assert.equal(result.success, true);
  assert.deepEqual(seen.initImageBody, { extension: "png" });
  // Every presigned field is posted back, the file goes under "file", and the
  // Leonardo bearer token is not sent to S3.
  assert.deepEqual(seen.s3Fields, { key: "uploads/init-1.png", policy: "p0licy" });
  assert.deepEqual(seen.s3File, { size: REFERENCE.length, type: "image/png" });
  assert.equal(seen.s3Auth, null);
  assert.equal(seen.generationBody?.modelId, PHOENIX_1_0);
  assert.equal(seen.generationBody?.prompt, "make the apple green");
  assert.equal(seen.generationBody?.init_image_id, "init-1");
  assert.equal(seen.generationBody?.init_strength, 0.3);
});

test("a jpeg reference is uploaded with the jpg extension", async () => {
  const seen = installFakeLeonardo();
  await edit({ bytes: REFERENCE, mime: "image/jpeg" });
  assert.deepEqual(seen.initImageBody, { extension: "jpg" });
});

test("a failed reference upload returns an error and starts no generation", async () => {
  const seen = installFakeLeonardo(403);
  const result = await edit({ bytes: REFERENCE, mime: "image/png" });
  assert.equal(result.success, false);
  assert.equal(result.status, 502);
  assert.equal(seen.generationBody, null);
});

test("a plain generation sends no init image fields", async () => {
  const seen = installFakeLeonardo();
  await handleLeonardoImageGeneration({
    model: "phoenix",
    provider: "leonardo",
    providerConfig: { baseUrl: GENERATIONS_URL },
    body: { prompt: "an apple" },
    credentials: { apiKey: "test-key" },
    log: null,
    pollIntervalMs: 0,
  });
  assert.equal(seen.initImageBody, null);
  assert.equal(seen.generationBody?.init_image_id, undefined);
  assert.equal(seen.generationBody?.init_strength, undefined);
});

test("POST /v1/images/edits routes a leonardo model to the Leonardo edit instead of rejecting it", async () => {
  const seen = installFakeLeonardo();

  const response = await imageEditRoute.POST(
    new Request("http://localhost/api/v1/images/edits", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model: "leonardo/phoenix",
        prompt: "make the apple green",
        size: "576x1024",
        images: [`data:image/png;base64,${REFERENCE.toString("base64")}`],
      }),
    })
  );

  const body = (await response.json()) as { data?: Array<{ b64_json?: string }>; error?: unknown };
  assert.equal(response.status, 200, JSON.stringify(body));
  assert.equal(body.data?.[0]?.b64_json, Buffer.from([7, 7]).toString("base64"));
  assert.equal(seen.generationBody?.init_image_id, "init-1");
  // The request size reaches Leonardo as width/height, as it does on /v1/images/generations.
  assert.equal(seen.generationBody?.width, 576);
  assert.equal(seen.generationBody?.height, 1024);
});

// A combo target takes one reference too: the single-model route answers 400 for two, and a
// combo must not upload only the first and silently drop the rest.
function comboEdit(model: string) {
  return imageEditRoute.POST(
    new Request("http://localhost/api/v1/images/edits", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model,
        prompt: "make the apple green",
        images: [1, 2].map(
          (n) =>
            `data:image/png;base64,${Buffer.concat([REFERENCE, Buffer.from([n])]).toString("base64")}`
        ),
      }),
    })
  );
}

test("a Leonardo combo target given two references returns 400 and uploads nothing", async () => {
  const seen = installFakeLeonardo();

  const response = await comboEdit("leonardo-only-edits");

  const body = (await response.json()) as { error?: { message?: string } };
  assert.equal(response.status, 400, JSON.stringify(body));
  assert.match(String(body.error?.message), /only one reference image/);
  assert.equal(seen.initImageBody, null);
  assert.equal(seen.generationBody, null);
});

test("a combo with two references moves past Leonardo to a provider that takes them", async () => {
  await providersDb.createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    name: "openrouter-test",
    apiKey: "sk-or-test",
    isActive: true,
    testStatus: "active",
  });
  await combosDb.createCombo({
    name: "leonardo-then-openrouter-edits",
    strategy: "priority",
    models: ["leonardo/phoenix", "openrouter/google/gemini-3.1-flash-image-preview"],
  });
  const seen = installFakeLeonardo();
  const leonardoFetch = globalThis.fetch;
  let openRouterCalled = false;
  globalThis.fetch = (async (url: unknown, options?: RequestInit) => {
    if (String(url).startsWith("https://openrouter.ai/")) {
      openRouterCalled = true;
      return json({ data: [{ b64_json: Buffer.from([9]).toString("base64") }] });
    }
    return leonardoFetch(url as string, options);
  }) as typeof fetch;

  const response = await comboEdit("leonardo-then-openrouter-edits");

  assert.equal(response.status, 200, JSON.stringify(await response.clone().json()));
  assert.equal(openRouterCalled, true);
  assert.equal(seen.initImageBody, null);
});

const MODEL = "leonardo/phoenix";
function leonardoRequest(
  endpoint: "edits" | "generations",
  token: string,
  options: Record<string, unknown> | FormData = {}
) {
  const headers = new Headers({ Authorization: `Bearer ${token}` });
  const init = { method: "POST", headers };
  const isForm = options instanceof FormData;
  if (!isForm) headers.set("content-type", "application/json");
  return new Request(`http://localhost/api/v1/images/${endpoint}`, {
    ...init,
    body: isForm ? options : JSON.stringify({ model: MODEL, prompt: "a green apple", ...options }),
  });
}

test("the public Leonardo generation and edit routes round-trip an image reference", async () => {
  const key = await apiKeysDb.createApiKey("Leonardo ref owner", "leonardo-test");
  const seen = installFakeLeonardo();
  const generation = await imageGenerationRoute.POST(leonardoRequest("generations", key.key));
  const generated = await generation.json();
  assert.equal(generation.status, 200, JSON.stringify(generated));
  const ref = generated.data[0].omniroute_image_ref as string;
  assert.ok(typeof ref === "string" && ref.startsWith("leonardo:"));
  assert.equal(generated.data[0].b64_json, "Bwc=");

  seen.requests.length = 0;
  seen.generatedImageId = EDITED_IMAGE_ID;
  const edit = await imageEditRoute.POST(leonardoRequest("edits", key.key, { image_ref: ref }));
  const edited = await edit.json();
  assert.equal(edit.status, 200, JSON.stringify(edited));
  assert.equal(edited.data[0].b64_json, "Bwc=");
  assert.ok(edited.data[0].omniroute_image_ref.startsWith("leonardo:"));
  assert.equal(seen.generationBody?.init_generation_image_id, IMAGE_ID);
  assert.equal(seen.generationBody?.init_image_id, undefined);
  assert.equal(seen.generationBody?.init_strength, 0.3);
  assert.deepEqual(seen.requests, [
    GENERATIONS_URL,
    `${GENERATIONS_URL}/gen-1`,
    "https://cdn.leonardo.ai/edited.jpg",
  ]);

  const next = await imageEditRoute.POST(
    leonardoRequest("edits", key.key, { image_ref: edited.data[0].omniroute_image_ref })
  );
  assert.equal(next.status, 200);
  assert.equal(seen.generationBody?.init_generation_image_id, EDITED_IMAGE_ID);
  assert.equal(seen.initImageBody, null);
});

test("provider-scoped and combo generation preserve Leonardo reference output", async () => {
  const key = await apiKeysDb.createApiKey("Leonardo generation fixture", "leonardo-test");
  installFakeLeonardo();

  const request = new Request("http://localhost/api/v1/providers/leonardo/images/generations", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key.key}` },
    body: JSON.stringify({ model: "phoenix", prompt: "a green apple" }),
  });
  const direct = await providerGenerationRoute.POST(request, {
    params: Promise.resolve({ provider: "leonardo" }),
  });
  const combo = await imageGenerationRoute.POST(
    leonardoRequest("generations", key.key, { model: "leonardo-only-edits" })
  );
  assert.equal(combo.headers.get("X-OmniRoute-Provider"), "leo");
  assert.equal(combo.headers.get("X-OmniRoute-Model"), "phoenix");

  for (const response of [direct, combo]) {
    const payload = await response.json();
    assert.equal(response.status, 200, JSON.stringify(payload));
    assert.equal(payload.data[0].b64_json, "Bwc=");
    assert.match(payload.data[0].omniroute_image_ref, /^leonardo:/);
  }
});

test("keyed Leonardo combo edits return reusable references for direct edits", async () => {
  const key = await apiKeysDb.createApiKey("Leonardo combo edit fixture", "leonardo-test");
  const seen = installFakeLeonardo();
  const response = await imageEditRoute.POST(
    leonardoRequest("edits", key.key, {
      model: "leonardo-only-edits",
      images: [{ image_url: `data:image/png;base64,${REFERENCE.toString("base64")}` }],
    })
  );
  const payload = await response.json();
  assert.equal(response.status, 200, JSON.stringify(payload));
  assert.equal(payload.data[0].b64_json, "Bwc=");
  assert.match(payload.data[0].omniroute_image_ref, /^leonardo:/);
  assert.deepEqual(seen.initImageBody, { extension: "png" });
  assert.deepEqual(seen.s3File, { size: REFERENCE.length, type: "image/png" });

  seen.requests.length = 0;
  const direct = await imageEditRoute.POST(
    leonardoRequest("edits", key.key, { image_ref: payload.data[0].omniroute_image_ref })
  );
  assert.equal(direct.status, 200, JSON.stringify(await direct.json()));
  assert.equal(seen.generationBody?.init_generation_image_id, IMAGE_ID);
  assert.deepEqual(seen.requests, [
    GENERATIONS_URL,
    `${GENERATIONS_URL}/gen-1`,
    "https://cdn.leonardo.ai/edited.jpg",
  ]);
});

test("generated references use only the original active, allowed Leonardo connection", async () => {
  const source = await providersDb.createProviderConnection({
    provider: "leonardo",
    authType: "apikey",
    name: "reference source",
    apiKey: "fixture-source-key",
    isActive: true,
    testStatus: "active",
    priority: 2,
  });
  const other = await providersDb.createProviderConnection({
    provider: "leonardo",
    authType: "apikey",
    name: "other Leonardo account",
    apiKey: "fixture-other-key",
    isActive: true,
    testStatus: "active",
    priority: 1,
  });
  assert.ok(source && other);
  const key = await apiKeysDb.createApiKey("Scoped Leonardo caller", "leonardo-test", [], {
    allowedConnections: [source.id],
  });
  const otherKey = await apiKeysDb.createApiKey(
    "Independent Leonardo caller",
    "leonardo-test",
    [],
    {
      allowedConnections: [source.id],
    }
  );
  const seen = installFakeLeonardo();
  const generation = await imageGenerationRoute.POST(leonardoRequest("generations", key.key));
  const generated = await generation.json();
  assert.equal(generation.status, 200, JSON.stringify(generated));
  const ref = generated.data[0].omniroute_image_ref as string;
  assert.ok(ref.startsWith("leonardo:"));
  assert.equal(seen.generationAuth, "Bearer fixture-source-key");
  assert.ok(
    !ref.includes(source.id) && !ref.includes(IMAGE_ID) && !ref.includes("fixture-source-key")
  );

  await apiKeysDb.updateApiKeyPermissions(key.id, { allowedConnections: [source.id, other.id] });
  apiKeysDb.clearApiKeyCaches();
  const form = new FormData();
  form.set("model", MODEL);
  form.set("prompt", "add a small shadow");
  form.set("image_ref", ref);
  seen.requests.length = 0;
  const edit = await imageEditRoute.POST(leonardoRequest("edits", key.key, form));
  const edited = await edit.json();
  assert.equal(edit.status, 200, JSON.stringify(edited));
  assert.equal(seen.generationAuth, "Bearer fixture-source-key");
  assert.equal(seen.generationBody?.init_generation_image_id, IMAGE_ID);
  assert.equal(seen.initImageBody, null);

  const accountUsage = core
    .getDbInstance()
    .prepare("SELECT connection_id FROM usage_history WHERE api_key_id = ? AND endpoint = ?")
    .all(key.id, "/v1/images/edits");
  assert.deepEqual(accountUsage, [{ connection_id: source.id }]);

  seen.requests.length = 0;
  const wrongKey = await imageEditRoute.POST(
    leonardoRequest("edits", otherKey.key, { image_ref: ref })
  );
  assert.equal(wrongKey.status, 400);

  await apiKeysDb.updateApiKeyPermissions(key.id, { allowedConnections: [other.id] });
  apiKeysDb.clearApiKeyCaches();
  const wrongScope = await imageEditRoute.POST(
    leonardoRequest("edits", key.key, { image_ref: ref })
  );
  assert.equal(wrongScope.status, 400);
  await apiKeysDb.updateApiKeyPermissions(key.id, { allowedConnections: [source.id, other.id] });
  apiKeysDb.clearApiKeyCaches();

  await providersDb.updateProviderConnection(source.id, { isActive: false });
  const disabled = await imageEditRoute.POST(leonardoRequest("edits", key.key, { image_ref: ref }));
  assert.equal(disabled.status, 400);
  await providersDb.updateProviderConnection(source.id, {
    isActive: true,
    apiKey: "fixture-rotated-key",
  });
  const rotated = await imageEditRoute.POST(leonardoRequest("edits", key.key, { image_ref: ref }));
  assert.equal(rotated.status, 400);
  assert.deepEqual(seen.requests, []);
});

test("image_ref validation fails clearly without upload or generation", async () => {
  const key = await apiKeysDb.createApiKey("Leonardo invalid ref", "leonardo-test");
  const seen = installFakeLeonardo();
  const generation = await imageGenerationRoute.POST(leonardoRequest("generations", key.key));
  const generated = await generation.json();
  assert.equal(generation.status, 200, JSON.stringify(generated));
  const ref = generated.data[0].omniroute_image_ref as string;
  assert.ok(ref.startsWith("leonardo:"));
  seen.requests.length = 0;
  for (const [options, message] of [
    [{ image_ref: "https://example.invalid/image.png" }, /invalid or unavailable/],
    [{ image_ref: `leonardo:${IMAGE_ID}` }, /invalid or unavailable/],
    [{ image_ref: null }, /invalid or unavailable/],
    [{ image_ref: ref, image: "https://example.invalid/image.png" }, /without image/],
    [{ image_ref: ref, mask: "placeholder" }, /without image/],
    [
      { image_ref: ref, model: "openrouter/google/gemini-3.1-flash-image-preview" },
      /requires a Leonardo model/,
    ],
    [{ image_ref: ref, model: "leonardo-only-edits" }, /not a combo/],
    [{ image_ref: ref, model: "team/leonardo-only-edits" }, /not a combo/],
  ] as const) {
    const response = await imageEditRoute.POST(leonardoRequest("edits", key.key, options));
    assert.equal(response.status, 400);
    assert.match((await response.json()).error.message, message);
  }
  const form = new FormData();
  form.set("model", MODEL);
  form.set("prompt", "a green apple");
  form.append("image_ref", ref);
  form.append("image_ref", ref);
  const repeated = await imageEditRoute.POST(leonardoRequest("edits", key.key, form));
  assert.equal(repeated.status, 400);
  assert.deepEqual(seen.requests, []);

  seen.referenceStatus = 404;
  const expired = await imageEditRoute.POST(leonardoRequest("edits", key.key, { image_ref: ref }));
  assert.equal(expired.status, 404);
  assert.match((await expired.json()).error.message, /image_ref.*expired/);
  assert.deepEqual(seen.requests, [GENERATIONS_URL]);
});

test("Leonardo still returns generated image bytes when the upstream omits the image ID", async () => {
  const key = await apiKeysDb.createApiKey("Leonardo older response", "leonardo-test");
  const seen = installFakeLeonardo();
  seen.generatedImageId = null;
  const response = await imageGenerationRoute.POST(leonardoRequest("generations", key.key));
  assert.equal(response.status, 200);
  assert.deepEqual((await response.json()).data, [{ b64_json: "Bwc=" }]);
});

test("anonymous callers still get bytes but cannot issue or use a reusable reference", async () => {
  const key = await apiKeysDb.createApiKey(
    "Leonardo key for anonymous comparison",
    "leonardo-test"
  );
  const seen = installFakeLeonardo();
  const authorized = await imageGenerationRoute.POST(leonardoRequest("generations", key.key));
  assert.equal(authorized.status, 200);
  const ref = (await authorized.json()).data[0].omniroute_image_ref;
  assert.ok(ref.startsWith("leonardo:"));

  const generation = leonardoRequest("generations", key.key);
  generation.headers.delete("authorization");
  const anonymous = await imageGenerationRoute.POST(generation);
  assert.equal(anonymous.status, 200);
  assert.deepEqual((await anonymous.json()).data, [{ b64_json: "Bwc=" }]);

  seen.requests.length = 0;
  const edit = leonardoRequest("edits", key.key, { image_ref: ref });
  edit.headers.delete("authorization");
  const rejected = await imageEditRoute.POST(edit);
  assert.equal(rejected.status, 400);
  assert.match((await rejected.json()).error.message, /invalid or unavailable/);
  assert.deepEqual(seen.requests, []);
});

test("a missing application secret disables reference issuance and use", async () => {
  const { issueLeonardoImageReference, readLeonardoImageReference } =
    await import("../../open-sse/handlers/imageGeneration/leonardoImageReference.ts");
  const credentials = { connectionId: "fixture-connection", apiKey: "fixture-secret" };
  const routerApiKeyId = "d866fd2e-ac2a-4ba3-8345-bcd4c000ab19";
  const secret = process.env.API_KEY_SECRET;
  const reference = await issueLeonardoImageReference(IMAGE_ID, credentials, routerApiKeyId);
  assert.ok(reference);
  try {
    delete process.env.API_KEY_SECRET;
    assert.equal(await issueLeonardoImageReference(IMAGE_ID, credentials, routerApiKeyId), null);
    assert.equal(await readLeonardoImageReference(reference, routerApiKeyId), null);
  } finally {
    if (secret !== undefined) process.env.API_KEY_SECRET = secret;
  }
});

test("legacy multipart file edits retain the same upload and bytes contract", async () => {
  const key = await apiKeysDb.createApiKey("Leonardo file editor", "leonardo-test");
  const seen = installFakeLeonardo();
  const form = new FormData();
  form.set("model", MODEL);
  form.set("prompt", "add a small shadow");
  form.set("image", new Blob([new Uint8Array(REFERENCE)], { type: "image/png" }), "reference.png");

  const response = await imageEditRoute.POST(leonardoRequest("edits", key.key, form));
  const edited = await response.json();
  assert.equal(response.status, 200, JSON.stringify(edited));
  assert.equal(edited.data[0].b64_json, "Bwc=");
  assert.equal(seen.generationBody?.init_image_id, "init-1");
  assert.deepEqual(seen.s3File, { type: "image/png", size: REFERENCE.length });
  assert.equal(seen.s3Auth, null);
});

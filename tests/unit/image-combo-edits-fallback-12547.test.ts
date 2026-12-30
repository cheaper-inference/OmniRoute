// #12547 (diegosouzapw endorsed): /v1/images/edits must iterate a combo's targets
// the same way /v1/images/generations does (#9239), so a combo whose FIRST target
// isn't edit-capable (or lacks credentials) falls through to a later edit-capable
// target instead of flattening to the first target and hard-erroring.
//
// Before this change: /v1/images/edits resolved a bare combo name to its first
// target via resolveSingleImageComboTarget() and dispatched only that one. A combo
// like ["openai/gpt-image-2", "openrouter/..."] hard-errored ("Image edit is not
// supported for built-in provider openai") even though the OpenRouter target could
// have serviced the edit. Missing credentials on the first target were likewise a
// hard 401 for the whole request.
//
// After this change: the edits route diverts bare combos through the same shared
// runImageComboTargets loop generations uses, filtered to edit-capable targets.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-image-combo-edits-12547-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "image-combo-edits-12547-secret";
process.env.JWT_SECRET = process.env.JWT_SECRET || "image-combo-edits-12547-jwt";

const core = await import("../../src/lib/db/core.ts");
const { closeCallLogSaves, waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const imageEditRoute = await import("../../src/app/api/v1/images/edits/route.ts");
const { executeImageCombo } = await import("../../open-sse/services/imageCombo.ts");
const v1ModelsCatalog = await import("../../src/app/api/v1/models/catalog.ts");

interface ErrorResponseBody {
  error: { message: string; code?: string };
}
interface ImageResponseBody {
  data: Array<{ b64_json?: string; url?: string }>;
}

const originalFetch = globalThis.fetch;

// Syntx takes a credential only in the shape of a JWT: three parts separated by dots.
const syntxJwt = [{ alg: "none" }, { sub: "1" }]
  .map((part) => Buffer.from(JSON.stringify(part)).toString("base64url"))
  .concat("fixture")
  .join(".");

const isAgnes = (url: string) => new URL(url).hostname === "apihub.agnes-ai.com";

async function resetStorage() {
  assert.equal(await waitForCallLogSaves(15_000), true);
  globalThis.fetch = originalFetch;
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  v1ModelsCatalog.__resetCatalogBuilderRunsForTest();
}

function seedOpenRouterConnection() {
  return providersDb.createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    name: "openrouter-combo-edit",
    apiKey: "sk-or-combo-edit-12547",
    isActive: true,
    testStatus: "active",
    rateLimitedUntil: null,
  });
}

function dataUrlPng(bytes: number[]): string {
  return `data:image/png;base64,${Buffer.from(bytes).toString("base64")}`;
}

const REF_A = dataUrlPng([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1]);

function editRequest(
  model: string,
  images: string[] = [REF_A],
  options: Record<string, unknown> = {},
  init: RequestInit = {}
): Request {
  return new Request("http://localhost/api/v1/images/edits", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ model, prompt: "add a red hat", images, ...options }),
    ...init,
  });
}

/** Mock a successful OpenRouter unified-Image-API edit response. */
function mockOpenRouterSuccess(): void {
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        data: [{ b64_json: Buffer.from([0x89, 0x50, 0x4e, 0x47]).toString("base64") }],
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  await closeCallLogSaves(15_000);
  globalThis.fetch = originalFetch;
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// ---------------------------------------------------------------------------
// Discriminant #1 — first target is NOT edit-capable, a later one is.
// RED on base (400 "not supported for built-in provider openai"); GREEN with fix.
// ---------------------------------------------------------------------------
test("#12547 edits combo falls through a non-edit-capable first target to a later one", async () => {
  await seedOpenRouterConnection();
  mockOpenRouterSuccess();
  await combosDb.createCombo({
    name: "edit-fallback-combo",
    strategy: "priority",
    // Together has an image-generation adapter. OpenRouter supports edits.
    models: [
      "together/black-forest-labs/FLUX.2-max",
      "openrouter/google/gemini-3.1-flash-image-preview",
    ],
  });

  const response = await imageEditRoute.POST(editRequest("edit-fallback-combo"));
  const body = (await response.json()) as ImageResponseBody;

  assert.equal(response.status, 200, "must fall through to the edit-capable openrouter target");
  assert.ok(body.data?.[0]?.b64_json, "edit returns an image payload from the later target");
});

// ---------------------------------------------------------------------------
// Discriminant #2 — first target IS edit-capable but lacks credentials.
// Matching generations, missing credentials is a SKIP (not a hard 401). A later
// credentialed target services the edit.
// RED on base (401 "No credentials for provider: codex"); GREEN with fix.
// ---------------------------------------------------------------------------
test("#12547 edits combo skips an edit-capable first target missing credentials", async () => {
  await seedOpenRouterConnection(); // only openrouter is credentialed; codex is not
  mockOpenRouterSuccess();
  await combosDb.createCombo({
    name: "edit-skip-nocreds-combo",
    strategy: "priority",
    models: ["codex/gpt-5.6-sol", "openrouter/google/gemini-3.1-flash-image-preview"],
  });

  const response = await imageEditRoute.POST(editRequest("edit-skip-nocreds-combo"));
  const body = (await response.json()) as ImageResponseBody;

  assert.equal(response.status, 200, "missing creds on the first target must skip, not 401");
  assert.ok(body.data?.[0]?.b64_json, "edit returns an image payload from the credentialed target");
});

// ---------------------------------------------------------------------------
// Guard — a combo with no edit-capable target reports a clear 400 (no stack leak).
// ---------------------------------------------------------------------------
test("#12547 edits combo with no edit-capable targets returns a clean 400", async () => {
  globalThis.fetch = async () => {
    throw new Error("No edit-capable target must never reach upstream");
  };
  await combosDb.createCombo({
    name: "no-edit-capable-combo",
    strategy: "priority",
    models: ["together/black-forest-labs/FLUX.2-max", "openai/gpt-4o"],
  });

  const response = await imageEditRoute.POST(editRequest("no-edit-capable-combo"));
  const body = (await response.json()) as ErrorResponseBody;

  assert.equal(response.status, 400);
  assert.match(body.error.message, /No image-edit-capable targets/);
  assert.ok(!body.error.message.includes("at /"), "no stack trace leak");
});

// ---------------------------------------------------------------------------
// /v1/images/generations behavior is unchanged by the shared-loop extraction.
// The generation combo path still filters non-image targets and reports the
// image-capable-but-uncredentialed error (not the filtering error).
// ---------------------------------------------------------------------------
function createLog() {
  const record = () => () => 0;
  return { info: record(), warn: record(), error: record(), debug: record() };
}

test("#12547 generations combo still rejects a chat-only combo with 'No images-capable targets'", async () => {
  await combosDb.createCombo({
    name: "gen-chat-only-combo",
    strategy: "priority",
    models: ["openai/gpt-4o"],
  });

  const response = await executeImageCombo(
    "gen-chat-only-combo",
    { model: "gen-chat-only-combo", prompt: "a cat" },
    {
      request: new Request("http://localhost/v1/images/generations", { method: "POST" }),
      policy: { apiKeyInfo: { id: "k", name: "k" } },
    },
    Date.now(),
    createLog() as never
  );
  assert.equal(response.status, 400);
  const body = (await response.json()) as ErrorResponseBody;
  assert.match(JSON.stringify(body), /No images-capable targets/);
});

test("#12547 generations combo still surfaces missing credentials for image targets", async () => {
  await combosDb.createCombo({
    name: "gen-img-no-conn-combo",
    strategy: "priority",
    models: ["openai/gpt-image-2", "openai/gpt-image-1.5"],
  });

  const response = await executeImageCombo(
    "gen-img-no-conn-combo",
    { model: "gen-img-no-conn-combo", prompt: "a cat", n: 1 },
    {
      request: new Request("http://localhost/v1/images/generations", { method: "POST" }),
      policy: { apiKeyInfo: { id: "k", name: "k" } },
    },
    Date.now(),
    createLog() as never
  );
  assert.equal(response.status, 400);
  const body = (await response.json()) as ErrorResponseBody;
  // Image-capable targets were found (so NOT the filtering error); the failure is credentials.
  assert.ok(!JSON.stringify(body).includes("No images-capable targets"));
});

const AGNES_MODEL = "agnes/agnes-image-2.5-flash";
const REF_B = dataUrlPng([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 2]);
async function seedAgnesConnection() {
  await providersDb.createProviderConnection({
    provider: "agnes",
    authType: "apikey",
    name: "agnes-edit-test",
    apiKey: "test-agnes-only",
    isActive: true,
    testStatus: "active",
  });
}
function captureAgnesRequests() {
  const calls: Array<{ url: string; body: Record<string, unknown> }> = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), body: JSON.parse(String(init?.body)) });
    return Response.json({ created: 123, data: [{ b64_json: "test-image" }] });
  };
  return calls;
}
test("Agnes edit accepts two multipart references and requests inline output", async () => {
  await seedAgnesConnection();
  const calls = captureAgnesRequests();
  const form = new FormData();
  form.set("model", AGNES_MODEL);
  form.set("prompt", "Combine both references");
  for (const ref of [REF_A, REF_B]) {
    form.append(
      "image[]",
      new Blob([Buffer.from(ref.split(",")[1], "base64")], { type: "image/png" }),
      "source.png"
    );
  }
  const response = await imageEditRoute.POST(
    new Request("http://localhost/v1/images/edits", { method: "POST", body: form })
  );
  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  assert.match(calls[0].url, /apihub\.agnes-ai\.com\/v1\/images\/generations$/);
  assert.deepEqual(calls[0].body.extra_body, {
    image: [REF_A, REF_B],
    response_format: "b64_json",
  });
  assert.equal(calls[0].body.return_base64, true);
});
test("Agnes backup runs through the actual edit combo after skipped Codex credentials", async () => {
  await seedAgnesConnection();
  await combosDb.createCombo({
    name: "agnes-edit-backup-test",
    strategy: "priority",
    models: ["codex/gpt-image-2.6-sunburst", AGNES_MODEL],
  });
  const calls = captureAgnesRequests();
  const response = await imageEditRoute.POST(editRequest("agnes-edit-backup-test", [REF_A, REF_B]));
  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  assert.deepEqual((calls[0].body.extra_body as { image: string[] }).image, [REF_A, REF_B]);
});
for (const upstreamStatus of [200, 400]) {
  test(`Two-reference Leonardo combo skips local rejection and handles Codex upstream ${upstreamStatus}`, async () => {
    await seedAgnesConnection();
    await providersDb.createProviderConnection({
      provider: "leonardo",
      authType: "apikey",
      name: "leonardo-edit-candidate",
      apiKey: "leonardo-fixture",
      isActive: true,
      testStatus: "active",
    });
    await providersDb.createProviderConnection({
      provider: "codex",
      authType: "apikey",
      name: "codex-edit-candidate",
      apiKey: "codex-fixture",
      isActive: true,
      testStatus: "active",
    });
    await combosDb.createCombo({
      name: "leonardo-two-ref-then-codex",
      strategy: "priority",
      models: ["leonardo/phoenix", "codex/gpt-image-2.5-flare", AGNES_MODEL],
    });
    const calls: string[] = [];
    globalThis.fetch = async (url, init) => {
      calls.push(String(url));
      assert.match(String(url), /chatgpt\.com\/backend-api\/codex\/images\/edits$/);
      const body = JSON.parse(String(init?.body));
      assert.deepEqual(
        body.images,
        [REF_A, REF_B].map((image_url) => ({ image_url }))
      );
      return upstreamStatus === 200
        ? Response.json({ created: 123, data: [{ b64_json: "test-image" }] })
        : Response.json(
            { error: { message: "Ordinary upstream invalid request" } },
            { status: 400 }
          );
    };
    const direct = await imageEditRoute.POST(editRequest("leonardo/phoenix", [REF_A, REF_B]));
    assert.equal(direct.status, 400);
    assert.equal(calls.length, 0, "direct Leonardo must not upload unsupported references");
    const response = await imageEditRoute.POST(
      editRequest("leonardo-two-ref-then-codex", [REF_A, REF_B])
    );
    assert.equal(response.status, upstreamStatus, await response.text());
    assert.equal(calls.length, 1, "neither Leonardo nor Agnes may receive a request");
  });
}

test("Multipart Agnes output flag is boolean and explicit response format wins", async () => {
  await seedAgnesConnection();
  await combosDb.createCombo({
    name: "agnes-multipart-output",
    strategy: "priority",
    models: [AGNES_MODEL],
  });
  const calls = captureAgnesRequests();
  for (const model of [AGNES_MODEL, "agnes-multipart-output"]) {
    for (const [returnBase64, format, expected] of [
      ["false", undefined, false],
      ["true", undefined, true],
      ["false", "b64_json", true],
      ["true", "url", false],
    ] as const) {
      const form = new FormData();
      form.set("model", model);
      form.set("prompt", "Edit reference");
      form.set("return_base64", returnBase64);
      if (format !== undefined) form.set("response_format", format);
      form.set(
        "image",
        new Blob([Buffer.from(REF_A.split(",")[1], "base64")], { type: "image/png" }),
        "source.png"
      );
      const response = await imageEditRoute.POST(
        new Request("http://localhost/v1/images/edits", { method: "POST", body: form })
      );
      assert.equal(response.status, 200);
      assert.equal(calls.at(-1)?.body.return_base64, expected);
      if (format !== undefined) {
        assert.equal(
          (calls.at(-1)?.body.extra_body as { response_format?: string }).response_format,
          format
        );
      }
    }
  }
  assert.equal(calls.length, 8);
});

test("Direct and combo Agnes edits preserve ratio precedence including explicit null", async () => {
  await seedAgnesConnection();
  await combosDb.createCombo({
    name: "agnes-ratio-edit",
    strategy: "priority",
    models: [AGNES_MODEL],
  });
  const calls = captureAgnesRequests();
  for (const model of [AGNES_MODEL, "agnes-ratio-edit"]) {
    for (const [options, expectedRatio] of [
      [{ aspect_ratio: "16:9" }, "16:9"],
      [{ ratio: "4:3", aspect_ratio: "16:9" }, "4:3"],
      [{ ratio: null, aspect_ratio: "16:9" }, null],
    ] as const) {
      const response = await imageEditRoute.POST(
        editRequest(model, [REF_A], { ...options, size: "1024x768" })
      );
      assert.equal(response.status, 200);
      assert.equal(calls.at(-1)?.body.ratio, expectedRatio);
      assert.equal(calls.at(-1)?.body.size, "1024x768");
    }
  }
  assert.equal(calls.length, 6);
});

test("A free-plan Codex target is skipped locally before a healthy edit target and Agnes", async () => {
  await seedAgnesConnection();
  await seedOpenRouterConnection();
  await providersDb.createProviderConnection({
    provider: "codex",
    authType: "apikey",
    name: "codex-free-edit",
    apiKey: "codex-free-fixture",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { chatgptPlanType: "free" },
  });
  await combosDb.createCombo({
    name: "codex-free-before-healthy",
    strategy: "priority",
    models: [
      "codex/gpt-image-2.5-flare",
      "openrouter/google/gemini-3.1-flash-image-preview",
      AGNES_MODEL,
    ],
  });
  const calls: string[] = [];
  globalThis.fetch = async (url) => {
    calls.push(String(url));
    assert.match(String(url), /openrouter\.ai\//);
    return Response.json({ created: 123, data: [{ b64_json: "test-image" }] });
  };
  const response = await imageEditRoute.POST(editRequest("codex-free-before-healthy"));
  assert.equal(response.status, 200, await response.text());
  assert.equal(calls.length, 1);
});

for (const scenario of [
  {
    name: "structured quota",
    error: { type: "usage_limit_reached", message: "Image request unavailable" },
    expectedStatus: 200,
  },
  {
    name: "generic resource exhaustion",
    error: { status: "RESOURCE_EXHAUSTED", message: "Malformed system payload" },
    expectedStatus: 429,
  },
  {
    name: "resource exhaustion with explicit quota evidence",
    error: { status: "RESOURCE_EXHAUSTED", message: "Individual quota reached" },
    expectedStatus: 200,
  },
  {
    name: "generic quota mention without exhaustion",
    error: { status: "RESOURCE_EXHAUSTED", message: "Quota is not the reason" },
    expectedStatus: 429,
  },
  {
    name: "policy refusal with quota wording",
    error: { code: "content_policy_violation", type: "quota_exceeded", message: "Quota exceeded" },
    expectedStatus: 429,
  },
]) {
  test(`Actual Codex edit combo handles ${scenario.name} before Agnes`, async (t) => {
    const originalFlag = process.env.PROVIDER_SAFETY_STOPS_TERMINAL;
    process.env.PROVIDER_SAFETY_STOPS_TERMINAL = "false";
    t.after(() => {
      if (originalFlag === undefined) delete process.env.PROVIDER_SAFETY_STOPS_TERMINAL;
      else process.env.PROVIDER_SAFETY_STOPS_TERMINAL = originalFlag;
    });
    await seedAgnesConnection();
    await providersDb.createProviderConnection({
      provider: "codex",
      authType: "apikey",
      name: "codex-images-edit",
      apiKey: "codex-test-token",
      isActive: true,
      testStatus: "active",
      providerSpecificData: {},
    });
    await combosDb.createCombo({
      name: "codex-then-agnes",
      strategy: "priority",
      models: ["codex/gpt-image-2.5-flare", AGNES_MODEL],
    });
    const calls: string[] = [];
    globalThis.fetch = async (url, init) => {
      const address = String(url);
      calls.push(address);
      if (address.endsWith("/backend-api/codex/images/edits")) {
        return Response.json({ error: scenario.error }, { status: 429 });
      }
      assert.match(address, /apihub\.agnes-ai\.com\/v1\/images\/generations$/);
      const body = JSON.parse(String(init?.body));
      assert.deepEqual(body.extra_body.image, [REF_A, REF_B]);
      return Response.json({ created: 123, data: [{ b64_json: "test-image" }] });
    };
    const response = await imageEditRoute.POST(editRequest("codex-then-agnes", [REF_A, REF_B]));
    assert.equal(response.status, scenario.expectedStatus, await response.text());
    assert.match(calls[0], /chatgpt\.com\/backend-api\/codex\/images\/edits$/);
    assert.equal(calls.length, scenario.expectedStatus === 200 ? 2 : 1);
  });
}

test("Direct Agnes and Agnes-only combo reject masks rather than silently dropping them", async () => {
  await seedAgnesConnection();
  await combosDb.createCombo({
    name: "agnes-mask-only",
    strategy: "priority",
    models: [AGNES_MODEL],
  });
  const calls = captureAgnesRequests();
  const form = new FormData();
  form.set("model", AGNES_MODEL);
  form.set("prompt", "Edit only selected area");
  const file = new Blob([Buffer.from(REF_A.split(",")[1], "base64")], { type: "image/png" });
  form.set("image", file, "source.png");
  form.set("mask", file, "mask.png");
  for (const model of [AGNES_MODEL, "agnes-mask-only"]) {
    form.set("model", model);
    const response = await imageEditRoute.POST(
      new Request("http://localhost/v1/images/edits", { method: "POST", body: form })
    );
    assert.equal(response.status, 400);
    assert.match(JSON.stringify(await response.json()), /mask/i);
  }
  assert.equal(calls.length, 0);
});
test("Direct Agnes edits refuse credentials excluded from the caller key scope", async () => {
  await seedAgnesConnection();
  const allowed = await seedOpenRouterConnection();
  const caller = await apiKeysDb.createApiKey("scoped edit caller", "test-machine", [], {
    allowedConnections: [allowed.id],
  });
  const calls = captureAgnesRequests();
  const response = await imageEditRoute.POST(
    editRequest(
      AGNES_MODEL,
      [REF_A],
      {},
      {
        headers: { "content-type": "application/json", authorization: `Bearer ${caller.key}` },
      }
    )
  );
  assert.equal(response.status, 403);
  assert.equal(calls.length, 0);
  assert.match(JSON.stringify(await response.json()), /connection allowlist/);
});

test("Agnes direct and Agnes-only combo reject multiple output images before dispatch", async () => {
  await seedAgnesConnection();
  await combosDb.createCombo({ name: "agnes-only", strategy: "priority", models: [AGNES_MODEL] });
  const calls = captureAgnesRequests();
  for (const model of [AGNES_MODEL, "agnes-only"]) {
    const form = new FormData();
    form.set("model", model);
    form.set("prompt", "Edit reference");
    form.set("n", "2");
    form.set(
      "image",
      new Blob([Buffer.from(REF_A.split(",")[1], "base64")], { type: "image/png" }),
      "source.png"
    );
    for (const request of [
      editRequest(model, [REF_A], { n: 2 }),
      new Request("http://localhost/v1/images/edits", { method: "POST", body: form }),
    ]) {
      const response = await imageEditRoute.POST(request);
      assert.equal(response.status, 400);
      assert.match(JSON.stringify(await response.json()), /one output image/i);
    }
  }
  assert.equal(calls.length, 0);
});

test("Direct Agnes and Agnes-only combo reject unsupported reference MIME before dispatch", async () => {
  await seedAgnesConnection();
  await combosDb.createCombo({
    name: "agnes-type-only",
    strategy: "priority",
    models: [AGNES_MODEL],
  });
  const calls = captureAgnesRequests();
  for (const model of [AGNES_MODEL, "agnes-type-only"]) {
    const form = new FormData();
    form.set("model", model);
    form.set("prompt", "Edit reference");
    form.set("image", new Blob(["GIF89a"], { type: "image/gif" }), "source.gif");
    const response = await imageEditRoute.POST(
      new Request("http://localhost/v1/images/edits", { method: "POST", body: form })
    );
    assert.equal(response.status, 400);
    assert.match(JSON.stringify(await response.json()), /Unsupported Agnes reference image type/i);
  }
  assert.equal(calls.length, 0);
});

test("Agnes-only combo rejects unsupported reference count before dispatch", async () => {
  await seedAgnesConnection();
  await combosDb.createCombo({
    name: "agnes-only-refs",
    strategy: "priority",
    models: [AGNES_MODEL],
  });
  const calls = captureAgnesRequests();
  const response = await imageEditRoute.POST(editRequest("agnes-only-refs", [REF_A, REF_B, REF_A]));
  assert.equal(response.status, 400);
  assert.match(JSON.stringify(await response.json()), /one or two reference images/i);
  assert.equal(calls.length, 0);
});

test("Edit combo skips locally incompatible Agnes, preserving all references for OpenAI", async () => {
  await seedAgnesConnection();
  await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "openai-edit-test",
    apiKey: "test-openai-only",
    isActive: true,
    testStatus: "active",
  });
  await combosDb.createCombo({
    name: "agnes-incompatible-first",
    strategy: "priority",
    models: [AGNES_MODEL, "openai/gpt-image-2"],
  });
  const calls: string[] = [];
  globalThis.fetch = async (url, init) => {
    calls.push(String(url));
    assert.match(String(url), /api\.openai\.com\/v1\/images\/edits$/);
    const form = await new Response(init?.body, { headers: init?.headers }).formData();
    assert.equal(form.getAll("image[]").length, 3);
    return Response.json({ created: 123, data: [{ b64_json: "test-image" }] });
  };
  const response = await imageEditRoute.POST(
    editRequest("agnes-incompatible-first", [REF_A, REF_B, REF_A])
  );
  assert.equal(response.status, 200, await response.text());
  assert.equal(calls.length, 1);
});

test("Agnes edit route forwards cancellation only with image long jobs enabled", async (t) => {
  await seedAgnesConnection();
  const originalFlag = process.env.IMAGE_GENERATION_LONG_JOBS;
  t.after(() => {
    if (originalFlag === undefined) delete process.env.IMAGE_GENERATION_LONG_JOBS;
    else process.env.IMAGE_GENERATION_LONG_JOBS = originalFlag;
  });
  for (const enabled of [true, false]) {
    process.env.IMAGE_GENERATION_LONG_JOBS = enabled ? "true" : "false";
    const controller = new AbortController();
    let fetchCalled = false;
    globalThis.fetch = async (_url, init) => {
      fetchCalled = true;
      controller.abort();
      if (init?.signal?.aborted) throw new DOMException("The operation was aborted", "AbortError");
      return Response.json({ created: 123, data: [{ b64_json: "test-image" }] });
    };
    const response = await imageEditRoute.POST(
      editRequest(
        AGNES_MODEL,
        [REF_A],
        {},
        {
          signal: controller.signal,
        }
      )
    );
    assert.ok(fetchCalled);
    assert.equal(response.status, enabled ? 499 : 200);
  }
});

test("Agnes fallback generation leaves omitted response options unchanged", async () => {
  await seedAgnesConnection();
  await combosDb.createCombo({
    name: "agnes-generation-backup-test",
    strategy: "priority",
    models: [AGNES_MODEL],
  });
  const calls = captureAgnesRequests();
  const response = await executeImageCombo(
    "agnes-generation-backup-test",
    { model: "agnes-generation-backup-test", prompt: "A square", size: "1024x1024" },
    {
      request: new Request("http://localhost/v1/images/generations", { method: "POST" }),
      policy: { apiKeyInfo: { id: "k", name: "k" } },
    },
    Date.now(),
    createLog() as never
  );
  assert.equal(response.status, 200);
  assert.equal(calls[0].body.return_base64, undefined);
  assert.equal(calls[0].body.extra_body, undefined);
});

test("Agnes direct and combo edits preserve nested output options without arbitrary native-body overrides", async () => {
  await seedAgnesConnection();
  await combosDb.createCombo({
    name: "agnes-nested-edit-output",
    strategy: "priority",
    models: [AGNES_MODEL],
  });
  const calls = captureAgnesRequests();
  const cases: Array<{
    options: Record<string, unknown>;
    expectedInline?: boolean;
    expectedExtra: Record<string, unknown>;
  }> = [
    {
      options: { extra_body: { response_format: "url" } },
      expectedExtra: { response_format: "url" },
    },
    {
      options: { extra_body: { response_format: "b64_json" } },
      expectedExtra: { response_format: "b64_json" },
    },
    {
      options: { extra_body: { response_format: null } },
      expectedExtra: { response_format: null },
    },
    { options: { extra_body: { return_base64: false } }, expectedExtra: { return_base64: false } },
    { options: { extra_body: { return_base64: "true" } }, expectedExtra: { return_base64: true } },
    {
      options: {
        response_format: "b64_json",
        extra_body: { response_format: "url", return_base64: false },
      },
      expectedInline: true,
      expectedExtra: { response_format: "b64_json" },
    },
    {
      options: {
        return_base64: false,
        extra_body: { response_format: "url", return_base64: true },
      },
      expectedInline: false,
      expectedExtra: { response_format: "url" },
    },
    {
      options: {
        extra_body: {
          response_format: { unsafe: "value" },
          return_base64: [false],
          model: "wrong",
          prompt: "wrong",
          image: ["wrong"],
          mask: "wrong",
          n: 9,
          workflow_hint: "wrong",
        },
      },
      expectedInline: true,
      expectedExtra: { response_format: "b64_json" },
    },
    {
      options: {
        extra_body: {
          response_format: "url",
          image: ["wrong"],
          mask: "wrong",
          prompt: "wrong",
          model: "wrong",
          n: 9,
        },
      },
      expectedExtra: { response_format: "url" },
    },
  ];
  for (const model of [AGNES_MODEL, "agnes-nested-edit-output"]) {
    for (const { options, expectedInline, expectedExtra } of cases) {
      const response = await imageEditRoute.POST(editRequest(model, [REF_A, REF_B], options));
      assert.equal(response.status, 200, await response.text());
      const body = calls.at(-1)?.body;
      assert.equal(body?.return_base64, expectedInline);
      assert.deepEqual(body?.extra_body, { ...expectedExtra, image: [REF_A, REF_B] });
      assert.equal(body?.model, "agnes-image-2.5-flash");
      assert.equal(body?.prompt, "add a red hat");
    }
  }
  assert.equal(calls.length, 2 * cases.length);
});

for (const [label, output, expected] of [
  ["explicit false", { return_base64: false }, false],
  ["explicit b64 overrides false", { response_format: "b64_json", return_base64: false }, true],
  ["explicit URL overrides true", { response_format: "url", return_base64: true }, false],
] as const) {
  test(`Agnes direct and combo edit honor output choice: ${label}`, async () => {
    await seedAgnesConnection();
    await combosDb.createCombo({
      name: "agnes-output-edit",
      strategy: "priority",
      models: [AGNES_MODEL],
    });
    const calls = captureAgnesRequests();
    for (const model of [AGNES_MODEL, "agnes-output-edit"]) {
      const response = await imageEditRoute.POST(editRequest(model, [REF_A], output));
      assert.equal(response.status, 200, await response.text());
    }
    assert.deepEqual(
      calls.map((call) => call.body.return_base64),
      [expected, expected]
    );
  });
}

test("Codex local reference size limit skips to Agnes without sending malformed references", async () => {
  await seedAgnesConnection();
  await providersDb.createProviderConnection({
    provider: "codex",
    authType: "apikey",
    name: "codex-size-limited",
    apiKey: "codex-size-fixture",
    isActive: true,
    testStatus: "active",
  });
  const codexModel = "codex/gpt-image-2.5-flare";
  const comboName = "codex-size-limited-then-agnes";
  await combosDb.createCombo({
    name: comboName,
    strategy: "priority",
    models: [codexModel, AGNES_MODEL],
  });
  const calls: string[] = [];
  const oversized = Buffer.alloc(20 * 1024 * 1024 + 1);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(oversized);
  globalThis.fetch = async (url, init) => {
    calls.push(String(url));
    assert.match(String(url), /apihub\.agnes-ai\.com\/v1\/images\/generations$/);
    const body = JSON.parse(String(init?.body));
    assert.equal(body.extra_body.image[0], `data:image/png;base64,${oversized.toString("base64")}`);
    return Response.json({ created: 123, data: [{ b64_json: "test-image" }] });
  };
  const makeRequest = (model: string) => {
    const form = new FormData();
    form.set("model", model);
    form.set("prompt", "add a red hat");
    form.set("image", new Blob([new Uint8Array(oversized)], { type: "image/png" }), "source.png");
    return new Request("http://localhost/v1/images/edits", { method: "POST", body: form });
  };
  const direct = await imageEditRoute.POST(makeRequest(codexModel));
  assert.equal(direct.status, 400);
  assert.match((await direct.json()).error.message, /20 MiB limit/);
  assert.equal(calls.length, 0);
  const combo = await imageEditRoute.POST(makeRequest(comboName));
  assert.equal(combo.status, 200, await combo.text());
  assert.equal(calls.length, 1);
  oversized[0] = 0;
  const malformed = await imageEditRoute.POST(makeRequest(comboName));
  assert.equal(malformed.status, 400);
  assert.equal(calls.length, 1);
  const smallMalformed = await imageEditRoute.POST(
    editRequest(comboName, [dataUrlPng([0, 0, 0, 0])])
  );
  assert.equal(smallMalformed.status, 400);
  assert.equal(calls.length, 1);
  globalThis.fetch = async (url) => {
    calls.push(String(url));
    assert.match(String(url), /chatgpt\.com\/backend-api\/codex\/images\/edits$/);
    return Response.json(
      { error: { message: "Codex image edit reference exceeds the 20 MiB limit" } },
      { status: 400 }
    );
  };
  const upstream = await imageEditRoute.POST(editRequest(comboName));
  assert.equal(upstream.status, 400);
  assert.equal(calls.length, 2);
});

for (const [provider, model, apiKey, message, status = 401] of [
  ["syntx", "syntx/sora-images/gpt-image-2", "invalid-jwt", /Missing SYNTX JWT/],
  [
    "codex",
    "codex/gpt-image-2.5-flare",
    null,
    /Missing (?:Codex|access|OAuth|token|authentication)/i,
  ],
  ["lunaroute", "lunaroute/qwen-image-edit-2511", null, /Missing LunaRoute API key/],
  [
    "antigravity",
    "antigravity/gemini-3.1-flash-image-preview",
    "fake-ag-token",
    /Missing Google projectId/,
    400,
  ],
] as const) {
  test(`Local invalid ${provider} edit credential is skipped before independent backup`, async () => {
    await seedAgnesConnection();
    const backup = await seedOpenRouterConnection();
    const primary = await providersDb.createProviderConnection({
      provider,
      authType: "apikey",
      name: `${provider}-invalid-credential`,
      apiKey,
      isActive: true,
      testStatus: "active",
    });
    const comboName = `${provider}-invalid-credential-combo`;
    await combosDb.createCombo({
      name: comboName,
      strategy: "priority",
      models: [
        { model, connectionId: primary.id },
        { model: "openrouter/google/gemini-3.1-flash-image-preview", connectionId: backup.id },
        AGNES_MODEL,
      ],
    });
    const calls: string[] = [];
    globalThis.fetch = async (url) => {
      calls.push(String(url));
      assert.match(String(url), /openrouter\.ai\//);
      return Response.json({ created: 123, data: [{ b64_json: "test-image" }] });
    };
    const direct = await imageEditRoute.POST(editRequest(model));
    assert.equal(direct.status, status);
    assert.match((await direct.json()).error.message, message);
    assert.equal(calls.length, 0);
    const response = await imageEditRoute.POST(editRequest(comboName));
    assert.equal(response.status, 200, await response.text());
    assert.equal(calls.length, 1);

    // Repair the local credentials, then simulate a real remote authentication refusal.
    // Unrelated providers retain their ordinary auth fallback; Agnes is excluded.
    await resetStorage();
    await seedAgnesConnection();
    const repairedBackup = await seedOpenRouterConnection();
    const repaired = await providersDb.createProviderConnection({
      provider,
      authType: "apikey",
      name: `${provider}-valid-credential-fixture`,
      isActive: true,
      testStatus: "active",
      apiKey: provider === "syntx" ? syntxJwt : "valid-test-key",
      projectId: provider === "antigravity" ? "test-project" : null,
      providerSpecificData: provider === "antigravity" ? { projectId: "test-project" } : {},
    });
    const repairedCombo = `${comboName}-repaired`;
    await combosDb.createCombo({
      name: repairedCombo,
      strategy: "priority",
      models: [
        { model, connectionId: repaired.id },
        {
          model: "openrouter/google/gemini-3.1-flash-image-preview",
          connectionId: repairedBackup.id,
        },
        AGNES_MODEL,
      ],
    });
    calls.length = 0;
    globalThis.fetch = async (url) => {
      const address = String(url);
      calls.push(address);
      if (address.includes("openrouter.ai/")) {
        return Response.json({ created: 123, data: [{ b64_json: "test-image" }] });
      }
      if (provider === "syntx") {
        assert.match(address, /syntx\.ai\//);
        if (address.endsWith("/api/v1/chats/upload-files")) {
          return Response.json({ files: [{ url: "https://r2.syntx.ai/ref.png" }] });
        }
        if (address.endsWith("/api/v1/chats")) return Response.json({ uuid: "fixture-chat" });
        assert.match(address, /api\/v1\/design\/generate/);
      } else if (provider === "codex") {
        assert.match(address, /chatgpt\.com\/backend-api\/codex\/images\/edits$/);
      } else if (provider === "antigravity") {
        assert.match(address, /googleapis\.com/);
      } else {
        assert.match(address, /gw\.lunaroute\.com\/v1\/images\/uploads$/);
      }
      return Response.json({ error: { message: "Unauthorized" } }, { status: 401 });
    };
    const refused = await imageEditRoute.POST(editRequest(repairedCombo));
    assert.equal(refused.status, 200, await refused.text());
    assert.equal(calls.length, provider === "syntx" ? 4 : 2);
    assert.match(calls.at(-1)!, /openrouter\.ai\//);
    assert.ok(calls.every((address) => !isAgnes(address)));
  });
}

for (const [provider, model, stage] of [
  ["syntx", "syntx/sora-images/gpt-image-2", "create-chat"],
  ["syntx", "syntx/sora-images/gpt-image-2", "submit"],
  ["lunaroute", "lunaroute/qwen-image-edit-2511", "upload"],
  ["lunaroute", "lunaroute/qwen-image-edit-2511", "submit"],
] as const) {
  for (const [label, raw, expected] of [
    [
      "explicit quota",
      JSON.stringify({
        error: { code: "usage_limit_reached", message: "Image request unavailable" },
      }),
      200,
    ],
    [
      "policy code with affirmative quota message",
      JSON.stringify({ error: { code: "content_policy_violation", message: "Quota exceeded" } }),
      429,
    ],
    [
      "unknown diagnostic beside quota",
      JSON.stringify({
        error: {
          code: "quota_exceeded",
          message: "Quota exceeded",
          metadata: { reason: "unknown" },
        },
      }),
      429,
    ],
    ["malformed quota-like text", "Quota exceeded: malformed response", 429],
  ] as const) {
    test(`Actual ${provider} ${stage} 429 before Agnes: ${label}`, async () => {
      await seedAgnesConnection();
      await providersDb.createProviderConnection({
        provider,
        authType: "apikey",
        name: "primary-quota-fixture",
        apiKey: provider === "syntx" ? syntxJwt : "valid-test-key",
        isActive: true,
        testStatus: "active",
      });
      const comboName = "provider-structured-quota-then-agnes";
      await combosDb.createCombo({
        name: comboName,
        strategy: "priority",
        models: [model, AGNES_MODEL],
      });
      const calls: string[] = [];
      const rejection = () =>
        new Response(raw, { status: 429, headers: { "content-type": "application/json" } });
      globalThis.fetch = async (url) => {
        const address = String(url);
        calls.push(address);
        if (isAgnes(address)) {
          return Response.json({ created: 123, data: [{ b64_json: "test-image" }] });
        }
        if (provider === "syntx") {
          assert.match(address, /syntx\.ai\//);
          if (address.endsWith("/api/v1/chats/upload-files")) {
            return Response.json({ files: [{ url: "https://r2.syntx.ai/ref.png" }] });
          }
          if (address.endsWith("/api/v1/chats")) {
            return stage === "create-chat" ? rejection() : Response.json({ uuid: "fixture-chat" });
          }
          assert.match(address, /api\/v1\/design\/generate/);
          return rejection();
        }
        assert.match(address, /gw\.lunaroute\.com\//);
        if (address.endsWith("/v1/images/uploads")) {
          return stage === "upload" ? rejection() : Response.json({ id: "fixture-image-id" });
        }
        assert.match(address, /v1\/images\/edits$/);
        return rejection();
      };
      const response = await imageEditRoute.POST(editRequest(comboName));
      assert.equal(response.status, expected, await response.text());
      const primaryAttempts =
        provider === "syntx" ? (stage === "create-chat" ? 2 : 3) : stage === "upload" ? 1 : 2;
      assert.equal(calls.length, primaryAttempts + (expected === 200 ? 1 : 0));
      assert.equal(
        calls.some((address) => isAgnes(address)),
        expected === 200
      );
    });
  }
}

test("SYNTX poll quota after accepted image job is not pre-submission quota evidence", async () => {
  const { runSyntxImageGeneration } = await import("../../open-sse/services/syntxMedia.ts");
  const { inheritImageDispatchFallbackClassification, imageDispatchFallbackClassification } =
    await import("../../open-sse/handlers/imageGeneration/fallbackClassification.ts");
  let submissions = 0;
  let polls = 0;
  const fetchImpl: typeof fetch = async (url) => {
    const address = String(url);
    assert.match(address, /syntx\.ai\//);
    if (address.endsWith("/api/v1/chats")) return Response.json({ uuid: "fixture-chat" });
    if (address.includes("/api/v1/design/generate")) {
      submissions++;
      return Response.json({});
    }
    assert.match(address, /api\/v1\/chats\/fixture-chat\/messages/);
    polls++;
    return Response.json(
      { error: { code: "quota_exceeded", message: "Quota exceeded" } },
      { status: 429 }
    );
  };
  await assert.rejects(
    () =>
      runSyntxImageGeneration({
        token: syntxJwt,
        model: "syntx/sora-images/gpt-image-2",
        prompt: "add a red hat",
        fetchImpl,
        pollIntervalMs: 1,
      }),
    (error: unknown) => {
      assert.ok(error instanceof Error);
      assert.equal((error as Error & { status: number }).status, 429);
      const carrier = inheritImageDispatchFallbackClassification(error, { error: error.message });
      assert.notEqual(imageDispatchFallbackClassification(carrier), "quota");
      return true;
    }
  );
  assert.equal(submissions, 1);
  assert.equal(polls, 5);
});

for (const mode of [
  "direct-exclusion",
  "untyped-error",
  "body-error",
  "direct-ambiguous-error",
] as const) {
  test(`Agnes edit direct exclusion and ambiguous errors: ${mode}`, async (t) => {
    const direct = mode === "direct-exclusion" || mode === "direct-ambiguous-error";
    const primary = await providersDb.createProviderConnection({
      provider: "agnes",
      authType: "apikey",
      name: "agnes-proxy-conflict",
      apiKey: "fixture-agnes",
      isActive: true,
      testStatus: "active",
    });
    const backup = await seedOpenRouterConnection();
    const { createProxyAndAssign } = await import("../../src/lib/db/proxies.ts");
    const { proxyFetch } = await import("../../open-sse/utils/proxyFetch.ts");
    const { createServer } = await import("node:net");
    const listener = createServer((socket) => socket.end());
    await new Promise<void>((resolve) => listener.listen(0, "127.0.0.1", resolve));
    const address = listener.address();
    assert.ok(address && typeof address === "object");
    t.after(() => new Promise<void>((resolve) => listener.close(() => resolve())));
    await createProxyAndAssign(
      { name: "fixture", type: "http", host: "127.0.0.1", port: address.port },
      { scope: "account", scopeId: primary.id }
    );
    const previous = process.env.NO_PROXY;
    process.env.NO_PROXY = direct ? "apihub.agnes-ai.com" : "";
    t.after(() => {
      if (previous === undefined) delete process.env.NO_PROXY;
      else process.env.NO_PROXY = previous;
    });
    const comboName = "agnes-required-proxy-conflict";
    await combosDb.createCombo({
      name: comboName,
      strategy: "priority",
      models: [
        { model: AGNES_MODEL, connectionId: primary.id },
        { model: "openrouter/google/gemini-3.1-flash-image-preview", connectionId: backup.id },
      ],
    });
    const transport = t.mock.fn(async () => {
      if (mode === "direct-ambiguous-error") {
        throw new TypeError("fetch failed", { cause: { code: "ECONNRESET" } });
      }
      return Response.json({ created: 123, data: [{ b64_json: "primary-image" }] });
    });
    const calls: string[] = [];
    globalThis.fetch = async (input, init) => {
      const url = String(input);
      calls.push(url);
      if (isAgnes(url)) {
        if (mode === "untyped-error") throw new Error("Required proxy conflicts with NO_PROXY");
        if (mode === "body-error") {
          return new Response(
            new ReadableStream({
              start(controller) {
                controller.error(new Error("Required proxy conflicts with NO_PROXY"));
              },
            })
          );
        }
        return proxyFetch(input, init, { undiciFetch: transport, nativeFetch: transport });
      }
      assert.match(url, /openrouter\.ai\//);
      return Response.json({ created: 123, data: [{ b64_json: "backup-image" }] });
    };
    const response = await imageEditRoute.POST(editRequest(comboName));
    const body = await response.text();
    assert.equal(response.status, mode === "direct-exclusion" ? 200 : 502, body);
    if (mode === "direct-exclusion") assert.match(body, /primary-image/);
    assert.equal(transport.mock.callCount(), direct ? 1 : 0);
    assert.equal(calls.length, 1);
  });
}

for (const withCodex of [false, true]) {
  test(`Two-reference Agnes fallback refuses a single-reference OpenRouter target (Codex=${withCodex})`, async () => {
    await seedAgnesConnection();
    await seedOpenRouterConnection();
    if (withCodex)
      await providersDb.createProviderConnection({
        provider: "codex",
        authType: "apikey",
        name: "codex-two-ref-backup",
        apiKey: "codex-fixture",
        isActive: true,
        testStatus: "active",
      });
    const model = "agnes-full-reference-fallback";
    await combosDb.createCombo({
      name: model,
      strategy: "priority",
      models: [
        AGNES_MODEL,
        "openrouter/google/gemini-3.1-flash-image-preview",
        ...(withCodex ? ["codex/gpt-image-2.5-flare"] : []),
      ],
    });
    const calls: string[] = [];
    globalThis.fetch = async (input, init) => {
      const url = String(input);
      calls.push(url);
      if (isAgnes(url)) {
        return Response.json(
          { error: { code: "quota_exceeded", message: "Quota exhausted" } },
          { status: 429 }
        );
      }
      assert.equal(new URL(url).hostname, "chatgpt.com");
      assert.deepEqual(
        JSON.parse(String(init?.body)).images,
        [REF_A, REF_B].map((image_url) => ({ image_url }))
      );
      return Response.json({ created: 123, data: [{ b64_json: "mock-image" }] });
    };
    const response = await imageEditRoute.POST(editRequest(model, [REF_A, REF_B]));
    if (withCodex) {
      assert.equal(response.status, 200, await response.text());
      assert.match(calls[1] ?? "", /chatgpt\.com/);
    } else assert.ok(!response.ok, "must not report a paid partial-image success");
    assert.equal(calls.length, withCodex ? 2 : 1);
    assert.ok(calls.every((url) => !url.includes("openrouter.ai")));
  });
}

for (const provider of ["openai", "codex"] as const) {
  test(`${provider} strict Agnes proxy policy remains after incompatible Agnes is filtered`, async () => {
    await seedAgnesConnection();
    const primaryModel = provider === "openai" ? "openai/gpt-image-2" : "codex/gpt-image-2.5-flare";
    await providersDb.createProviderConnection({
      provider,
      authType: "apikey",
      name: "native-edit-fixture",
      apiKey: "native-edit-fixture",
      isActive: true,
      testStatus: "active",
    });
    const other = await combosDb.createCombo({
      name: "covering-combo",
      strategy: "priority",
      models: [primaryModel],
    });
    const model = "requested-agnes-combo";
    await combosDb.createCombo({
      name: model,
      strategy: "priority",
      models: [primaryModel, AGNES_MODEL],
    });
    const { createProxyAndAssign, updateProxy } = await import("../../src/lib/db/proxies.ts");
    const { proxy } = await createProxyAndAssign(
      { name: "inactive", type: "http", host: "127.0.0.1", port: 9 },
      { scope: "combo", scopeId: other.id }
    );
    await updateProxy(proxy.id, { status: "inactive" });
    const calls: string[] = [];
    globalThis.fetch = async (url) => {
      calls.push(String(url));
      return Response.json({ created: 123, data: [{ b64_json: "must-not-dispatch" }] });
    };
    const mask =
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=";
    const result = await imageEditRoute.POST(
      provider === "openai"
        ? editRequest(model, [REF_A], { mask })
        : editRequest(model, [REF_A, REF_B, REF_A])
    );
    assert.equal(result.status, 503, await result.text());
    assert.deepEqual(calls, []);
  });
}

for (const mode of ["active", "inactive", "legacy"] as const) {
  test(`OpenRouter fallback in Agnes combo enforces selected egress (${mode})`, async () => {
    await seedAgnesConnection();
    const backup = await seedOpenRouterConnection();
    const { createProxyAndAssign, updateProxy } = await import("../../src/lib/db/proxies.ts");
    const { resolveProxyForRequest } = await import("../../open-sse/utils/proxyFetch.ts");
    const { proxy } = await createProxyAndAssign(
      { name: "backup-proxy", type: "http", host: "127.0.0.1", port: 7878 },
      { scope: "account", scopeId: backup.id }
    );
    if (mode === "inactive") await updateProxy(proxy.id, { status: "inactive" });
    const model = "strict-agnes-openrouter-proxy";
    await combosDb.createCombo({
      name: model,
      strategy: "priority",
      models: [
        ...(mode === "legacy" ? [] : [AGNES_MODEL]),
        "openrouter/google/gemini-3.1-flash-image-preview",
      ],
    });
    const calls: string[] = [];
    let backupProxy: string | null = null;
    globalThis.fetch = async (input) => {
      const url = String(input);
      calls.push(url);
      if (isAgnes(url)) {
        return Response.json(
          { error: { code: "quota_exceeded", message: "Quota exhausted" } },
          { status: 429 }
        );
      }
      assert.match(url, /openrouter\.ai/);
      backupProxy = resolveProxyForRequest(url).proxyUrl;
      return Response.json({ data: [{ b64_json: "fixture" }] });
    };
    const response = await imageEditRoute.POST(editRequest(model));
    if (mode === "inactive") {
      assert.ok(!response.ok, "unavailable assigned proxy must fail closed");
      assert.equal(calls.length, 1, "no reference reaches OpenRouter");
    } else {
      assert.equal(response.status, 200, await response.text());
      assert.equal(calls.length, mode === "legacy" ? 1 : 2);
      assert.equal(backupProxy, mode === "legacy" ? null : "http://127.0.0.1:7878");
    }
  });
}

for (const active of [true, false]) {
  test(`Agnes combo backup enforces proxy before LunaRoute uploads (active=${active})`, async () => {
    await seedAgnesConnection();
    const backup = await providersDb.createProviderConnection({
      provider: "lunaroute",
      authType: "apikey",
      name: "lunaroute-proxy-backup",
      apiKey: "lunaroute-fixture",
      isActive: true,
      testStatus: "active",
    });
    const { createProxyAndAssign, updateProxy } = await import("../../src/lib/db/proxies.ts");
    const { resolveProxyForRequest } = await import("../../open-sse/utils/proxyFetch.ts");
    const { proxy } = await createProxyAndAssign(
      { name: "backup-upload-proxy", type: "http", host: "127.0.0.1", port: 7879 },
      { scope: "account", scopeId: backup.id }
    );
    if (!active) await updateProxy(proxy.id, { status: "inactive" });
    const combo = "agnes-lunaroute-proxy";
    await combosDb.createCombo({
      name: combo,
      strategy: "priority",
      models: [AGNES_MODEL, "lunaroute/qwen-image-edit-2511"],
    });
    const calls: string[] = [];
    globalThis.fetch = async (input) => {
      const url = String(input);
      calls.push(url);
      if (isAgnes(url))
        return Response.json(
          { error: { code: "quota_exceeded", message: "Quota exhausted" } },
          { status: 429 }
        );
      assert.match(url, /gw\.lunaroute\.com\/v1\/images\//);
      assert.equal(resolveProxyForRequest(url).proxyUrl, "http://127.0.0.1:7879");
      return Response.json(
        url.endsWith("/uploads") ? { id: "reference-id" } : { data: [{ b64_json: "fixture" }] }
      );
    };
    const response = await imageEditRoute.POST(editRequest(combo, [REF_A, REF_B]));
    if (active) {
      assert.equal(response.status, 200, await response.text());
      assert.equal(calls.length, 4, "Agnes refusal, two reference uploads, then edit");
    } else {
      assert.ok(!response.ok);
      assert.equal(calls.length, 1, "no source image is uploaded through a different egress");
    }
  });
}

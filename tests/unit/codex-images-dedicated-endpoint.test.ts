/**
 * Codex GPT Image models must use the dedicated Codex Images routes
 * (`/backend-api/codex/images/{generations,edits}`), not the Responses hosted
 * `image_generation` tool. The hosted tool ignores the requested image model (the
 * backend pins `gpt-image-2-codex`), and the chat model that has to call the tool can
 * decline, which surfaced as a 502. These tests drive the public handler and route
 * paths with a mocked upstream and assert the outbound URL, body (model forwarded, no
 * tool call), headers, and the OpenAI image envelope returned to the caller.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { CALL_LOG_SETTLE_TIMEOUT_MS } from "../helpers/callLogSettle.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-codex-images-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "codex-images-test-api-key-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { closeCallLogSaves, waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const imageRoute = await import("../../src/app/api/v1/images/generations/route.ts");
const imageEditRoute = await import("../../src/app/api/v1/images/edits/route.ts");
const v1ModelsCatalog = await import("../../src/app/api/v1/models/catalog.ts");
const { handleImageGeneration } = await import("../../open-sse/handlers/imageGeneration.ts");
const { getAllImageModels } = await import("../../open-sse/config/imageRegistry.ts");
const { getModelLockoutInfo, clearAllModelLockouts } =
  await import("../../open-sse/services/accountFallback.ts");
const { getProviderCredentialsWithQuotaPreflight } = await import("../../src/sse/services/auth.ts");

const originalFetch = globalThis.fetch;
const IMAGES_BASE = "https://chatgpt.com/backend-api/codex/images";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type Captured = { url: string; headers: Record<string, string>; body: Record<string, unknown> };

function imagesResponse(b64: string, outputTokens = 472) {
  return new Response(
    JSON.stringify({
      created: 1790000000,
      data: [{ b64_json: b64, generation_id: "gen_1" }],
      background: "opaque",
      output_format: "png",
      quality: "low",
      size: "1312x1199",
      usage: {
        input_tokens: 19,
        input_tokens_details: { image_tokens: 0, text_tokens: 19 },
        output_tokens: outputTokens,
        output_tokens_details: { image_tokens: outputTokens, text_tokens: 0 },
        total_tokens: 19 + outputTokens,
      },
    }),
    { status: 200, headers: { "content-type": "application/json" } }
  );
}

function imageQuotaError(reset: Record<string, unknown>, type = "usage_limit_reached") {
  return Response.json(
    { error: { type, message: "Image limit reached", ...reset } },
    { status: 429 }
  );
}

function captureFetch(calls: Captured[], respond = () => imagesResponse("ZmxhcmU=")) {
  globalThis.fetch = async (url, options: RequestInit = {}) => {
    calls.push({
      url: String(url),
      headers: options.headers as Record<string, string>,
      body: JSON.parse(String(options.body || "{}")),
    });
    return respond();
  };
}

async function resetStorage() {
  assert.equal(await waitForCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS), true);
  globalThis.fetch = originalFetch;
  clearAllModelLockouts();
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  v1ModelsCatalog.__resetCatalogBuilderRunsForTest();
}

test.beforeEach(resetStorage);
test.after(async () => {
  await closeCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS);
  globalThis.fetch = originalFetch;
  clearAllModelLockouts();
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("handleImageGeneration forwards the caller's abort signal to the Codex image fetch (#19516)", async () => {
  const seenSignals: Array<AbortSignal | null | undefined> = [];
  globalThis.fetch = async (_url, options: RequestInit = {}) => {
    seenSignals.push(options.signal);
    return imagesResponse("ZmxhcmU=");
  };
  const controller = new AbortController();

  const result = await handleImageGeneration({
    body: { model: "codex/gpt-image-2", prompt: "a ceramic teacup" },
    credentials: { accessToken: "codex-token" },
    log: null,
    signal: controller.signal,
  });

  assert.equal(result.success, true);
  assert.equal(seenSignals.length, 1);
  // Without forwarding, a client disconnect could not cancel the paid upstream image call.
  assert.equal(seenSignals[0], controller.signal);
});

test("Codex GPT Image generation posts to the dedicated Images route and forwards the model", async () => {
  const calls: Captured[] = [];
  captureFetch(calls);

  const result = await handleImageGeneration({
    body: {
      model: "codex/gpt-image-2.5-flare",
      prompt: "a ceramic teacup",
      size: "1024x1536",
      quality: "hd",
    },
    credentials: { accessToken: "codex-token", providerSpecificData: { workspaceId: "ws-1" } },
    log: null,
  });

  assert.equal(result.success, true);
  assert.equal(calls.length, 1);
  const [call] = calls;
  assert.equal(call.url, `${IMAGES_BASE}/generations`);
  assert.deepEqual(call.body, {
    prompt: "a ceramic teacup",
    model: "gpt-image-2.5-flare",
    n: 1,
    size: "1024x1536",
    quality: "high",
  });
  assert.equal(call.headers.Authorization, "Bearer codex-token");
  assert.equal(call.headers["chatgpt-account-id"], "ws-1");
  assert.equal(call.headers.originator, "codex_cli_rs");
  assert.equal(call.headers.Accept, "application/json");
  assert.match(call.headers["x-codex-image-turn-id"], UUID_RE);

  // OpenAI gpt-image envelope: bytes in b64_json by default, plus the upstream usage block.
  assert.equal(result.data.created, 1790000000);
  assert.deepEqual(result.data.data, [{ b64_json: "ZmxhcmU=" }]);
  assert.equal(result.data.usage.output_tokens_details.image_tokens, 472);
});

test("Codex GPT Image generation fans out n>1, sums usage, and honors response_format=url", async () => {
  const calls: Captured[] = [];
  let index = 0;
  captureFetch(calls, () => imagesResponse(index++ === 0 ? "Zmlyc3Q=" : "c2Vjb25k", 429));

  const result = await handleImageGeneration({
    body: { model: "cx/gpt-image-2", prompt: "kitten", n: 2, response_format: "url" },
    credentials: { accessToken: "codex-token" },
    log: null,
  });

  assert.equal(result.success, true);
  assert.equal(calls.length, 2);
  for (const call of calls) {
    assert.equal(call.url, `${IMAGES_BASE}/generations`);
    assert.equal(call.body.model, "gpt-image-2");
    assert.equal(call.body.n, 1);
  }
  assert.notEqual(
    calls[0].headers["x-codex-image-turn-id"],
    calls[1].headers["x-codex-image-turn-id"]
  );
  assert.deepEqual(result.data.data, [
    { url: "data:image/png;base64,Zmlyc3Q=" },
    { url: "data:image/png;base64,c2Vjb25k" },
  ]);
  assert.equal(result.data.usage.output_tokens, 858);
  assert.equal(result.data.usage.total_tokens, 896);
});

test("Codex Images errors keep the free-plan guard, retryable access errors, and sanitization", async () => {
  let fetchCalls = 0;
  globalThis.fetch = async () => {
    fetchCalls += 1;
    throw new Error("request must not reach upstream");
  };
  const tooMany = await handleImageGeneration({
    body: { model: "codex/gpt-image-2", prompt: "kitten", n: 11 },
    credentials: { accessToken: "codex-token" },
    log: null,
  });
  assert.equal(tooMany.status, 400);
  assert.match(String(tooMany.error), /between 1 and 10/);
  assert.equal(fetchCalls, 0);

  globalThis.fetch = async () => {
    fetchCalls += 1;
    throw new Error("free-plan request must not reach upstream");
  };
  const freePlan = await handleImageGeneration({
    body: { model: "codex/gpt-image-2.5-flare", prompt: "kitten" },
    credentials: { accessToken: "codex-token", providerSpecificData: { chatgptPlanType: "free" } },
    log: null,
  });
  assert.equal(freePlan.success, false);
  assert.equal(freePlan.retryable, true);
  assert.equal(fetchCalls, 0);

  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        detail:
          "The 'gpt-image-2.5-flare' model is not supported when using Codex with a ChatGPT account.",
      }),
      { status: 400, headers: { "content-type": "application/json" } }
    );
  const accessError = await handleImageGeneration({
    body: { model: "codex/gpt-image-2.5-flare", prompt: "kitten" },
    credentials: { accessToken: "codex-token" },
    log: null,
  });
  assert.equal(accessError.status, 400);
  assert.equal(accessError.retryable, true);

  globalThis.fetch = async () =>
    new Response(JSON.stringify({ error: "boom", authorization: "Bearer upstream-secret" }), {
      status: 403,
      headers: { "content-type": "application/json" },
    });
  const upstreamError = await handleImageGeneration({
    body: { model: "codex/gpt-image-2", prompt: "kitten" },
    credentials: { accessToken: "codex-token" },
    log: null,
  });
  assert.equal(upstreamError.status, 403);
  assert.equal(upstreamError.retryable, undefined);
  assert.doesNotMatch(JSON.stringify(upstreamError.error), /upstream-secret/);

  globalThis.fetch = async () => new Response(JSON.stringify({ data: [] }), { status: 200 });
  const empty = await handleImageGeneration({
    body: { model: "codex/gpt-image-2", prompt: "kitten" },
    credentials: { accessToken: "codex-token" },
    log: null,
  });
  assert.equal(empty.status, 502);
  assert.match(String(empty.error), /no b64_json/);

  globalThis.fetch = async () =>
    ({
      ok: true,
      text: async () => {
        throw new Error("socket reset while reading response");
      },
    }) as unknown as Response;
  const unreadable = (await handleImageGeneration({
    body: { model: "codex/gpt-image-2", prompt: "kitten" },
    credentials: { accessToken: "codex-token" },
    log: null,
  })) as { success: false; status: number; error: unknown };
  assert.equal(unreadable.status, 502);
  assert.match(String(unreadable.error), /response error/i);
});

test("v1 image generation route serves codex/gpt-image-2.5-flare from the Images route", async () => {
  await providersDb.createProviderConnection({
    provider: "codex",
    authType: "apikey",
    name: "codex-images",
    apiKey: "codex-oauth-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  const calls: Captured[] = [];
  captureFetch(calls);

  const response = await imageRoute.POST(
    new Request("http://localhost/api/v1/images/generations", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: "codex/gpt-image-2.5-flare", prompt: "a ceramic teacup" }),
    })
  );
  const body = (await response.json()) as { data: Array<{ b64_json?: string; url?: string }> };

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, `${IMAGES_BASE}/generations`);
  assert.equal(calls[0].body.model, "gpt-image-2.5-flare");
  assert.equal(calls[0].body.tools, undefined);
  assert.equal(calls[0].headers.Authorization, "Bearer codex-oauth-token");
  assert.equal(body.data[0].b64_json, "ZmxhcmU=");
  assert.equal(body.data[0].url, undefined);
});

test("Codex image quota 429 skips only the exhausted account's images until its reset", async (t) => {
  const createAccount = async (name: string, priority: number) => {
    const account = await providersDb.createProviderConnection({
      provider: "codex",
      authType: "apikey",
      name,
      apiKey: name,
      priority,
      isActive: true,
      testStatus: "active",
      providerSpecificData: {},
    });
    assert.ok(typeof account?.id === "string");
    return account.id;
  };
  const firstId = await createAccount("first-image-account", 1);
  const secondId = await createAccount("second-image-account", 2);
  const both = await apiKeysDb.createApiKey("image-pool", "image-test", [], {
    allowedConnections: [firstId, secondId],
  });
  const firstOnly = await apiKeysDb.createApiKey("image-single", "image-test", [], {
    allowedConnections: [firstId],
  });

  let now = Math.floor(Date.now() / 1000) * 1000;
  const reset = now + 15 * 60 * 60 * 1000;
  t.mock.method(Date, "now", () => now);
  const attempts: Array<string | null> = [];
  globalThis.fetch = async (_url, options) => {
    const authorization = new Headers(options?.headers).get("authorization");
    attempts.push(authorization);
    if (authorization === "Bearer first-image-account" && now < reset) {
      return imageQuotaError({ resets_at: reset / 1000, resets_in_seconds: 30 });
    }
    return imagesResponse("aW1hZ2U=");
  };
  const generate = (key: string, model = "gpt-image-2.5-flare") =>
    imageRoute.POST(
      new Request("http://localhost/api/v1/images/generations", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
        body: JSON.stringify({ model: `codex/${model}`, prompt: "a ceramic teacup" }),
      })
    );

  assert.equal((await generate(both.key)).status, 200);
  assert.deepEqual(attempts, ["Bearer first-image-account", "Bearer second-image-account"]);

  now = reset - 1000;
  const blocked = await generate(firstOnly.key, "gpt-image-2.5-sunburst");
  assert.equal(blocked.status, 429);
  assert.equal(blocked.headers.get("retry-after"), "1");
  assert.equal(attempts.length, 2, "a key scoped to the exhausted account cannot use its sibling");

  assert.equal((await generate(both.key, "gpt-image-2.5-sunburst")).status, 200);
  assert.equal(attempts.at(-1), "Bearer second-image-account");
  const chatCredentials = await getProviderCredentialsWithQuotaPreflight(
    "codex",
    null,
    [firstId],
    "gpt-5.6-sol"
  );
  assert.ok(chatCredentials && "connectionId" in chatCredentials);
  assert.equal(chatCredentials.connectionId, firstId);

  now = reset + 1; // model lockouts end once their reset has passed
  assert.equal((await generate(firstOnly.key)).status, 200);
  assert.equal(attempts.at(-1), "Bearer first-image-account");
});

test("Codex Images records a relative reset while avoiding retries of partially successful batches", async (t) => {
  const now = Date.now();
  t.mock.method(Date, "now", () => now);
  const calls: Captured[] = [];
  captureFetch(calls, () =>
    calls.length === 1
      ? imagesResponse("aW1hZ2U=")
      : imageQuotaError({ resets_at: (now - 1000) / 1000, resets_in_seconds: 600 })
  );
  const credentials = { accessToken: "codex-token", connectionId: "codex-batch" };
  const result = await handleImageGeneration({
    body: { model: "codex/gpt-image-2", prompt: "kitten", n: 2 },
    credentials,
    log: null,
  });

  assert.equal(result.success, true);
  assert.deepEqual(result.data.data, [{ b64_json: "aW1hZ2U=" }]);
  assert.deepEqual((result.data as Record<string, unknown>).partial_completion, {
    requested_count: 2,
    successful_slots: [0],
    failures: [{ index: 1, status: 429, submission_ambiguous: false }],
  });
  assert.equal(calls.length, 2);
  assert.equal(
    getModelLockoutInfo("codex", credentials.connectionId, "gpt-image-2")?.remainingMs,
    600_000
  );
});

test("Codex Images leaves 429s without an explicit quota reset on the existing error path", async () => {
  const credentials = { accessToken: "codex-token", connectionId: "codex-no-reset" };
  for (const response of [
    imageQuotaError({}),
    imageQuotaError({ resets_at: 0, resets_in_seconds: -10 }),
    imageQuotaError({ resets_in_seconds: 600 }, "rate_limit_exceeded"),
    new Response("Too many requests", { status: 429 }),
  ]) {
    globalThis.fetch = async () => response;
    const result = await handleImageGeneration({
      body: { model: "codex/gpt-image-2", prompt: "kitten" },
      credentials,
      log: null,
    });
    assert.equal(result.status, 429);
    assert.equal(result.retryable, undefined);
    assert.equal(getModelLockoutInfo("codex", credentials.connectionId, "gpt-image-2"), null);
  }
});

test("v1 image edit route sends Codex GPT Image references to the Images edits route", async () => {
  await providersDb.createProviderConnection({
    provider: "codex",
    authType: "apikey",
    name: "codex-images-edit",
    apiKey: "codex-oauth-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  const calls: Captured[] = [];
  captureFetch(calls, () => imagesResponse("ZWRpdGVk"));

  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3]);
  const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xdb, 1, 2, 3]);
  const formData = new FormData();
  formData.set("prompt", "make the cup blue");
  formData.set("model", "codex/gpt-image-2.5-flare");
  formData.append("image[]", new File([jpeg], "style.jpg", { type: "image/jpeg" }));
  formData.append("image", new File([png], "cup.png", { type: "image/png" }));

  const response = await imageEditRoute.POST(
    new Request("http://localhost/api/v1/images/edits", { method: "POST", body: formData })
  );
  const body = (await response.json()) as { data: Array<{ b64_json?: string }> };

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  const [call] = calls;
  assert.equal(call.url, `${IMAGES_BASE}/edits`);
  assert.equal(call.body.model, "gpt-image-2.5-flare");
  assert.equal(call.body.prompt, "make the cup blue");
  assert.equal(call.body.n, 1);
  assert.equal(call.body.tools, undefined);
  assert.deepEqual(call.body.images, [
    { image_url: `data:image/jpeg;base64,${Buffer.from(jpeg).toString("base64")}` },
    { image_url: `data:image/png;base64,${Buffer.from(png).toString("base64")}` },
  ]);
  assert.match(call.headers["x-codex-image-turn-id"], UUID_RE);
  assert.equal(body.data[0].b64_json, "ZWRpdGVk");
});

test("GPT Image 2.5 forwards 16 references and rejects 17 before upstream", async () => {
  await providersDb.createProviderConnection({
    provider: "codex",
    authType: "apikey",
    name: "codex-images-16",
    apiKey: "codex-oauth-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  const calls: Captured[] = [];
  captureFetch(calls, () => imagesResponse("ZWRpdGVk"));

  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3]);
  const requestFor = (count: number) => {
    const formData = new FormData();
    formData.set("prompt", "combine the color references");
    formData.set("model", "codex/gpt-image-2.5-flare");
    for (let index = 0; index < count; index += 1) {
      formData.append(
        "image[]",
        new File([png], "reference-" + (index + 1) + ".png", { type: "image/png" })
      );
    }
    return new Request("http://localhost/api/v1/images/edits", {
      method: "POST",
      body: formData,
    });
  };

  const valid = await imageEditRoute.POST(requestFor(16));
  assert.equal(valid.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, IMAGES_BASE + "/edits");
  assert.equal(calls[0].body.model, "gpt-image-2.5-flare");
  const forwarded = calls[0].body.images as Array<{ image_url: string }>;
  assert.equal(forwarded.length, 16);
  assert.ok(forwarded.every((image) => image.image_url.startsWith("data:image/png;base64,")));

  const oversized = await imageEditRoute.POST(requestFor(17));
  assert.equal(oversized.status, 400);
  const error = (await oversized.json()) as { error: { message: string } };
  assert.match(error.error.message, /at most 16 reference images/i);
  assert.equal(calls.length, 1, "invalid edit must not reach upstream");
});

test("v1 image edit route sends Codex GPT Image 2.5 Sunburst references to the Images edits route", async () => {
  await providersDb.createProviderConnection({
    provider: "codex",
    authType: "apikey",
    name: "codex-sunburst-edit",
    apiKey: "codex-oauth-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  const calls: Captured[] = [];
  captureFetch(calls, () => imagesResponse("ZWRpdGVk"));

  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3]);
  const formData = new FormData();
  formData.set("prompt", "make the cup blue");
  formData.set("model", "codex/gpt-image-2.5-sunburst");
  formData.append("image", new File([png], "cup.png", { type: "image/png" }));

  const response = await imageEditRoute.POST(
    new Request("http://localhost/api/v1/images/edits", { method: "POST", body: formData })
  );
  const body = (await response.json()) as { data: Array<{ b64_json?: string }> };

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  const [call] = calls;
  assert.equal(call.url, `${IMAGES_BASE}/edits`);
  assert.equal(call.body.model, "gpt-image-2.5-sunburst");
  assert.equal(call.body.prompt, "make the cup blue");
  assert.equal(call.body.n, 1);
  assert.equal(call.body.tools, undefined);
  assert.deepEqual(call.body.images, [
    { image_url: `data:image/png;base64,${Buffer.from(png).toString("base64")}` },
  ]);
  assert.match(call.headers["x-codex-image-turn-id"], UUID_RE);
  assert.equal(body.data[0].b64_json, "ZWRpdGVk");
});

test("v1 image generation route serves codex/gpt-image-2.5-sunburst from the Images route", async () => {
  await providersDb.createProviderConnection({
    provider: "codex",
    authType: "apikey",
    name: "codex-sunburst-generation",
    apiKey: "codex-oauth-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  const calls: Captured[] = [];
  captureFetch(calls);

  const response = await imageRoute.POST(
    new Request("http://localhost/api/v1/images/generations", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: "codex/gpt-image-2.5-sunburst", prompt: "a ceramic teacup" }),
    })
  );
  const body = (await response.json()) as { data: Array<{ b64_json?: string; url?: string }> };

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, `${IMAGES_BASE}/generations`);
  assert.equal(calls[0].body.model, "gpt-image-2.5-sunburst");
  assert.equal(calls[0].body.tools, undefined);
  assert.equal(calls[0].headers.Authorization, "Bearer codex-oauth-token");
  assert.equal(body.data[0].b64_json, "ZmxhcmU=");
  assert.equal(body.data[0].url, undefined);
});

test("v1 image edit route rejects unregistered Codex GPT Image ids without upstream calls", async () => {
  await providersDb.createProviderConnection({
    provider: "codex",
    authType: "apikey",
    name: "codex-unknown-image-edit",
    apiKey: "codex-oauth-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  const calls: Captured[] = [];
  captureFetch(calls);

  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3]);
  const formData = new FormData();
  formData.set("prompt", "make the cup blue");
  formData.set("model", "codex/gpt-image-9-notreal");
  formData.append("image", new File([png], "cup.png", { type: "image/png" }));

  const response = await imageEditRoute.POST(
    new Request("http://localhost/api/v1/images/edits", { method: "POST", body: formData })
  );
  const body = (await response.json()) as { error: { message: string } };

  assert.equal(response.status, 400);
  assert.match(body.error.message, /Unsupported Codex image edit model/);
  assert.equal(calls.length, 0);
});

test("GPT-5.6 Codex image ids stay on the hosted Responses tool", async () => {
  const calls: Captured[] = [];
  captureFetch(calls, () => {
    const event = {
      type: "response.output_item.done",
      item: { type: "image_generation_call", id: "ig_1", status: "completed", result: "aG9zdGVk" },
    };
    return new Response(`data: ${JSON.stringify(event)}\n\ndata: [DONE]\n\n`, { status: 200 });
  });

  const result = await handleImageGeneration({
    body: { model: "codex/gpt-5.6-sol-image", prompt: "kitten" },
    credentials: { accessToken: "codex-token" },
    log: null,
  });

  assert.equal(result.success, true);
  assert.equal(calls[0].url, "https://chatgpt.com/backend-api/codex/responses");
  assert.equal(calls[0].body.model, "gpt-5.6-sol");
  assert.deepEqual(calls[0].body.tools, [{ type: "image_generation", output_format: "png" }]);
  assert.ok(
    getAllImageModels().some((model: { id: string }) => model.id === "codex/gpt-image-2.5-flare")
  );
});

test("dedicated Codex generation writes exactly one metadata row without prompt or upstream details", async () => {
  const connection = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "apikey",
    name: "codex-images-metadata",
    apiKey: "synthetic-provider-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  const run = () =>
    imageRoute.POST(
      new Request("http://localhost/api/v1/images/generations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          model: "codex/gpt-image-2.5-flare",
          prompt: "synthetic-private-prompt",
        }),
      })
    );
  captureFetch([], () => imagesResponse("cHJpdmF0ZS1yZXN1bHQ="));
  assert.equal((await run()).status, 200);
  captureFetch(
    [],
    () =>
      new Response(JSON.stringify({ error: "synthetic-private-upstream-error" }), { status: 422 })
  );
  assert.equal((await run()).status, 422);
  assert.equal(await waitForCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS), true);

  const rows = core
    .getDbInstance()
    .prepare(
      "SELECT status, connection_id, detail_state, error_summary FROM call_logs WHERE provider = ? ORDER BY status"
    )
    .all("codex");
  assert.deepEqual(rows, [
    { status: 200, connection_id: connection.id, detail_state: "none", error_summary: null },
    {
      status: 422,
      connection_id: connection.id,
      detail_state: "none",
      error_summary: "Codex Images upstream HTTP error",
    },
  ]);
});

test("dedicated Codex combo generation and direct/combo edits keep one attributed row per attempt", async () => {
  const connection = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "apikey",
    name: "codex-images-metadata-combo",
    apiKey: "synthetic-provider-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  const key = await apiKeysDb.createApiKey("Synthetic image metadata key", "test-machine");
  const detachedModel = "codex/gpt-image-2.5-flare";
  const combo = await combosDb.createCombo({
    name: "dedicated-codex-image-metadata",
    strategy: "priority",
    models: [detachedModel],
  });

  const calls: Captured[] = [];
  captureFetch(calls, () => imagesResponse("cHJpdmF0ZS1yZXN1bHQ="));
  const post = (endpoint: "generations" | "edits", body: Record<string, unknown>) =>
    (endpoint === "edits" ? imageEditRoute : imageRoute).POST(
      new Request("http://localhost/v1/images/" + endpoint, {
        method: "POST",
        headers: { "content-type": "application/json", authorization: "Bearer " + key.key },
        body: JSON.stringify({ prompt: "synthetic-private-prompt", ...body }),
      })
    );
  const images = ["data:image/png;base64,iVBORw0KGgoBAgM="];
  for (const [endpoint, request] of [
    ["generations", { model: combo.name }],
    ["edits", { model: detachedModel, images }],
    ["edits", { model: combo.name, images }],
  ] as const) {
    const response = await post(endpoint, request);
    assert.equal(response.status, 200, response.status === 200 ? undefined : await response.text());
    assert.equal((await response.json()).data[0].b64_json, "cHJpdmF0ZS1yZXN1bHQ=");
  }
  assert.deepEqual(
    calls.map(({ url }) => url),
    [IMAGES_BASE + "/generations", IMAGES_BASE + "/edits", IMAGES_BASE + "/edits"]
  );
  assert.equal(await waitForCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS), true);
  const logs = core
    .getDbInstance()
    .prepare(
      "SELECT path, api_key_id, connection_id, detail_state FROM call_logs WHERE provider = ? ORDER BY path"
    )
    .all("codex");
  const identity = { api_key_id: key.id, connection_id: connection.id, detail_state: "none" };
  assert.deepEqual(logs, [
    { path: "/v1/images/edits", ...identity },
    { path: "/v1/images/edits", ...identity },
    { path: "/v1/images/generations", ...identity },
  ]);
});

test("Codex image routes preserve each successful slot in a partially failed batch (#22696)", async () => {
  for (const edit of [false, true]) {
    for (const failedIndex of [0, 1, 2]) {
      await resetStorage();
      for (const priority of [1, 2]) {
        await providersDb.createProviderConnection({
          provider: "codex",
          authType: "apikey",
          name: `partial-image-${priority}`,
          apiKey: `partial-image-${priority}`,
          priority,
          isActive: true,
          testStatus: "active",
          providerSpecificData: {},
        });
      }
      const calls: Captured[] = [];
      captureFetch(calls, () => {
        const index = calls.length - 1;
        if (index === failedIndex) {
          if (failedIndex === 0) return imageQuotaError({ resets_in_seconds: 600 });
          if (failedIndex === 1) return Response.json({ error: "Unauthorized" }, { status: 401 });
          throw new Error("socket reset after submission");
        }
        return imagesResponse(Buffer.from(`image-${index}`).toString("base64"), 100 + index);
      });
      const payload = { model: "codex/gpt-image-2", prompt: "kitten", n: 3 };
      const form = new FormData();
      for (const [key, value] of Object.entries(payload)) form.set(key, String(value));
      const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3]);
      form.set("image", new File([png], "reference.png", { type: "image/png" }));
      const apiKey = await apiKeysDb.createApiKey("partial-image-route", "image-test");
      const route = edit ? imageEditRoute : imageRoute;
      const response = await route.POST(
        new Request(`http://localhost/api/v1/images/${edit ? "edits" : "generations"}`, {
          method: "POST",
          headers: {
            authorization: `Bearer ${apiKey.key}`,
            ...(!edit ? { "content-type": "application/json" } : {}),
          },
          body: edit ? form : JSON.stringify(payload),
        })
      );
      const result = await response.json();
      const slots = [0, 1, 2].filter((index) => index !== failedIndex);
      assert.equal(response.status, 200);
      assert.equal(calls.length, 3, "never replay the entire batch");
      assert.ok(
        calls.every((call) => call.url === `${IMAGES_BASE}/${edit ? "edits" : "generations"}`)
      );
      assert.deepEqual(
        result.data,
        slots.map((index) => ({ b64_json: Buffer.from(`image-${index}`).toString("base64") }))
      );
      assert.equal(
        result.usage.output_tokens,
        slots.reduce((sum, index) => sum + 100 + index, 0)
      );
      assert.equal(result.partial_completion.requested_count, 3);
      assert.deepEqual(result.partial_completion.successful_slots, slots);
      assert.equal(result.partial_completion.failures.length, 1);
      assert.equal(result.partial_completion.failures[0].index, failedIndex);
      assert.equal(result.partial_completion.failures[0].status, [429, 401, 502][failedIndex]);
      assert.equal(result.partial_completion.failures[0].submission_ambiguous, failedIndex === 2);
    }
  }
});

test("Codex all-failed batch does not replay an ambiguous submission after a 401 (#22696)", async () => {
  for (const priority of [1, 2]) {
    await providersDb.createProviderConnection({
      provider: "codex",
      authType: "apikey",
      name: `ambiguous-image-${priority}`,
      apiKey: `ambiguous-image-${priority}`,
      priority,
      isActive: true,
      testStatus: "active",
      providerSpecificData: {},
    });
  }
  const calls: Captured[] = [];
  captureFetch(calls, () => {
    if (calls.length === 1) return Response.json({ error: "Unauthorized" }, { status: 401 });
    throw new Error("socket reset after submission");
  });
  const apiKey = await apiKeysDb.createApiKey("ambiguous-image-route", "image-test");
  const response = await imageRoute.POST(
    new Request("http://localhost/api/v1/images/generations", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${apiKey.key}` },
      body: JSON.stringify({ model: "codex/gpt-image-2", prompt: "kitten", n: 2 }),
    })
  );
  assert.equal(response.status, 502);
  assert.equal(calls.length, 2);
});

test("Codex image fan-out reports HTTP 500 failures without discarding successful images (#22696)", async () => {
  const calls: Captured[] = [];
  captureFetch(calls, () =>
    calls.length === 2
      ? Response.json({ error: "upstream failed" }, { status: 500 })
      : imagesResponse("aW1hZ2U=")
  );
  const result = await handleImageGeneration({
    body: { model: "codex/gpt-image-2", prompt: "kitten", n: 3 },
    credentials: { accessToken: "codex-token" },
    log: null,
  });
  assert.equal(result.success, true);
  assert.equal(calls.length, 3);
  assert.deepEqual(result.data.data, [{ b64_json: "aW1hZ2U=" }, { b64_json: "aW1hZ2U=" }]);
  assert.deepEqual((result.data as Record<string, unknown>).partial_completion, {
    requested_count: 3,
    successful_slots: [0, 2],
    failures: [{ index: 1, status: 500, submission_ambiguous: true }],
  });
});

test("Codex image fan-out retains quota rejection evidence after an earlier reset expires", async (t) => {
  let now = Date.now();
  t.mock.method(Date, "now", () => now);
  const calls: Captured[] = [];
  globalThis.fetch = async (url, options: RequestInit = {}) => {
    calls.push({
      url: String(url),
      headers: options.headers as Record<string, string>,
      body: JSON.parse(String(options.body || "{}")),
    });
    if (calls.length === 1) return imageQuotaError({ resets_in_seconds: 10 });
    await new Promise<void>((resolve) => setImmediate(resolve));
    now += 20_000;
    return imageQuotaError({ resets_in_seconds: 60 });
  };
  const result = await handleImageGeneration({
    body: { model: "codex/gpt-image-2", prompt: "kitten", n: 2 },
    credentials: { accessToken: "codex-token", connectionId: "codex-batch" },
    log: null,
  });
  assert.equal(result.status, 429);
  assert.equal(result.retryable, true);
  assert.equal(calls.length, 2);
});

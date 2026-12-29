import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-codex-stateless-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET ||= "codex-stateless-test-key-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const { closeCallLogSaves, getCallLogs, waitForCallLogSaves } =
  await import("../../src/lib/usage/callLogs.ts");
const { POST: genPOST } = await import("../../src/app/api/v1/images/generations/route.ts");
const { POST: editPOST } = await import("../../src/app/api/v1/images/edits/route.ts");
const { clearAllModelLockouts, getModelLockoutInfo } =
  await import("../../open-sse/services/accountFallback.ts");

const TRANSPORT_PATH = path.resolve(
  process.cwd(),
  "open-sse/handlers/imageGeneration/providers/codexImagesTransport.ts"
);
const IMAGES_GEN_URL = "https://chatgpt.com/backend-api/codex/images/generations";
const IMAGES_EDIT_URL = "https://chatgpt.com/backend-api/codex/images/edits";
const CODEX_MODEL = "codex/gpt-image-2.5-flare";
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 9, 8, 7]);
const JPEG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]);

function imagesOkResponse(b64 = "aW1n", outputTokens = 120) {
  return Response.json({
    created: 1791000000,
    data: [{ b64_json: b64 }],
    output_format: "png",
    usage: {
      input_tokens: 15,
      input_tokens_details: { image_tokens: 0, text_tokens: 15 },
      output_tokens: outputTokens,
      output_tokens_details: { image_tokens: outputTokens, text_tokens: 0 },
      total_tokens: 15 + outputTokens,
    },
  });
}

function seedCodexConnection(overrides: Record<string, unknown> = {}) {
  return providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "codex-stateless-conn",
    accessToken: "codex-oauth-token",
    expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
    isActive: true,
    testStatus: "active",
    providerSpecificData: {
      workspaceId: "ws-stateless-1",
      chatgptPlanType: "plus",
    },
    ...overrides,
  });
}

test.afterEach(async () => {
  clearAllModelLockouts();
  await waitForCallLogSaves();
});

test.after(async () => {
  clearAllModelLockouts();
  apiKeysDb.resetApiKeyState();
  await closeCallLogSaves();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("codexImagesTransport executes in a clean child process without initializing SQLite or DB modules", () => {
  const uncreatedDataDir = path.join(
    os.tmpdir(),
    `omniroute-codex-nodb-${Date.now()}-${Math.random().toString(16).slice(2)}`
  );
  const transportUrl = pathToFileURL(TRANSPORT_PATH).href;

  const childScript = `
    import assert from "node:assert/strict";
    import fs from "node:fs";
    import { createRequire } from "node:module";
    const mod = await import(${JSON.stringify(transportUrl)});
    const req = createRequire(import.meta.url);
    const loaded = Object.keys(req.cache);
    assert.equal(loaded.some((p) => p.includes("better-sqlite3")), false, "must not load better-sqlite3");
    assert.equal(loaded.some((p) => p.includes("accountFallback")), false, "must not load accountFallback");
    assert.equal(fs.existsSync(${JSON.stringify(uncreatedDataDir)}), false, "must not create DATA_DIR");

    // 1. Validation check (n > 10)
    const tooMany = await mod.executeCodexImagesTransport({
      provider: "codex",
      model: "gpt-image-1.5",
      baseUrl: "https://chatgpt.com/backend-api/codex/responses",
      body: { prompt: "x", n: 11 },
      token: "tok",
      requestedCount: 11,
      referenceImages: [],
      fetchFn: async () => { throw new Error("should not fetch"); },
    });
    assert.equal(tooMany.ok, false);
    assert.equal(tooMany.status, 400);

    // 2. Generation fanout (n = 2) with usage aggregation + unique turn IDs
    const seen = [];
    const genRes = await mod.executeCodexImagesTransport({
      provider: "codex",
      model: "gpt-image-1.5",
      baseUrl: "https://chatgpt.com/backend-api/codex/responses",
      body: { prompt: "mountain sunrise", size: "1024x1024", output_format: "png", quality: "standard" },
      token: "tok-gen",
      workspaceId: "ws-1",
      requestedCount: 2,
      referenceImages: [],
      mapQuality: (q) => (q === "standard" ? "medium" : q),
      fetchFn: async (url, init = {}) => {
        seen.push({ url: String(url), headers: init.headers, body: JSON.parse(String(init.body || "{}")) });
        return new Response(JSON.stringify({
          created: 1791000001,
          data: [{ b64_json: "aW1n" + seen.length }],
          output_format: "png",
          usage: { input_tokens: 10, output_tokens: 100, total_tokens: 110 },
        }), { status: 200 });
      },
    });
    assert.equal(genRes.ok, true);
    assert.equal(seen.length, 2);
    assert.equal(seen[0].url, "https://chatgpt.com/backend-api/codex/images/generations");
    assert.equal(seen[0].body.quality, "medium");
    assert.notEqual(seen[0].headers["x-codex-image-turn-id"], seen[1].headers["x-codex-image-turn-id"]);
    assert.deepEqual(genRes.usage, { input_tokens: 20, output_tokens: 200, total_tokens: 220 });

    // 3. Edit with multiple reference images and scrubbed log body
    const editRes = await mod.executeCodexImagesTransport({
      provider: "codex",
      model: "gpt-image-1.5",
      baseUrl: "https://chatgpt.com/backend-api/codex/responses",
      body: { prompt: "blend" },
      token: "tok-edit",
      requestedCount: 1,
      referenceImages: [
        { bytes: Buffer.from([1, 2, 3]), mime: "image/png" },
        { bytes: Buffer.from([4, 5]), mime: "image/jpeg" },
      ],
      fetchFn: async (url, init = {}) => {
        const parsed = JSON.parse(String(init.body || "{}"));
        assert.equal(String(url), "https://chatgpt.com/backend-api/codex/images/edits");
        assert.equal(parsed.images.length, 2);
        return new Response(JSON.stringify({ created: 1, data: [{ b64_json: "ZWRpdA==" }] }), { status: 200 });
      },
    });
    assert.equal(editRes.ok, true);
    assert.equal("images" in editRes.requestBodyForLog, false);
    assert.equal("prompt" in editRes.requestBodyForLog, false);
    assert.deepEqual(editRes.requestBodyForLog.reference_images, [
      { mime: "image/png", bytes: 3 },
      { mime: "image/jpeg", bytes: 2 },
    ]);

    // 4. 429 quota reset parsing without DB writes
    const err429 = await mod.executeCodexImagesTransport({
      provider: "codex",
      model: "gpt-image-1.5",
      baseUrl: "https://chatgpt.com/backend-api/codex/responses",
      body: { prompt: "quota" },
      token: "tok-q",
      requestedCount: 1,
      referenceImages: [],
      fetchFn: async () => new Response(JSON.stringify({
        error: { type: "usage_limit_reached", message: "exhausted", resets_in_seconds: 120 },
      }), { status: 429 }),
    });
    assert.equal(err429.ok, false);
    assert.equal(err429.status, 429);
    assert.ok((err429.outcomes[0].quotaResetAtMs ?? 0) > Date.now() + 60_000);

    // 5. Signal abort propagation
    const ac = new AbortController();
    ac.abort(new Error("aborted-by-caller"));
    const aborted = await mod.executeCodexImagesTransport({
      provider: "codex",
      model: "gpt-image-1.5",
      baseUrl: "https://chatgpt.com/backend-api/codex/responses",
      body: { prompt: "cancel" },
      token: "tok-c",
      requestedCount: 1,
      referenceImages: [],
      signal: ac.signal,
      fetchFn: async (_u, init = {}) => {
        if (init.signal?.aborted) throw init.signal.reason;
        return new Response("{}", { status: 200 });
      },
    });
    assert.equal(aborted.ok, false);
    assert.equal(aborted.status, 502);
    assert.equal(fs.existsSync(${JSON.stringify(uncreatedDataDir)}), false, "still no DATA_DIR after execution");
    console.log("DB_FREE_PROOF_OK");
  `;

  try {
    const out = execFileSync(
      process.execPath,
      ["--import", "tsx/esm", "--input-type=module", "-e", childScript],
      {
        cwd: process.cwd(),
        env: { ...process.env, DATA_DIR: uncreatedDataDir },
        encoding: "utf8",
      }
    );
    assert.match(out, /DB_FREE_PROOF_OK/);
    assert.equal(fs.existsSync(uncreatedDataDir), false);
  } finally {
    fs.rmSync(uncreatedDataDir, { recursive: true, force: true });
  }
});

test("Coordinator preserves route generation, edits, usage logging, and model lockout cooldowns", async (t) => {
  const conn = await seedCodexConnection();
  await combosDb.createCombo({
    name: "codex-stateless-combo",
    strategy: "priority",
    models: [CODEX_MODEL],
  });

  const capturedUrls: string[] = [];
  let mode: "ok" | "partial-429" = "ok";
  let callIndex = 0;

  t.mock.method(globalThis, "fetch", async (url: URL | string) => {
    capturedUrls.push(String(url));
    callIndex += 1;
    if (mode === "partial-429" && callIndex === 2) {
      return Response.json(
        { error: { type: "usage_limit_reached", message: "limit", resets_in_seconds: 90 } },
        { status: 429 }
      );
    }
    return imagesOkResponse(`aW1n${callIndex}`, 100);
  });

  const genRes = await genPOST(
    new Request("http://localhost/api/v1/images/generations", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: "codex-stateless-combo", prompt: "neon owl", n: 2 }),
    })
  );
  assert.equal(genRes.status, 200);
  const genJson = (await genRes.json()) as {
    data?: unknown[];
    usage?: { output_tokens?: number; total_tokens?: number };
  };
  assert.equal(genJson.data?.length, 2);
  assert.equal(genJson.usage?.output_tokens, 200);
  assert.equal(genJson.usage?.total_tokens, 230);

  const editRes = await editPOST(
    new Request("http://localhost/api/v1/images/edits", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model: CODEX_MODEL,
        prompt: "merge refs",
        image: [
          `data:image/png;base64,${PNG.toString("base64")}`,
          `data:image/jpeg;base64,${JPEG.toString("base64")}`,
        ],
      }),
    })
  );
  assert.equal(editRes.status, 200);
  assert.deepEqual(capturedUrls, [IMAGES_GEN_URL, IMAGES_GEN_URL, IMAGES_EDIT_URL]);

  await waitForCallLogSaves(2000);
  const logs = await getCallLogs({ provider: "codex", limit: 10 });
  assert.ok(logs.length >= 2, "call logs persisted by coordinator");

  // Partial fanout 429 locks model cooldown without retrying paid work
  mode = "partial-429";
  callIndex = 0;
  const partialRes = await genPOST(
    new Request("http://localhost/api/v1/images/generations", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: CODEX_MODEL, prompt: "partial", n: 2 }),
    })
  );
  assert.equal(partialRes.status, 200);
  const partial = await partialRes.json();
  assert.equal(partial.data.length, 1);
  assert.equal(partial.partial_completion.requested_count, 2);
  assert.equal(partial.partial_completion.failures[0].status, 429);
  assert.equal(callIndex, 2, "partial failure does not trigger an extra retry");
  const lockout = getModelLockoutInfo("codex", conn.id, "gpt-image-2.5-flare");
  assert.ok(lockout && lockout.remainingMs > 0, "coordinator recorded model lockout cooldown");
});

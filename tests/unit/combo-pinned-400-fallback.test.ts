/**
 * Pinned context-cache model must fall through to remaining combo targets on
 * failover-eligible HTTP 400 errors (context overflow, oMLX prefill memory
 * guard `prefill_memory_exceeded`, token limit exceeded, per-model parameter
 * validation, model-access denials), while returning genuinely client/body-
 * specific 400 errors immediately with an unread response body.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-pin-400-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "combo-pin-400-test-secret";

const { handleComboChat, isContextOverflow400 } = await import("../../open-sse/services/combo.ts");
const { tryPinnedModelDispatch } = await import("../../open-sse/services/combo/dispatchPrelude.ts");
const { clearSessions } = await import("../../open-sse/services/sessionManager.ts");
const { scopeHandoffSessionId } =
  await import("../../open-sse/services/combo/handoffSessionScope.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const handoffDb = await import("../../src/lib/db/contextHandoffs.ts");
const core = await import("../../src/lib/db/core.ts");

function createLog() {
  const entries: Array<{ level: string; tag: unknown; msg: unknown }> = [];
  return {
    info: (tag: unknown, msg: unknown) => entries.push({ level: "info", tag, msg }),
    warn: (tag: unknown, msg: unknown) => entries.push({ level: "warn", tag, msg }),
    error: (tag: unknown, msg: unknown) => entries.push({ level: "error", tag, msg }),
    debug: (tag: unknown, msg: unknown) => entries.push({ level: "debug", tag, msg }),
    entries,
  };
}

function okResponse(content = "fallback ok") {
  return new Response(JSON.stringify({ choices: [{ message: { role: "assistant", content } }] }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

function jsonErrorResponse(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function seedSessionPin(sessionId: string, comboName: string, modelStr: string, provider: string) {
  const scoped = scopeHandoffSessionId(sessionId, undefined);
  assert.ok(scoped);
  handoffDb.recordSessionModelUsage(scoped, comboName, modelStr, provider);
}

function readSessionPin(sessionId: string, comboName: string): string | null {
  const scoped = scopeHandoffSessionId(sessionId, undefined);
  return scoped ? handoffDb.getLastSessionModel(scoped, comboName) : null;
}

function seedActiveConnection(id: string, provider: string) {
  const db = core.getDbInstance();
  db.prepare(
    `INSERT OR REPLACE INTO provider_connections
      (id, provider, auth_type, name, is_active, test_status, created_at, updated_at)
     VALUES (?, ?, 'api_key', ?, 1, 'active', datetime('now'), datetime('now'))`
  ).run(id, provider, id);
  invalidateDbCache();
}

async function cleanupTestDataDir() {
  let lastError: unknown;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      core.resetDbInstance();
      fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
      return;
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
  }
  if (lastError) throw lastError;
}

test.beforeEach(async () => {
  clearSessions();
  invalidateDbCache();
  await cleanupTestDataDir();
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(async () => {
  clearSessions();
  if (ORIGINAL_DATA_DIR === undefined) {
    delete process.env.DATA_DIR;
  } else {
    process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  }
  await cleanupTestDataDir();
});

test("isContextOverflow400 recognizes oMLX prefill memory guard wording", () => {
  assert.equal(
    isContextOverflow400("Prompt rejected by oMLX prefill memory guard (estimated 48GB > 32GB)"),
    true
  );
  assert.equal(isContextOverflow400("prefill_memory_exceeded"), true);
  assert.equal(isContextOverflow400("Invalid JSON: unexpected token at position 12"), false);
});

test("tryPinnedModelDispatch falls through on failover-eligible 400s and keeps non-fallbackable 400s unread", async () => {
  const pinnedModel = "local-mlx/qwen-35b";
  seedActiveConnection("conn-local-mlx", "local-mlx");

  const combo = {
    name: "pin-400-prelude",
    strategy: "priority",
    context_cache_protection: true,
    models: [pinnedModel, "cloud-fallback/deepseek-v3"],
    config: { maxRetries: 0 },
  };

  for (const errorBody of [
    {
      error: {
        message: "oMLX prefill memory guard rejected prompt",
        omlx_code: "prefill_memory_exceeded",
        type: "context_overflow",
      },
    },
    {
      error: { message: "Request cannot be served on this device" },
      omlx_code: "prefill_memory_exceeded",
    },
    {
      detail: { message: "Prompt too large for local device", error_type: "context_overflow" },
    },
    {
      error: {
        message:
          "Invalid request: Your request exceeded model token limit: 262144 (requested: 308458)",
      },
    },
    {
      error: { message: "The max_tokens parameter is illegal: allowed [1, 131072]" },
    },
    {
      error: { message: "requested model is not supported" },
    },
  ]) {
    const res = await tryPinnedModelDispatch({
      body: { model: pinnedModel, messages: [{ role: "user", content: "hi" }] },
      combo,
      pinnedModel,
      allCombos: [combo],
      config: { maxRetries: 0 } as never,
      clientRequestedStream: false,
      handleSingleModelWithTimeout: async () => jsonErrorResponse(400, errorBody),
      log: createLog(),
    });
    assert.equal(
      res,
      null,
      `failover-eligible 400 must fall through for ${JSON.stringify(errorBody)}`
    );
  }

  for (const errorBody of [
    { detail: "Invalid message format: the request body is malformed." },
    { error: { message: "Invalid JSON: unexpected token at position 12" } },
    { error: { message: "Invalid API key for model qwen-35b" } },
  ]) {
    const raw = jsonErrorResponse(400, errorBody);
    const res = await tryPinnedModelDispatch({
      body: { model: pinnedModel, messages: [{ role: "user", content: "hi" }] },
      combo,
      pinnedModel,
      allCombos: [combo],
      config: { maxRetries: 0 } as never,
      clientRequestedStream: false,
      handleSingleModelWithTimeout: async () => raw,
      log: createLog(),
    });
    assert.equal(res, raw, `non-fallbackable 400 must return as-is: ${JSON.stringify(errorBody)}`);
    assert.equal(raw.bodyUsed, false, "returned 400 response body must stay unread");
    assert.deepEqual(await raw.json(), errorBody);
  }
});

test("pinned oMLX prefill_memory_exceeded 400 drops pin, skips failed target, and falls back in nested combo", async () => {
  const sessionId = "sess-pinned-400-nested";
  const pinnedModel = "local-mlx/qwen-35b";
  const fallbackModel = "cloud-fallback/deepseek-v3";
  const blockedPrimaryModel = "primary-tier/gpt-5";

  seedActiveConnection("conn-local-mlx-nested", "local-mlx");
  seedActiveConnection("conn-cloud-nested", "cloud-fallback");
  seedSessionPin(sessionId, "combo/fast", pinnedModel, "local-mlx");

  const comboFast = {
    name: "combo/fast",
    strategy: "priority",
    context_cache_protection: true,
    models: ["tier/primary", "tier/local", "tier/cloud"],
    config: { maxRetries: 0 },
  };
  const allCombos = [
    comboFast,
    { name: "tier/primary", strategy: "priority", models: [blockedPrimaryModel] },
    { name: "tier/local", strategy: "priority", models: [pinnedModel] },
    { name: "tier/cloud", strategy: "priority", models: [fallbackModel] },
  ];

  const calls: Array<{ modelStr: string; bodyModel: unknown; modelPinned?: boolean }> = [];
  const result = await handleComboChat({
    body: {
      model: "combo/fast",
      messages: [{ role: "user", content: "Large prompt exceeding local prefill memory..." }],
    },
    combo: comboFast,
    allCombos,
    isModelAvailable: async (modelStr) => modelStr !== blockedPrimaryModel,
    handleSingleModel: async (reqBody, modelStr, target) => {
      calls.push({
        modelStr,
        bodyModel: reqBody.model,
        modelPinned: target && "modelPinned" in target ? target.modelPinned : undefined,
      });
      if (modelStr === pinnedModel) {
        return jsonErrorResponse(400, {
          error: {
            message: "Prompt rejected by oMLX prefill memory guard",
            omlx_code: "prefill_memory_exceeded",
          },
          error_type: "context_overflow",
        });
      }
      return okResponse("served by cloud fallback");
    },
    log: createLog(),
    settings: null,
    relayOptions: { sessionId },
  });

  assert.equal(result.status, 200, "combo must fall back to tier/cloud and return 200");
  const payload = (await result.json()) as { choices: Array<{ message: { content: string } }> };
  assert.equal(payload.choices[0].message.content, "served by cloud fallback");

  assert.deepEqual(
    calls.map((c) => c.modelStr),
    [pinnedModel, fallbackModel],
    "failed pinned target must be skipped on fallthrough"
  );
  assert.equal(calls[0].modelPinned, true);
  assert.equal(calls[0].bodyModel, pinnedModel);
  assert.equal(
    calls[1].bodyModel,
    "combo/fast",
    "fallback target must receive restored body.model instead of the dropped pin"
  );
  assert.equal(
    readSessionPin(sessionId, "combo/fast"),
    fallbackModel,
    "session pin should update to the succeeding fallback model"
  );
});

test("pinned context_overflow 400 falls back cleanly in nested execute mode without retrying pinned model", async () => {
  const sessionId = "sess-pinned-400-exec";
  const pinnedModel = "local-mlx/qwen-35b";
  const fallbackModel = "cloud-fallback/deepseek-v3";

  seedActiveConnection("conn-local-mlx-exec", "local-mlx");
  seedActiveConnection("conn-cloud-exec", "cloud-fallback");
  seedSessionPin(sessionId, "combo/fast-exec", pinnedModel, "local-mlx");

  const comboFast = {
    name: "combo/fast-exec",
    strategy: "priority",
    context_cache_protection: true,
    models: [
      { kind: "combo-ref", comboName: "tier/local-exec" },
      { kind: "combo-ref", comboName: "tier/cloud-exec" },
    ],
    config: { maxRetries: 0, nestedComboMode: "execute" },
  };
  const allCombos = [
    comboFast,
    { name: "tier/local-exec", strategy: "priority", models: [pinnedModel] },
    { name: "tier/cloud-exec", strategy: "priority", models: [fallbackModel] },
  ];

  const calls: string[] = [];
  const result = await handleComboChat({
    body: {
      model: "combo/fast-exec",
      messages: [{ role: "user", content: "Long prompt" }],
    },
    combo: comboFast,
    allCombos,
    isModelAvailable: async () => true,
    handleSingleModel: async (_reqBody, modelStr) => {
      calls.push(modelStr);
      if (modelStr === pinnedModel) {
        return jsonErrorResponse(400, {
          error: { message: "Request rejected", omlx_code: "prefill_memory_exceeded" },
        });
      }
      return okResponse("served in execute mode");
    },
    log: createLog(),
    settings: null,
    relayOptions: { sessionId },
  });

  assert.equal(result.status, 200);
  assert.deepEqual(calls, [pinnedModel, fallbackModel]);
});

test("pinned context-overflow 400 falls back in round-robin combo without retrying pinned target", async () => {
  const sessionId = "sess-pinned-400-rr";
  const pinnedModel = "local-mlx/qwen-35b";
  const fallbackModel = "cloud-fallback/deepseek-v3";

  seedActiveConnection("conn-local-mlx-rr", "local-mlx");
  seedActiveConnection("conn-cloud-rr", "cloud-fallback");
  seedSessionPin(sessionId, "rr-fast", pinnedModel, "local-mlx");

  const calls: string[] = [];
  const result = await handleComboChat({
    body: {
      model: "rr-fast",
      messages: [{ role: "user", content: "Long prompt for round-robin" }],
    },
    combo: {
      name: "rr-fast",
      strategy: "round-robin",
      context_cache_protection: true,
      models: [pinnedModel, fallbackModel],
      config: { maxRetries: 0 },
    },
    allCombos: null,
    isModelAvailable: async () => true,
    handleSingleModel: async (_reqBody, modelStr) => {
      calls.push(modelStr);
      if (modelStr === pinnedModel) {
        return jsonErrorResponse(400, {
          error: { message: "This model's maximum context length is 32768 tokens" },
        });
      }
      return okResponse("rr fallback ok");
    },
    log: createLog(),
    settings: null,
    relayOptions: { sessionId },
  });

  assert.equal(result.status, 200);
  assert.deepEqual(calls, [pinnedModel, fallbackModel]);
});

test("pinned overflow 400 preserves the original 400 response when no other target is available", async () => {
  const sessionId = "sess-pinned-400-only";
  const pinnedModel = "local-mlx/qwen-35b";
  const unavailableModel = "cloud-fallback/deepseek-v3";

  seedActiveConnection("conn-local-mlx-only", "local-mlx");
  seedSessionPin(sessionId, "combo-only-available", pinnedModel, "local-mlx");

  const calls: string[] = [];
  const result = await handleComboChat({
    body: {
      model: "combo-only-available",
      messages: [{ role: "user", content: "Prompt too big for local-mlx" }],
    },
    combo: {
      name: "combo-only-available",
      strategy: "priority",
      context_cache_protection: true,
      models: [pinnedModel, unavailableModel],
      config: { maxRetries: 0 },
    },
    allCombos: null,
    isModelAvailable: async (modelStr) => modelStr !== unavailableModel,
    handleSingleModel: async (_reqBody, modelStr) => {
      calls.push(modelStr);
      return jsonErrorResponse(400, {
        error: {
          message: "oMLX prefill memory guard triggered",
          omlx_code: "prefill_memory_exceeded",
        },
      });
    },
    log: createLog(),
    settings: null,
    relayOptions: { sessionId },
  });

  assert.equal(result.status, 400, "must preserve the real 400 instead of returning 503/404");
  const body = (await result.json()) as { error: { omlx_code: string } };
  assert.equal(body.error.omlx_code, "prefill_memory_exceeded");
  assert.deepEqual(calls, [pinnedModel], "must not retry the failed pinned model");
});

test("pinned non-fallbackable 400 returns 400 directly without trying fallback targets", async () => {
  const sessionId = "sess-pinned-400-nonfallback";
  const pinnedModel = "local-mlx/qwen-35b";
  const fallbackModel = "cloud-fallback/deepseek-v3";

  seedActiveConnection("conn-local-mlx-nf", "local-mlx");
  seedActiveConnection("conn-cloud-nf", "cloud-fallback");
  seedSessionPin(sessionId, "combo-nf", pinnedModel, "local-mlx");

  for (const errorBody of [
    { detail: "Invalid message format: the request body is malformed." },
    { error: { message: "Invalid JSON: unexpected token at position 12" } },
    { error: { message: "Bad request: missing required field 'messages'" } },
  ]) {
    const calls: string[] = [];
    const result = await handleComboChat({
      body: {
        model: "combo-nf",
        messages: [{ role: "user", content: "bad payload" }],
      },
      combo: {
        name: "combo-nf",
        strategy: "priority",
        context_cache_protection: true,
        models: [pinnedModel, fallbackModel],
        config: { maxRetries: 0 },
      },
      allCombos: null,
      isModelAvailable: async () => true,
      handleSingleModel: async (_reqBody, modelStr) => {
        calls.push(modelStr);
        if (modelStr === pinnedModel) {
          return jsonErrorResponse(400, errorBody);
        }
        return okResponse("should not be reached");
      },
      log: createLog(),
      settings: null,
      relayOptions: { sessionId },
    });

    assert.equal(result.status, 400, "non-fallbackable 400 must return immediately");
    assert.deepEqual(
      calls,
      [pinnedModel],
      `fallback target must not be called for ${JSON.stringify(errorBody)}`
    );
    const parsed = await result.json();
    assert.deepEqual(parsed, errorBody, "returned 400 body must remain intact and readable");
  }
});

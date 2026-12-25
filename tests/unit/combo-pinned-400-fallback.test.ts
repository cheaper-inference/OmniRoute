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
const { scopeHandoffSessionId } =
  await import("../../open-sse/services/combo/handoffSessionScope.ts");
const { clearSessions } = await import("../../open-sse/services/sessionManager.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const handoffDb = await import("../../src/lib/db/contextHandoffs.ts");
const core = await import("../../src/lib/db/core.ts");

const noop = () => {};
const log = { info: noop, warn: noop, error: noop, debug: noop };
const PINNED = "local-mlx/qwen-35b";
const FALLBACK = "cloud-fallback/deepseek-v3";

const okJson = (content = "ok") =>
  Response.json({ choices: [{ message: { role: "assistant", content } }] });
const errJson = (status: number, body: Record<string, unknown>) => Response.json(body, { status });

function seedPin(
  sessionId: string,
  comboName: string,
  providers = ["local-mlx", "cloud-fallback"]
) {
  const db = core.getDbInstance();
  for (const p of providers) {
    db.prepare(
      `INSERT OR REPLACE INTO provider_connections
        (id, provider, auth_type, name, is_active, test_status, created_at, updated_at)
       VALUES (?, ?, 'api_key', ?, 1, 'active', datetime('now'), datetime('now'))`
    ).run(`conn-${p}`, p, `conn-${p}`);
  }
  invalidateDbCache();
  handoffDb.recordSessionModelUsage(
    scopeHandoffSessionId(sessionId, undefined)!,
    comboName,
    PINNED,
    "local-mlx"
  );
}

test.beforeEach(() => {
  clearSessions();
  invalidateDbCache();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  clearSessions();
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

test("isContextOverflow400 recognizes oMLX prefill memory guard wording", () => {
  assert.equal(isContextOverflow400("Prompt rejected by oMLX prefill memory guard"), true);
  assert.equal(isContextOverflow400("prefill_memory_exceeded"), true);
  assert.equal(isContextOverflow400("Invalid JSON: unexpected token"), false);
});

test("tryPinnedModelDispatch falls through on failover-eligible 400s and keeps non-fallbackable 400s unread", async () => {
  seedPin("s-prelude", "pin-400");
  const combo = {
    name: "pin-400",
    strategy: "priority",
    context_cache_protection: true,
    models: [PINNED, FALLBACK],
    config: { maxRetries: 0 },
  };
  const dispatch = (res: Response) =>
    tryPinnedModelDispatch({
      body: { model: PINNED, messages: [{ role: "user", content: "hi" }] },
      combo,
      pinnedModel: PINNED,
      allCombos: [combo],
      config: { maxRetries: 0 } as never,
      clientRequestedStream: false,
      handleSingleModelWithTimeout: async () => res,
      log,
    });

  for (const body of [
    { error: { message: "oMLX prefill memory guard", omlx_code: "prefill_memory_exceeded" } },
    { error: { message: "Device busy" }, omlx_code: "prefill_memory_exceeded" },
    { detail: { message: "Too large", error_type: "context_overflow" } },
    { error: { message: "Invalid request: Your request exceeded model token limit: 262144" } },
    { error: { message: "The max_tokens parameter is illegal: allowed [1, 131072]" } },
    { error: { message: "requested model is not supported" } },
  ]) {
    assert.equal(await dispatch(errJson(400, body)), null, JSON.stringify(body));
  }

  for (const body of [
    { detail: "Invalid message format: the request body is malformed." },
    { error: { message: "Invalid JSON: unexpected token" } },
    { error: { message: "Invalid API key for model qwen-35b" } },
  ]) {
    const raw = errJson(400, body);
    assert.equal(await dispatch(raw), raw, JSON.stringify(body));
    assert.equal(raw.bodyUsed, false);
    assert.deepEqual(await raw.json(), body);
  }
});

test("pinned oMLX prefill_memory_exceeded 400 drops pin, skips failed target, and falls back in nested combo", async () => {
  seedPin("s-nested", "combo/fast");
  const blocked = "primary-tier/gpt-5";
  const combo = {
    name: "combo/fast",
    strategy: "priority",
    context_cache_protection: true,
    models: ["tier/primary", "tier/local", "tier/cloud"],
    config: { maxRetries: 0 },
  };
  const calls: Array<{ modelStr: string; bodyModel: unknown; modelPinned?: boolean }> = [];
  const res = await handleComboChat({
    body: { model: "combo/fast", messages: [{ role: "user", content: "large prompt" }] },
    combo,
    allCombos: [
      combo,
      { name: "tier/primary", strategy: "priority", models: [blocked] },
      { name: "tier/local", strategy: "priority", models: [PINNED] },
      { name: "tier/cloud", strategy: "priority", models: [FALLBACK] },
    ],
    isModelAvailable: async (m) => m !== blocked,
    handleSingleModel: async (reqBody, modelStr, target) => {
      calls.push({
        modelStr,
        bodyModel: reqBody.model,
        modelPinned: target && "modelPinned" in target ? target.modelPinned : undefined,
      });
      return modelStr === PINNED
        ? errJson(400, {
            error: { message: "oMLX prefill memory guard", omlx_code: "prefill_memory_exceeded" },
            error_type: "context_overflow",
          })
        : okJson("cloud ok");
    },
    log,
    settings: null,
    relayOptions: { sessionId: "s-nested" },
  });

  assert.equal(res.status, 200);
  assert.deepEqual(
    calls.map((c) => c.modelStr),
    [PINNED, FALLBACK]
  );
  assert.equal(calls[0].modelPinned, true);
  assert.equal(calls[1].bodyModel, "combo/fast");
  assert.equal(
    handoffDb.getLastSessionModel(scopeHandoffSessionId("s-nested", undefined)!, "combo/fast"),
    FALLBACK
  );
});

test("pinned overflow 400 falls back without retrying pinned target in execute mode and round-robin", async () => {
  for (const mode of ["execute", "round-robin"] as const) {
    const sid = `s-${mode}`;
    const name = `combo-${mode}`;
    seedPin(sid, name);
    const combo =
      mode === "execute"
        ? {
            name,
            strategy: "priority",
            context_cache_protection: true,
            models: [
              { kind: "combo-ref", comboName: `${name}-local` },
              { kind: "combo-ref", comboName: `${name}-cloud` },
            ],
            config: { maxRetries: 0, nestedComboMode: "execute" },
          }
        : {
            name,
            strategy: "round-robin",
            context_cache_protection: true,
            models: [PINNED, FALLBACK],
            config: { maxRetries: 0 },
          };
    const calls: string[] = [];
    const res = await handleComboChat({
      body: { model: name, messages: [{ role: "user", content: "long prompt" }] },
      combo,
      allCombos:
        mode === "execute"
          ? [
              combo,
              { name: `${name}-local`, strategy: "priority", models: [PINNED] },
              { name: `${name}-cloud`, strategy: "priority", models: [FALLBACK] },
            ]
          : null,
      isModelAvailable: async () => true,
      handleSingleModel: async (_body, modelStr) => {
        calls.push(modelStr);
        return modelStr === PINNED
          ? errJson(400, { error: { message: "maximum context length is 32768 tokens" } })
          : okJson(`${mode} ok`);
      },
      log,
      settings: null,
      relayOptions: { sessionId: sid },
    });
    assert.equal(res.status, 200, mode);
    assert.deepEqual(calls, [PINNED, FALLBACK], mode);
  }
});

test("pinned overflow 400 returns original 400 when no other target is available, and non-fallbackable 400 returns immediately", async () => {
  seedPin("s-only", "combo-only", ["local-mlx"]);
  const onlyCalls: string[] = [];
  const onlyRes = await handleComboChat({
    body: { model: "combo-only", messages: [{ role: "user", content: "too big" }] },
    combo: {
      name: "combo-only",
      strategy: "priority",
      context_cache_protection: true,
      models: [PINNED, FALLBACK],
      config: { maxRetries: 0 },
    },
    allCombos: null,
    isModelAvailable: async (m) => m !== FALLBACK,
    handleSingleModel: async (_body, m) => {
      onlyCalls.push(m);
      return errJson(400, {
        error: { message: "oMLX prefill memory guard", omlx_code: "prefill_memory_exceeded" },
      });
    },
    log,
    settings: null,
    relayOptions: { sessionId: "s-only" },
  });
  assert.equal(onlyRes.status, 400);
  assert.deepEqual(onlyCalls, [PINNED]);
  assert.equal(
    ((await onlyRes.json()) as { error: { omlx_code: string } }).error.omlx_code,
    "prefill_memory_exceeded"
  );

  seedPin("s-nf", "combo-nf");
  const nfCalls: string[] = [];
  const nfBody = { detail: "Invalid message format: the request body is malformed." };
  const nfRes = await handleComboChat({
    body: { model: "combo-nf", messages: [{ role: "user", content: "bad" }] },
    combo: {
      name: "combo-nf",
      strategy: "priority",
      context_cache_protection: true,
      models: [PINNED, FALLBACK],
      config: { maxRetries: 0 },
    },
    allCombos: null,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, m) => {
      nfCalls.push(m);
      return m === PINNED ? errJson(400, nfBody) : okJson("unreachable");
    },
    log,
    settings: null,
    relayOptions: { sessionId: "s-nf" },
  });
  assert.equal(nfRes.status, 400);
  assert.deepEqual(nfCalls, [PINNED]);
  assert.deepEqual(await nfRes.json(), nfBody);
});

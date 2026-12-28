// Issue #24310: an unresolved model (nvidia/nvidia/nemotron-3.5-super-vl-120b-a12b,
// modelscope/Qwen/Qwen3.8-27B) must not be rejected at the generic 128000 fallback when a
// combo also contains a sibling whose window resolves to 128000 (source=combo-min). The
// sibling's 128000 is a placeholder for THIS target, so it may neither reject nor compact the
// request; explicit target overrides and an operator-declared combo context_length stay enforced.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ctx-fallback-24310-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET ||= "ctx-fallback-24310-secret";

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const contextOverrides = await import("../../src/lib/db/modelContextOverrides.ts");
const { updateCompressionSettings } = await import("../../src/lib/db/compression.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { estimateTokens, resolveComboContextLimit } =
  await import("../../open-sse/services/contextManager.ts");

const NVIDIA_PROVIDER = "nvidia";
const NVIDIA_MODEL = "nvidia/nemotron-3.5-super-vl-120b-a12b";
const NVIDIA_MODEL_STR = "nvidia/nvidia/nemotron-3.5-super-vl-120b-a12b";
const MODELSCOPE_PROVIDER = "modelscope";
const MODELSCOPE_MODEL = "Qwen/Qwen3.8-27B";
const ENV_KEYS = [
  "DISABLE_CONTEXT_WINDOW_CHECKS",
  "CONTEXT_LENGTH_NVIDIA",
  "CONTEXT_LENGTH_MODELSCOPE",
  "CONTEXT_LENGTH_OPENAI",
  "CONTEXT_LENGTH_DEFAULT",
];

const originalFetch = globalThis.fetch;
const savedEnv = Object.fromEntries(ENV_KEYS.map((key) => [key, process.env[key]]));
let upstreamBodies: Array<{ messages?: Array<{ role?: string; content?: string }> }> = [];

type ChatMessage = { role: string; content: string };

function history(turns: number, wordsPerTurn: number): ChatMessage[] {
  const messages: ChatMessage[] = [];
  for (let i = 0; i < turns; i++) {
    messages.push({ role: "user", content: `Turn ${i} user: ${"word ".repeat(wordsPerTurn)}` });
    messages.push({
      role: "assistant",
      content: `Turn ${i} assistant: ${"word ".repeat(wordsPerTurn)}`,
    });
  }
  messages.push({ role: "user", content: "Final question?" });
  return messages;
}

function request(
  provider: string,
  model: string,
  messages: ChatMessage[],
  extra: Record<string, unknown> = {}
) {
  return {
    body: { model, messages, stream: false },
    modelInfo: { provider, model, extendedContext: false },
    credentials: { apiKey: "sk-test" },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: { model, messages, stream: false },
      headers: new Headers({ accept: "application/json" }),
    },
    userAgent: "unit-test",
    isCombo: false,
    log: { debug() {}, info() {}, warn() {}, error() {} },
    ...extra,
  };
}

function messageOf(result: unknown): string {
  const failure = result as { error?: string; rawMessage?: string };
  return failure.rawMessage ?? failure.error ?? "";
}

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(async () => {
  for (const key of ENV_KEYS) delete process.env[key];
  // Make the declared sibling window explicit so combo tests keep exercising
  // the 128000 combo-min branch if openai's registry defaults ever change.
  process.env.CONTEXT_LENGTH_OPENAI = "128000";
  await resetStorage();
  upstreamBodies = [];
  globalThis.fetch = (async (_url: string | URL | Request, init?: RequestInit) => {
    if (init?.body) upstreamBodies.push(JSON.parse(String(init.body)));
    return new Response(
      JSON.stringify({
        id: "chatcmpl-test",
        object: "chat.completion",
        model: "ok",
        choices: [
          { index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" },
        ],
        usage: { prompt_tokens: 10, completion_tokens: 1, total_tokens: 11 },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  }) as typeof fetch;
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  for (const key of ENV_KEYS) {
    if (savedEnv[key] === undefined) delete process.env[key];
    else process.env[key] = savedEnv[key];
  }
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("#24310 resolver: sibling-derived 128000 combo-min is flagged placeholder for an unresolved target", () => {
  const resolved = resolveComboContextLimit({
    provider: NVIDIA_PROVIDER,
    model: NVIDIA_MODEL,
    comboTargetLimits: [128000],
  });
  assert.equal(resolved.limit, 128000);
  assert.equal(resolved.source, "combo-min");
  assert.equal(resolved.placeholder, true);

  const distinctive = resolveComboContextLimit({
    provider: NVIDIA_PROVIDER,
    model: NVIDIA_MODEL,
    comboTargetLimits: [32000, 200000],
  });
  assert.equal(distinctive.limit, 32000);
  assert.equal(distinctive.source, "combo-min");
  assert.ok(!distinctive.placeholder, "a non-placeholder sibling window keeps combo-min behaviour");
});

test("#24310 direct: prefixed unlisted nvidia/modelScope models over 128000 are forwarded", async () => {
  await updateCompressionSettings({ enabled: false, defaultMode: "off" });
  // ~150k estimated tokens: over the generic 128000 fallback, under the real 256k+/262k windows.
  const messages = [{ role: "user", content: "x".repeat(600_000) }];
  assert.ok(estimateTokens(messages) > 128_000);

  const nvidia = await handleChatCore(request(NVIDIA_PROVIDER, NVIDIA_MODEL_STR, messages));
  assert.equal(nvidia.success, true, `nvidia request rejected: ${messageOf(nvidia)}`);
  assert.equal(upstreamBodies.length, 1, "nvidia request must reach the upstream provider");

  upstreamBodies = [];
  const modelscope = await handleChatCore(request(MODELSCOPE_PROVIDER, MODELSCOPE_MODEL, messages));
  assert.equal(modelscope.success, true, `modelscope request rejected: ${messageOf(modelscope)}`);
  assert.equal(upstreamBodies.length, 1, "modelscope request must reach the upstream provider");
});

test("#24310 combo: unresolved target does not inherit a sibling's 128000 placeholder as a hard cap", async () => {
  await updateCompressionSettings({ enabled: false, defaultMode: "off" });
  await combosDb.createCombo({
    name: "ctx-fallback-24310-mixed",
    models: [NVIDIA_MODEL_STR, MODELSCOPE_MODEL, "openai/gpt-4"],
  });
  const messages = [{ role: "user", content: "x".repeat(600_000) }];

  const result = await handleChatCore(
    request(NVIDIA_PROVIDER, NVIDIA_MODEL_STR, messages, {
      isCombo: true,
      comboName: "ctx-fallback-24310-mixed",
    })
  );

  assert.equal(result.success, true, `combo request rejected: ${messageOf(result)}`);
  assert.equal(upstreamBodies.length, 1, "combo request must reach the upstream provider");
});

test("#24310 combo compression: sibling-derived 128000 placeholder does not compact", async () => {
  await updateCompressionSettings({ enabled: true, defaultMode: "off" });
  await combosDb.createCombo({
    name: "ctx-fallback-24310-compact",
    models: [NVIDIA_MODEL_STR, "openai/gpt-4"],
  });
  const messages = history(40, 1500); // ~150k estimated tokens
  const originalMessages = structuredClone(messages);
  assert.ok(estimateTokens(messages) > 128_000);

  const result = await handleChatCore(
    request(NVIDIA_PROVIDER, NVIDIA_MODEL_STR, messages, {
      isCombo: true,
      comboName: "ctx-fallback-24310-compact",
    })
  );

  assert.equal(result.success, true, `expected success, got: ${messageOf(result)}`);
  assert.equal(upstreamBodies.length, 1);
  assert.deepEqual(
    upstreamBodies[0].messages,
    originalMessages,
    "forwarded messages must match the original turns and content: nothing may be compacted on the placeholder's account"
  );
});

test("#24310 explicit combo.context_length is still enforced on an unresolved target", async () => {
  await updateCompressionSettings({ enabled: false, defaultMode: "off" });
  await combosDb.createCombo({
    name: "ctx-fallback-24310-explicit",
    models: [NVIDIA_MODEL_STR, "openai/gpt-4"],
    context_length: 64_000,
  });
  const messages = [{ role: "user", content: "x".repeat(600_000) }]; // ~150k tokens

  const result = await handleChatCore(
    request(NVIDIA_PROVIDER, NVIDIA_MODEL_STR, messages, {
      isCombo: true,
      comboName: "ctx-fallback-24310-explicit",
    })
  );

  assert.equal(result.success, false);
  assert.equal((result as { errorCode?: string }).errorCode, "context_length_exceeded");
  assert.match(messageOf(result), /limit 64000\b/);
  assert.equal(upstreamBodies.length, 0, "a locally rejected request must never reach upstream");
});

test("#24310 explicit model_context_overrides limit is still enforced on an unresolved target", async () => {
  await updateCompressionSettings({ enabled: false, defaultMode: "off" });
  assert.equal(
    contextOverrides.setModelContextOverride(NVIDIA_PROVIDER, NVIDIA_MODEL, 100_000),
    true
  );
  await combosDb.createCombo({
    name: "ctx-fallback-24310-override",
    models: [NVIDIA_MODEL_STR, "openai/gpt-4"],
  });
  const messages = [{ role: "user", content: "x".repeat(600_000) }]; // ~150k tokens

  const result = await handleChatCore(
    request(NVIDIA_PROVIDER, NVIDIA_MODEL_STR, messages, {
      isCombo: true,
      comboName: "ctx-fallback-24310-override",
    })
  );

  assert.equal(result.success, false);
  assert.equal((result as { errorCode?: string }).errorCode, "context_length_exceeded");
  assert.match(messageOf(result), /max input 100000\b/);
  assert.equal(upstreamBodies.length, 0, "a locally rejected request must never reach upstream");
});

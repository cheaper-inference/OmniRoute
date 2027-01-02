// Regression for #19882, based on the test from PR #20175 by @zerafachris.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-unsourced-19882-"));
const originalDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { updateCompressionSettings } = await import("../../src/lib/db/compression.ts");
const { removeModelContextOverride, setModelContextOverride } =
  await import("../../src/lib/db/modelContextOverrides.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { estimateTokens, resolveTokenLimit } =
  await import("../../open-sse/services/contextManager.ts");

const CUSTOM_PROVIDER = "qwen-cloud-token-plan-19882";
const CUSTOM_MODEL = "qwen4-max-preview-19882";
const SIBLING_MODEL = "qwen4-sibling-19882";
const COMBO_NAME = "unsourced-context-19882";
const BASE_URL = "https://bcp19882.example.test/v1";
const ENV_KEYS = [
  `CONTEXT_LENGTH_${CUSTOM_PROVIDER.toUpperCase().replace(/[^A-Z0-9]/g, "_")}`,
  "CONTEXT_LENGTH_DEFAULT",
];
const savedEnv = Object.fromEntries(ENV_KEYS.map((key) => [key, process.env[key]]));

const originalFetch = globalThis.fetch;
let fetchCalls: Array<{ url: string; body: { model?: string; messages?: unknown } }> = [];

function oversizedHistory() {
  // About 150k estimated tokens across turns that can be compacted.
  const content = " word".repeat(5_000);
  const messages = Array.from({ length: 12 }, (_, turn) => [
    { role: "user", content: `Turn ${turn} user:${content}` },
    { role: "assistant", content: `Turn ${turn} assistant:${content}` },
  ]).flat();
  messages.push({ role: "user", content: "Final question?" });
  assert.ok(estimateTokens(messages) > 128_000);
  return messages;
}

function buildRequest(
  messages: ReturnType<typeof oversizedHistory>,
  comboName: string | null = null
) {
  const body = { model: CUSTOM_MODEL, messages, max_tokens: 16, stream: false };
  return {
    body: structuredClone(body),
    modelInfo: { provider: CUSTOM_PROVIDER, model: CUSTOM_MODEL, extendedContext: false },
    credentials: { apiKey: "test-key", providerSpecificData: { baseUrl: BASE_URL } },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: structuredClone(body),
      headers: new Headers({ accept: "application/json" }),
    },
    userAgent: "unit-test",
    isCombo: comboName !== null,
    comboName,
    log: { debug() {}, info() {}, warn() {}, error() {} },
  };
}

test.beforeEach(() => {
  for (const key of ENV_KEYS) delete process.env[key];
  fetchCalls = [];
  globalThis.fetch = async (input, init) => {
    const url = input instanceof Request ? input.url : String(input);
    const body = JSON.parse(String(init?.body));
    fetchCalls.push({ url, body });
    return Response.json({
      id: "chatcmpl-19882",
      object: "chat.completion",
      model: CUSTOM_MODEL,
      choices: [
        { index: 0, message: { role: "assistant", content: "stub ok" }, finish_reason: "stop" },
      ],
      usage: { prompt_tokens: 150_300, completion_tokens: 4, total_tokens: 150_304 },
    });
  };
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  for (const key of ENV_KEYS) {
    if (savedEnv[key] === undefined) delete process.env[key];
    else process.env[key] = savedEnv[key];
  }
  await new Promise((resolve) => setTimeout(resolve, 200));
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
});

test("#19882 A: the generic fallback forwards the original messages with compaction enabled", async () => {
  await updateCompressionSettings({ enabled: true, defaultMode: "off" });
  assert.deepEqual(resolveTokenLimit(CUSTOM_PROVIDER, CUSTOM_MODEL), {
    limit: 128_000,
    specific: false,
  });
  const messages = oversizedHistory();

  const result = await handleChatCore(buildRequest(messages));

  assert.equal(result.success, true, "expected the direct request to succeed");
  assert.equal(fetchCalls.length, 1);
  assert.equal(fetchCalls[0].url, `${BASE_URL}/chat/completions`);
  assert.equal(fetchCalls[0].body.model, CUSTOM_MODEL);
  assert.deepEqual(fetchCalls[0].body.messages, messages);
});

test("#19882 B: a manual context override still rejects an oversized request locally", async () => {
  await updateCompressionSettings({ enabled: false, defaultMode: "off" });
  setModelContextOverride(CUSTOM_PROVIDER, CUSTOM_MODEL, 100_000, "manual");
  try {
    assert.deepEqual(resolveTokenLimit(CUSTOM_PROVIDER, CUSTOM_MODEL), {
      limit: 100_000,
      specific: true,
    });

    const result = await handleChatCore(buildRequest(oversizedHistory()));

    assert.equal(result.success, false);
    assert.equal(fetchCalls.length, 0);
    assert.equal(result.response.status, 400);
    const { error } = await result.response.json();
    assert.equal(error.code, "context_length_exceeded");
    assert.match(error.message, /(?:limit|max input) 100000\b/);
  } finally {
    removeModelContextOverride(CUSTOM_PROVIDER, CUSTOM_MODEL);
  }
});

test("#19882 C: a combo with only unsourced targets forwards the original messages", async () => {
  await updateCompressionSettings({ enabled: true, defaultMode: "off" });
  await createCombo({
    name: COMBO_NAME,
    models: [`${CUSTOM_PROVIDER}/${CUSTOM_MODEL}`, `${CUSTOM_PROVIDER}/${SIBLING_MODEL}`],
  });
  const messages = oversizedHistory();
  const request = buildRequest(messages, COMBO_NAME);
  const comboLimits: string[] = [];

  const result = await handleChatCore({
    ...request,
    log: {
      ...request.log,
      info(tag: string, message: string) {
        if (tag === "CONTEXT" && message.startsWith("Combo context limit:")) {
          comboLimits.push(message);
        }
      },
    },
  });

  assert.deepEqual(comboLimits, ["Combo context limit: 128000 (source=fallback)"]);
  assert.equal(result.success, true, "expected the combo request to succeed");
  assert.equal(fetchCalls.length, 1);
  assert.deepEqual(fetchCalls[0].body.messages, messages);
});

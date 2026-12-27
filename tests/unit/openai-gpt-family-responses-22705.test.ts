// @ts-nocheck
// #22705: api.openai.com rejects function tools with reasoning_effort on
// /v1/chat/completions for GPT-6 and GPT-5.6+. A synced id with no catalog row
// (gpt-6.3-astra) fell back to Chat Completions and every agent request 400ed.
// A targetFormat override translated the body to Responses but buildUrl still
// sent it to /chat/completions.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-22705-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { clearCache } = await import("../../src/lib/semanticCache.ts");
const { clearIdempotency } = await import("../../src/lib/idempotencyLayer.ts");
const { clearInflight } = await import("../../open-sse/services/requestDedup.ts");
const { resetAll: resetAccountSemaphores } =
  await import("../../open-sse/services/accountSemaphore.ts");
const { handleChatCore, clearUpstreamProxyConfigCache } =
  await import("../../open-sse/handlers/chatCore.ts");
const { resetPayloadRulesConfigForTests } = await import("../../open-sse/services/payloadRules.ts");
const { getModelTargetFormat } = await import("../../open-sse/config/providerModels.ts");
const { openaiProvider } = await import("../../open-sse/config/providers/registry/openai/index.ts");

const originalFetch = globalThis.fetch;
const TOOL = {
  type: "function",
  function: {
    name: "get_time",
    description: "Get the current time",
    parameters: { type: "object", properties: {} },
  },
};

function noopLog() {
  return { debug() {}, info() {}, warn() {}, error() {} };
}

function responsesReply() {
  return new Response(
    JSON.stringify({
      id: "resp_1",
      object: "response",
      status: "completed",
      output: [{ type: "function_call", call_id: "call_1", name: "get_time", arguments: "{}" }],
      usage: { input_tokens: 4, output_tokens: 2, total_tokens: 6 },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

function chatReply() {
  return new Response(
    JSON.stringify({
      id: "chatcmpl_1",
      object: "chat.completion",
      choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 4, completion_tokens: 2, total_tokens: 6 },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

async function invoke({ model, modelInfoExtra = {} }) {
  const captured = { url: null, body: null };
  globalThis.fetch = async (url, init = {}) => {
    captured.url = String(url);
    captured.body = init.body ? JSON.parse(String(init.body)) : null;
    return captured.url.endsWith("/responses") ? responsesReply() : chatReply();
  };
  const body = {
    model,
    messages: [{ role: "user", content: "What time is it?" }],
    tools: [TOOL],
    reasoning_effort: "high",
    stream: false,
  };
  try {
    const result = await handleChatCore({
      body,
      modelInfo: { provider: "openai", model, extendedContext: false, ...modelInfoExtra },
      credentials: { ["api" + "Key"]: "test-key", providerSpecificData: {} },
      log: noopLog(),
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body,
        headers: new Headers({ accept: "application/json" }),
      },
      connectionId: null,
      apiKeyInfo: null,
      userAgent: "unit-test",
      isCombo: false,
      comboStrategy: null,
      onCredentialsRefreshed: null,
      onRequestSuccess: null,
    });
    return { ...captured, result };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

async function resetStorage() {
  clearUpstreamProxyConfigCache();
  resetPayloadRulesConfigForTests();
  clearCache();
  clearIdempotency();
  clearInflight();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.afterEach(async () => {
  globalThis.fetch = originalFetch;
  resetAccountSemaphores();
  await resetStorage();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("#22705 gpt-6.3-astra is catalogued for Responses with the public API limits", () => {
  const entry = openaiProvider.models.find((m) => m.id === "gpt-6.3-astra");
  assert.ok(entry, "gpt-6.3-astra is in the openai registry");
  assert.equal(entry.targetFormat, "openai-responses");
  assert.equal(entry.contextLength, 1050000);
  assert.equal(entry.maxOutputTokens, 128000);
  assert.deepEqual(entry.supportedThinkingEfforts, ["low", "medium", "high", "xhigh", "max"]);
});

test("#22705 uncatalogued GPT-6 and GPT-5.6+ chat ids route to Responses on openai", () => {
  for (const id of [
    "gpt-6.4-sol",
    "openai/gpt-6.4-sol",
    "gpt-6.3-luna",
    "gpt-7",
    "gpt-5.7-terra",
  ]) {
    assert.equal(getModelTargetFormat("openai", id), "openai-responses", id);
  }
});

test("#22705 older, non-chat and other-provider ids keep their format", () => {
  for (const id of [
    "gpt-5.5",
    "gpt-5.4-mini",
    "gpt-4o",
    "gpt-60x",
    "gpt-6-realtime",
    "gpt-6-transcribe",
    "gpt-6-image",
  ]) {
    assert.equal(getModelTargetFormat("openai", id), null, id);
  }
  assert.equal(getModelTargetFormat("openrouter", "gpt-6.4-sol"), null);
});

test("#22705 gpt-6.3-astra with tools and reasoning goes to /v1/responses", async () => {
  const { url, body, result } = await invoke({ model: "gpt-6.3-astra" });
  assert.match(url, /\/v1\/responses$/);
  assert.equal(body.messages, undefined);
  assert.ok(Array.isArray(body.input));
  assert.equal(body.tools?.[0]?.name, "get_time");
  assert.equal(body.reasoning?.effort, "high");
  assert.equal(result.success, true);
});

test("#22705 a targetFormat override on openai moves the URL with the body", async () => {
  const { url, body } = await invoke({
    model: "gpt-5.5",
    modelInfoExtra: { targetFormat: "openai-responses" },
  });
  assert.match(url, /\/v1\/responses$/);
  assert.ok(Array.isArray(body.input));
  assert.equal(body.messages, undefined);
});

test("#22705 gpt-5.5 without an override stays on /v1/chat/completions", async () => {
  const { url, body } = await invoke({ model: "gpt-5.5" });
  assert.match(url, /\/v1\/chat\/completions$/);
  assert.ok(Array.isArray(body.messages));
});

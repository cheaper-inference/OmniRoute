// @ts-nocheck
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-upstream-error-envelope-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const { invalidateCacheControlSettingsCache } =
  await import("../../src/lib/cacheControlSettings.ts");
const { clearCache } = await import("../../src/lib/semanticCache.ts");
const { clearIdempotency } = await import("../../src/lib/idempotencyLayer.ts");
const { clearPendingRequests } = await import("../../src/lib/usage/usageHistory.ts");
const { clearInflight } = await import("../../open-sse/services/requestDedup.ts");
const { resetAll: resetAccountSemaphores } =
  await import("../../open-sse/services/accountSemaphore.ts");
const { clearModelLock, checkFallbackError } =
  await import("../../open-sse/services/accountFallback.ts");
const { getCallLogs, getCallLogById } = await import("../../src/lib/usage/callLogs.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { extractUpstreamErrorEnvelope } =
  await import("../../open-sse/handlers/chatCore/upstreamErrorEnvelope.ts");
const { isContextOverflow, classifyProviderError, PROVIDER_ERROR_TYPES } =
  await import("../../open-sse/services/errorClassifier.ts");
const { handleComboChat, isContextOverflow400 } = await import("../../open-sse/services/combo.ts");
const { isRequestScopedUpstreamFailure } =
  await import("../../open-sse/services/combo/comboPredicates.ts");
const { resetPayloadRulesConfigForTests } = await import("../../open-sse/services/payloadRules.ts");

const originalFetch = globalThis.fetch;

const OMLX_PREFILL_ERROR_PAYLOAD = {
  error: {
    message:
      "oMLX prefill memory guard rejected this prompt: Prefill context too large for available memory (estimated 124319022353 bytes > limit 124282996752 bytes)",
    type: "invalid_request_error",
    param: null,
    code: "",
    omlx_code: "prefill_memory_exceeded",
    estimated_bytes: 124319022353,
    limit_bytes: 124282996752,
  },
  type: "error",
};

function noopLog() {
  return { debug() {}, info() {}, warn() {}, error() {} };
}

async function waitFor(fn, timeoutMs = 1500) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    const result = await fn();
    if (result) return result;
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  return null;
}

async function waitForAsyncSideEffects() {
  await new Promise((resolve) => setImmediate(resolve));
  await new Promise((resolve) => setTimeout(resolve, 15));
}

async function getLatestCallLog() {
  const rows = await getCallLogs({ limit: 5 });
  if (!Array.isArray(rows) || rows.length === 0) return null;
  return getCallLogById(rows[0].id);
}

async function resetStorage() {
  resetPayloadRulesConfigForTests();
  invalidateCacheControlSettingsCache();
  clearCache();
  clearIdempotency();
  clearInflight();
  clearModelLock();
  core.resetDbInstance();
  invalidateDbCache("settings");
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(async () => {
  await resetStorage();
  await settingsDb.updateSettings({ call_log_pipeline_enabled: true });
});

test.afterEach(async () => {
  globalThis.fetch = originalFetch;
  clearPendingRequests();
  resetAccountSemaphores();
  await waitForAsyncSideEffects();
  await resetStorage();
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  clearPendingRequests();
  resetAccountSemaphores();
  await resetStorage();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

// ── Unit tests for extractUpstreamErrorEnvelope ──────────────────────────────

test("extractUpstreamErrorEnvelope detects oMLX prefill_memory_exceeded envelope as 400 context_overflow", () => {
  const extracted = extractUpstreamErrorEnvelope(OMLX_PREFILL_ERROR_PAYLOAD);
  assert.ok(extracted, "expected oMLX error envelope to be detected");
  assert.equal(extracted.statusCode, 400);
  assert.equal(extracted.errorType, "invalid_request_error");
  assert.equal(extracted.errorCode, "prefill_memory_exceeded");
  assert.equal(extracted.omlxCode, "prefill_memory_exceeded");
  assert.equal(extracted.isContextOverflow, true);
  assert.equal(extracted.failureUsageCode, "context_overflow");
  assert.match(extracted.message, /oMLX prefill memory guard rejected this prompt/);
  assert.equal(extracted.rawEnvelope, OMLX_PREFILL_ERROR_PAYLOAD);
});

test("extractUpstreamErrorEnvelope maps standard error types and Gemini gRPC/numeric statuses", () => {
  assert.equal(
    extractUpstreamErrorEnvelope({
      error: { message: "bad param", type: "invalid_request_error" },
    })?.statusCode,
    400
  );
  assert.equal(
    extractUpstreamErrorEnvelope({
      error: { message: "bad key", type: "authentication_error", code: "invalid_api_key" },
    })?.statusCode,
    401
  );
  assert.equal(
    extractUpstreamErrorEnvelope({
      error: { message: "quota depleted", type: "billing_error" },
    })?.statusCode,
    402
  );
  assert.equal(
    extractUpstreamErrorEnvelope({
      error: { message: "forbidden", type: "permission_error" },
    })?.statusCode,
    403
  );
  assert.equal(
    extractUpstreamErrorEnvelope({
      error: { message: "unknown model", type: "not_found_error", code: "model_not_found" },
    })?.statusCode,
    404
  );

  const rateLimited = extractUpstreamErrorEnvelope({
    error: { message: "Rate limit exceeded. Please retry after 30s", type: "rate_limit_error" },
  });
  assert.equal(rateLimited?.statusCode, 429);
  assert.equal(rateLimited?.retryAfterMs, 30_000);

  const proseRetry = extractUpstreamErrorEnvelope({
    error: { message: "Too many requests. Try again in 42 seconds", type: "rate_limit_error" },
  });
  assert.equal(proseRetry?.statusCode, 429);
  assert.equal(proseRetry?.retryAfterMs, 42_000);

  assert.equal(
    extractUpstreamErrorEnvelope({
      error: { message: "internal failure", type: "server_error" },
    })?.statusCode,
    500
  );
  assert.equal(
    extractUpstreamErrorEnvelope({
      error: { message: "overloaded", type: "overloaded_error" },
    })?.statusCode,
    503
  );

  const geminiWrapped = extractUpstreamErrorEnvelope({
    response: {
      error: { code: 503, message: "high demand", status: "UNAVAILABLE" },
    },
  });
  assert.equal(geminiWrapped?.statusCode, 503);
  assert.equal(geminiWrapped?.errorCode, "UNAVAILABLE");

  const untyped = extractUpstreamErrorEnvelope({
    error: { message: "Upstream gateway failed" },
  });
  assert.equal(untyped?.statusCode, 502);
  assert.equal(untyped?.message, "Upstream gateway failed");
});

test("extractUpstreamErrorEnvelope ignores valid completions, error:null, and empty objects", () => {
  assert.equal(extractUpstreamErrorEnvelope(null), null);
  assert.equal(extractUpstreamErrorEnvelope({}), null);
  assert.equal(extractUpstreamErrorEnvelope({ choices: [] }), null);
  assert.equal(extractUpstreamErrorEnvelope({ error: {} }), null);
  assert.equal(
    extractUpstreamErrorEnvelope({
      object: "response",
      status: "completed",
      error: null,
      output: [],
    }),
    null
  );
  assert.equal(
    extractUpstreamErrorEnvelope({
      choices: [{ message: { role: "assistant", content: "Hello" } }],
      error: null,
    }),
    null
  );
  assert.equal(
    extractUpstreamErrorEnvelope({
      type: "message",
      content: [{ type: "text", text: "Hello" }],
    }),
    null
  );
});

test("extractUpstreamErrorEnvelope sanitizes stack traces and absolute paths from upstream messages", () => {
  const extracted = extractUpstreamErrorEnvelope({
    error: {
      message: "Boom at /app/server/handler.ts:42\n    at Object.run (/app/server/runner.ts:10:5)",
      type: "server_error",
    },
  });
  assert.ok(extracted);
  assert.ok(!extracted.message.includes("\n"));
  assert.ok(!extracted.message.includes("/app/server/handler.ts"));
  assert.ok(extracted.message.includes("<path>"));
});

// ── End-to-end handleChatCore tests ──────────────────────────────────────────

test("handleChatCore: HTTP 200 oMLX prefill_memory_exceeded JSON is returned as 400 with preserved details and no MALFORMED-200", async () => {
  const body = {
    model: "Qwen4-35B-A3B",
    stream: false,
    messages: [{ role: "user", content: "very long prompt" }],
  };

  let onRequestSuccessCalls = 0;
  const malformedLogs = [];
  const origConsoleLog = console.log;
  console.log = (...args) => {
    const line = args.map(String).join(" ");
    if (line.includes("[MALFORMED-200]")) {
      malformedLogs.push(line);
    }
    origConsoleLog(...args);
  };

  globalThis.fetch = async () =>
    new Response(JSON.stringify(OMLX_PREFILL_ERROR_PAYLOAD), {
      status: 200,
      headers: { "content-type": "application/json" },
    });

  try {
    const result = await handleChatCore({
      body: structuredClone(body),
      modelInfo: {
        provider: "openai-compatible-chat-omlx",
        model: "Qwen4-35B-A3B",
        extendedContext: false,
      },
      credentials: {
        apiKey: "sk-test",
        providerSpecificData: { baseUrl: "http://127.0.0.1:8000/v1" },
      },
      log: noopLog(),
      onRequestSuccess: async () => {
        onRequestSuccessCalls += 1;
      },
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json" }),
      },
      userAgent: "unit-test",
    });

    assert.equal(result.success, false);
    assert.equal(result.status, 400, "must return HTTP 400 instead of 502");
    assert.equal(result.errorType, "invalid_request_error");
    assert.equal(result.errorCode, "prefill_memory_exceeded");
    assert.match(result.error, /oMLX prefill memory guard rejected this prompt/);
    assert.doesNotMatch(result.error, /returned an empty response/i);
    assert.equal(onRequestSuccessCalls, 0, "must not call onRequestSuccess on error envelope");
    assert.equal(malformedLogs.length, 0, "must not emit [MALFORMED-200] diagnostic");

    const responseJson = await result.response.json();
    assert.equal(result.response.status, 400);
    assert.equal(responseJson.error.type, "invalid_request_error");
    assert.equal(responseJson.error.code, "prefill_memory_exceeded");
    assert.match(responseJson.error.message, /Prefill context too large for available memory/);
    assert.equal(responseJson.upstream_details?.error?.omlx_code, "prefill_memory_exceeded");
    assert.equal(responseJson.upstream_details?.error?.estimated_bytes, 124319022353);
    assert.equal(responseJson.upstream_details?.error?.limit_bytes, 124282996752);

    await waitForAsyncSideEffects();
    const detail = await waitFor(getLatestCallLog);
    assert.ok(detail, "expected failure call log to be persisted");
    assert.equal(detail.status, 400);
    assert.match(String(detail.error || ""), /oMLX prefill memory guard rejected this prompt/);
    assert.doesNotMatch(String(detail.error || ""), /malformed_translated_response|empty_choices/);
  } finally {
    console.log = origConsoleLog;
  }
});

test("handleChatCore: HTTP 200 buffered SSE carrying oMLX prefill_memory_exceeded envelope returns 400 with preserved details", async () => {
  const body = {
    model: "Qwen4-35B-A3B",
    stream: false,
    messages: [{ role: "user", content: "very long prompt" }],
  };

  const sseBody = `event: error\ndata: ${JSON.stringify(OMLX_PREFILL_ERROR_PAYLOAD)}\n\ndata: [DONE]\n\n`;
  const malformedLogs = [];
  const origConsoleLog = console.log;
  console.log = (...args) => {
    const line = args.map(String).join(" ");
    if (line.includes("[MALFORMED-200]")) malformedLogs.push(line);
    origConsoleLog(...args);
  };

  globalThis.fetch = async () =>
    new Response(sseBody, {
      status: 200,
      headers: { "content-type": "text/event-stream" },
    });

  try {
    const result = await handleChatCore({
      body: structuredClone(body),
      modelInfo: {
        provider: "openai-compatible-chat-omlx",
        model: "Qwen4-35B-A3B",
        extendedContext: false,
      },
      credentials: {
        apiKey: "sk-test",
        providerSpecificData: { baseUrl: "http://127.0.0.1:8000/v1" },
      },
      log: noopLog(),
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json" }),
      },
      userAgent: "unit-test",
    });

    assert.equal(result.success, false);
    assert.equal(result.status, 400);
    assert.equal(result.errorType, "invalid_request_error");
    assert.equal(result.errorCode, "prefill_memory_exceeded");
    assert.equal(malformedLogs.length, 0);

    const responseJson = await result.response.json();
    assert.equal(responseJson.error.code, "prefill_memory_exceeded");
    assert.equal(responseJson.upstream_details?.error?.omlx_code, "prefill_memory_exceeded");
  } finally {
    console.log = origConsoleLog;
  }
});

test("handleChatCore: generic HTTP 200 { error: { message, type } } preserves upstream error and maps status", async () => {
  const body = {
    model: "gpt-4o-mini",
    stream: false,
    messages: [{ role: "user", content: "hello" }],
  };

  const malformedLogs = [];
  const origConsoleLog = console.log;
  console.log = (...args) => {
    const line = args.map(String).join(" ");
    if (line.includes("[MALFORMED-200]")) malformedLogs.push(line);
    origConsoleLog(...args);
  };

  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        error: {
          message: "Rate limit reached for requests per minute",
          type: "rate_limit_error",
        },
      }),
      {
        status: 200,
        headers: { "content-type": "application/json" },
      }
    );

  try {
    const result = await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "openai", model: "gpt-4o-mini", extendedContext: false },
      credentials: { apiKey: "sk-test", providerSpecificData: {} },
      log: noopLog(),
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json" }),
      },
      userAgent: "unit-test",
    });

    assert.equal(result.success, false);
    assert.equal(result.status, 429);
    assert.equal(result.errorType, "rate_limit_error");
    assert.match(result.error, /Rate limit reached for requests per minute/);
    assert.equal(malformedLogs.length, 0);

    const responseJson = await result.response.json();
    assert.equal(responseJson.error.type, "rate_limit_error");
    assert.match(responseJson.error.message, /Rate limit reached for requests per minute/);
  } finally {
    console.log = origConsoleLog;
  }
});

test("handleChatCore: genuinely empty HTTP 200 {} still triggers 502 malformed_translated_response", async () => {
  const body = {
    model: "gpt-4o-mini",
    stream: false,
    messages: [{ role: "user", content: "hello" }],
  };

  const malformedLogs = [];
  const origConsoleLog = console.log;
  console.log = (...args) => {
    const line = args.map(String).join(" ");
    if (line.includes("[MALFORMED-200]")) malformedLogs.push(line);
    origConsoleLog(...args);
  };

  globalThis.fetch = async () =>
    new Response(JSON.stringify({}), {
      status: 200,
      headers: { "content-type": "application/json" },
    });

  try {
    const result = await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "openai", model: "gpt-4o-mini", extendedContext: false },
      credentials: { apiKey: "sk-test", providerSpecificData: {} },
      log: noopLog(),
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json" }),
      },
      userAgent: "unit-test",
    });

    assert.equal(result.success, false);
    assert.equal(result.status, 502);
    assert.match(result.error, /returned an empty response/i);
    assert.equal(malformedLogs.length, 1, "genuinely empty 200 should still emit [MALFORMED-200]");
  } finally {
    console.log = origConsoleLog;
  }
});

// ── Context overflow classification & combo failover eligibility ─────────────

test("oMLX prefill_memory_exceeded is classified as context_overflow and eligible for combo failover", async () => {
  const msg = OMLX_PREFILL_ERROR_PAYLOAD.error.message;
  assert.equal(isContextOverflow(msg), true);
  assert.equal(
    classifyProviderError(400, OMLX_PREFILL_ERROR_PAYLOAD, "openai-compatible-chat-omlx"),
    PROVIDER_ERROR_TYPES.CONTEXT_OVERFLOW
  );
  assert.equal(isContextOverflow400(msg), true);

  const fallback = checkFallbackError(
    400,
    msg,
    0,
    null,
    "openai-compatible-chat-omlx",
    null,
    null,
    { code: "prefill_memory_exceeded", type: "invalid_request_error" }
  );
  assert.equal(fallback.shouldFallback, true);
  assert.equal(fallback.cooldownMs, 0);
  assert.equal(fallback.reason, "model_capacity");

  const attemptedModels = [];
  const comboResponse = await handleComboChat({
    body: {
      model: "omlx-with-fallback",
      stream: false,
      messages: [{ role: "user", content: "large prompt" }],
    },
    combo: {
      name: "omlx-with-fallback",
      strategy: "priority",
      models: ["openai-compatible-chat-omlx/Qwen4-35B-A3B", "openai/gpt-4o-mini"],
    },
    handleSingleModel: async (reqBody, modelStr) => {
      attemptedModels.push(modelStr);
      if (modelStr.startsWith("openai-compatible-chat-omlx/")) {
        globalThis.fetch = async () =>
          new Response(JSON.stringify(OMLX_PREFILL_ERROR_PAYLOAD), {
            status: 200,
            headers: { "content-type": "application/json" },
          });
        const coreResult = await handleChatCore({
          body: structuredClone(reqBody),
          modelInfo: {
            provider: "openai-compatible-chat-omlx",
            model: "Qwen4-35B-A3B",
            extendedContext: false,
          },
          credentials: {
            apiKey: "sk-test",
            providerSpecificData: { baseUrl: "http://127.0.0.1:8000/v1" },
          },
          log: noopLog(),
          isCombo: true,
          comboName: "omlx-with-fallback",
          clientRawRequest: {
            endpoint: "/v1/chat/completions",
            body: structuredClone(reqBody),
            headers: new Headers({ accept: "application/json" }),
          },
          userAgent: "unit-test",
        });
        return coreResult.response;
      }

      return new Response(
        JSON.stringify({
          id: "chatcmpl-fallback-ok",
          object: "chat.completion",
          created: Math.floor(Date.now() / 1000),
          model: "gpt-4o-mini",
          choices: [
            {
              index: 0,
              message: { role: "assistant", content: "Handled by fallback model" },
              finish_reason: "stop",
            },
          ],
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    },
    log: noopLog(),
  });

  assert.equal(comboResponse.status, 200);
  const comboJson = await comboResponse.json();
  assert.equal(comboJson.choices?.[0]?.message?.content, "Handled by fallback model");
  assert.deepEqual(attemptedModels, [
    "openai-compatible-chat-omlx/Qwen4-35B-A3B",
    "openai/gpt-4o-mini",
  ]);
});

test("prefill_memory_exceeded stays request-scoped on 503 and TPM rate limits are excluded from isContextOverflow", () => {
  assert.equal(
    isContextOverflow("context too large for remaining tokens per minute rate limit"),
    false
  );
  assert.equal(
    isRequestScopedUpstreamFailure({ code: "prefill_memory_exceeded", status: 503 }),
    true
  );

  const fallback503 = checkFallbackError(
    503,
    "Prefill memory exceeded",
    0,
    null,
    "openai-compatible-chat-omlx",
    null,
    null,
    { code: "prefill_memory_exceeded", type: "invalid_request_error" }
  );
  assert.equal(fallback503.shouldFallback, true);
  assert.equal(fallback503.cooldownMs, 0);
  assert.equal(fallback503.reason, "model_capacity");
});

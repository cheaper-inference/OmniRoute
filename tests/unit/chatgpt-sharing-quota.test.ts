/**
 * #23854: ChatGPT Subscription Sharing usage limit is an account quota window,
 * not a request-scoped invalid_request_error. It must classify as quota
 * exhaustion, cool the connection, and must not trigger the empty-turn retry.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-chatgpt-sharing-quota-"));
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "chatgpt-sharing-quota-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");
const { checkFallbackError, isModelLocked, clearAllModelLockouts } =
  await import("../../open-sse/services/accountFallback.ts");
const { RateLimitReason } = await import("../../open-sse/config/constants.ts");
const { hasPerModelFailureScope } =
  await import("../../open-sse/services/accountFallback/perModelFailureScope.ts");
const { normalizeStreamFailurePayload } = await import("../../open-sse/utils/streamErrorFormat.ts");
const { isRequestScopedUpstreamFailure, isComboRequestScopedFailure, shouldSkipConnDisable } =
  await import("../../open-sse/services/combo/comboPredicates.ts");
const { judgeBufferedTurn, readBoundedResponseOutcome } =
  await import("../../open-sse/utils/emptyTurnRetry.ts");
const { runEmptyTurnRetryLoop } =
  await import("../../open-sse/handlers/chatCore/emptyTurnRetryLoop.ts");
const { applyComboTargetExhaustion, markChatGPTSubscriptionSharingQuotaExhaustion } =
  await import("../../open-sse/services/combo/targetExhaustion.ts");
const { classifyProviderError, PROVIDER_ERROR_TYPES } =
  await import("../../open-sse/services/errorClassifier.ts");
const { isSubscriptionQuotaForStatus } =
  await import("../../open-sse/services/quotaTextCooldowns.ts");
const { handlePreContentStreamRetryUnlessQuota } =
  await import("../../open-sse/services/combo/executeTargetClassify.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const MESSAGE =
  "The ChatGPT user has reached their Subscription Sharing usage limit. Ask the user to try again after their usage limit resets or use an API key instead.";
const CODE = "subscription_sharing_usage_limit_exceeded";
const MODEL = "gpt-6.3-astra";

function sseResponse(text: string): Response {
  const encoder = new TextEncoder();
  let sent = false;
  const stream = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (sent) {
        controller.close();
        return;
      }
      sent = true;
      controller.enqueue(encoder.encode(text));
    },
  });
  return new Response(stream, { headers: { "content-type": "text/event-stream" } });
}

function responsesFailedFrame(error: Record<string, unknown>): string {
  return `event: response.failed\ndata: ${JSON.stringify({
    type: "response.failed",
    response: { status: "failed", error },
  })}\n\n`;
}

test.afterEach(() => {
  clearAllModelLockouts();
  core.resetDbInstance();
});

test.after(() => {
  clearAllModelLockouts();
  core.resetDbInstance();
  fs.rmSync(process.env.DATA_DIR as string, { recursive: true, force: true, maxRetries: 5 });
});

test("#23854 a Subscription Sharing error stream normalizes to quota 429, not request-scoped 400", () => {
  const withCode = normalizeStreamFailurePayload({
    type: "response.failed",
    response: {
      status: "failed",
      error: { type: "invalid_request_error", code: CODE, message: MESSAGE },
    },
  });
  assert.ok(withCode, "normalizes");
  assert.equal(withCode.status, 429);
  assert.equal(withCode.code, CODE);
  assert.equal(isRequestScopedUpstreamFailure(withCode), false);

  const messageOnly = normalizeStreamFailurePayload({
    type: "response.failed",
    response: {
      status: "failed",
      error: { type: "invalid_request_error", message: MESSAGE },
    },
  });
  assert.ok(messageOnly, "normalizes message-only stream failure");
  assert.equal(messageOnly.status, 429);
  assert.equal(isRequestScopedUpstreamFailure(messageOnly), false);

  const typeOnlyCode = normalizeStreamFailurePayload({
    type: "response.failed",
    response: {
      status: "failed",
      error: { type: CODE, message: "quota window reached" },
    },
  });
  assert.ok(typeOnlyCode, "normalizes type-only vendor code");
  assert.equal(typeOnlyCode.status, 429);
  assert.equal(typeOnlyCode.code, CODE, "the code survives the rate_limit_error type rewrite");
  assert.equal(isRequestScopedUpstreamFailure(typeOnlyCode), false);

  const echoed400 = normalizeStreamFailurePayload({
    status_code: 400,
    error: {
      type: "invalid_request_error",
      message: `Unknown parameter: '${MESSAGE}'`,
    },
  });
  assert.ok(echoed400, "normalizes explicit 400 phrase echo");
  assert.equal(echoed400.status, 400);
  assert.equal(echoed400.type, "invalid_request_error");
  assert.equal(
    isRequestScopedUpstreamFailure(echoed400),
    true,
    "an explicit 400 prose phrase echo stays request-scoped"
  );

  const coded400 = normalizeStreamFailurePayload({
    status_code: 400,
    error: { type: "invalid_request_error", code: CODE, message: "request refused" },
  });
  assert.ok(coded400, "normalizes explicit 400 structured quota code");
  assert.equal(coded400.status, 429, "structured quota code overrides explicit 400 status");
  assert.equal(coded400.code, CODE);
  assert.equal(isRequestScopedUpstreamFailure(coded400), false);

  assert.equal(
    isRequestScopedUpstreamFailure({
      status: 429,
      code: CODE,
      type: "invalid_request_error",
    }),
    false
  );
});

test("#23854 checkFallbackError classifies the ChatGPT subscription sharing limit as quota exhaustion", () => {
  const fromText = checkFallbackError(429, MESSAGE, 0, MODEL, "chatgpt");
  assert.equal(fromText.reason, RateLimitReason.QUOTA_EXHAUSTED);
  assert.equal(fromText.cooldownMs, 60 * 60 * 1000);

  const fromCode = checkFallbackError(429, "", 0, MODEL, "chatgpt", null, null, {
    code: CODE,
    type: "invalid_request_error",
  });
  assert.equal(fromCode.reason, RateLimitReason.QUOTA_EXHAUSTED);
  assert.equal(fromCode.cooldownMs, 60 * 60 * 1000);

  assert.equal(
    hasPerModelFailureScope("chatgpt", MODEL, undefined, 429, MESSAGE),
    false,
    "the subscription cap is account-scoped, not a per-model lock"
  );
  assert.equal(hasPerModelFailureScope("chatgpt", MODEL, true, 429, "", { code: CODE }), false);
  assert.equal(
    hasPerModelFailureScope("chatgpt", MODEL, true, 429, "", { error: { code: CODE } }),
    false,
    "nested error envelope structured code is recognized"
  );
  assert.equal(
    classifyProviderError(400, "Please try again later", "chatgpt", { error: { code: CODE } }),
    PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED,
    "classifyProviderError reads the nested upstream error code"
  );
  assert.equal(
    isSubscriptionQuotaForStatus(403, "chatgpt", MESSAGE),
    false,
    "prose-only sharing limit stays gated to 429 in status-aware consumers"
  );
  assert.equal(isSubscriptionQuotaForStatus(429, "chatgpt", MESSAGE), true);
  assert.equal(isSubscriptionQuotaForStatus(429, "claude", MESSAGE), false);
  assert.equal(isSubscriptionQuotaForStatus(404, null, MESSAGE), false);
  const forbiddenProse = checkFallbackError(403, MESSAGE, 0, MODEL, "chatgpt");
  assert.notEqual(
    forbiddenProse.reason,
    RateLimitReason.QUOTA_EXHAUSTED,
    "the generic quota builder must not bypass the 429 prose gate"
  );
});

test("#23854 markAccountUnavailable cools the ChatGPT connection instead of locking one model", async () => {
  const makeConnection = (subject: string) =>
    providersDb.createProviderConnection({
      provider: "chatgpt",
      authType: "oauth",
      name: `chatgpt-sharing-quota-${subject}`,
      accessToken: "test-chatgpt-access-token",
      refreshToken: "test-chatgpt-refresh-token",
      expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
      providerSpecificData: {
        issuer: "https://auth.openai.com",
        subject,
        clientId: `chatgpt-sharing-quota-client-${subject}`,
      },
      isActive: true,
    }) as Promise<{ id: string }>;

  const assertConnectionCooldown = async (conn: { id: string }) => {
    const after = await providersDb.getProviderConnectionById(conn.id);
    assert.equal(after?.lastErrorType, "quota_exhausted");
    const until = Date.parse(String(after?.rateLimitedUntil ?? ""));
    assert.ok(
      Number.isFinite(until) && until > Date.now() + 50 * 60 * 1000,
      `expected ~1h connection cooldown, got ${String(after?.rateLimitedUntil)}`
    );
    assert.equal(isModelLocked("chatgpt", conn.id, MODEL), false);
  };

  try {
    // Prose-only stream event: normalized status 429 + message, no structured code forwarded.
    const fromText = await makeConnection("message-only");
    const textResult = await markAccountUnavailable(
      fromText.id,
      429,
      MESSAGE,
      "chatgpt",
      MODEL,
      null
    );
    assert.equal(textResult.shouldFallback, true);
    await assertConnectionCooldown(fromText);

    // Typed code without the documented sentence in the message.
    const fromCode = await makeConnection("code-only");
    const codeResult = await markAccountUnavailable(
      fromCode.id,
      429,
      "quota window reached",
      "chatgpt",
      MODEL,
      null,
      { structuredError: { code: CODE, type: "invalid_request_error" } }
    );
    assert.equal(codeResult.shouldFallback, true);
    await assertConnectionCooldown(fromCode);

    // Combo caller defers transient 429s, but this account quota must still cool.
    const fromCombo = await makeConnection("combo-code-only");
    const comboResult = await markAccountUnavailable(
      fromCombo.id,
      429,
      "request refused",
      "chatgpt",
      MODEL,
      null,
      {
        isCombo: true,
        persistUnavailableState: false,
        structuredError: { code: CODE, type: "invalid_request_error" },
      }
    );
    assert.equal(comboResult.shouldFallback, true);
    await assertConnectionCooldown(fromCombo);
  } finally {
    core.resetDbInstance();
  }
});

test("#23854 an error-only ChatGPT Responses stream is not retried as an empty turn", async () => {
  const frame = responsesFailedFrame({
    type: "invalid_request_error",
    code: CODE,
    message: MESSAGE,
  });
  const outcome = await readBoundedResponseOutcome(sseResponse(frame), 256_000, 1000, {
    targetFormat: FORMATS.OPENAI_RESPONSES,
    sourceFormat: FORMATS.OPENAI,
  });
  assert.equal(outcome.kind, "text");
  assert.equal(
    judgeBufferedTurn(outcome, FORMATS.OPENAI_RESPONSES, FORMATS.OPENAI, false).kind,
    "pass"
  );

  let requests = 0;
  const result = await runEmptyTurnRetryLoop({
    providerResponse: sseResponse(frame),
    credentials: { connectionId: "conn-chatgpt" },
    provider: "chatgpt",
    currentModel: MODEL,
    model: MODEL,
    targetFormat: FORMATS.OPENAI_RESPONSES,
    clientResponseFormat: FORMATS.OPENAI,
    isAborted: () => false,
    timeoutMs: 1000,
    maxTimeoutMs: 2000,
    maxRetries: 4,
    translatedBody: {},
    finalBody: {},
    providerUrl: "https://api.openai.com/v1/responses",
    providerHeaders: {},
    correlationId: null,
    traceId: null,
    log: { info() {}, warn() {}, debug() {} },
    executeProviderRequest: async () => {
      requests += 1;
      throw new Error("an upstream error frame must not be retried as an empty turn");
    },
    logTargetRequest() {},
    captureBody: (body) => body,
  });
  assert.equal(requests, 0);
  assert.equal(result.adopted, false);
});

test("#23854 combo treats the ChatGPT subscription sharing failure as connection-scoped exhaustion", () => {
  const structured = { code: CODE, type: "invalid_request_error" };
  const http429 = new Response(JSON.stringify({ error: structured }), { status: 429 });
  assert.equal(isComboRequestScopedFailure(http429, MESSAGE, structured), false);

  const proseOnly = new Response(
    JSON.stringify({ error: { type: "invalid_request_error", message: MESSAGE } }),
    {
      status: 429,
    }
  );
  assert.equal(
    isComboRequestScopedFailure(proseOnly, MESSAGE, { type: "invalid_request_error" }),
    false
  );
  assert.equal(
    shouldSkipConnDisable(
      {
        status: 429,
        response: proseOnly,
        rawMessage: MESSAGE,
        errorCode: "rate_limit_exceeded",
        errorType: "invalid_request_error",
      },
      false,
      false,
      "chatgpt"
    ),
    false
  );
  assert.equal(
    shouldSkipConnDisable(
      {
        status: 429,
        response: http429,
        rawMessage: MESSAGE,
        errorCode: CODE,
        errorType: "invalid_request_error",
      },
      false,
      false,
      "chatgpt"
    ),
    false
  );

  const sets = {
    exhaustedProviders: new Set<string>(),
    exhaustedConnections: new Set<string>(),
    transientRateLimitedProviders: new Set<string>(),
  };
  const fallbackResult = checkFallbackError(
    429,
    MESSAGE,
    0,
    MODEL,
    "chatgpt",
    null,
    null,
    structured
  );
  const target = {
    provider: "chatgpt",
    modelStr: MODEL,
    executionKey: "chatgpt-collab",
    stepId: "step-1",
    connectionId: "conn-chatgpt",
    label: "ChatGPT",
  } as unknown as Parameters<typeof applyComboTargetExhaustion>[0];
  const exhaustion = applyComboTargetExhaustion(target, {
    result: { status: 429, headers: new Headers() },
    fallbackResult,
    errorText: MESSAGE,
    rawModel: MODEL,
    isTokenLimitBreach: false,
    allAccountsRateLimited: false,
    requestScopedFailure: false,
    sets,
    log: { info() {}, warn() {}, debug() {} },
    tag: "TEST",
    exhaustedLogLevel: "info",
    structuredError: { ...structured, message: MESSAGE },
  });
  assert.equal(exhaustion.providerExhausted, true);
  assert.ok(sets.exhaustedConnections.has("chatgpt:conn-chatgpt"));
  assert.equal(sets.transientRateLimitedProviders.has("chatgpt"), false);

  const qualitySets = {
    exhaustedProviders: new Set<string>(),
    exhaustedConnections: new Set<string>(),
    transientRateLimitedProviders: new Set<string>(),
  };
  const qualityLog = { info() {}, warn() {}, debug() {} };
  assert.equal(
    markChatGPTSubscriptionSharingQuotaExhaustion(target, {
      status: 429,
      errorText: "",
      structuredError: { type: "rate_limit_error", message: MESSAGE },
      sets: qualitySets,
      log: qualityLog,
      tag: "COMBO",
    }),
    true,
    "quality-rejection path marks the ChatGPT connection exhausted"
  );
  assert.ok(qualitySets.exhaustedConnections.has("chatgpt:conn-chatgpt"));
  assert.equal(qualitySets.transientRateLimitedProviders.has("chatgpt"), false);
  assert.equal(
    markChatGPTSubscriptionSharingQuotaExhaustion(target, {
      status: 403,
      errorText: MESSAGE,
      sets: qualitySets,
      log: qualityLog,
      tag: "COMBO",
    }),
    false,
    "prose-only sharing limit on a non-429 stays out of quota exhaustion"
  );

  const retryDeps = { maxRetries: 1, log: { info() {} } };
  const retryableQuota = {
    valid: false,
    upstreamFailure: {
      status: 429,
      type: "rate_limit_error",
      code: CODE,
      requestScoped: false,
      retryable: true,
    },
  };
  assert.equal(
    handlePreContentStreamRetryUnlessQuota(retryableQuota, 0, retryDeps, "chatgpt/gpt-5", true),
    false,
    "a quota failure marked retryable must not re-dispatch the same target"
  );
  assert.equal(
    handlePreContentStreamRetryUnlessQuota(retryableQuota, 0, retryDeps, "chatgpt/gpt-5", false),
    true
  );
});

for (const strategy of ["priority", "round-robin"] as const) {
  test(`#23854 ${strategy} combo quality rejection does not retry the exhaustive ChatGPT connection`, async () => {
    const calls: string[] = [];
    const healthy = `event: response.output_text.delta\ndata: ${JSON.stringify({
      type: "response.output_text.delta",
      delta: "fallback ok",
    })}\n\n`;
    const response = await handleComboChat({
      body: { stream: true, messages: [{ role: "user", content: "hello" }] },
      combo: {
        name: `chatgpt-sharing-quota-${strategy}`,
        strategy,
        models: [
          { model: "chatgpt/gpt-5", connectionId: "conn-chatgpt-quota", weight: 0 },
          { model: "codex/gpt-5.6-sol", connectionId: "conn-other", weight: 0 },
        ],
        config: { maxRetries: 1, retryDelayMs: 0, fallbackDelayMs: 0 },
      },
      handleSingleModel: async (_body: unknown, model: string) => {
        calls.push(model);
        return model.startsWith("chatgpt/")
          ? sseResponse(
              responsesFailedFrame({
                type: "invalid_request_error",
                code: CODE,
                message: MESSAGE,
              })
            )
          : sseResponse(healthy);
      },
      isModelAvailable: async () => true,
      log: { info() {}, warn() {}, error() {}, debug() {} },
      settings: {
        modelLockout: {
          enabled: true,
          errorCodes: [429, 502],
          baseCooldownMs: 120_000,
          maxCooldownMs: 1_800_000,
          maxBackoffSteps: 10,
          useExponentialBackoff: true,
        },
      },
      hiddenModelsByProvider: new Map(),
      allCombos: null,
      relayOptions: null as never,
    });
    assert.deepEqual(calls, ["chatgpt/gpt-5", "codex/gpt-5.6-sol"]);
    assert.equal(response.status, 200);
    await response.text();
  });
}

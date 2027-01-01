/**
 * #23854: ChatGPT Subscription Sharing usage limit is an account quota window,
 * not a request-scoped invalid_request_error. It must classify as quota
 * exhaustion, cool the connection, and send the empty-turn retry only to another account.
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
const { getProviderCredentials, markAccountUnavailable } =
  await import("../../src/sse/services/auth.ts");
const { applySessionAffinityPin } = await import("../../src/sse/services/sessionAffinityPin.ts");
const { checkFallbackError, isModelLocked, clearAllModelLockouts } =
  await import("../../open-sse/services/accountFallback.ts");
const { RateLimitReason } = await import("../../open-sse/config/constants.ts");
const { hasPerModelFailureScope } =
  await import("../../open-sse/services/accountFallback/perModelFailureScope.ts");
const { normalizeStreamFailurePayload } = await import("../../open-sse/utils/streamErrorFormat.ts");
const { isRequestScopedUpstreamFailure, isComboRequestScopedFailure, shouldSkipConnDisable } =
  await import("../../open-sse/services/combo/comboPredicates.ts");
const { CHATGPT_QUOTA_RETRY_REASON, judgeBufferedTurn, readBoundedResponseOutcome } =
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
const { setOperatorProviderErrorRules } =
  await import("../../open-sse/config/providerErrorRules.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { CHATGPT_SUBSCRIPTION_SHARING_STREAM_FAILURE } =
  await import("../../open-sse/services/accountFallback/chatgptSubscriptionQuota.ts");
const { buildErrorBody } = await import("../../open-sse/utils/error.ts");
const { shouldSkipIntraRetryFor429 } =
  await import("../../open-sse/executors/rateLimitIntraRetry.ts");
const { ChatGptExecutor } = await import("../../open-sse/executors/chatgpt.ts");
const { CHATGPT_PLAN_SCOPE } = await import("../../open-sse/config/chatgpt.ts");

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

test("#23854 an error-only ChatGPT Responses stream is not retried on the same account", async () => {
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
  assert.deepEqual(judgeBufferedTurn(outcome, FORMATS.OPENAI_RESPONSES, FORMATS.OPENAI, false), {
    kind: "retry",
    reason: CHATGPT_QUOTA_RETRY_REASON,
  });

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
    getProviderCredentials: (async () => ({ connectionId: "conn-chatgpt" })) as never,
    executeProviderRequest: async () => {
      requests += 1;
      throw new Error("the spent account must not be asked again");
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

for (const [strategy, fallbackOnlyOnQuotaExhaustion, refusal] of [
  ["priority", false, "in the stream"],
  ["priority", false, "as HTTP 429"],
  ["priority", true, "in the stream"],
  ["priority", true, "as HTTP 429"],
  ["round-robin", false, "in the stream"],
  ["round-robin", false, "as HTTP 429"],
] as const) {
  const step = fallbackOnlyOnQuotaExhaustion ? "a step that yields only on quota" : "a step";
  test(`#23854 ${strategy} combo: ${step} moves on from the ChatGPT connection refused ${refusal}`, async () => {
    const error = { type: "invalid_request_error", code: CODE, message: MESSAGE };
    const calls: string[] = [];
    const healthy = `event: response.output_text.delta\ndata: ${JSON.stringify({
      type: "response.output_text.delta",
      delta: "fallback ok",
    })}\n\n`;
    const response = await handleComboChat({
      body: { stream: true, messages: [{ role: "user", content: "hello" }] },
      combo: {
        name: `chatgpt-sharing-quota-${strategy}-${refusal}`,
        strategy,
        models: [
          {
            model: "chatgpt/gpt-5",
            connectionId: "conn-chatgpt-quota",
            weight: 0,
            fallbackOnlyOnQuotaExhaustion,
          },
          { model: "codex/gpt-5.6-sol", connectionId: "conn-other", weight: 0 },
        ],
        config: { maxRetries: 1, retryDelayMs: 0, fallbackDelayMs: 0 },
      },
      handleSingleModel: async (_body: unknown, model: string) => {
        calls.push(model);
        if (!model.startsWith("chatgpt/")) return sseResponse(healthy);
        return refusal === "as HTTP 429"
          ? Response.json({ error }, { status: 429 })
          : sseResponse(responsesFailedFrame(error));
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
    // Only the pause of the account keeps it out, so "Clear cooldown" brings it back at once.
    assert.equal(isModelLocked("chatgpt", "conn-chatgpt-quota", "gpt-5"), false);
  });
}

const HEALTHY_FRAME = `event: response.output_text.delta\ndata: ${JSON.stringify({
  type: "response.output_text.delta",
  delta: "served by the other account",
})}\n\n`;

type RetryRun = {
  accounts?: string[];
  routing?: { leased: boolean; forcedConnectionId: string | null; apiKey: object | null };
  answer?: (account: unknown) => Response;
  pause?: () => void;
};

/** Runs the buffered-turn retry from account conn-a and records where each re-send went. */
async function runRetry(frame: string, provider: string, run: RetryRun = {}) {
  const accounts = run.accounts ?? ["conn-a", "conn-b"];
  const credentials: Record<string, unknown> = { connectionId: "conn-a" };
  const resends: unknown[] = [];
  const paused: unknown[] = [];
  const result = await runEmptyTurnRetryLoop({
    providerResponse: sseResponse(frame),
    credentials,
    provider,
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
    providerUrl: "https://upstream.test/v1/responses",
    providerHeaders: {},
    correlationId: null,
    traceId: null,
    log: { info() {}, warn() {}, debug() {} },
    // Ignores the pauses on purpose: the loop alone has to stay away from a spent account.
    getProviderCredentials: (async (
      _provider: string,
      exclude: string | null,
      _allowed: unknown,
      _model: unknown,
      options?: { excludeConnectionIds?: string[] | null }
    ) => {
      const excluded = [exclude, ...(options?.excludeConnectionIds ?? [])];
      const connectionId = accounts.find((account) => !excluded.includes(account));
      return connectionId ? { connectionId } : null;
    }) as never,
    routing: run.routing,
    noteOutcome: () => {},
    onAccountSpent: () => {
      paused.push(credentials.connectionId);
      run.pause?.();
    },
    executeProviderRequest: async () => {
      resends.push(credentials.connectionId);
      const response = run.answer?.(credentials.connectionId) ?? sseResponse(HEALTHY_FRAME);
      return { response };
    },
    logTargetRequest() {},
    captureBody: (body) => body,
  });
  const text = await result.providerResponse.text();
  return { resends, paused, text, servedBy: credentials.connectionId };
}

const refusalFrame = (
  error: Record<string, unknown> = { code: CODE, message: "request refused" }
) => responsesFailedFrame({ type: "invalid_request_error", ...error });

test("#23854 another provider's server_error is still retried on another account", async () => {
  const frame = responsesFailedFrame({ type: "server_error", message: "The server had an error" });
  const run = await runRetry(frame, "openai");
  assert.deepEqual(run.resends, ["conn-b"]);
  assert.deepEqual(run.paused, []);
});

test("#23854 the refused turn goes to the other account, with the code or the sentence alone", async () => {
  for (const error of [undefined, { message: MESSAGE }]) {
    const run = await runRetry(refusalFrame(error), "chatgpt");
    assert.deepEqual(run.resends, ["conn-b"]);
    assert.deepEqual(run.paused, ["conn-a"], "the spent account is paused before the re-send");
    assert.equal(run.text, HEALTHY_FRAME);
    assert.equal(run.servedBy, "conn-b");
  }
});

test("#23854 a single spent account is never asked again and its refusal is delivered", async () => {
  const run = await runRetry(refusalFrame(), "chatgpt", { accounts: ["conn-a"] });
  assert.deepEqual(run.resends, []);
  assert.equal(run.text, refusalFrame());
});

test("#23854 a pinned account, a lease and a quota-scoped key do not move the refused turn", async () => {
  const free = { leased: false, forcedConnectionId: null, apiKey: null };
  for (const routing of [
    { ...free, leased: true },
    { ...free, forcedConnectionId: "conn-a" },
    { ...free, apiKey: { allowedQuotas: ["pool-1"] } },
  ]) {
    const run = await runRetry(refusalFrame(), "chatgpt", { routing });
    assert.deepEqual(run.resends, [], JSON.stringify(routing));
    assert.equal(run.text, refusalFrame());
    assert.equal(run.servedBy, "conn-a");
  }
});

test("#23854 two spent accounts are asked once each", async () => {
  const run = await runRetry(refusalFrame(), "chatgpt", {
    answer: () => sseResponse(refusalFrame()),
  });
  assert.deepEqual(run.resends, ["conn-b"]);
  assert.deepEqual(run.paused, ["conn-a", "conn-b"]);
  assert.equal(run.text, refusalFrame());
});

test("#23854 a third account is asked when the pause of the spent ones does not hold", async () => {
  for (const pause of [
    undefined,
    () => {
      throw new Error("database is locked");
    },
  ]) {
    const run = await runRetry(refusalFrame(), "chatgpt", {
      accounts: ["conn-a", "conn-b", "conn-c"],
      answer: (account) => sseResponse(account === "conn-c" ? HEALTHY_FRAME : refusalFrame()),
      pause,
    });
    assert.deepEqual(run.resends, ["conn-b", "conn-c"]);
    assert.deepEqual(run.paused, ["conn-a", "conn-b"]);
    assert.equal(run.text, HEALTHY_FRAME);
    assert.equal(run.servedBy, "conn-c");
  }
});

test("#23854 a client that leaves during the second account ends the retry", async () => {
  const run = await runRetry(refusalFrame(), "chatgpt", {
    accounts: ["conn-a", "conn-b", "conn-c"],
    answer: () => {
      throw new DOMException("The client left", "AbortError");
    },
  });
  assert.deepEqual(run.resends, ["conn-b"]);
  assert.equal(run.servedBy, "conn-a");
});

test("#23854 the refusal that pauses the account is the one the stream normalizer reports", () => {
  const { status, code, type } = CHATGPT_SUBSCRIPTION_SHARING_STREAM_FAILURE;
  const normalized = normalizeStreamFailurePayload({ error: { code, message: MESSAGE } });
  assert.deepEqual(
    { status: normalized?.status, code: normalized?.code, type: normalized?.type },
    { status, code, type }
  );
  assert.ok(MESSAGE.startsWith(CHATGPT_SUBSCRIPTION_SHARING_STREAM_FAILURE.message));
});

test("#23854 only the plan limit of a ChatGPT account skips the repeat on the same account", async () => {
  const refused = (code: string, message: string) =>
    Response.json({ error: { type: "invalid_request_error", code, message } }, { status: 429 });
  const spent = refused(CODE, MESSAGE);

  assert.equal(await shouldSkipIntraRetryFor429(spent, "chatgpt"), true);
  assert.equal((await spent.json()).error.code, CODE, "the caller can still read the body");
  assert.equal(await shouldSkipIntraRetryFor429(refused(CODE, MESSAGE), "openai"), false);
  const common = refused("rate_limit_exceeded", "Rate limit reached for requests");
  assert.equal(await shouldSkipIntraRetryFor429(common, "chatgpt"), false);
});

for (const [name, retryAfter, code, provider, skips, reads] of [
  ["a long wait in the header answers without the body", "60", CODE, "chatgpt", true, 0],
  ["a short wait still looks for a spent plan in the body", "1", CODE, "chatgpt", true, 1],
  ["a short wait on a common limit keeps the repeat", "1", "slow_down", "chatgpt", false, 1],
  ["a short wait on another provider needs no body", "1", CODE, "openai", false, 0],
  ["without a header the body is read once", null, "slow_down", "chatgpt", false, 1],
] as const) {
  test(`#23854 429 repeat decision: ${name}`, async (t) => {
    const response = Response.json(
      { error: { type: "invalid_request_error", code, message: "refused" } },
      { status: 429, headers: retryAfter ? { "retry-after": retryAfter } : {} }
    );
    // An upstream may leave the body open, and each read then waits up to 5 s.
    const clone = t.mock.method(response, "clone");
    assert.equal(await shouldSkipIntraRetryFor429(response, provider), skips);
    assert.equal(clone.mock.callCount(), reads);
  });
}

/** A 429 with "Retry-After: 1" whose body ends after `endsAfterMs`, or never. */
function slowRefusal(code: string, endsAfterMs: number | null): Response {
  const text = JSON.stringify({
    error: { type: "invalid_request_error", code, message: "refused" },
  });
  const [head, tail] = [text.slice(0, 20), text.slice(20)].map((part) =>
    new TextEncoder().encode(part)
  );
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(head);
      if (endsAfterMs === null) return;
      setTimeout(() => {
        controller.enqueue(tail);
        controller.close();
      }, endsAfterMs);
    },
  });
  return new Response(body, { status: 429, headers: { "retry-after": "1" } });
}

for (const [name, code, endsAfterMs, sentAt] of [
  ["a body that never ends", "slow_down", null, [0, 1000]],
  ["a spent plan in a body that never ends", CODE, null, [0, 1000]],
  ["a common limit read in 600 ms", "slow_down", 600, [0, 1000]],
  ["a spent plan read in 600 ms", CODE, 600, [0]],
] as const) {
  test(`#23854 the wait of the header includes the body: ${name}`, async (t) => {
    const sends: number[] = [];
    t.mock.method(globalThis, "fetch", async () => {
      sends.push(Date.now());
      return sends.length === 1 ? slowRefusal(code, endsAfterMs) : new Response("ok");
    });
    t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: Date.now() });
    let done = false;
    const execution = new ChatGptExecutor()
      .execute({
        model: MODEL,
        body: { input: "hi" },
        stream: true,
        credentials: {
          accessToken: "test-access",
          connectionId: "conn-a",
          expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
          providerSpecificData: { scopes: [CHATGPT_PLAN_SCOPE] },
        },
        signal: null,
        log: null,
      })
      .finally(() => (done = true));
    // The clock moves only after everything the last step released has run.
    for (let step = 0; step < 1000 && !done; step++) {
      for (let turn = 0; turn < 20; turn++) await new Promise((resolve) => setImmediate(resolve));
      if (sends.length > 0) t.mock.timers.tick(10);
    }
    await execution;
    // To the nearest 100 ms: a timer of 0 ms fires on the next 10 ms step.
    assert.deepEqual(
      sends.map((at) => Math.round((at - sends[0]) / 100) * 100),
      sentAt
    );
  });
}

test("#23854 the client receives the code of the refusal", () => {
  const { error } = buildErrorBody(429, MESSAGE, undefined, { code: CODE });
  assert.equal(error.code, CODE);
});

test("#23854 the refusal is still delivered when the other account answers 429", async () => {
  const run = await runRetry(refusalFrame(), "chatgpt", {
    answer: () => new Response("{}", { status: 429 }),
  });
  assert.deepEqual(run.resends, ["conn-b"]);
  assert.equal(run.text, refusalFrame());
  assert.equal(run.servedBy, "conn-a");
});

test("#23854 a model reply that contains the sentence is a normal turn", () => {
  const text = `event: response.output_text.delta\ndata: ${JSON.stringify({
    type: "response.output_text.delta",
    delta: MESSAGE,
  })}\n\n`;
  const verdict = judgeBufferedTurn(
    { kind: "text", text },
    FORMATS.OPENAI_RESPONSES,
    FORMATS.OPENAI,
    false
  );
  assert.deepEqual(verdict, { kind: "pass", why: "turn has usable content" });
});

test("#23854 the error text quoted in the issue pauses the ChatGPT account", () => {
  const issueText =
    "invalid_request_error: The ChatGPT user has reached their Subscription Sharing usage limit. Ask the user to try again after their usage limit resets or use an API key instead.";
  const verdict = checkFallbackError(429, issueText, 0, MODEL, "chatgpt");
  assert.equal(verdict.reason, RateLimitReason.QUOTA_EXHAUSTED);
  assert.equal(verdict.cooldownMs, 60 * 60 * 1000);
  assert.equal(
    classifyProviderError(429, { error: { message: issueText } }, "chatgpt"),
    PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED
  );
});

test("#23854 the refusal is recognized behind the marks OmniRoute puts before it", () => {
  for (const mark of [
    "",
    "[429]: ",
    `[chatgpt/${MODEL}] [429]: `,
    "streaming upstream error: invalid_request_error: ",
    "streaming upstream error: rate_limit_error: ",
  ]) {
    const text = `${mark}${MESSAGE}`;
    const verdict = checkFallbackError(429, text, 0, MODEL, "chatgpt");
    assert.equal(verdict.reason, RateLimitReason.QUOTA_EXHAUSTED, text);
    assert.equal(verdict.cooldownMs, 60 * 60 * 1000, text);
  }
  // The error classifier receives the whole JSON body as text.
  const body = { error: { type: "invalid_request_error", message: MESSAGE } };
  assert.equal(
    classifyProviderError(429, body, "chatgpt"),
    PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED,
    "JSON body without the code"
  );
});

test("#23854 a 429 that quotes the sentence is a common rate limit", () => {
  for (const start of [
    "Too many requests. Your input was:",
    "invalid_request_error: Invalid input:",
    "streaming upstream error: invalid_request_error: Invalid input:",
  ]) {
    const quoted = `${start} "${MESSAGE}"`;
    const verdict = checkFallbackError(429, quoted, 0, MODEL, "chatgpt");
    assert.notEqual(verdict.reason, RateLimitReason.QUOTA_EXHAUSTED, quoted);
    assert.equal(
      classifyProviderError(429, { error: { message: quoted } }, "chatgpt"),
      PROVIDER_ERROR_TYPES.RATE_LIMITED,
      quoted
    );
  }
});

for (const code of [undefined, "cyber_policy"]) {
  test(`#23854 a stream error that quotes the sentence stays request-scoped (${code ?? "no code"})`, () => {
    const failure = normalizeStreamFailurePayload({
      type: "response.failed",
      response: {
        status: "failed",
        error: {
          type: "invalid_request_error",
          ...(code ? { code } : {}),
          message: `Invalid input: "${MESSAGE}"`,
        },
      },
    });
    assert.ok(failure);
    assert.notEqual(failure.status, 429);
    assert.equal(isRequestScopedUpstreamFailure(failure), true);
  });
}

for (const [form, structured] of [
  ["code", { code: CODE }],
  ["sentence", null],
] as const) {
  test(`#23854 an operator rule for the refusal keeps its own cooldown, by ${form}`, () => {
    try {
      setOperatorProviderErrorRules({
        chatgpt: [
          { match: "subscription sharing usage limit", scope: "model", cooldownMs: 300_000 },
        ],
      });
      const args = [429, MESSAGE, 0, MODEL, "chatgpt", null, null, structured] as const;
      const verdict = checkFallbackError(...args);
      assert.equal(verdict.cooldownMs, 300_000);
      assert.equal(verdict.ruleScope, "model");
    } finally {
      setOperatorProviderErrorRules({});
    }
  });
}

test("#23854 the code means a spent plan only on the chatgpt provider", () => {
  const verdict = checkFallbackError(429, "slow down", 0, "some-model", "openrouter", null, null, {
    code: CODE,
  });
  assert.notEqual(verdict.reason, RateLimitReason.QUOTA_EXHAUSTED);
});

test("#23854 a combo that reopens paused accounts leaves out the one with a spent plan", async () => {
  const connect = (name: string, priority: number) =>
    providersDb.createProviderConnection({
      provider: "chatgpt",
      authType: "oauth",
      name,
      accessToken: `access-${name}`,
      refreshToken: `refresh-${name}`,
      expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
      providerSpecificData: {
        issuer: "https://auth.openai.com",
        subject: name,
        clientId: "reopen-client",
      },
      priority,
      isActive: true,
    }) as Promise<{ id: string }>;
  const select = async (options: Record<string, unknown>) =>
    (await getProviderCredentials("chatgpt", null, null, null, options))?.connectionId;

  const spent = await connect("reopen-spent", 1);
  const limited = await connect("reopen-limited", 2);
  await markAccountUnavailable(spent.id, 429, MESSAGE, "chatgpt", MODEL, null);
  await providersDb.updateProviderConnection(limited.id, {
    rateLimitedUntil: new Date(Date.now() + 60_000).toISOString(),
    lastErrorType: "rate_limited",
  });

  const reopen = { allowRateLimitedConnections: true };
  assert.equal(await select(reopen), limited.id, "a common 429 pause is still reopened");
  assert.equal(
    await select({ ...reopen, forcedConnectionId: spent.id }),
    limited.id,
    "a request aimed at the spent account moves to the other one"
  );
  assert.equal(
    await select({
      allowSuppressedConnections: true,
      bypassQuotaPolicy: true,
      forcedConnectionId: spent.id,
    }),
    spent.id,
    "an explicit test of the account still reaches it"
  );
  await providersDb.updateProviderConnection(spent.id, { rateLimitedUntil: null });
  assert.equal(await select(reopen), spent.id, "the account returns once the pause ends");
});

test("#23854 a session does not stay on an account with a spent plan", () => {
  const pinnedTo = (provider: string, lastErrorType: string) =>
    applySessionAffinityPin({
      forcedConnectionId: "fresh",
      options: { sessionKey: "session", allowRateLimitedConnections: true },
      sessionAffinityTtlMs: 60_000,
      connections: [
        {
          id: "pinned",
          provider,
          lastErrorType,
          rateLimitedUntil: new Date(Date.now() + 60_000).toISOString(),
        },
        { id: "fresh", provider },
      ],
      provider,
      requestedModel: null,
      excludedConnectionIds: new Set(),
      isTerminalConnectionStatus: () => false,
      isCodexScopeUnavailable: () => false,
      isQuotaPolicyBlocked: () => false,
      affinityRecord: {
        connectionId: "pinned",
        expiresAt: new Date(Date.now() + 60_000).toISOString(),
      } as never,
    });
  assert.equal(pinnedTo("chatgpt", "quota_exhausted"), null);
  assert.equal(pinnedTo("chatgpt", "rate_limited"), "pinned");
  assert.equal(pinnedTo("codex", "quota_exhausted"), "pinned");
});

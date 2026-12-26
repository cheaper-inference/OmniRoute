// The non-streaming success tail must bill the leg's real provider usage. The client
// translate already rewrote the shared response body for the client (#8331 context
// buffer, estimates), and re-extracting usage from that body bills the buffer as real
// provider usage. Claude->Claude with a Claude-Code-compatible provider is the shape
// where translatedResponse === providerBody, so the mutation is visible at the billing
// seam (usage row / call log / api-key quota).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const DIR = fs.mkdtempSync(path.join(os.tmpdir(), "or9r-nonstream-usage-"));
process.env.DATA_DIR = DIR;
// Fixed buffer so the test is deterministic (2000 is the documented default).
process.env.USAGE_TOKEN_BUFFER = "2000";

const { runNonStreamingResponse } =
  await import("../../open-sse/handlers/chatCore/nonStreamingResponse.ts");
const { extractUsageFromResponse } = await import("../../open-sse/handlers/usageExtractor.ts");
const { buildErrorBody, createErrorResult } = await import("../../open-sse/utils/error.ts");
const { makeExecutorResult } = await import("./_helpers/nonStreamingProviderLegFixtures.ts");

test.after(() => {
  fs.rmSync(DIR, { recursive: true, force: true });
});

function buildDeps(claudeBody, sinks, overrides = {}) {
  const noop = () => undefined;
  const wire = { model: "claude-sonnet-4-5", messages: [{ role: "user", content: "hi" }] };
  return {
    provider: "anthropic-compatible-cc-demo",
    model: "claude-sonnet-4-5",
    effectiveModel: "claude-sonnet-4-5",
    currentModel: "claude-sonnet-4-5",
    body: wire,
    translatedBody: wire,
    finalBody: wire,
    sourceFormat: "claude",
    targetFormat: "claude",
    clientResponseFormat: "claude",
    isClaudeCodeCompatible: true,
    connectionId: "conn-test",
    credentials: {},
    triedModels: new Set(["claude-sonnet-4-5"]),
    startTime: Date.now(),
    stream: false,
    isCombo: false,
    traceEnabled: false,
    getCurrentConnectionId: () => "conn-test",
    syncExecuteTranslatedBody: noop,
    assertManagedLeaseFence: noop,
    pendingScope: {},
    updatePendingScope: noop,
    updateFromHeaders: noop,
    updateFromResponseBody: noop,
    updateProviderConnection: async () => undefined,
    reportSignatureFailure: noop,
    applyProviderFailureClassification: async () => undefined,
    providerRequestCapture: { body: () => null, latest: () => null },
    executeProviderRequest: async () => makeExecutorResult(claudeBody),
    reqLogger: {
      logError: noop,
      logTargetRequest: noop,
      logProviderResponse: noop,
      logProviderDiagnostic: noop,
      logConvertedResponse: noop,
    },
    normalizeHeaders: (h) => h ?? {},
    appendRequestLog: async (row) => {
      sinks.usageRows.push(row);
    },
    persistAttemptLogs: (args) => {
      sinks.attempts.push(args);
    },
    recordNonStreamingUsageStats: (usage) => {
      sinks.statsUsage.push(usage);
    },
    persistFailureUsage: noop,
    trackPendingRequest: noop,
    buildErrorBody,
    createErrorResult,
    isLocalStreamLifecycleError: () => false,
    getSafeErrorMetadata: (error) => {
      sinks.errors.push(error);
      return {};
    },
    getManagedLeaseFenceErrorCode: () => null,
    managedLeaseFenceErrorResult: noop,
    onRequestSuccess: async () => undefined,
    injectionResult: { builtinToolNames: [], injectedCustomSkillNames: [] },
    webSearchFallbackPlan: {},
    webFetchFallbackPlan: {},
    isSemaphoreCapacityError: () => false,
    shouldIsolateProbeFailures: () => false,
    isServerOwnedToolLoopEnabled: () => false,
    handleToolCallExecution: noop,
    guardrailRegistry: {
      runPostCallHooks: async (response) => ({ response, blocked: null }),
    },
    detectMalformedNonStream: () => null,
    describeMalformedNonStream: () => ({ message: "malformed", code: "m", type: "m" }),
    reportMalformed200: noop,
    sanitizeUpstreamDetails: (b) => b,
    sanitizeErrorMessage: (m) => m,
    resolveReportedServiceTier: () => undefined,
    extractUsageFromResponse,
    buildCacheUsageLogMeta: () => undefined,
    attachCompressionUsageReceiptAfterAnalytics: noop,
    recordContextEditingTelemetryHook: noop,
    incrementTokenUsage: noop,
    isJsonRecord: (v) => typeof v === "object" && v !== null,
    normalizeUsage: (u) => u,
    calculateCostDetailed: async () => null,
    buildCostCtx: () => ({}),
    recordChatCallCost: noop,
    saveIdempotency: async () => undefined,
    scheduleQuotaShareConsumption: async () => undefined,
    emitRequestGamificationEvent: async () => undefined,
    finalizePendingScope: noop,
    echoModelInObject: noop,
    runPluginOnResponseHook: async () => undefined,
    runMemoryExtractionGate: async () => undefined,
    recordCoreOwnedAntigravityQuotaState: noop,
    logAuditEvent: noop,
    extractSessionAffinityKey: () => null,
    executeRefreshCredentials: async () => null,
    handleCredentialsRefreshed: noop,
    markAccountSemaphoreBlocked: noop,
    translateRequest: async (b) => b,
    getModelNormalizeToolCallId: (id) => id,
    getModelPreserveOpenAIDeveloperRole: () => false,
    getSkillsModelIdForFormat: () => null,
    log: { debug: noop, info: noop, warn: noop, error: noop },
    ...overrides,
  };
}

test("claude->claude CC-compatible: billed usage is the leg usage, not the buffered client copy", async () => {
  const claudeBody = {
    id: "msg_1",
    type: "message",
    role: "assistant",
    model: "claude-sonnet-4-5",
    content: [{ type: "text", text: "hello" }],
    stop_reason: "end_turn",
    usage: {
      input_tokens: 100,
      output_tokens: 7,
      cache_read_input_tokens: 0,
      cache_creation_input_tokens: 0,
    },
  };
  const sinks = { usageRows: [], attempts: [], statsUsage: [], errors: [] };
  const result = await runNonStreamingResponse(buildDeps(claudeBody, sinks));
  assert.deepEqual(sinks.errors.map(String), []);
  assert.equal(result.response.success, true);
  assert.equal(result.response.response.status, 200);

  // The client-visible copy keeps the #8331 context buffer (100 input + 2000 buffer).
  const clientUsage = sinks.attempts.at(-1)?.clientResponse?.usage;
  assert.equal(clientUsage?.input_tokens, 2100, "client buffer no longer applied");

  // Billing seam: usage row, api-key stats and call log must carry the real provider
  // usage (100 input tokens), not the buffered value re-read from the mutated body.
  for (const row of sinks.usageRows) {
    assert.equal(row.tokens?.prompt_tokens, 100, `usage row: ${JSON.stringify(row)}`);
  }
  assert.ok(sinks.usageRows.length > 0, "no usage row recorded");
  for (const usage of sinks.statsUsage) {
    assert.equal(usage?.prompt_tokens, 100, `api-key stats: ${JSON.stringify(usage)}`);
  }
  assert.ok(sinks.statsUsage.length > 0, "no api-key usage stats recorded");
  const okAttempt = sinks.attempts.find((a) => a.status === 200);
  assert.equal(okAttempt?.tokens?.prompt_tokens, 100, JSON.stringify(okAttempt));
});

test("billed usage keeps provider-reported cost and credit fields the leg summary drops", async () => {
  // The leg's ProviderLegUsage summary only carries token counts. Billing reads the
  // provider-reported exact cost (xAI cost_in_usd_ticks, OpenRouter usage.cost) and
  // credit metering from the usage object, so those must survive into the billed usage.
  const openaiBody = {
    id: "chatcmpl-1",
    object: "chat.completion",
    model: "grok-4",
    choices: [
      { index: 0, message: { role: "assistant", content: "hello" }, finish_reason: "stop" },
    ],
    usage: {
      prompt_tokens: 10,
      completion_tokens: 5,
      total_tokens: 15,
      cost_in_usd_ticks: 123456,
      provider_credits: 3,
      cost: 0.0042,
    },
  };
  const wire = { model: "grok-4", messages: [{ role: "user", content: "hi" }] };
  const sinks = { usageRows: [], attempts: [], statsUsage: [], errors: [] };
  const result = await runNonStreamingResponse(
    buildDeps(openaiBody, sinks, {
      provider: "xai",
      model: "grok-4",
      effectiveModel: "grok-4",
      currentModel: "grok-4",
      body: wire,
      translatedBody: wire,
      finalBody: wire,
      sourceFormat: "openai",
      targetFormat: "openai",
      clientResponseFormat: "openai",
      isClaudeCodeCompatible: false,
      triedModels: new Set(["grok-4"]),
    })
  );
  assert.deepEqual(sinks.errors.map(String), []);
  assert.equal(result.response.success, true);
  assert.ok(sinks.statsUsage.length > 0, "no api-key usage stats recorded");
  for (const usage of sinks.statsUsage) {
    assert.equal(usage?.prompt_tokens, 10, `api-key stats: ${JSON.stringify(usage)}`);
    assert.equal(usage?.cost_in_usd_ticks, 123456, `api-key stats: ${JSON.stringify(usage)}`);
    assert.equal(usage?.provider_credits, 3, `api-key stats: ${JSON.stringify(usage)}`);
    assert.equal(usage?.cost_usd, 0.0042, `api-key stats: ${JSON.stringify(usage)}`);
  }
  assert.ok(sinks.usageRows.length > 0, "no usage row recorded");
  for (const row of sinks.usageRows) {
    assert.equal(row.tokens?.cost_in_usd_ticks, 123456, `usage row: ${JSON.stringify(row)}`);
  }
});

test("the hosted tools receive the request's API key even when the request opts out of memory", async () => {
  // memoryOwnerId is null when the request sends x-omniroute-no-memory: the skills owner falls
  // back to "local", but search scope and cost must still follow the key that sent the request.
  const openaiBody = {
    id: "chatcmpl-2",
    object: "chat.completion",
    model: "grok-4",
    choices: [
      { index: 0, message: { role: "assistant", content: "hello" }, finish_reason: "stop" },
    ],
    usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
  };
  const wire = { model: "grok-4", messages: [{ role: "user", content: "hi" }] };
  const sinks = { usageRows: [], attempts: [], statsUsage: [], errors: [] };
  const contexts: Array<Record<string, unknown>> = [];
  const result = await runNonStreamingResponse(
    buildDeps(openaiBody, sinks, {
      provider: "xai",
      model: "grok-4",
      effectiveModel: "grok-4",
      currentModel: "grok-4",
      body: wire,
      translatedBody: wire,
      finalBody: wire,
      sourceFormat: "openai",
      targetFormat: "openai",
      clientResponseFormat: "openai",
      isClaudeCodeCompatible: false,
      triedModels: new Set(["grok-4"]),
      apiKeyInfo: { id: "key-from-request", name: "chat key" },
      memoryOwnerId: null,
      webSearchFallbackPlan: { toolName: "web_search" },
      handleToolCallExecution: async (response, _modelId, context) => {
        contexts.push(context);
        return response;
      },
    })
  );
  assert.deepEqual(sinks.errors.map(String), []);
  assert.equal(result.response.success, true);
  assert.equal(contexts.length, 1);
  assert.equal(contexts[0].apiKeyId, "local");
  assert.equal(contexts[0].requestApiKeyId, "key-from-request");
});

/**
 * OMNIROUTE_EXECUTION_EXPIRATION_MS — opt-in scaling of the execution
 * deadline for large non-streaming generations.
 *
 * A non-streaming request that legitimately asks for tens of thousands of
 * output tokens can still be mid-decode when the base execution deadline
 * fires — the client gets a hard 504 while the upstream was healthy and
 * working (observed with max_tokens=32768 non-stream vision requests killed
 * at exactly the base deadline, repeatedly). With the env set to "auto" the
 * deadline scales by max_tokens at a conservative ~20ms/token decode floor
 * (50 tok/s), capped at 15 min before applying the base deadline. Unset (the
 * default) adds no floor, preserving the configured execution deadline.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import Bottleneck from "bottleneck";

const testDataDir = mkdtempSync(join(tmpdir(), "omniroute-execution-expiration-"));
process.env.DATA_DIR = testDataDir;

const rateLimitManager = await import("../../open-sse/services/rateLimitManager.ts");
const { computeNonStreamExecutionExpirationMs } = rateLimitManager;
const { executeProviderRequest } =
  await import("../../open-sse/handlers/chatCore/executeProviderRequest.ts");
const { resolveResilienceSettings } = await import("../../src/lib/resilience/settings.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
  rmSync(testDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("unset or empty env adds no floor", () => {
  assert.equal(computeNonStreamExecutionExpirationMs(120_000, 32_768, {}), undefined);
  assert.equal(computeNonStreamExecutionExpirationMs(120_000, 0, {}), undefined);
  for (const empty of ["", "  "]) {
    assert.equal(
      computeNonStreamExecutionExpirationMs(120_000, 32_768, {
        OMNIROUTE_EXECUTION_EXPIRATION_MS: empty,
      }),
      undefined
    );
  }
});

test("provider requests use the execution deadline when the queue wait is longer", async (t) => {
  const envName = "OMNIROUTE_EXECUTION_EXPIRATION_MS";
  const originalEnv = process.env[envName];
  const connectionId = "execution-expiration-connection";
  t.after(async () => {
    if (originalEnv === undefined) delete process.env[envName];
    else process.env[envName] = originalEnv;
    await rateLimitManager.__resetRateLimitManagerForTests();
    rateLimitManager.refreshConnectionRateLimits(connectionId, null);
  });

  const expirations: (number | undefined)[] = [];
  rateLimitManager.__setLimiterFactoryForTests((options) => {
    const limiter = new Bottleneck(options);
    limiter.on("queued", ({ options: jobOptions }) => {
      expirations.push(jobOptions.expiration);
    });
    return limiter;
  });
  rateLimitManager.enableRateLimitProtection(connectionId);
  rateLimitManager.refreshConnectionRateLimits(connectionId, {
    maxWaitMs: 60_000,
    executionMaxWaitMs: 20_000,
  });

  const provider = "openai";
  const model = "test-model";
  const body = { model, max_tokens: 1_500, messages: [{ role: "user", content: "test" }] };
  const credentials = { connectionId, providerSpecificData: { timeoutMs: 10_000 } };
  const deps: Parameters<typeof executeProviderRequest>[0] = {
    agentGoalPolicy: {
      detected: false,
      readinessMaxTimeoutMs: 600_000,
      streamRecoveryEnabled: false,
    },
    assertManagedLeaseFence() {},
    buildUpstreamHeadersForExecute: () => ({}),
    clientRawRequest: {},
    clientResponseFormat: "chat.completions",
    connectionId,
    correlationId: null,
    credentials,
    dedupEnabled: false,
    dedupHash: null,
    effectiveModel: model,
    executor: { execute: async () => Response.json({}) },
    getExecutionCredentials: () => credentials,
    getExecutorClientHeaders: () => ({}),
    isModelScope: () => false,
    isOpencodeClient: false,
    log: null,
    model,
    onCredentialsRefreshed: null,
    pendingScope: { id: null, model, provider, connectionId },
    provider,
    providerRequestCapture: { capture() {}, body: (fallback) => fallback },
    rawBody: body,
    recordKeyHealthStatus() {},
    requestedModel: model,
    resilienceSettings: resolveResilienceSettings(null),
    settings: null,
    skipUpstreamRetry: false,
    stream: false,
    streamController: new AbortController(),
    targetFormat: "openai",
    trace() {},
    traceId: "execution-expiration",
    translatedBody: body,
    trustedEffortContext: {},
    upstreamStream: false,
    userAgent: undefined,
  };

  delete process.env[envName];
  await executeProviderRequest(deps);
  process.env[envName] = "auto";
  await executeProviderRequest(deps);

  assert.deepEqual(expirations, [20_000, 30_000]);
});

test("auto: large max_tokens scales the deadline past the base", () => {
  const ms = computeNonStreamExecutionExpirationMs(120_000, 32_768, {
    OMNIROUTE_EXECUTION_EXPIRATION_MS: "auto",
  });
  assert.equal(ms, 32_768 * 20, "32768 tok at the 20ms/token decode floor");
});

test("auto: a max_completion_tokens-only body still scales (rename from #1961)", async (t) => {
  // #1961 normalization renames max_tokens to max_completion_tokens for models that
  // reject the legacy field (o1/o3 family) before executeProviderRequest runs, so the
  // call site must look up the normalized field too — a bodyToSend carrying only
  // max_completion_tokens previously read 0 and kept the base deadline.
  const envName = "OMNIROUTE_EXECUTION_EXPIRATION_MS";
  const originalEnv = process.env[envName];
  const connectionId = "execution-expiration-rename-connection";
  t.after(async () => {
    if (originalEnv === undefined) delete process.env[envName];
    else process.env[envName] = originalEnv;
    await rateLimitManager.__resetRateLimitManagerForTests();
    rateLimitManager.refreshConnectionRateLimits(connectionId, null);
  });

  const expirations: (number | undefined)[] = [];
  rateLimitManager.__setLimiterFactoryForTests((options) => {
    const limiter = new Bottleneck(options);
    limiter.on("queued", ({ options: jobOptions }) => {
      expirations.push(jobOptions.expiration);
    });
    return limiter;
  });
  rateLimitManager.enableRateLimitProtection(connectionId);
  rateLimitManager.refreshConnectionRateLimits(connectionId, {
    maxWaitMs: 60_000,
    executionMaxWaitMs: 20_000,
  });

  const provider = "openai";
  const model = "test-model";
  const body = {
    model,
    max_completion_tokens: 1_500,
    messages: [{ role: "user", content: "test" }],
  };
  const credentials = { connectionId, providerSpecificData: { timeoutMs: 10_000 } };
  const deps: Parameters<typeof executeProviderRequest>[0] = {
    agentGoalPolicy: {
      detected: false,
      readinessMaxTimeoutMs: 600_000,
      streamRecoveryEnabled: false,
    },
    assertManagedLeaseFence() {},
    buildUpstreamHeadersForExecute: () => ({}),
    clientRawRequest: {},
    clientResponseFormat: "chat.completions",
    connectionId,
    correlationId: null,
    credentials,
    dedupEnabled: false,
    dedupHash: null,
    effectiveModel: model,
    executor: { execute: async () => Response.json({}) },
    getExecutionCredentials: () => credentials,
    getExecutorClientHeaders: () => ({}),
    isModelScope: () => false,
    isOpencodeClient: false,
    log: null,
    model,
    onCredentialsRefreshed: null,
    pendingScope: { id: null, model, provider, connectionId },
    provider,
    providerRequestCapture: { capture() {}, body: (fallback) => fallback },
    rawBody: body,
    recordKeyHealthStatus() {},
    requestedModel: model,
    resilienceSettings: resolveResilienceSettings(null),
    settings: null,
    skipUpstreamRetry: false,
    stream: false,
    streamController: new AbortController(),
    targetFormat: "openai",
    trace() {},
    traceId: "execution-expiration-rename",
    translatedBody: body,
    trustedEffortContext: {},
    upstreamStream: false,
    userAgent: undefined,
  };

  process.env[envName] = "auto";
  await executeProviderRequest(deps);
  assert.deepEqual(expirations, [30_000], "1500 tok * 20ms = 30s, above the 20s base");
});

test("auto: small max_tokens keeps the base deadline (floor semantics)", () => {
  assert.equal(
    computeNonStreamExecutionExpirationMs(120_000, 1024, {
      OMNIROUTE_EXECUTION_EXPIRATION_MS: "auto",
    }),
    120_000
  );
});

test("auto: deadline is capped at 15 minutes", () => {
  const ms = computeNonStreamExecutionExpirationMs(120_000, 1_000_000, {
    OMNIROUTE_EXECUTION_EXPIRATION_MS: "auto",
  });
  assert.equal(ms, 900_000);
});

test("auto: maxTokens=0/undefined keeps the base deadline", () => {
  for (const tokens of [0, undefined]) {
    assert.equal(
      computeNonStreamExecutionExpirationMs(120_000, tokens, {
        OMNIROUTE_EXECUTION_EXPIRATION_MS: "auto",
      }),
      120_000
    );
  }
});

test("numeric env is a fixed floor (ms)", () => {
  assert.equal(
    computeNonStreamExecutionExpirationMs(120_000, 32_768, {
      OMNIROUTE_EXECUTION_EXPIRATION_MS: "600000",
    }),
    600_000
  );
  assert.equal(
    computeNonStreamExecutionExpirationMs(120_000, 32_768, {
      OMNIROUTE_EXECUTION_EXPIRATION_MS: "0",
    }),
    0
  );
});

test("non-numeric (other than auto) and negative values are ignored", () => {
  for (const junk of ["junk", "-5", "1e999"]) {
    assert.equal(
      computeNonStreamExecutionExpirationMs(120_000, 32_768, {
        OMNIROUTE_EXECUTION_EXPIRATION_MS: junk,
      }),
      undefined
    );
  }
});

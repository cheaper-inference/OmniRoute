import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { cleanupTempDataDir } from "../_setup/tempDataDir.ts";

const TEST_DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-empty-upstream-error-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const providersDb = await import("../../src/lib/db/providers.ts");
const rateLimitManager = await import("../../open-sse/services/rateLimitManager.ts");
const { runProviderExecutionPipeline } =
  await import("../../open-sse/handlers/chatCore/providerExecutionPipeline.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

test.after(async () => {
  await rateLimitManager.__resetRateLimitManagerForTests();
  await cleanupTempDataDir(TEST_DATA_DIR);
});

// An upstream error can arrive with nothing in its body. It is then reported with no body. A body
// the upstream did send is reported, and read, as it came.

type Failure = { status?: number; upstreamErrorBody?: unknown };

const MODEL = "gemini-4-neon";
const jsonResponse = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

// One failed non-streaming attempt through the execution pipeline.
type PipelineInput = Parameters<typeof runProviderExecutionPipeline>[0];

async function pipelineError(provider: string, response: Response, sentBody: unknown) {
  let credentials: Record<string, unknown> = { connectionId: "c1" };
  const outcome = await runProviderExecutionPipeline({
    policy: { allowAccountRotation: false, allowModelFallback: false },
    target: {
      provider,
      requestedModel: "m",
      sourceFormat: "openai",
      targetFormat: "openai",
      stream: false,
    },
    connection: {
      initialConnectionId: "c1",
      getCurrentConnectionId: () => "c1",
      getCredentials: () => credentials,
      replaceCredentials: (next: Record<string, unknown>) => {
        credentials = next;
      },
      onCredentialsRefreshed: () => {},
      assertManagedLeaseFence: () => {},
    },
    wire: {
      body: { model: "m" },
      currentModel: "m",
      triedModels: new Set(["m"]),
      setBodyAndModel: () => {},
    },
    state: {
      updatePendingStage() {},
      recordRateLimitHeaders() {},
      recordRateLimitBody() {},
      async writeTerminalStatus() {},
      persistConnectionPatch() {},
      setConnectionRateLimitedUntil() {},
      lockModel() {},
      async recordAntigravityQuotaState() {},
      markAccountSemaphoreBlocked() {},
      isolateProbeFailures: () => false,
    },
    sendProviderAttempt: async () => ({
      response,
      url: "https://upstream.test",
      headers: {},
      transformedBody: sentBody,
    }),
  } as unknown as PipelineInput);
  assert.equal(outcome.kind, "error");
  return (outcome as Extract<typeof outcome, { kind: "error" }>).result as Failure;
}

for (const [label, upstreamBody] of [
  ["no body", null],
  ["an empty string", ""],
  ["only whitespace", " \n"],
  ["an empty object", "{}"],
  ["an empty array", "[]"],
] as const) {
  test(`an upstream error with ${label} is reported with an empty body`, async () => {
    const result = await pipelineError("gemini", new Response(upstreamBody, { status: 429 }), {
      model: "m",
      marker: "request-only",
    });
    assert.equal(result.status, 429);
    assert.equal(result.upstreamErrorBody, null);
  });
}

test("an upstream error body is reported as the upstream sent it", async () => {
  const upstream = {
    error: { code: 429, message: "Quota exceeded.", status: "RESOURCE_EXHAUSTED" },
  };
  const result = await pipelineError("gemini", jsonResponse(429, upstream), { model: "m" });
  assert.deepEqual(result.upstreamErrorBody, upstream);
});

// One non-streaming request through the chat handler, in the provider's own format.
type ChatCoreArgs = Parameters<typeof handleChatCore>[0];
const quiet = { debug() {}, info() {}, warn() {}, error() {} };

async function chatAttempt(connectionId: string, upstream: () => Response) {
  const body = { contents: [{ role: "user", parts: [{ text: "hi" }] }] };
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => upstream()) as typeof fetch;
  try {
    return (await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "gemini", model: MODEL, extendedContext: false },
      credentials: { apiKey: "synthetic-key", connectionId },
      log: quiet,
      clientRawRequest: {
        endpoint: `/v1beta/models/${MODEL}:generateContent`,
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json" }),
      },
      userAgent: "unit-test",
      isCombo: false,
      reasoningTransportFallback: "drop",
    } as unknown as ChatCoreArgs)) as Failure;
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("a retry delay in the upstream's own error body still pauses the rate limiter", async () => {
  const conn = (await providersDb.createProviderConnection({
    provider: "gemini",
    authType: "apikey",
    name: "gemini 1",
    apiKey: "synthetic-key-1",
    testStatus: "active",
  })) as { id: string };
  rateLimitManager.enableRateLimitProtection(conn.id);
  const result = await chatAttempt(conn.id, () =>
    jsonResponse(503, {
      error: {
        code: 503,
        message: "The model is overloaded.",
        status: "UNAVAILABLE",
        details: [{ retryDelay: "20s" }],
      },
    })
  );
  assert.equal(result.status, 503);
  const limiter = await rateLimitManager.__getLimiterStateForTests("gemini", conn.id, MODEL);
  assert.equal(limiter?.reservoir, 0);
});

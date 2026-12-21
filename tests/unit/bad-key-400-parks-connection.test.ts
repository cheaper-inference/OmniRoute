import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { cleanupTempDataDir } from "../_setup/tempDataDir.ts";

const TEST_DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-bad-key-400-"));
process.env.DATA_DIR = TEST_DATA_DIR;
test.after(() => cleanupTempDataDir(TEST_DATA_DIR));

const providersDb = await import("../../src/lib/db/providers.ts");
const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");
const { classifyProviderError, PROVIDER_ERROR_TYPES } =
  await import("../../open-sse/services/errorClassifier.ts");
const { runProviderExecutionPipeline } =
  await import("../../open-sse/handlers/chatCore/providerExecutionPipeline.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

// What the chat handler passes on a failed attempt: the extracted upstream message as the error
// text, and the parsed upstream body next to it.
const geminiError = (message: string, reason?: string) => ({
  error: {
    code: 400,
    message,
    status: "INVALID_ARGUMENT",
    ...(reason
      ? {
          details: [
            {
              "@type": "type.googleapis.com/google.rpc.ErrorInfo",
              reason,
              domain: "googleapis.com",
            },
          ],
        }
      : {}),
  },
});

type StructuredError = { code?: string | null; type?: string | null };

async function failedAttempt(
  provider: string,
  name: string,
  message: string,
  body: unknown,
  structuredError: StructuredError = { code: undefined, type: undefined }
) {
  const conn = (await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name,
    apiKey: "synthetic-key",
    testStatus: "active",
  })) as { id: string };
  const verdict = await markAccountUnavailable(
    conn.id,
    400,
    message,
    provider,
    "some-model",
    null,
    { structuredError, upstreamErrorBody: body }
  );
  const after = await providersDb.getProviderConnectionById(conn.id);
  return { verdict, testStatus: after?.testStatus };
}

test("an expired Gemini key (400) moves on to the next account and parks the connection as expired", async () => {
  const message = "API key expired. Please renew the API key.";
  for (const reason of ["API_KEY_INVALID", "API_KEY_EXPIRED"]) {
    const { verdict, testStatus } = await failedAttempt(
      "gemini",
      `gemini expired ${reason}`,
      message,
      geminiError(message, reason)
    );
    assert.equal(verdict.shouldFallback, true, reason);
    assert.equal(testStatus, "expired", reason);
  }
});

test("a 400 that only mentions a bad key in its text does not park the connection", async () => {
  // A synthetic answer: the wording sits inside the message, as when a request field is echoed back.
  // xAI is not covered here: this path treats every xAI 400 as a request-shape error and never
  // parks the connection for it (src/sse/services/requestShape.ts).
  const geminiMention =
    "Invalid JSON payload received. Unknown name \"API key not valid\" at 'contents[0]': Cannot find field.";
  const gemini = await failedAttempt(
    "gemini",
    "gemini mention",
    geminiMention,
    geminiError(geminiMention)
  );
  assert.notEqual(gemini.testStatus, "expired");
});

// One failed non-streaming attempt through the execution pipeline. The chat handler hands the
// pipeline's error fields and the body it reports to markAccountUnavailable, as done below.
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
  return (outcome as Extract<typeof outcome, { kind: "error" }>).result;
}

const parkAfterPipeline = (name: string, result: Awaited<ReturnType<typeof pipelineError>>) =>
  failedAttempt("gemini", name, result.rawMessage ?? "", result.upstreamErrorBody, {
    code: result.errorCode,
    type: result.errorType,
  });

test("a bad-key 400 read by the execution pipeline still parks the connection", async () => {
  const message = "API key expired. Please renew the API key.";
  const result = await pipelineError(
    "gemini",
    new Response(JSON.stringify(geminiError(message, "API_KEY_INVALID")), {
      status: 400,
      headers: { "content-type": "application/json" },
    }),
    { contents: [] }
  );
  const { verdict, testStatus } = await parkAfterPipeline("gemini pipeline bad key", result);
  assert.equal(verdict.shouldFallback, true);
  assert.equal(testStatus, "expired");
});

// The pipeline reports the request it sent where an upstream error has no body. That request is not
// the upstream's answer, whatever its fields are.
const SENT = {
  contents: [{ role: "user", parts: [{ text: "hi" }] }],
  ...geminiError("field of the request", "API_KEY_INVALID"),
};
for (const [label, sentBody] of [
  ["an object", SENT],
  ["text", JSON.stringify(SENT)],
] as const) {
  test(`a 400 with no body is not read from the request that was sent (${label})`, async () => {
    const result = await pipelineError("gemini", new Response("", { status: 400 }), sentBody);
    assert.equal(result.status, 400);
    const { testStatus } = await parkAfterPipeline(`gemini empty 400, ${label}`, result);
    assert.notEqual(testStatus, "expired");
    assert.notEqual(
      classifyProviderError(400, result.rawMessage, "gemini", result.upstreamErrorBody),
      PROVIDER_ERROR_TYPES.UNAUTHORIZED
    );
  });
}

type ChatCoreArgs = Parameters<typeof handleChatCore>[0];
type ChatCoreFailure = {
  status?: number;
  rawMessage?: string;
  error?: unknown;
  errorCode?: string | null;
  errorType?: string | null;
  upstreamErrorBody?: unknown;
};

test("a 400 with no body is not read from the request, through the chat handler", async () => {
  // The same check on a whole request in the provider's own format: the body the handler reports
  // must still be known as the request by the time the account is judged.
  const model = "gemini-4-neon";
  const quiet = { debug() {}, info() {}, warn() {}, error() {} };
  const originalFetch = globalThis.fetch;
  const sent: string[] = [];
  globalThis.fetch = (async (_url: unknown, init: { body?: unknown } = {}) => {
    sent.push(typeof init.body === "string" ? init.body : "");
    return new Response("", { status: 400 });
  }) as typeof fetch;
  let result: ChatCoreFailure;
  try {
    result = (await handleChatCore({
      body: structuredClone(SENT),
      modelInfo: { provider: "gemini", model, extendedContext: false },
      credentials: { apiKey: "synthetic-key", connectionId: "c1" },
      log: quiet,
      clientRawRequest: {
        endpoint: `/v1beta/models/${model}:generateContent`,
        body: structuredClone(SENT),
        headers: new Headers({ accept: "application/json" }),
      },
      userAgent: "unit-test",
      isCombo: false,
      reasoningTransportFallback: "drop",
    } as unknown as ChatCoreArgs)) as ChatCoreFailure;
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.equal(result.status, 400);
  assert.ok(
    sent.some((body) => body.includes("API_KEY_INVALID")),
    "the request must reach the upstream with its fields"
  );
  // What the chat route passes to markAccountUnavailable for this result.
  const errorText = String(result.rawMessage ?? result.error ?? "");
  const { testStatus } = await failedAttempt(
    "gemini",
    "gemini empty 400, chat handler",
    errorText,
    result.upstreamErrorBody,
    { code: result.errorCode, type: result.errorType }
  );
  assert.notEqual(testStatus, "expired");
  assert.notEqual(
    classifyProviderError(400, errorText, "gemini", result.upstreamErrorBody),
    PROVIDER_ERROR_TYPES.UNAUTHORIZED
  );
});

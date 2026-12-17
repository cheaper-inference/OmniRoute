// #20520: OpenRouter answers a provider-side rejection with
// {error: {message: "Provider returned error", metadata: {provider_name, raw}}}. The call log
// kept only "Provider returned error", so the cause of an intermittent 422 could not be found.
// The call log error now carries the provider name and a bounded excerpt of `raw`; the
// client-facing error body is not touched (owner decision on #20661).
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { CALL_LOG_SETTLE_TIMEOUT_MS } from "../helpers/callLogSettle.ts";

const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-20520-call-log-error-test-"));
process.env.DATA_DIR = testDataDir;

const coreDb = await import("../../src/lib/db/core.ts");
const { getCallLogById, getCallLogs } = await import("../../src/lib/usage/callLogs.ts");
const { persistAttemptLogs } = await import("../../open-sse/handlers/chatCore/attemptLogging.ts");

before(async () => {
  await coreDb.ensureDbInitialized();
});

after(() => {
  coreDb.resetDbInstance();
  fs.rmSync(testDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function ctx(id: string, overrides: Record<string, unknown> = {}) {
  return {
    traceId: id,
    provider: "openrouter",
    connectionId: "conn-or",
    model: "cohere/north-mini-code:free",
    skillRequestId: "skill-20520",
    detailedLoggingEnabled: false,
    reqLogger: null,
    pendingRequestId: id,
    clientRawRequest: { endpoint: "/v1/chat/completions", headers: {} },
    requestedModel: "openrouter/cohere/north-mini-code:free",
    credentials: { connectionId: "conn-or" },
    startTime: Date.now(),
    body: { messages: [{ role: "user", content: "hi" }] },
    sourceFormat: "openai",
    targetFormat: "openai",
    comboName: null,
    comboStepId: null,
    comboExecutionKey: null,
    tokensCompressed: 0,
    apiKeyInfo: { id: "key-20520", name: "Key 20520" },
    noLogEnabled: false,
    ...overrides,
  } as Parameters<typeof persistAttemptLogs>[1];
}

function openRouterRejection(metadata: Record<string, unknown>) {
  return { error: { message: "Provider returned error", code: 422, metadata } };
}

async function pollForCallLog(traceId: string) {
  const deadline = Date.now() + CALL_LOG_SETTLE_TIMEOUT_MS;
  while (Date.now() < deadline) {
    const rows = await getCallLogs({ correlationId: traceId, limit: 5 });
    if (rows[0]?.id) {
      const row = await getCallLogById(rows[0].id);
      if (row) return row as Record<string, unknown>;
    }
    await new Promise((r) => setTimeout(r, 20));
  }
  return null;
}

test("the call log error names the provider and quotes OpenRouter's metadata.raw (#20520)", async () => {
  const id = "call-log-20520-raw";
  persistAttemptLogs(
    {
      status: 422,
      error: "[422]: Provider returned error",
      providerResponse: openRouterRejection({
        provider_name: "Cohere",
        raw: '{"message":"invalid request: too many tools, max 128"}',
      }),
    },
    ctx(id)
  );
  const row = await pollForCallLog(id);
  assert.ok(row, "call log row was written");
  assert.equal(
    row.error,
    '[422]: Provider returned error (Cohere: {"message":"invalid request: too many tools, max 128"})'
  );
});

test("a long or structured metadata.raw is collapsed and cut to a bounded excerpt", async () => {
  const id = "call-log-20520-long";
  persistAttemptLogs(
    {
      status: 422,
      error: "Provider returned error",
      providerResponse: openRouterRejection({
        raw: { message: `bad   field ${"word ".repeat(100)}` },
      }),
    },
    ctx(id)
  );
  const row = await pollForCallLog(id);
  assert.ok(row, "call log row was written");
  const error = String(row.error);
  const excerpt = error.slice("Provider returned error (".length, -1);
  assert.equal(excerpt.length, 301);
  assert.ok(excerpt.startsWith('{"message":"bad field word word'), excerpt);
  assert.ok(error.endsWith("…)"), error);
});

test("without metadata, or with no-log on, the call log error stays as it was", async () => {
  const plain = "call-log-20520-plain";
  persistAttemptLogs(
    {
      status: 400,
      error: "bad request",
      providerResponse: { error: { message: "bad request", type: "invalid_request_error" } },
    },
    ctx(plain)
  );
  const noLog = "call-log-20520-nolog";
  persistAttemptLogs(
    {
      status: 422,
      error: "Provider returned error",
      providerResponse: openRouterRejection({ provider_name: "Cohere", raw: "echoed prompt" }),
    },
    ctx(noLog, { noLogEnabled: true })
  );
  const plainRow = await pollForCallLog(plain);
  const noLogRow = await pollForCallLog(noLog);
  assert.equal(plainRow?.error, "bad request");
  assert.equal(noLogRow?.error, "Provider returned error");
});

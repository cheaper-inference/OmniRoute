// #20520: OpenRouter answers a provider-side rejection with
// {error: {message: "Provider returned error", metadata: {provider_name, raw}}}. The call log
// kept only "Provider returned error", so the cause of an intermittent 422 could not be found.
// The local call log detail now carries the provider name and a bounded excerpt of `raw`. The
// summary column, which the Logs list shows and every log export carries even without bodies,
// gets only the provider name, because `raw` can echo the prompt (owner decision on #23272).
// The client-facing error body is not touched (owner decision on #20661).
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
const { getCallLogsForExport } = await import("../../src/lib/usage/callLogExportQueries.ts");
const { persistAttemptLogs } = await import("../../open-sse/handlers/chatCore/attemptLogging.ts");
const { GET: getManagementLog } = await import("../../src/app/api/logs/[id]/route.ts");
const { projectOutboundRequestShape } = await import("../../src/lib/usage/outboundRequestShape.ts");
const { appendOutboundRequestShape } = await import("../../src/lib/usage/callLogDetailResolver.ts");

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

const ECHO_KEY = `sk-ant-api03-${"A".repeat(24)}`;
const ECHOED_PROMPT_RAW = `{"message":"rejected input: please email john.doe@example.com about my order, token ${ECHO_KEY}"}`;
const ECHOED_PROMPT_PIECES = [
  "john.doe@example.com",
  "please email",
  "about my order",
  "rejected input",
  ECHO_KEY,
];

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

/** The Logs list row: its `error` is the stored summary column. */
async function pollForSummary(traceId: string) {
  const deadline = Date.now() + CALL_LOG_SETTLE_TIMEOUT_MS;
  while (Date.now() < deadline) {
    const rows = await getCallLogs({ correlationId: traceId, limit: 5 });
    if (rows[0]?.id) return rows[0] as Record<string, unknown>;
    await new Promise((r) => setTimeout(r, 20));
  }
  return null;
}

/** The local detail, once its artifact is written: its `error` is the artifact's. */
async function pollForDetail(id: string) {
  const deadline = Date.now() + CALL_LOG_SETTLE_TIMEOUT_MS;
  while (Date.now() < deadline) {
    const row = (await getCallLogById(id)) as Record<string, unknown> | null;
    if (row?.detailState === "ready") return row;
    await new Promise((r) => setTimeout(r, 20));
  }
  return null;
}

test("the call log detail quotes OpenRouter's metadata.raw and the summary names only the provider (#20520)", async () => {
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
  const summary = await pollForSummary(id);
  assert.ok(summary, "call log row was written");
  assert.equal(summary.error, "[422]: Provider returned error (Cohere)");
  const detail = await pollForDetail(String(summary.id));
  assert.ok(detail, "call log detail was written");
  assert.equal(
    detail.error,
    '[422]: Provider returned error (Cohere: {"message":"invalid request: too many tools, max 128"})'
  );
});

test("a long or structured metadata.raw is collapsed and cut to a bounded excerpt in the detail", async () => {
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
  const summary = await pollForSummary(id);
  assert.ok(summary, "call log row was written");
  assert.equal(summary.error, "Provider returned error");
  const detail = await pollForDetail(String(summary.id));
  assert.ok(detail, "call log detail was written");
  const error = String(detail.error);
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

test("an upstream error body that echoes the prompt leaves only the provider name in the summary (#23272)", async () => {
  const id = "call-log-23272-echo";
  persistAttemptLogs(
    {
      status: 422,
      error: "[422]: Provider returned error",
      providerResponse: openRouterRejection({ provider_name: "Cohere", raw: ECHOED_PROMPT_RAW }),
    },
    ctx(id)
  );
  const summary = await pollForSummary(id);
  assert.ok(summary, "call log row was written");
  assert.equal(summary.error, "[422]: Provider returned error (Cohere)");
  for (const piece of ECHOED_PROMPT_PIECES) {
    assert.ok(!String(summary.error).includes(piece), `summary leaks ${piece}`);
  }
  // The local detail keeps the sanitized excerpt: the key is redacted there.
  const detail = await pollForDetail(String(summary.id));
  assert.ok(detail, "call log detail was written");
  const detailError = String(detail.error);
  assert.ok(detailError.startsWith("[422]: Provider returned error (Cohere: "), detailError);
  assert.ok(detailError.includes("rejected input: please email"), detailError);
  assert.ok(!detailError.includes(ECHO_KEY), detailError);
});

test("an upstream provider_name is kept on one line and cut at 64 characters in the summary (#23272)", async () => {
  const id = "call-log-23272-provider-name";
  const firstLine = `Cohere ${"padding ".repeat(9)}leak.me@example.com`;
  const providerName = `${firstLine}\n${"tail ".repeat(40)}`.slice(0, 200);
  assert.equal(providerName.length, 200);
  assert.ok(providerName.indexOf("leak.me@example.com") > 64);
  persistAttemptLogs(
    {
      status: 422,
      error: "[422]: Provider returned error",
      providerResponse: openRouterRejection({ provider_name: providerName, raw: "rejected" }),
    },
    ctx(id)
  );
  const summary = await pollForSummary(id);
  assert.ok(summary, "call log row was written");
  const error = String(summary.error);
  const prefix = "[422]: Provider returned error (";
  assert.ok(error.startsWith(prefix) && error.endsWith(")"), error);
  const name = error.slice(prefix.length, -1);
  assert.ok(name.length <= 64, `provider name is ${name.length} characters`);
  assert.equal(name, `Cohere ${"padding ".repeat(9)}`.slice(0, 64).trimEnd());
  assert.ok(!/[\r\n]/.test(error), error);
  assert.ok(!error.includes("leak.me@example.com"), error);
});

test("a log export without bodies carries only the provider name, not the upstream error body (#23272)", async () => {
  const id = "call-log-23272-export";
  persistAttemptLogs(
    {
      status: 422,
      error: "[422]: Provider returned error",
      providerResponse: openRouterRejection({ provider_name: "Cohere", raw: ECHOED_PROMPT_RAW }),
    },
    ctx(id)
  );
  const summary = await pollForSummary(id);
  assert.ok(summary, "call log row was written");
  assert.ok(await pollForDetail(String(summary.id)), "call log detail was written");
  const exported = getCallLogsForExport(coreDb.getDbInstance(), 0, 1000).find(
    (row) => row.record.id === summary.id
  );
  assert.ok(exported, "the row is exported");
  assert.equal(exported.record.errorSummary, "[422]: Provider returned error (Cohere)");
  assert.equal(exported.record.responseBody, null);
  assert.equal(exported.record.pipelineError, null);
  const serialized = JSON.stringify(exported.record);
  for (const piece of ECHOED_PROMPT_PIECES) {
    assert.ok(!serialized.includes(piece), `export leaks ${piece}`);
  }
});

const OUTBOUND_SHAPE =
  /Outbound request shape: messages=2, tools=3, output token limit=present, stream options=present, reasoning options=present/;
const SHAPE_LOG_MARKER = /Outbound request shape:/;
const OUTBOUND_FIXTURE = {
  messages: [{ content: "fixture-message-value" }, { content: "fixture-second-value" }],
  tools: [{ name: "fixture-tool-value" }, {}, {}],
  max_completion_tokens: 24681,
  stream_options: { include_usage: true },
  reasoning_effort: "fixture-effort-value",
  extra: "fixture-extra-value",
};

async function persistShapeFixture(
  id: string,
  overrides: Record<string, unknown> = {},
  status = 422,
  providerRequestCaptured = true
) {
  persistAttemptLogs(
    {
      status,
      error: `[${status}]: fixture rejection`,
      providerRequest: OUTBOUND_FIXTURE,
      providerRequestCaptured,
      providerResponse: { error: { message: "fixture upstream response" } },
      clientResponse: { error: { message: "fixture public response" } },
      cacheSource: "upstream",
    },
    ctx(id, { detailedLoggingEnabled: true, ...overrides })
  );
  const summary = await pollForSummary(id);
  assert.ok(summary);
  return { logId: String(summary.id), summary };
}

async function managementError(id: string) {
  // This fixture calls the same management handler as the Logs drawer, without network/auth I/O.
  const response = await getManagementLog(undefined as unknown as Request, { params: { id } });
  assert.equal(response.status, 200);
  const detail = (await response.json()) as Record<string, unknown>;
  return { error: String(detail.error), status: detail.status };
}

test("dashboard detail adds only the captured outbound shape to an opted-in 422", async () => {
  const { logId, summary } = await persistShapeFixture("call-log-20520-shape");
  const ordinaryDetail = await pollForDetail(logId);
  assert.ok(ordinaryDetail);
  assert.equal(ordinaryDetail.error, "[422]: fixture rejection");
  assert.equal(summary.error, ordinaryDetail.error);
  const { error, status } = await managementError(logId);
  assert.equal(status, 422);
  assert.match(error, OUTBOUND_SHAPE);
  assert.doesNotMatch(
    error,
    /fixture-(message|second|tool|effort|extra)-value|24681|include_usage/
  );
});

test("outbound request shape is absent without detail capture, on no-log/video, and off status 422", async () => {
  for (const scenario of [
    { key: "shape-off", settings: { detailedLoggingEnabled: false } },
    { key: "shape-nolog", settings: { noLogEnabled: true } },
    { key: "shape-video", settings: { videoContentRemoved: true } },
    { key: "shape-other-status", settings: {}, status: 400 },
    { key: "shape-unobserved", settings: {}, captured: false },
  ]) {
    const { logId } = await persistShapeFixture(
      `call-log-20520-${scenario.key}`,
      scenario.settings,
      scenario.status,
      scenario.captured
    );
    if (scenario.key !== "shape-nolog") await pollForDetail(logId);
    assert.doesNotMatch((await managementError(logId)).error, SHAPE_LOG_MARKER);
  }
});

test("shape projection ignores unsupported input and never evaluates payload accessors", () => {
  for (const value of [null, "synthetic request", [], { tools: "not a list" }]) {
    assert.equal(projectOutboundRequestShape(value), null);
  }
  let reads = 0;
  const fixture = {
    get messages() {
      reads++;
      return [];
    },
    get max_tokens() {
      reads++;
      return 1;
    },
  };
  const shape = projectOutboundRequestShape(fixture);
  assert.equal(shape?.messages, undefined);
  assert.equal(shape?.outputLimit, true);
  assert.equal(reads, 0);
  assert.equal(
    appendOutboundRequestShape("original fixture error", { outputLimit: "not a flag" }),
    "original fixture error"
  );
});

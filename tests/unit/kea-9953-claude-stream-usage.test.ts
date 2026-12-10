import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";
import { CALL_LOG_SETTLE_TIMEOUT_MS } from "../helpers/callLogSettle.ts";

// KEA-9953 regression guard: native Claude streaming (POST /v1/messages, stream: true) through
// Cheaper Inference keeps the upstream-reported usage on the client wire and in the persisted
// call log / usage_history rows, with a price; a stream without usage is recorded as estimated.
const testRoot = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kea-9953-"));
const originalDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = path.join(testRoot, "data");
fs.mkdirSync(process.env.DATA_DIR);

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { waitForCallLogSaves, getCallLogs } = await import("../../src/lib/usage/callLogs.ts");
const { getUsageHistory } = await import("../../src/lib/usage/usageHistory.ts");
const { calculateCostDetailed } = await import("../../src/lib/usage/costCalculator.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

const MODEL = "claude-haiku-4.5";
const PROVIDER = "cheaperinference";
const UPSTREAM_URL = "https://api.cheaperinference.com/v1/messages";

type UpstreamUsage = { input_tokens?: number; output_tokens?: number };

type EvidenceSide = { source?: string; method?: string };
type UsageEvidence = { input?: EvidenceSide; output?: EvidenceSide };

type ClientUsage = UpstreamUsage & { estimated?: boolean; usage_evidence?: UsageEvidence };
type ClientEvent = { type?: string; message?: { usage?: ClientUsage }; usage?: ClientUsage };

type CallLogRow = {
  connectionId?: string | null;
  tokens: { in: number; out: number };
  usageEvidence: UsageEvidence;
  estimated: boolean;
};

type UsageHistoryRow = {
  connectionId?: string | null;
  tokens: { input: number; output: number };
  usageEvidence?: UsageEvidence;
  estimated: boolean;
  calculatedCostUsd?: number | null;
};

type ChatCoreSuccess = { success: true; response: Response };

function sse(events: Record<string, unknown>[]) {
  return events.map((e) => `event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`).join("");
}

function upstreamEvents(
  model: string,
  startUsage: UpstreamUsage | null,
  deltaUsage: UpstreamUsage | null
) {
  const message: Record<string, unknown> = {
    id: "msg_kea9953",
    type: "message",
    role: "assistant",
    model,
    content: [],
    stop_reason: null,
    stop_sequence: null,
  };
  if (startUsage) message.usage = startUsage;
  const delta: Record<string, unknown> = {
    type: "message_delta",
    delta: { stop_reason: "end_turn", stop_sequence: null },
  };
  if (deltaUsage) delta.usage = deltaUsage;
  return sse([
    { type: "message_start", message },
    { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
    { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "Hi" } },
    { type: "content_block_stop", index: 0 },
    delta,
    { type: "message_stop" },
  ]);
}

function clientBody(model: string) {
  return {
    model: `${PROVIDER}/${model}`,
    max_tokens: 64,
    stream: true,
    system: "You are a terse assistant. Answer with a single word whenever possible, please.",
    messages: [{ role: "user", content: "Say hi in one word, nothing else at all, thank you." }],
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseClientSse(text: string): ClientEvent[] {
  const events: ClientEvent[] = [];
  for (const line of text.split("\n")) {
    if (!line.startsWith("data:")) continue;
    const raw = line.slice(5).trim();
    if (!raw || raw === "[DONE]") continue;
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      continue;
    }
    if (isRecord(parsed)) events.push(parsed as ClientEvent);
  }
  return events;
}

function isChatCoreSuccess(value: unknown): value is ChatCoreSuccess {
  return isRecord(value) && value.success === true && value.response instanceof Response;
}

function asRows<T>(value: unknown): T[] {
  assert.ok(Array.isArray(value), "expected an array of rows");
  return value as T[];
}

function rowFor<T extends { connectionId?: string | null }>(rows: T[], connectionId: string): T {
  const matches = rows.filter((row) => row.connectionId === connectionId);
  assert.equal(matches.length, 1, `one row for ${connectionId}`);
  return matches[0];
}

test.after(async () => {
  try {
    await waitForCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS);
  } finally {
    resetDbInstance();
    if (originalDataDir === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = originalDataDir;
    fs.rmSync(testRoot, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

async function scenario(
  t: TestContext,
  id: string,
  startUsage: UpstreamUsage | null,
  deltaUsage: UpstreamUsage | null,
  model = MODEL
) {
  const connectionId = `conn-kea-9953-${id}`;
  const urls: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: URL | string) => {
    const target = String(url);
    urls.push(target);
    const events =
      target === UPSTREAM_URL
        ? upstreamEvents(model, startUsage, deltaUsage)
        : chatEventsWithoutUsage(model);
    return new Response(events, {
      status: 200,
      headers: { "content-type": "text/event-stream" },
    });
  });
  const body = clientBody(model);
  const result: unknown = await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider: PROVIDER, model, extendedContext: false },
    credentials: { apiKey: "cinf-test-key", connectionId },
    log: { debug() {}, info() {}, warn() {}, error() {} },
    clientRawRequest: {
      endpoint: "/v1/messages",
      body: structuredClone(body),
      headers: new Headers(),
    },
    userAgent: "kea-9953-test",
  } as never);
  assert.ok(isChatCoreSuccess(result), "handleChatCore succeeded");
  const events = parseClientSse(await result.response.text());
  await waitForCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS);
  let history: UsageHistoryRow[] = [];
  for (let i = 0; i < 40; i++) {
    history = asRows<UsageHistoryRow>(await getUsageHistory({})).filter(
      (r) => r.connectionId === connectionId
    );
    if (history.length) break;
    await new Promise((r) => setTimeout(r, 25));
  }
  const log = rowFor(asRows<CallLogRow>(await getCallLogs({})), connectionId);
  const hist = rowFor(history, connectionId);
  // Same token shape usageStats.calculateAggregateCost prices a usage_history row with.
  const price = await calculateCostDetailed(PROVIDER, model, {
    input: hist.tokens.input,
    output: hist.tokens.output,
  });
  const start = events.find((e) => e.type === "message_start");
  const delta = events.find((e) => e.type === "message_delta");
  return {
    urls,
    client: { start: start?.message?.usage ?? null, delta: delta?.usage ?? null },
    callLog: { tokens: log.tokens, usageEvidence: log.usageEvidence, estimated: log.estimated },
    history: {
      tokens: hist.tokens,
      usageEvidence: hist.usageEvidence,
      estimated: hist.estimated,
      calculatedCostUsd: hist.calculatedCostUsd,
    },
    price,
  };
}

function chatEventsWithoutUsage(model: string) {
  const chunk = { id: "chatcmpl_kea9953", object: "chat.completion.chunk", model };
  return (
    [
      {
        ...chunk,
        choices: [{ index: 0, delta: { role: "assistant", content: "Hi" }, finish_reason: null }],
      },
      { ...chunk, choices: [{ index: 0, delta: {}, finish_reason: "stop" }] },
    ]
      .map((event) => `data: ${JSON.stringify(event)}\n\n`)
      .join("") + "data: [DONE]\n\n"
  );
}

for (const model of [MODEL, "claude-haiku-5.5"]) {
  test(`${model}: Messages stream reports 38 input and 1 output token and is priced`, async (t) => {
    // Anthropic typically reports input in message_start and output in message_delta.
    const o = await scenario(
      t,
      `A-${model}`,
      { input_tokens: 38, output_tokens: 0 },
      { output_tokens: 1 },
      model
    );
    assert.equal(o.callLog.estimated, false);
    assert.deepEqual(o.urls, [UPSTREAM_URL]);
    assert.deepEqual(o.client.start, { input_tokens: 38, output_tokens: 0 });
    assert.deepEqual(o.client.delta, { output_tokens: 1 });
    assert.equal(o.callLog.tokens.in, 38);
    assert.equal(o.callLog.tokens.out, 1);
    assert.equal(o.callLog.usageEvidence.input.source, "reported");
    assert.equal(o.callLog.usageEvidence.output.source, "reported");
    assert.equal(o.history.tokens.input, 38);
    assert.equal(o.history.tokens.output, 1);
    assert.equal(o.history.estimated, false);
    assert.equal(o.price.priced, true);
    assert.ok(o.price.costUsd > 0);
  });
}

test("(B) message_start input 0 + message_delta input 38/output 1: recorded as reported 38/1 and priced", async (t) => {
  // Upstream sends input 0 in message_start and the real input/output counts only in message_delta.
  const o = await scenario(
    t,
    "B",
    { input_tokens: 0, output_tokens: 0 },
    { input_tokens: 38, output_tokens: 1 }
  );
  assert.deepEqual(o.urls, [UPSTREAM_URL]);
  assert.deepEqual(o.client.delta, { input_tokens: 38, output_tokens: 1 });
  assert.equal(o.callLog.tokens.in, 38);
  assert.equal(o.callLog.tokens.out, 1);
  assert.equal(o.callLog.usageEvidence.input.source, "reported");
  assert.equal(o.callLog.usageEvidence.output.source, "reported");
  assert.equal(o.callLog.estimated, false);
  assert.equal(o.history.tokens.input, 38);
  assert.equal(o.history.tokens.output, 1);
  assert.equal(o.history.estimated, false);
  assert.equal(o.price.priced, true);
  assert.ok(o.price.costUsd > 0);
});

test("(C) no usage in the stream: estimated input/output, still priced", async (t) => {
  // Upstream sends no usage at all, so the client wire and the persisted rows carry estimates.
  const o = await scenario(t, "C", null, null);
  assert.deepEqual(o.urls, [UPSTREAM_URL]);
  assert.equal(o.client.start, null);
  assert.equal(o.client.delta?.estimated, true);
  assert.equal(o.client.delta?.output_tokens, 1);
  assert.equal(o.client.delta?.usage_evidence?.input?.source, "estimated");
  assert.equal(o.client.delta?.usage_evidence?.output?.source, "estimated");
  assert.equal(o.callLog.estimated, true);
  assert.equal(o.callLog.usageEvidence.input.source, "estimated");
  assert.equal(o.callLog.usageEvidence.input.method, "request_body_heuristic");
  assert.equal(o.callLog.usageEvidence.output.source, "estimated");
  assert.equal(o.history.estimated, true);
  assert.ok(o.history.tokens.input > 0 && o.history.tokens.input !== 38);
  // Estimated tokens are still priced from the catalog (no estimated gate in CE).
  assert.equal(o.price.priced, true);
  assert.ok(o.price.costUsd > 0);
});

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-omitted-thinking-24257-"));
process.env.DATA_DIR = dataDir;

const { markEmptyTurnExecution, hasTrustedEmptyTurn } =
  await import("../../open-sse/utils/emptyTurnPolicy.ts");
const { validateResponseQuality } =
  await import("../../open-sse/services/combo/validateQuality.ts");

test.after(async () => {
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

function createLog() {
  return {
    debug: () => {},
    info: () => {},
    warn: () => {},
    error: () => {},
  };
}

function buildClaudeSseStream(events: Array<{ event: string; data: Record<string, unknown> }>) {
  const encoder = new TextEncoder();
  const text = events
    .map((entry) => `event: ${entry.event}\ndata: ${JSON.stringify(entry.data)}\n\n`)
    .join("");
  return new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode(text));
      controller.close();
    },
  });
}

function claudeEventsWithBlock(
  blockStart: Record<string, unknown>,
  deltas: Array<Record<string, unknown>>,
  stopReason: string
) {
  return [
    { event: "message_start", data: { type: "message_start", message: { id: "msg_1" } } },
    {
      event: "content_block_start",
      data: { type: "content_block_start", index: 0, content_block: blockStart },
    },
    ...deltas.map((delta) => ({
      event: "content_block_delta",
      data: { type: "content_block_delta", index: 0, delta },
    })),
    { event: "content_block_stop", data: { type: "content_block_stop", index: 0 } },
    {
      event: "message_delta",
      data: { type: "message_delta", delta: { stop_reason: stopReason } },
    },
    { event: "message_stop", data: { type: "message_stop" } },
  ];
}

test("#24257: Claude streaming end_turn with omitted thinking block passes empty-turn policy and quality validation", async () => {
  const events = claudeEventsWithBlock(
    { type: "thinking", thinking: "", signature: "" },
    [
      { type: "thinking_delta", thinking: "", estimated_tokens: 50 },
      { type: "signature_delta", signature: "sig_abc" },
    ],
    "end_turn"
  );

  const executed = markEmptyTurnExecution(
    new Response(buildClaudeSseStream(events), {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    }),
    "https://api.anthropic.com/v1/messages",
    { connectionId: "claude-oauth-1", apiKey: "synthetic" }
  );

  const result = await validateResponseQuality(executed, true, createLog(), null, null, () =>
    hasTrustedEmptyTurn(executed)
  );

  assert.equal(result.valid, true);
  assert.equal(hasTrustedEmptyTurn(executed), true);
  await result.clonedResponse?.body?.cancel().catch(() => {});
});

test("#24257: Claude streaming end_turn with empty text block still fails quality validation (#1382)", async () => {
  const events = claudeEventsWithBlock({ type: "text", text: "" }, [], "end_turn");

  const executed = markEmptyTurnExecution(
    new Response(buildClaudeSseStream(events), {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    }),
    "https://api.anthropic.com/v1/messages",
    { connectionId: "claude-oauth-1", apiKey: "synthetic" }
  );

  const result = await validateResponseQuality(executed, true, createLog(), null, null, () =>
    hasTrustedEmptyTurn(executed)
  );

  assert.equal(hasTrustedEmptyTurn(executed), false);
  assert.equal(result.valid, false);
  assert.equal(result.reason, "streaming empty content block");
});

test("#24257: Claude streaming empty non-thinking delta after a thinking block start counts as an opened block", async () => {
  const events = claudeEventsWithBlock(
    { type: "thinking", thinking: "", signature: "" },
    [{ type: "text_delta", text: "" }],
    "end_turn"
  );

  const executed = markEmptyTurnExecution(
    new Response(buildClaudeSseStream(events), {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    }),
    "https://api.anthropic.com/v1/messages",
    { connectionId: "claude-oauth-1", apiKey: "synthetic" }
  );

  const result = await validateResponseQuality(executed, true, createLog(), null, null, () =>
    hasTrustedEmptyTurn(executed)
  );

  assert.equal(hasTrustedEmptyTurn(executed), false);
  assert.equal(result.valid, false);
  assert.equal(result.reason, "streaming empty content block");
});

test("#24257: Claude streaming content_filter with omitted thinking block still fails quality validation", async () => {
  const events = claudeEventsWithBlock(
    { type: "thinking", thinking: "", signature: "" },
    [{ type: "thinking_delta", thinking: "" }],
    "content_filter"
  );

  const executed = markEmptyTurnExecution(
    new Response(buildClaudeSseStream(events), {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    }),
    "https://api.anthropic.com/v1/messages",
    { connectionId: "claude-oauth-1", apiKey: "synthetic" }
  );

  const result = await validateResponseQuality(executed, true, createLog(), null, null, () =>
    hasTrustedEmptyTurn(executed)
  );

  assert.equal(hasTrustedEmptyTurn(executed), false);
  assert.equal(result.valid, false);
  assert.equal(result.reason, "streaming empty content block");
});

import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

import type { StreamCompletePayload } from "../../open-sse/utils/streamCompletePayload.ts";
import { computeLogTps } from "../../src/shared/utils/logTps.ts";

const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { getCallLogById, getCallLogs, saveCallLog } =
  await import("../../src/lib/usage/callLogs.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => resetDbInstance());

function sse(event: object): string {
  return `data: ${JSON.stringify(event)}\n\n`;
}

function chatDelta(delta: object): string {
  return sse({ id: "chatcmpl-test", choices: [{ index: 0, delta, finish_reason: null }] });
}

async function runTimedStream(
  t: TestContext,
  steps: readonly (readonly [number, string])[],
  mode = "passthrough",
  client = "openai"
) {
  let now = 0;
  const clock = t.mock.method(performance, "now", () => now);
  let completion: StreamCompletePayload | undefined;
  try {
    const stream = createSSEStream({
      mode,
      targetFormat: mode === "translate" ? "claude" : "openai",
      sourceFormat: client,
      clientResponseFormat: client,
      onComplete: (payload) => {
        completion = payload;
      },
    });
    const encoder = new TextEncoder();
    const writer = stream.writable.getWriter();
    const draining = new Response(stream.readable).text();
    for (const [at, frame] of steps) {
      now = at;
      await writer.write(encoder.encode(frame));
    }
    now += 5000;
    await writer.close();
    await draining;
    assert.equal(completion?.status, 200);
    return completion;
  } finally {
    clock.mock.restore();
  }
}

test("measures the full output window and largest pause, skipping control traffic", async (t) => {
  const completion = await runTimedStream(t, [
    [100, chatDelta({ role: "assistant" })],
    [200, chatDelta({ reasoning_content: "Thinking" })],
    ...Array.from({ length: 70 }, (_, i) => [210 + i * 10, chatDelta({ content: "x" })] as const),
    [1200, ": keepalive\n\n"],
    [1600, chatDelta({ tool_calls: [{ index: 0, function: { arguments: "{}" } }] })],
    [1700, sse({ choices: [], usage: { prompt_tokens: 10, completion_tokens: 71 } })],
    [2800, "data: [DONE]\n\n"],
  ]);
  assert.deepEqual(
    { generationMs: completion?.generationMs, maxOutputGapMs: completion?.maxOutputGapMs },
    { generationMs: 1400, maxOutputGapMs: 700 }
  );
});

test("a translated stream includes provider thinking and times a final buffered delta at its read", async (t) => {
  const completion = await runTimedStream(
    t,
    [
      [
        100,
        sse({
          type: "message_start",
          message: { id: "msg_1", model: "m", usage: { input_tokens: 10 } },
        }),
      ],
      [
        200,
        sse({
          type: "content_block_start",
          index: 0,
          content_block: { type: "thinking", thinking: "" },
        }),
      ],
      [
        900,
        sse({
          type: "content_block_delta",
          index: 0,
          delta: { type: "signature_delta", signature: "sig" },
        }),
      ],
      // A stop reason, so this is a complete turn: without one the stream counts as cut.
      [1000, sse({ type: "message_delta", delta: { stop_reason: "end_turn" } })],
      [
        1200,
        sse({
          type: "content_block_delta",
          index: 1,
          delta: { type: "text_delta", text: "hello" },
        }).trimEnd(),
      ],
    ],
    "translate",
    // The stream has no `message_stop`: for a Chat client that is an error, which has no timing.
    "gemini"
  );
  assert.deepEqual(
    { generationMs: completion?.generationMs, maxOutputGapMs: completion?.maxOutputGapMs },
    { generationMs: 1000, maxOutputGapMs: 1000 }
  );
});

test("a single read carrying multiple output events has no measurable output rate or pause", async (t) => {
  const completion = await runTimedStream(t, [
    [200, chatDelta({ content: "hello" }) + chatDelta({ content: " world" })],
    [3000, "data: [DONE]\n\n"],
  ]);
  assert.equal(completion?.generationMs, 0);
  assert.equal(completion?.maxOutputGapMs, null);
  assert.equal(computeLogTps(5, null, 3000, 200, 0), 0);
});

test("call logs retain measured timing after SQLite is reopened and preserve legacy rates", async () => {
  const entry = {
    model: "gpt-4o-mini",
    provider: "openai",
    duration: 5000,
    ttft: 500,
    status: 200,
    tokens: { prompt_tokens: 10, completion_tokens: 301 },
  };
  await saveCallLog(
    { ...entry, id: "measured-timing", generationMs: 2000, maxOutputGapMs: 1400 },
    true
  );
  await saveCallLog({ ...entry, id: "legacy-timing" }, true);
  resetDbInstance();

  const logs = await getCallLogs();
  const summary = logs.find((log) => log.id === "measured-timing");
  const detail = await getCallLogById("measured-timing");
  const legacy = await getCallLogById("legacy-timing");
  for (const row of [summary, detail]) {
    assert.ok(row);
    assert.equal(row.generationMs, 2000);
    assert.equal(row.maxOutputGapMs, 1400);
    assert.equal(
      computeLogTps(row.tokens.out, row.tokens.reasoning, row.duration, row.ttft, row.generationMs),
      150
    );
  }
  assert.ok(legacy);
  assert.equal(legacy.generationMs, null);
  assert.equal(legacy.maxOutputGapMs, null);
  assert.equal(
    computeLogTps(
      legacy.tokens.out,
      legacy.tokens.reasoning,
      legacy.duration,
      legacy.ttft,
      legacy.generationMs
    ),
    301 / 4.5
  );
});

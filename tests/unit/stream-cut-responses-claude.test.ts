/**
 * A Responses upstream stream that is cut inside a tool call must reach a Claude Messages
 * client as an error, not as a finished (`max_tokens`) turn. A cut that leaves usable output
 * (text, reasoning, a whole tool call) keeps the `max_tokens` ending of #7699: Claude Code
 * continues from what it has instead of sending the whole request again.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { createStreamController, pipeWithDisconnect } =
  await import("../../open-sse/utils/streamHandler.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => resetDbInstance());

const event = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;
const created = event({ type: "response.created", response: { id: "resp_1", model: "gpt-5.4" } });
const text = event({ type: "response.output_text.delta", delta: "The first half" });
const reasoning = event({
  type: "response.reasoning_summary_text.delta",
  item_id: "rs_1",
  output_index: 0,
  summary_index: 0,
  delta: "Thinking about it",
});
const callAdded = (n: number) =>
  event({
    type: "response.output_item.added",
    output_index: n,
    item: {
      id: `fc_${n}`,
      type: "function_call",
      call_id: `call_${n}`,
      name: "lookup",
      arguments: "",
    },
  });
const callArgs = (n: number, delta: string) =>
  event({
    type: "response.function_call_arguments.delta",
    item_id: `fc_${n}`,
    output_index: n,
    delta,
  });
const callDone = (n: number) =>
  event({
    type: "response.output_item.done",
    output_index: n,
    item: {
      id: `fc_${n}`,
      type: "function_call",
      call_id: `call_${n}`,
      name: "lookup",
      arguments: '{"q":"half"}',
    },
  });
const halfCall = [callAdded(0), callArgs(0, '{"q":"hal')];
const wholeCall = [callAdded(0), callArgs(0, '{"q":"half"}'), callDone(0)];

/** The same two stages as a chat request: translate, then the disconnect-aware wrapper. */
async function readAsClaude(events: string[]) {
  const upstream = new ReadableStream({
    start(controller) {
      for (const chunk of events) controller.enqueue(new TextEncoder().encode(chunk));
      controller.close();
    },
  });
  const failures: Array<string | undefined> = [];
  const transform = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.OPENAI_RESPONSES,
    sourceFormat: FORMATS.CLAUDE,
    provider: "codex",
    model: "gpt-5.4",
    body: { messages: [{ role: "user", content: "hello" }] },
    onFailure(failure: { code?: string }) {
      failures.push(failure.code);
    },
  });
  const out = await new Response(
    pipeWithDisconnect(
      new Response(upstream, { headers: { "content-type": "text/event-stream" } }),
      transform,
      createStreamController({
        provider: "codex",
        model: "gpt-5.4",
        clientResponseFormat: FORMATS.CLAUDE,
      })
    )
  ).text();
  const names = [...out.matchAll(/^event: (\w+)/gm)].map((match) => match[1]);
  const stopReasons = [...out.matchAll(/"stop_reason":"(\w+)"/g)].map((match) => match[1]);
  return { out, events: names, stopReasons, failures };
}

for (const [cut, chunks] of [
  ["inside tool arguments", [created, ...halfCall]],
  ["inside tool arguments after text", [created, text, callAdded(1), callArgs(1, '{"q":"hal')]],
  ["before the arguments of an announced call", [created, callAdded(0)]],
  ["inside a second call", [created, ...wholeCall, callAdded(1), callArgs(1, '{"q":"hal')]],
] as const) {
  test(`a Responses stream cut ${cut} gives a Claude client an error and no stop_reason`, async () => {
    const { out, events, stopReasons, failures } = await readAsClaude([...chunks]);
    assert.deepEqual(stopReasons, []);
    assert.equal(events.at(-1), "error", out);
    assert.equal(events.filter((name) => name === "error").length, 1);
    assert.ok(!events.includes("message_stop"), out);
    // Claude Code only keeps the part of the turn whose blocks were closed before the error.
    assert.equal(events.at(-2), "content_block_stop", out);
    assert.equal(
      events.filter((name) => name === "content_block_stop").length,
      events.filter((name) => name === "content_block_start").length
    );
    assert.match(out, /Upstream stream ended without a terminal marker/);
    assert.deepEqual(failures, ["stream_early_eof"]);
  });
}

for (const [cut, chunks, delivered] of [
  ["after text", [created, text], /The first half/],
  ["after reasoning", [created, reasoning], /Thinking about it/],
  ["after a whole tool call", [created, ...wholeCall], /\{\\"q\\":\\"half\\"\}/],
  [
    "after whole arguments, before the call is closed",
    [created, callAdded(0), callArgs(0, '{"q":"half"}')],
    /\{\\"q\\":\\"half\\"\}/,
  ],
] as const) {
  test(`a Responses stream cut ${cut} keeps the max_tokens ending for a Claude client`, async () => {
    const { out, events, stopReasons, failures } = await readAsClaude([...chunks]);
    assert.deepEqual(stopReasons, ["max_tokens"]);
    assert.equal(events.at(-1), "message_stop", out);
    assert.ok(!events.includes("error"), out);
    assert.match(out, delivered);
    assert.deepEqual(failures, ["stream_early_eof"]);
  });
}

test("a complete Responses stream and a real max_tokens stop end as before", async () => {
  for (const [terminal, reason] of [
    [{ type: "response.completed", response: { id: "resp_1", status: "completed" } }, "end_turn"],
    [
      {
        type: "response.incomplete",
        response: {
          id: "resp_1",
          status: "incomplete",
          incomplete_details: { reason: "max_output_tokens" },
        },
      },
      "max_tokens",
    ],
  ] as const) {
    const { events, stopReasons, failures } = await readAsClaude([created, text, event(terminal)]);
    assert.deepEqual(stopReasons, [reason]);
    assert.equal(events.at(-1), "message_stop");
    assert.ok(!events.includes("error"));
    assert.deepEqual(failures, []);
  }
});

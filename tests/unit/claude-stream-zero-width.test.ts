import test from "node:test";
import assert from "node:assert/strict";

import { FORMATS } from "../../open-sse/translator/formats.ts";
import { createSSEStream } from "../../open-sse/utils/stream.ts";

type Event = { type: string; index?: number; [key: string]: unknown };
const textDelta = (text: string, index = 0): Event => ({
  type: "content_block_delta",
  index,
  delta: { type: "text_delta", text },
});
const start = (index = 0): Event => ({
  type: "content_block_start",
  index,
  content_block: { type: "text", text: "" },
});
const stop = (index = 0): Event => ({ type: "content_block_stop", index });

async function run(
  events: Event[],
  options: { unterminated?: boolean; terminal?: boolean } = {}
): Promise<Event[]> {
  const frames: Event[] = [
    {
      type: "message_start",
      message: {
        id: "msg_synthetic",
        type: "message",
        role: "assistant",
        content: [],
        model: "claude-test",
        usage: { input_tokens: 10, output_tokens: 0 },
      },
    },
    ...events,
    ...(options.terminal === false
      ? []
      : [
          {
            type: "message_delta",
            delta: { stop_reason: "end_turn", stop_sequence: null },
            usage: { output_tokens: 5 },
          },
          { type: "message_stop" },
        ]),
  ];
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const [index, event] of frames.entries()) {
        const ending = options.unterminated && index === frames.length - 1 ? "" : "\n\n";
        controller.enqueue(
          new TextEncoder().encode(`event: ${event.type}\ndata: ${JSON.stringify(event)}${ending}`)
        );
      }
      controller.close();
    },
  }).pipeThrough(
    createSSEStream({
      mode: "passthrough",
      // Production shape: createPassthroughStreamWithLogger passes only clientResponseFormat.
      clientResponseFormat: FORMATS.CLAUDE,
      provider: "claude",
      model: "claude-test",
      body: { messages: [{ role: "user", content: "hello" }] },
    })
  );
  const output = await new Response(stream).text();
  return output
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)) as Event);
}

test("native Claude passthrough cleans a final text event without a newline", async () => {
  assert.equal(
    text(
      await run([start(), textDelta("o\u200Dpencode")], { terminal: false, unterminated: true })
    ),
    "opencode"
  );
});

test("native Claude passthrough resolves a pending joiner against an unterminated tail", async () => {
  const events = await run([start(), textDelta("o"), textDelta("\u200D"), textDelta("pencode")], {
    terminal: false,
    unterminated: true,
  });
  assert.equal(text(events), "opencode");
});

test("native Claude passthrough keeps replacement-pattern characters in cleaned text", async () => {
  const events = await run([start(), textDelta("o\u200Dpencode costs $& and $1"), stop()]);
  assert.equal(text(events), "opencode costs $& and $1");
});

test("native Claude passthrough preserves a trailing linguistic joiner at EOF", async () => {
  assert.equal(text(await run([start(), textDelta("👨\u200D")], { terminal: false })), "👨\u200D");
});

test("native Claude passthrough resolves an ASCII joiner after a ping", async () => {
  assert.equal(
    text(
      await run([
        start(),
        textDelta("o"),
        textDelta("\u200D"),
        { type: "ping" },
        textDelta("pencode"),
        stop(),
      ])
    ),
    "opencode"
  );
});

function text(events: Event[]): string {
  return events
    .map((event) => {
      const delta = event.delta as { type?: string; text?: string } | undefined;
      const block = event.content_block as { type?: string; text?: string } | undefined;
      return delta?.type === "text_delta"
        ? (delta.text ?? "")
        : block?.type === "text"
          ? (block.text ?? "")
          : "";
    })
    .join("");
}

for (const chunks of [
  ["o\u200Dpencode"],
  ["o", "\u200D", "pencode"],
  ["o\u200D", "pencode"],
  ["o", "\u200Dpencode"],
  ["o", "\u200D", "\u200D", "pencode"],
  ["o", "\u200D", "\u200Bpencode"],
  ["o", "\u200D", "\uFEFF", "pencode"],
]) {
  test(`native Claude passthrough removes obfuscation across ${JSON.stringify(chunks)}`, async () => {
    const events = await run([start(), ...chunks.map((chunk) => textDelta(chunk)), stop()]);
    assert.equal(text(events), "opencode");
    assert.equal(events.filter((event) => event.type === "message_stop").length, 1);
    assert.equal(
      (events.find((event) => event.type === "message_delta")?.usage as { output_tokens: number })
        .output_tokens,
      5
    );
  });
}

test("native Claude passthrough keeps a joiner run that ends next to an emoji", async () => {
  const chunks = ["👨", "\u200D", "\u200D", "👩"];
  assert.equal(
    text(await run([start(), ...chunks.map((chunk) => textDelta(chunk)), stop()])),
    "👨\u200D\u200D👩"
  );
});

test("native Claude passthrough preserves split emoji and Persian joiners", async () => {
  const chunks = ["👨", "\u200D", "👩", "\u200D", "👧 ارائه", "\u200C", "دهنده"];
  assert.equal(
    text(await run([start(), ...chunks.map((chunk) => textDelta(chunk)), stop()])),
    "👨‍👩‍👧 ارائه‌دهنده"
  );
});

test("native Claude passthrough cleans initial text blocks", async () => {
  assert.equal(
    text(
      await run([
        {
          type: "content_block_start",
          index: 0,
          content_block: { type: "text", text: "O\u200DpenCode" },
        },
        stop(),
      ])
    ),
    "OpenCode"
  );
});

test("native Claude passthrough does not carry ASCII context between blocks or streams", async () => {
  await run([start(), textDelta("o"), stop()]);
  const events = await run([
    start(),
    textDelta("o"),
    stop(),
    start(1),
    textDelta("\u200D", 1),
    textDelta("👩", 1),
    stop(1),
  ]);
  assert.equal(text(events), "o\u200D👩");
});

test("native Claude passthrough preserves signed thinking turns", async () => {
  const signed: Event[] = [
    { type: "content_block_start", index: 0, content_block: { type: "thinking", thinking: "" } },
    {
      type: "content_block_delta",
      index: 0,
      delta: { type: "thinking_delta", thinking: "o\u200Dpencode" },
    },
    {
      type: "content_block_delta",
      index: 0,
      delta: { type: "signature_delta", signature: "opaque-synthetic-signature" },
    },
    stop(),
    start(1),
    textDelta("o\u200Dpencode", 1),
    stop(1),
  ];
  const output = await run(signed);
  for (const event of signed)
    assert.ok(output.some((actual) => JSON.stringify(actual) === JSON.stringify(event)));
});

test("native Claude passthrough keeps clean text and tool argument fragments unchanged", async () => {
  const tool: Event = {
    type: "content_block_delta",
    index: 1,
    delta: { type: "input_json_delta", partial_json: '{"path":"o\\u200Dpencode"}' },
  };
  const output = await run([
    start(),
    textDelta("hello"),
    stop(),
    {
      type: "content_block_start",
      index: 1,
      content_block: { type: "tool_use", id: "tool_synthetic", name: "read", input: {} },
    },
    tool,
    stop(1),
  ]);
  assert.equal(text(output), "hello");
  assert.ok(output.some((actual) => JSON.stringify(actual) === JSON.stringify(tool)));
});

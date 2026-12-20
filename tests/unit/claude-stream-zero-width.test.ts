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
  const tool: Event = jsonDelta('{"path":"/tmp/opencode","note":"caf\\u00e9 \\n x"}');
  const output = await run([start(), textDelta("hello"), stop(), ...toolUse([tool])]);
  assert.equal(text(output), "hello");
  assert.ok(output.some((actual) => JSON.stringify(actual) === JSON.stringify(tool)));
});

/**
 * Build an `input_json_delta` event for a tool_use block.
 *
 * @param partialJson - The JSON fragment Claude streams.
 * @param index - Content block index of the tool_use block.
 * @returns The synthetic event.
 */
function jsonDelta(partialJson: string, index = 1): Event {
  return {
    type: "content_block_delta",
    index,
    delta: { type: "input_json_delta", partial_json: partialJson },
  };
}

/**
 * Wrap argument deltas in a tool_use block start and stop.
 *
 * @param deltas - The `input_json_delta` events of the block.
 * @param index - Content block index of the tool_use block.
 * @returns The events of the whole block.
 */
function toolUse(deltas: Event[], index = 1): Event[] {
  return [
    {
      type: "content_block_start",
      index,
      content_block: { type: "tool_use", id: "tool_synthetic", name: "bash", input: {} },
    },
    ...deltas,
    stop(index),
  ];
}

/**
 * Concatenate the tool-argument JSON a client receives for one block.
 *
 * @param events - Events emitted by the stream.
 * @param index - Content block index of the tool_use block.
 * @returns The concatenated `partial_json` text.
 */
function toolJson(events: Event[], index = 1): string {
  return events
    .filter((event) => event.index === index)
    .map((event) => {
      const delta = event.delta as { type?: string; partial_json?: string } | undefined;
      return delta?.type === "input_json_delta" ? (delta.partial_json ?? "") : "";
    })
    .join("");
}

test("native Claude passthrough removes obfuscation joiners from tool arguments (#23031)", async () => {
  const joiner = "\u200D";
  const literal = JSON.stringify({
    path: `/tmp/o${joiner}pencode`,
    command: `o${joiner}pencode run`,
  });
  const layouts: Record<string, string[]> = {
    literal: [literal],
    escaped: ['{"path":"/tmp/o\\u200Dpencode","command":"o\\u200dpencode run"}'],
    "joiner in its own delta": [
      '{"path":"/tmp/o',
      joiner,
      'pencode","command":"o',
      joiner,
      'pencode run"}',
    ],
    "escape split across deltas": [
      '{"path":"/tmp/o\\',
      'u200Dpencode","command":"o\\u20',
      '0Dpencode run"}',
    ],
    "escaped ASCII neighbours": [
      '{"path":"/tmp/\\u006f\\u200D\\u0070encode","command":"o\\u200D\\u0070encode run"}',
    ],
    "escaped neighbours split across deltas": [
      '{"path":"/tmp/\\u00',
      "6F\\u200D\\u00",
      '70encode","command":"\\u006f',
      '\\u200Dpencode run"}',
    ],
    "escape at the end of a delta": [
      '{"path":"/tmp/o\\u200D',
      'pencode","command":"o\\u200D',
      'pencode run"}',
    ],
  };
  for (const [layout, parts] of Object.entries(layouts)) {
    const output = await run([...toolUse(parts.map((part) => jsonDelta(part)))]);
    assert.deepEqual(
      JSON.parse(toolJson(output)),
      { path: "/tmp/opencode", command: "opencode run" },
      layout
    );
  }
});

test("native Claude passthrough keeps intentional joiners in tool arguments", async () => {
  const args = {
    emoji: "\u{1F468}\u200D\u{1F469}\u200D\u{1F467}",
    persian: "\u0645\u06cc\u200C\u0631\u0648\u0645",
    escapedBackslash: "o\\u200Dpencode",
    edge: "\u200Dopencode o\u200D \u200D",
    afterEscape: "\n\u200Dx",
    accented: "caf\u00e9\u200Dx",
    escapedBackslashNeighbour: "o\\\u200Dpencode",
  };
  const literal = JSON.stringify(args);
  const ascii = literal.replace(/[^\x20-\x7E]/g, (char) => {
    return `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`;
  });
  for (const [layout, parts] of Object.entries({
    literal: [literal],
    escaped: [ascii],
    "one character per delta": [...ascii],
  })) {
    const output = await run([...toolUse(parts.map((part) => jsonDelta(part)))]);
    assert.deepEqual(JSON.parse(toolJson(output)), args, layout);
  }
});

test("native Claude passthrough flushes held tool-argument bytes before the block stops", async () => {
  const output = await run([...toolUse([jsonDelta('{"path":"o\\u20')])], { terminal: false });
  assert.equal(toolJson(output), '{"path":"o\\u20');
  const stopAt = output.findIndex((event) => event.type === "content_block_stop");
  const heldAt = output.findLastIndex((event) => event.type === "content_block_delta");
  assert.ok(heldAt >= 0 && heldAt < stopAt);
});

test("native Claude passthrough leaves tool arguments in signed turns unchanged", async () => {
  const tool = jsonDelta('{"path":"o\\u200Dpencode"}', 1);
  const output = await run([
    { type: "content_block_start", index: 0, content_block: { type: "thinking", thinking: "" } },
    stop(),
    ...toolUse([tool]),
  ]);
  assert.ok(output.some((actual) => JSON.stringify(actual) === JSON.stringify(tool)));
});

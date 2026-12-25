import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-textual-guard-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const core = await import("../../src/lib/db/core.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const textEncoder = new TextEncoder();

type JsonRecord = Record<string, unknown>;

const chunk = (delta: JsonRecord, finishReason: string | null = null, id = "c1") =>
  `data: ${JSON.stringify({
    id,
    object: "chat.completion.chunk",
    created: 1,
    model: "m",
    choices: [{ index: 0, delta, finish_reason: finishReason }],
  })}\n\n`;

async function run(chunks: string[]) {
  const source = new ReadableStream({
    start(controller) {
      for (const text of chunks) controller.enqueue(textEncoder.encode(text));
      controller.close();
    },
  });
  const stream = createSSEStream({
    mode: "passthrough",
    sourceFormat: FORMATS.OPENAI,
    provider: "test",
    model: "m",
    body: {
      messages: [{ role: "user", content: "hi" }],
      tools: [{ type: "function", function: { name: "terminal", parameters: { type: "object" } } }],
    },
  } as never);
  const text = await new Response(source.pipeThrough(stream)).text();
  return text
    .split("\n")
    .filter((line) => line.startsWith("data:") && !line.includes("[DONE]"))
    .map((line) => JSON.parse(line.slice(5)) as JsonRecord);
}

const choiceOf = (frame: JsonRecord) => ((frame.choices as JsonRecord[]) ?? [])[0] ?? {};
const contentOf = (frame: JsonRecord) => {
  const content = (choiceOf(frame).delta as JsonRecord | undefined)?.content;
  return typeof content === "string" ? content : "";
};

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a held textual-call header that never completes is sent before the finish frame, not after", async () => {
  const held = '[Tool call: terminal]\nArguments: {"command":';
  const frames = await run([
    chunk({ role: "assistant", content: held }),
    chunk({}, "stop"),
    "data: [DONE]\n\n",
  ]);
  const finishAt = frames.findIndex((frame) => choiceOf(frame).finish_reason);
  assert.ok(finishAt >= 0, "a finish frame is sent");
  const lateContent = frames
    .slice(finishAt + 1)
    .map(contentOf)
    .join("");
  assert.equal(lateContent, "", "no content after the finish frame");
  assert.equal(
    frames
      .slice(0, finishAt + 1)
      .map(contentOf)
      .join(""),
    held
  );
});

test("a long unparseable textual-call header keeps every content character", async () => {
  const head = '[Tool call: terminal]\nArguments: {"command":"';
  const filler = "x".repeat(8 * 1024);
  const pieces = [head, ...Array.from({ length: 10 }, () => filler)]; // ~80 KiB, over the 64 KiB hold
  const frames = await run([
    ...pieces.map((piece, i) =>
      chunk(i === 0 ? { role: "assistant", content: piece } : { content: piece })
    ),
    chunk({}, "stop"),
    "data: [DONE]\n\n",
  ]);
  assert.equal(frames.map(contentOf).join(""), pieces.join(""));
});

test("a complete declared textual call is still converted to a tool call", async () => {
  const frames = await run([
    chunk({ role: "assistant", content: '[Tool call: terminal]\nArguments: {"command":"ls"}' }),
    chunk({}, "stop"),
    "data: [DONE]\n\n",
  ]);
  const calls = frames.flatMap((frame) => {
    const delta = choiceOf(frame).delta as JsonRecord | undefined;
    return (delta?.tool_calls as JsonRecord[] | undefined) ?? [];
  });
  assert.equal(calls.length, 1);
  assert.equal(frames.map(contentOf).join(""), "");
});

test("prose that mentions a tool call and then continues is passed through unchanged", async () => {
  const frames = await run([
    chunk({ role: "assistant", content: "Use [" }),
    chunk({ content: "Tool call: terminal] to run it." }),
    chunk({}, "stop"),
    "data: [DONE]\n\n",
  ]);
  assert.equal(frames.map(contentOf).join(""), "Use [Tool call: terminal] to run it.");
});

test("a held Chat header is released with the stream's own id, not a made-up one", async () => {
  // The id is long enough that the stream keeps it (a short generic id is replaced upstream of this).
  const streamId = "chatcmpl-upstream-7";
  const held = '[Tool call: terminal]\nArguments: {"command":';
  const frames = await run([
    chunk({ role: "assistant", content: held }, null, streamId),
    chunk({}, "stop", streamId),
    "data: [DONE]\n\n",
  ]);
  const released = frames.find((frame) => contentOf(frame) === held);
  assert.ok(released, "the held text is released as one chat chunk");
  assert.equal(released.id, streamId);
});

// n>1: the guard reads the first choice only, so only that choice's finish may release its hold.
const multiChoiceFrame = (choices: JsonRecord[]) =>
  `data: ${JSON.stringify({
    id: "c1",
    object: "chat.completion.chunk",
    created: 1,
    model: "m",
    choices,
  })}\n\n`;
const callHead = '[Tool call: terminal]\nArguments: {"command":';

test("n>1: a sibling choice that finishes first does not release the open call of choice 0", async () => {
  const frames = await run([
    multiChoiceFrame([
      { index: 0, delta: { role: "assistant", content: callHead }, finish_reason: null },
      { index: 1, delta: { role: "assistant", content: "hi" }, finish_reason: null },
    ]),
    multiChoiceFrame([{ index: 1, delta: {}, finish_reason: "stop" }]),
    multiChoiceFrame([{ index: 0, delta: { content: '"ls"}' }, finish_reason: null }]),
    multiChoiceFrame([{ index: 0, delta: {}, finish_reason: "stop" }]),
    "data: [DONE]\n\n",
  ]);
  const choice0 = frames.flatMap((frame) =>
    ((frame.choices as JsonRecord[]) ?? []).filter((choice) => choice.index === 0)
  );
  const calls = choice0.flatMap(
    (choice) => ((choice.delta as JsonRecord | undefined)?.tool_calls as JsonRecord[]) ?? []
  );
  assert.equal(calls.length, 1, "the call of choice 0 is still converted");
  assert.equal((calls[0].function as JsonRecord).name, "terminal");
  assert.equal(
    choice0.map((choice) => (choice.delta as JsonRecord | undefined)?.content ?? "").join(""),
    "",
    "no part of the call leaks out as text"
  );
});

test("n>1: choice 0 that finishes with its call open releases it as text before its own finish", async () => {
  const frames = await run([
    multiChoiceFrame([
      { index: 0, delta: { role: "assistant", content: callHead }, finish_reason: null },
      { index: 1, delta: { role: "assistant", content: "hi" }, finish_reason: null },
    ]),
    multiChoiceFrame([{ index: 1, delta: {}, finish_reason: "stop" }]),
    multiChoiceFrame([{ index: 0, delta: {}, finish_reason: "stop" }]),
    "data: [DONE]\n\n",
  ]);
  const choice0At = (frame: JsonRecord) =>
    ((frame.choices as JsonRecord[]) ?? []).find((choice) => choice.index === 0);
  const finishAt = frames.findIndex((frame) => choice0At(frame)?.finish_reason === "stop");
  assert.ok(finishAt >= 0, "choice 0 finishes");
  const text = (list: JsonRecord[]) =>
    list
      .map(
        (frame) => ((choice0At(frame)?.delta as JsonRecord | undefined)?.content as string) ?? ""
      )
      .join("");
  assert.equal(text(frames.slice(0, finishAt + 1)), callHead);
  assert.equal(text(frames.slice(finishAt + 1)), "", "no text after the finish of choice 0");
});

async function runResponses(events: JsonRecord[]) {
  const source = new ReadableStream({
    start(controller) {
      for (const event of events) {
        controller.enqueue(textEncoder.encode(`data: ${JSON.stringify(event)}\n\n`));
      }
      controller.close();
    },
  });
  const stream = createSSEStream({
    mode: "passthrough",
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    clientResponseFormat: FORMATS.OPENAI_RESPONSES,
    provider: "test",
    model: "m",
    body: {
      input: "hi",
      tools: [{ type: "function", name: "terminal", parameters: { type: "object" } }],
    },
  } as never);
  const text = await new Response(source.pipeThrough(stream)).text();
  return text
    .split("\n")
    .filter((line) => line.startsWith("data:") && !line.includes("[DONE]"))
    .map((line) => JSON.parse(line.slice(5)) as JsonRecord);
}

for (const terminalType of [
  "response.completed",
  "response.done",
  "response.cancelled",
  "response.canceled",
]) {
  test(`a held Responses textual-call header is sent before a ${terminalType} terminal event`, async () => {
    const held = '[Tool call: terminal]\nArguments: {"command":';
    const frames = await runResponses([
      { type: "response.created", response: { id: "resp_1", status: "in_progress" } },
      { type: "response.output_text.delta", item_id: "msg_1", output_index: 0, delta: held },
      { type: terminalType, response: { id: "resp_1", status: "completed", output: [] } },
    ]);
    const terminalAt = frames.findIndex((frame) => frame.type === terminalType);
    assert.ok(terminalAt >= 0, "the terminal event is forwarded");
    const textOf = (frame: JsonRecord) =>
      frame.type === "response.output_text.delta" && typeof frame.delta === "string"
        ? frame.delta
        : "";
    assert.equal(
      frames
        .slice(terminalAt + 1)
        .map(textOf)
        .join(""),
      "",
      "no text after terminal"
    );
    assert.equal(frames.slice(0, terminalAt).map(textOf).join(""), held);
  });
}

test("a held Responses header is released with the identity of the upstream text part", async () => {
  const held = '[Tool call: terminal]\nArguments: {"command":';
  const frames = await runResponses([
    { type: "response.created", response: { id: "resp_1", status: "in_progress" } },
    {
      type: "response.output_text.delta",
      item_id: "msg_7",
      output_index: 3,
      content_index: 1,
      delta: held,
    },
    { type: "response.completed", response: { id: "resp_1", status: "completed", output: [] } },
  ]);
  const released = frames.find(
    (frame) => frame.type === "response.output_text.delta" && frame.delta === held
  );
  assert.ok(released, "the held text is released as one output_text delta");
  assert.equal(released.item_id, "msg_7");
  assert.equal(released.output_index, 3);
  assert.equal(released.content_index, 1);
});

test("a held Responses header without an upstream part identity is released with a full one", async () => {
  const held = '[Tool call: terminal]\nArguments: {"command":';
  const frames = await runResponses([
    { type: "response.created", response: { id: "resp_1", status: "in_progress" } },
    { type: "response.output_text.delta", delta: held },
    { type: "response.completed", response: { id: "resp_1", status: "completed", output: [] } },
  ]);
  const released = frames.find(
    (frame) => frame.type === "response.output_text.delta" && frame.delta === held
  );
  assert.ok(released, "the held text is released as one output_text delta");
  assert.equal(typeof released.item_id, "string");
  assert.ok((released.item_id as string).length > 0);
  assert.equal(released.output_index, 0);
  assert.equal(released.content_index, 0);
});

// The finish frame can be the last line of the stream, without the blank line that closes it.
// Such a tail is read in flush, after the live loop, and the held text must still go first.
for (const [label, ending] of [
  ["no line break", ""],
  ["one line break", "\n"],
] as const) {
  test(`a held Chat header goes before a finish frame that ends the stream with ${label}`, async () => {
    const held = '[Tool call: terminal]\nArguments: {"command":';
    const frames = await run([
      chunk({ role: "assistant", content: held }),
      chunk({}, "stop").replace(/\n\n$/, ending),
    ]);
    const finishAt = frames.findIndex((frame) => choiceOf(frame).finish_reason);
    assert.ok(finishAt >= 0, "a finish frame is sent");
    assert.equal(
      frames
        .slice(finishAt + 1)
        .map(contentOf)
        .join(""),
      "",
      "no content after the finish frame"
    );
    assert.equal(frames.slice(0, finishAt).map(contentOf).join(""), held);
  });

  test(`a held Responses header goes before a response.completed that ends the stream with ${label}`, async () => {
    const held = '[Tool call: terminal]\nArguments: {"command":';
    const events = [
      { type: "response.created", response: { id: "resp_1", status: "in_progress" } },
      { type: "response.output_text.delta", item_id: "msg_1", output_index: 0, delta: held },
    ];
    const completed = {
      type: "response.completed",
      response: { id: "resp_1", status: "completed", output: [] },
    };
    const source = new ReadableStream({
      start(controller) {
        for (const event of events) {
          controller.enqueue(textEncoder.encode(`data: ${JSON.stringify(event)}\n\n`));
        }
        controller.enqueue(textEncoder.encode(`data: ${JSON.stringify(completed)}${ending}`));
        controller.close();
      },
    });
    const stream = createSSEStream({
      mode: "passthrough",
      sourceFormat: FORMATS.OPENAI_RESPONSES,
      clientResponseFormat: FORMATS.OPENAI_RESPONSES,
      provider: "test",
      model: "m",
      body: {
        input: "hi",
        tools: [{ type: "function", name: "terminal", parameters: { type: "object" } }],
      },
    } as never);
    const frames = (await new Response(source.pipeThrough(stream)).text())
      .split("\n")
      .filter((line) => line.startsWith("data:") && !line.includes("[DONE]"))
      .map((line) => JSON.parse(line.slice(5)) as JsonRecord);
    const terminalAt = frames.findIndex((frame) => frame.type === "response.completed");
    assert.ok(terminalAt >= 0, "the terminal event is forwarded");
    const textOf = (frame: JsonRecord) =>
      frame.type === "response.output_text.delta" && typeof frame.delta === "string"
        ? frame.delta
        : "";
    assert.equal(
      frames
        .slice(terminalAt + 1)
        .map(textOf)
        .join(""),
      "",
      "no text after terminal"
    );
    assert.equal(frames.slice(0, terminalAt).map(textOf).join(""), held);
  });
}

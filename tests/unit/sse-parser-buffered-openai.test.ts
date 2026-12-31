import test from "node:test";
import assert from "node:assert/strict";

const { parseSSEToOpenAIResponse } = await import("../../open-sse/handlers/sseParser.ts");

type ToolCall = { id: string; function: { name: string; arguments: string } };
type Choice = {
  index: number;
  message: { content: string; tool_calls?: ToolCall[] };
  finish_reason: string;
};
const parse = (raw: string) => parseSSEToOpenAIResponse(raw, "m") as { choices: Choice[] } | null;

const chunk = (index: number, delta: object, finish: string | null = null) =>
  `data: ${JSON.stringify({
    id: "x",
    object: "chat.completion.chunk",
    created: 1,
    model: "m",
    choices: [{ index, delta, finish_reason: finish }],
  })}\n\n`;

const toolFrame = (toolCall: unknown, finish: string | null = null) =>
  chunk(0, { tool_calls: [toolCall] }, finish);

test("buffered n=2 stream keeps both choices", () => {
  const raw =
    chunk(0, { content: "A1" }) +
    chunk(1, { content: "B1" }) +
    chunk(0, { content: "A2" }, "stop") +
    chunk(1, { content: "B2" }, "length") +
    "data: [DONE]\n\n";
  const result = parse(raw);
  const choices = (result?.choices ?? []).map((c) => ({
    index: c.index,
    content: c.message?.content,
    finish: c.finish_reason,
  }));
  assert.deepEqual(choices, [
    { index: 0, content: "A1A2", finish: "stop" },
    { index: 1, content: "B1B2", finish: "length" },
  ]);
});

test("buffered single-choice stream still returns one choice at index 0", () => {
  const raw =
    chunk(0, { content: "he" }) + chunk(0, { content: "llo" }, "stop") + "data: [DONE]\n\n";
  const result = parse(raw);
  assert.equal(result?.choices.length, 1);
  assert.equal(result?.choices[0].index, 0);
  assert.equal(result?.choices[0].message.content, "hello");
});

test("buffered choices retain their original nonconsecutive indexes", () => {
  const raw =
    chunk(7, { content: "second" }, "length") +
    chunk(2, { content: "first" }, "stop") +
    "data: [DONE]\n\n";
  assert.deepEqual(
    parse(raw)?.choices.map(({ index, message }) => [index, message.content]),
    [
      [2, "first"],
      [7, "second"],
    ]
  );
});

test("invalid tool_calls in a later choice do not interrupt buffered parsing", () => {
  const frame = {
    choices: [
      { index: 0, delta: { content: "first" }, finish_reason: "stop" },
      { index: 1, delta: { content: "second", tool_calls: { index: 0 } } },
    ],
  };
  const raw =
    `data: ${JSON.stringify(frame)}\n\n` +
    chunk(1, { content: " choice" }, "length") +
    "data: [DONE]\n\n";
  const choices = parse(raw)?.choices;
  assert.deepEqual(
    choices?.map(({ message, finish_reason }) => [message.content, finish_reason]),
    [
      ["first", "stop"],
      ["second choice", "length"],
    ]
  );
  assert.equal(choices?.[1].message.tool_calls, undefined);
});

test("a delta written as two data: fields of one event is joined before JSON.parse", () => {
  // JSON whitespace may include LF, so an event split over two data lines is valid JSON after the SSE join.
  const split =
    'data: {"id":"x","object":"chat.completion.chunk","created":1,"model":"m","choices":[{"index":0,\n' +
    'data: "delta":{"content":"HELLO"},"finish_reason":null}]}\n\n';
  const raw =
    split +
    'data: {"id":"x","object":"chat.completion.chunk","created":1,"model":"m","choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}\n\n' +
    "data: [DONE]\n\n";
  const result = parse(raw);
  assert.equal(result?.choices?.[0]?.message?.content, "HELLO");
});

test("buffered tool calls keep object arguments from the first delta as JSON text", () => {
  const args = { city: "Paris", units: ["C", "F"] };
  const raw = toolFrame(
    { index: 0, id: "a", function: { name: "weather", arguments: args } },
    "tool_calls"
  );
  assert.equal(
    parse(raw)?.choices[0].message.tool_calls?.[0].function.arguments,
    JSON.stringify(args)
  );
});

for (const initial of ["", {}]) {
  test(`buffered tool calls keep object arguments after ${JSON.stringify(initial)}`, () => {
    const args = { query: "rain", limit: 2 };
    const raw =
      toolFrame({ index: 0, id: "a", function: { name: "search", arguments: initial } }) +
      toolFrame({ index: 0, function: { arguments: args } }, "tool_calls");
    assert.equal(
      parse(raw)?.choices[0].message.tool_calls?.[0].function.arguments,
      JSON.stringify(args)
    );
  });
}

test("object placeholders do not change the streamed JSON fragments", () => {
  const raw =
    toolFrame({ index: 0, id: "a", function: { name: "search", arguments: {} } }) +
    toolFrame({ index: 0, function: { arguments: '{"query":' } }) +
    toolFrame({ index: 0, function: { arguments: {} } }) +
    toolFrame({ index: 0, function: { arguments: '"rain"}' } }, "tool_calls");
  assert.equal(
    parse(raw)?.choices[0].message.tool_calls?.[0].function.arguments,
    '{"query":"rain"}'
  );
});

test("an empty object does not replace the object arguments before it", () => {
  const raw =
    toolFrame({ index: 0, id: "a", function: { name: "search", arguments: { query: "rain" } } }) +
    toolFrame({ index: 0, function: { arguments: {} } }, "tool_calls");
  assert.equal(
    parse(raw)?.choices[0].message.tool_calls?.[0].function.arguments,
    '{"query":"rain"}'
  );
});

test("a stream cut after an empty object does not present the call as complete", () => {
  const start = (args: object) =>
    toolFrame({ index: 0, id: "a", function: { name: "search", arguments: args } });
  const cut = parse(start({}))?.choices[0];
  assert.equal(cut?.finish_reason, "length");
  assert.equal(cut?.message.tool_calls, undefined);

  const whole = parse(start({ query: "rain" }))?.choices[0];
  assert.equal(whole?.message.tool_calls?.[0].function.arguments, '{"query":"rain"}');

  const noArguments = parse(start({}) + "data: [DONE]\n\n")?.choices[0];
  assert.equal(noArguments?.message.tool_calls?.[0].function.arguments, "{}");
});

test("two tool calls that reuse index 0 with distinct ids stay two calls", () => {
  const raw =
    toolFrame({ index: 0, id: "a", type: "function", function: { name: "f", arguments: "{}" } }) +
    toolFrame(
      { index: 0, id: "b", type: "function", function: { name: "g", arguments: "{}" } },
      "tool_calls"
    ) +
    "data: [DONE]\n\n";
  const result = parse(raw);
  const calls = (result?.choices?.[0]?.message?.tool_calls ?? []).map((c) => ({
    id: c.id,
    name: c.function.name,
  }));
  assert.deepEqual(calls, [
    { id: "a", name: "f" },
    { id: "b", name: "g" },
  ]);
});

test("returning to an earlier tool call id routes anonymous fragments to the current call", () => {
  const raw =
    toolFrame({ index: 0, id: "a", function: { name: "f", arguments: '{"a":' } }) +
    toolFrame({ index: 0, id: "b", function: { name: "g", arguments: '{"b":' } }) +
    toolFrame({ index: 0, function: { arguments: "2}" } }) +
    toolFrame({ index: 0, id: "a", function: { arguments: "1" } }) +
    toolFrame({ index: 0, function: { arguments: "}" } }, "tool_calls") +
    "data: [DONE]\n\n";
  assert.deepEqual(
    parse(raw)?.choices[0].message.tool_calls?.map(({ id, function: fn }) => ({
      id,
      name: fn.name,
      arguments: fn.arguments,
    })),
    [
      { id: "a", name: "f", arguments: '{"a":1}' },
      { id: "b", name: "g", arguments: '{"b":2}' },
    ]
  );
});

test("argument fragments of one call (id only on the first fragment) still merge", () => {
  const raw =
    toolFrame({
      index: 0,
      id: "a",
      type: "function",
      function: { name: "f", arguments: '{"k":' },
    }) +
    toolFrame({ index: 0, function: { arguments: '"v"}' } }, "tool_calls") +
    "data: [DONE]\n\n";
  const result = parse(raw);
  const calls = result?.choices?.[0]?.message?.tool_calls ?? [];
  assert.equal(calls.length, 1);
  assert.equal(calls[0].id, "a");
  assert.equal(calls[0].function.arguments, '{"k":"v"}');
});

test("a repeated id on a later fragment of the same call still merges", () => {
  const raw =
    toolFrame({
      index: 0,
      id: "a",
      type: "function",
      function: { name: "f", arguments: '{"k":' },
    }) +
    toolFrame({ index: 0, id: "a", function: { arguments: '"v"}' } }, "tool_calls") +
    "data: [DONE]\n\n";
  const result = parse(raw);
  const calls = result?.choices?.[0]?.message?.tool_calls ?? [];
  assert.equal(calls.length, 1);
  assert.equal(calls[0].function.arguments, '{"k":"v"}');
});

test("a stream without any choice entry still returns one empty choice at index 0", () => {
  const raw = 'data: {"id":"x","choices":[],"usage":{"total_tokens":1}}\n\ndata: [DONE]\n\n';
  const result = parse(raw);
  assert.equal(result?.choices.length, 1);
  assert.equal(result?.choices[0].index, 0);
  assert.equal(result?.choices[0].message.content, "");
});

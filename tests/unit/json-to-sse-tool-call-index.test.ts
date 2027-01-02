import test from "node:test";
import assert from "node:assert/strict";
import { z } from "zod";
import { synthesizeOpenAiSseFromJson } from "../../open-sse/utils/jsonToSse.ts";
import { wrapChatCompletionJsonAsResponsesSse } from "../../open-sse/handlers/chatCore/responsesJsonToSse.ts";

const replayCalls = z.array(z.object({ id: z.string(), index: z.number().int().nonnegative() }));
const replayFrame = z.object({
  choices: z
    .array(z.object({ delta: z.object({ tool_calls: z.array(z.unknown()).optional() }) }))
    .min(1),
});
const completedEvent = z.object({
  response: z.object({
    output: z.array(z.object({ type: z.string(), name: z.string().optional() })),
  }),
});

// Keep malformed entries visible to the passthrough test.
function replayEntries(sse: string): unknown[] {
  return sse
    .split("\n\n")
    .filter((frame) => frame.startsWith("data: {"))
    .flatMap(
      (frame) => replayFrame.parse(JSON.parse(frame.slice(6))).choices[0].delta.tool_calls ?? []
    );
}

function completedNames(text: string) {
  const frame = text.split("\n\n").find((part) => part.includes("event: response.completed"));
  assert.ok(frame, "missing response.completed event");
  const completed = completedEvent.parse(JSON.parse(frame.split("data: ")[1]));
  return completed.response.output
    .filter((item) => item.type === "function_call")
    .map((item) => item.name);
}

// By default the stored tool_calls carry no `index`, like a real
// chat.completion body.
function twoToolCallCompletion(indexes: unknown[] = [], prefix: string[] = []) {
  const indexAt = (i: number) => (indexes[i] === undefined ? {} : { index: indexes[i] });
  return {
    id: "c1",
    object: "chat.completion",
    created: 1,
    model: "m",
    choices: [
      {
        index: 0,
        finish_reason: "tool_calls",
        message: {
          role: "assistant",
          content: null,
          tool_calls: [
            ...prefix,
            {
              ...indexAt(0),
              id: "call_a",
              type: "function",
              function: { name: "alpha", arguments: '{"x":1}' },
            },
            {
              ...indexAt(1),
              id: "call_b",
              type: "function",
              function: { name: "beta", arguments: '{"y":2}' },
            },
          ],
        },
      },
    ],
    usage: { prompt_tokens: 5, completion_tokens: 5, total_tokens: 10 },
  };
}

test("JSON->SSE replay gives each tool_call delta its array index", () => {
  const sse = synthesizeOpenAiSseFromJson(JSON.stringify(twoToolCallCompletion()));
  const calls = replayCalls.parse(replayEntries(sse));
  assert.deepEqual(
    calls.map((tc) => [tc.id, tc.index]),
    [
      ["call_a", 0],
      ["call_b", 1],
    ]
  );
});

test("JSON->SSE replay keeps an index the upstream already set", () => {
  const sse = synthesizeOpenAiSseFromJson(JSON.stringify(twoToolCallCompletion([3, 7])));
  const calls = replayCalls.parse(replayEntries(sse));
  assert.deepEqual(
    calls.map((tc) => tc.index),
    [3, 7]
  );
});

test("Responses SSE wrap of a completion with 2 tool calls emits 2 function_call items", async () => {
  const text = await wrapChatCompletionJsonAsResponsesSse(twoToolCallCompletion(), {}).text();
  const names = completedNames(text);
  assert.deepEqual(names, ["alpha", "beta"]);
});

// Each row sets the body's `index` on call_a and call_b, then the indexes the
// replay must emit. Every call needs its own slot or a reader collapses them.
const INDEX_REPAIRS: Array<[string, unknown[], number[]]> = [
  ["a missing index next to a set one", [1, undefined], [1, 0]],
  ["a missing index before a set one", [undefined, 0], [1, 0]],
  ["null indexes", [null, null], [0, 1]],
  ["repeated indexes", [0, 0], [0, 1]],
  ["negative and fractional indexes", [-1, 1.5], [0, 1]],
  ["a string index", ["0", "1"], [0, 1]],
];

for (const [label, indexes, expected] of INDEX_REPAIRS) {
  test(`JSON->SSE replay gives each tool_call its own slot with ${label}`, () => {
    const sse = synthesizeOpenAiSseFromJson(JSON.stringify(twoToolCallCompletion(indexes)));
    const calls = replayCalls.parse(replayEntries(sse));
    assert.deepEqual(
      calls.map((tc) => [tc.id, tc.index]),
      [
        ["call_a", expected[0]],
        ["call_b", expected[1]],
      ]
    );
  });

  test(`Responses SSE wrap keeps both function_call items with ${label}`, async () => {
    const text = await wrapChatCompletionJsonAsResponsesSse(
      twoToolCallCompletion(indexes),
      {}
    ).text();
    const names = completedNames(text).sort();
    assert.deepEqual(names, ["alpha", "beta"]);
  });
}

test("JSON->SSE replay passes non-object tool_calls through without taking a slot", () => {
  const completion = twoToolCallCompletion([], ["not-a-call"]);
  const sse = synthesizeOpenAiSseFromJson(JSON.stringify(completion));
  const calls = replayEntries(sse);
  assert.equal(calls[0], "not-a-call");
  assert.deepEqual(
    replayCalls.parse(calls.slice(1)).map((call) => call.index),
    [0, 1]
  );
});

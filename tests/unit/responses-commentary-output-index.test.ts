/**
 * Dropping a commentary item from the Responses passthrough must not leave a hole in
 * `output_index`: the live events and the terminal event's `response.output` have to number the
 * remaining items the same way, or a client that joins them by index pairs the wrong tool calls.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-commentary-index-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const core = await import("../../src/lib/db/core.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type Item = { id: string; type: string; [key: string]: unknown };
type ResponsesEvent = {
  type: string;
  output_index?: number;
  item_id?: string;
  item?: Item;
  response?: { output: Item[] };
};

const commentary = (id: string): Item => ({
  id,
  type: "message",
  role: "assistant",
  phase: "commentary",
  content: [{ type: "output_text", text: "Checking both cities." }],
});

const answer = (id: string): Item => ({
  id,
  type: "message",
  role: "assistant",
  phase: "final_answer",
  content: [{ type: "output_text", text: "Both are sunny." }],
});

const toolCall = (city: string): Item => ({
  id: `fc_${city}`,
  type: "function_call",
  call_id: `call_${city}`,
  name: "get_weather",
  arguments: JSON.stringify({ city }),
});

function itemEvents(item: Item, output_index: number): ResponsesEvent[] {
  const body =
    item.type === "function_call"
      ? [
          {
            type: "response.function_call_arguments.delta",
            output_index,
            item_id: item.id,
            delta: item.arguments,
          },
          {
            type: "response.function_call_arguments.done",
            output_index,
            item_id: item.id,
            arguments: item.arguments,
          },
        ]
      : [
          {
            type: "response.output_text.delta",
            output_index,
            item_id: item.id,
            content_index: 0,
            delta: "Checking both cities.",
          },
        ];
  return [
    { type: "response.output_item.added", output_index, item },
    ...body,
    { type: "response.output_item.done", output_index, item },
  ];
}

const frame = (event: object, ending = "\n\n") => `data: ${JSON.stringify(event)}${ending}`;

async function forwarded(frames: string[], drop = true): Promise<ResponsesEvent[]> {
  const reader = new Blob(frames)
    .stream()
    .pipeThrough(
      createSSEStream({
        mode: "passthrough",
        provider: "openai",
        clientResponseFormat: "openai-responses",
        dropResponsesCommentary: drop,
      })
    )
    .getReader();
  const decoder = new TextDecoder();
  let text = "";
  try {
    for (let part = await reader.read(); !part.done; part = await reader.read()) {
      text += decoder.decode(part.value, { stream: true });
    }
  } catch (streamError) {
    // A failed response is forwarded first, then the stream is aborted.
    if (!text.includes('"status":"failed"')) throw streamError;
  }
  return text
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)));
}

type Terminal = { type: string; status: string; ending?: string };
const COMPLETED: Terminal = { type: "response.completed", status: "completed" };

function passthrough(
  items: Item[],
  output: Item[],
  { terminal = COMPLETED, drop = true }: { terminal?: Terminal; drop?: boolean } = {}
): Promise<ResponsesEvent[]> {
  const { type, status, ending } = terminal;
  const error = status === "failed" ? { code: "server_error", message: "upstream failed" } : null;
  return forwarded(
    [
      frame({ type: "response.created", response: { id: "resp_1", output: [] } }),
      ...items.flatMap(itemEvents).map((event) => frame(event)),
      frame({ type, response: { id: "resp_1", status, error, output } }, ending),
    ],
    drop
  );
}

/** Every live item event must point at the same item in the terminal snapshot. */
function assertIndexesMatchSnapshot(
  events: ResponsesEvent[],
  expectedIds: string[],
  terminalType = "response.completed"
) {
  const output = events.find((event) => event.type === terminalType)?.response?.output;
  assert.deepEqual(
    output?.map((item) => item.id),
    expectedIds,
    `${terminalType} output`
  );
  const live = events.filter((event) => typeof event.output_index === "number");
  assert.deepEqual([...new Set(live.map((event) => event.item_id ?? event.item?.id))], expectedIds);
  for (const event of live) {
    assert.equal(
      output?.[event.output_index!]?.id,
      event.item_id ?? event.item?.id,
      `${event.type} carries output_index ${event.output_index}`
    );
  }
}

const PARALLEL = [commentary("msg_0"), toolCall("Paris"), toolCall("Rome")];

test("live output_index matches response.completed after a leading commentary item is dropped", async () => {
  assertIndexesMatchSnapshot(await passthrough(PARALLEL, PARALLEL), ["fc_Paris", "fc_Rome"]);
});

test("live output_index matches the snapshot backfilled from an empty response.completed output", async () => {
  assertIndexesMatchSnapshot(await passthrough(PARALLEL, []), ["fc_Paris", "fc_Rome"]);
});

test("only items after a dropped commentary item move, by the number dropped before them", async () => {
  const items = [
    toolCall("Paris"),
    commentary("msg_1"),
    toolCall("Rome"),
    commentary("msg_3"),
    toolCall("Oslo"),
  ];
  assertIndexesMatchSnapshot(await passthrough(items, items), ["fc_Paris", "fc_Rome", "fc_Oslo"]);
});

test("output_index is untouched when commentary is forwarded", async () => {
  assertIndexesMatchSnapshot(await passthrough(PARALLEL, PARALLEL, { drop: false }), [
    "msg_0",
    "fc_Paris",
    "fc_Rome",
  ]);
});

// Every event type that ends a Responses stream and can carry `response.output`.
for (const [type, status] of [
  ["response.incomplete", "incomplete"],
  ["response.cancelled", "cancelled"],
  ["response.done", "completed"],
]) {
  test(`live output_index matches ${type}`, async () => {
    const events = await passthrough(PARALLEL, PARALLEL, { terminal: { type, status } });
    assertIndexesMatchSnapshot(events, ["fc_Paris", "fc_Rome"], type);
  });
}

// A failure payload is rebuilt with assistant messages only, so this case uses messages.
for (const type of ["response.failed", "response.completed"]) {
  test(`live output_index matches ${type} with status failed`, async () => {
    const items = [commentary("msg_0"), answer("msg_1"), answer("msg_2")];
    const events = await passthrough(items, items, { terminal: { type, status: "failed" } });
    assertIndexesMatchSnapshot(events, ["msg_1", "msg_2"], type);
  });
}

// Without the closing blank line the terminal frame is handled by the flush path instead.
for (const ending of ["\n", ""]) {
  for (const [type, status] of [
    ["response.completed", "completed"],
    ["response.incomplete", "incomplete"],
  ]) {
    test(`live output_index matches ${type} ended by ${JSON.stringify(ending)}`, async () => {
      const events = await passthrough(PARALLEL, PARALLEL, { terminal: { type, status, ending } });
      assertIndexesMatchSnapshot(events, ["fc_Paris", "fc_Rome"], type);
    });
  }
}

// The upstream closed right after this frame, so only the flush path sees it.
for (const ending of ["\n", ""]) {
  test(`a commentary frame ended by ${JSON.stringify(ending)} is dropped`, async () => {
    const [added, delta] = itemEvents(commentary("msg_0"), 0);
    const events = await forwarded([frame(added), frame(delta, ending)]);
    assert.deepEqual(
      events.filter((event) => event.item_id === "msg_0" || event.item?.id === "msg_0"),
      []
    );
  });
}

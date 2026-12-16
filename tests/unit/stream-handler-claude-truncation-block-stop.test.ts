import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "stream-handler-truncation-"));

const { createPassthroughStreamWithLogger } = await import("../../open-sse/utils/stream.ts");
const { pipeWithDisconnect, createStreamController } =
  await import("../../open-sse/utils/streamHandler.ts");
const { createClaudeOpenBlockTracker } =
  await import("../../open-sse/utils/streamClaudeOpenBlocks.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const frame = (type: string, payload: object) =>
  `event: ${type}\ndata: ${JSON.stringify({ type, ...payload })}\n\n`;

const messageStart = frame("message_start", {
  message: {
    id: "m1",
    type: "message",
    role: "assistant",
    model: "claude",
    content: [],
    usage: { input_tokens: 3, output_tokens: 0 },
  },
});
const blockStart = (index: number) =>
  frame("content_block_start", { index, content_block: { type: "text", text: "" } });
const blockDelta = (index: number, text: string) =>
  frame("content_block_delta", { index, delta: { type: "text_delta", text } });
const blockStop = (index: number) => frame("content_block_stop", { index });

// A native Claude stream (/v1/messages -> anthropic) that the upstream cuts: EOF, no message_stop.
async function clientEvents(upstreamText: string) {
  const upstream = new Response(
    new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode(upstreamText));
        controller.close();
      },
    }),
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );
  const transform = createPassthroughStreamWithLogger(
    "claude",
    null,
    null,
    "claude",
    "c-w2-stop",
    { model: "claude", messages: [{ role: "user", content: "hi" }] },
    null,
    null,
    null,
    FORMATS.CLAUDE
  );
  const controller = createStreamController({
    provider: "claude",
    model: "claude",
    clientResponseFormat: FORMATS.CLAUDE,
  });
  const text = await new Response(pipeWithDisconnect(upstream, transform, controller)).text();
  return [...text.matchAll(/^event: (\S+)\ndata: (.*)$/gm)].map((match) => ({
    type: match[1],
    data: JSON.parse(match[2]) as { index?: number; delta?: { stop_reason?: string } },
  }));
}

test("a cut native Claude stream closes the open content block before message_delta", async () => {
  const events = await clientEvents(messageStart + blockStart(0) + blockDelta(0, "Hello"));
  const types = events.map((event) => event.type);
  const stop = types.indexOf("content_block_stop");
  assert.ok(stop >= 0, `no content_block_stop: ${types}`);
  assert.ok(stop < types.indexOf("message_delta"), `order: ${types}`);
  assert.equal(events[stop].data.index, 0);
  assert.equal(
    events.find((event) => event.type === "message_delta")?.data.delta?.stop_reason,
    "max_tokens"
  );
  assert.equal(types.at(-1), "message_stop");
});

test("the block stop carries the index of the block that is open", async () => {
  const events = await clientEvents(
    messageStart +
      blockStart(0) +
      blockDelta(0, "a") +
      blockStop(0) +
      blockStart(1) +
      blockDelta(1, "b")
  );
  const stops = events.filter((event) => event.type === "content_block_stop");
  assert.deepEqual(
    stops.map((event) => event.data.index),
    [0, 1]
  );
});

test("a cut after the last block was closed adds no extra content_block_stop", async () => {
  const events = await clientEvents(
    messageStart + blockStart(0) + blockDelta(0, "Hello") + blockStop(0)
  );
  const types = events.map((event) => event.type);
  assert.equal(types.filter((type) => type === "content_block_stop").length, 1, `types: ${types}`);
  assert.equal(
    events.find((event) => event.type === "message_delta")?.data.delta?.stop_reason,
    "max_tokens"
  );
});

type StreamEvent = {
  type: string;
  data: { index?: number; delta?: { stop_reason?: string } };
};

/** Gateway stops appended in one run immediately before message_delta. */
function synthesizedStops(events: StreamEvent[]): number[] {
  const delta = events.findIndex((event) => event.type === "message_delta");
  assert.ok(delta > 0, `no message_delta: ${events.map((event) => event.type).join(",")}`);
  const stops: number[] = [];
  for (let i = delta - 1; i >= 0; i--) {
    if (events[i].type !== "content_block_stop") break;
    const index = events[i].data.index;
    assert.equal(typeof index, "number");
    stops.push(index as number);
  }
  assert.ok(stops.length > 0, "no synthesized content_block_stop before message_delta");
  return stops.reverse();
}

const infinityStart =
  'event: content_block_start\ndata: {"type":"content_block_start","index":1e309,"content_block":{"type":"text","text":""}}\n\n';
const stringIndexStart =
  'event: content_block_start\ndata: {"type":"content_block_start","index":"9","content_block":{"type":"text","text":""}}\n\n';

// Contract: concurrently open blocks remembered for one stream. Must match the tracker.
const OPEN_BLOCK_CAP = 64;

test("the tracker accepts only safe non-negative integer indexes", () => {
  const tracker = createClaudeOpenBlockTracker();
  tracker.note(infinityStart + blockStart(-1) + blockStart(1.5) + stringIndexStart + blockStart(0));
  assert.deepEqual(tracker.openIndexes(), [0]);
});

test("invalid block indexes are ignored and the valid open blocks close in ascending order", async () => {
  const events = await clientEvents(
    messageStart +
      blockStart(-1) +
      infinityStart +
      blockStart(1.5) +
      stringIndexStart +
      blockStart(2) +
      blockStart(0) +
      blockDelta(0, "x") +
      blockStart(1)
  );
  assert.deepEqual(synthesizedStops(events), [0, 1, 2]);
  assert.equal(events.at(-1)?.type, "message_stop");
});

test("several blocks left open are stopped in ascending index order", async () => {
  const events = await clientEvents(
    messageStart + blockStart(2) + blockStart(0) + blockDelta(0, "x") + blockStart(1)
  );
  assert.deepEqual(synthesizedStops(events), [0, 1, 2]);
});

test("a start past the open-block cap is dropped and the kept blocks close in ascending order", async () => {
  const overflow = 6;
  let upstream = messageStart;
  for (let index = OPEN_BLOCK_CAP + overflow - 1; index >= 0; index--) {
    upstream += blockStart(index);
  }
  upstream += blockDelta(OPEN_BLOCK_CAP + overflow - 1, "x");
  const events = await clientEvents(upstream);
  const expected = Array.from({ length: OPEN_BLOCK_CAP }, (_, offset) => offset + overflow);
  assert.deepEqual(synthesizedStops(events), expected);
});

test("at the cap a refused index takes no slot, and a start after a tracked stop is closed in order", async () => {
  let upstream = messageStart;
  for (let index = 0; index < OPEN_BLOCK_CAP; index++) upstream += blockStart(index);
  upstream += blockStart(100);
  upstream += blockStop(100);
  upstream += blockStart(201);
  upstream += blockStop(0);
  upstream += blockStart(200);
  upstream += blockStart(202);
  upstream += blockDelta(1, "x");
  const events = await clientEvents(upstream);
  const kept = Array.from({ length: OPEN_BLOCK_CAP - 1 }, (_, index) => index + 1);
  assert.deepEqual(synthesizedStops(events), [...kept, 200]);
});

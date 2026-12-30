import test from "node:test";
import assert from "node:assert/strict";

// #23063: a Responses upstream that already forwarded its own terminal event
// (response.completed or response.failed) and whose body read then fails on an
// event boundary has finished the turn. The keepalive wrapper must close the
// stream cleanly instead of appending a second terminal response.failed frame.

const { OPENAI_RESPONSES_ERROR_FRAME, withEarlyStreamKeepalive } =
  await import("../../open-sse/utils/earlyStreamKeepalive.ts");
const { buildResponsesInProgressFrame } =
  await import("../../open-sse/utils/responsesKeepaliveFrame.ts");

const encoder = new TextEncoder();
const TERMINAL_TYPES = new Set(["response.completed", "response.incomplete", "response.failed"]);

async function readAll(response: Response): Promise<string> {
  const reader = response.body!.getReader();
  const decoder = new TextDecoder();
  let out = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    out += decoder.decode(value);
  }
  return out;
}

function dataPayloads(body: string): Record<string, unknown>[] {
  return [...body.matchAll(/^data: (.+)$/gm)]
    .map((m) => m[1])
    .filter((payload) => payload !== "[DONE]")
    .map((payload) => JSON.parse(payload));
}

async function streamEndingAfter(terminal: Record<string, unknown>) {
  const events = [
    {
      type: "response.created",
      sequence_number: 0,
      response: {
        id: "resp_up",
        object: "response",
        created_at: 1,
        model: "m",
        status: "in_progress",
      },
    },
    terminal,
  ].map((event) => encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
  let next = 0;
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (next < events.length) controller.enqueue(events[next++]);
      else controller.error(new Error("upstream reset after the terminal event"));
    },
  });
  const { promise, resolve } = Promise.withResolvers<Response>();
  const result = await withEarlyStreamKeepalive(promise, {
    thresholdMs: 20,
    intervalMs: 1000,
    startupFrame: buildResponsesInProgressFrame({ id: "resp_keepalive_test", model: "m" }),
    errorFrame: OPENAI_RESPONSES_ERROR_FRAME,
  });
  resolve(new Response(body, { headers: { "Content-Type": "text/event-stream" } }));
  // readAll rejects if the wrapper errors the stream instead of closing it.
  return dataPayloads(await readAll(result));
}

test("an upstream response.completed stays the only terminal when the read fails after it", async () => {
  const completed = {
    type: "response.completed",
    sequence_number: 1,
    response: { id: "resp_up", object: "response", created_at: 1, model: "m", status: "completed" },
  };
  const payloads = await streamEndingAfter(completed);
  const terminals = payloads.filter((payload) => TERMINAL_TYPES.has(String(payload.type)));
  assert.deepEqual(terminals, [completed]);
  assert.deepEqual(payloads.at(-1), completed);
});

test("an upstream response.failed stays the only terminal when the read fails after it", async () => {
  const failed = {
    type: "response.failed",
    sequence_number: 1,
    response: {
      id: "resp_up",
      object: "response",
      created_at: 1,
      model: "m",
      status: "failed",
      error: { code: "server_error", message: "upstream failed" },
    },
  };
  const payloads = await streamEndingAfter(failed);
  const terminals = payloads.filter((payload) => TERMINAL_TYPES.has(String(payload.type)));
  assert.deepEqual(terminals, [failed]);
  assert.deepEqual(payloads.at(-1), failed);
});

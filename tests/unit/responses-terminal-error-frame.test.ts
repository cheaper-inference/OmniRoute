import test from "node:test";
import assert from "node:assert/strict";

const { OPENAI_RESPONSES_ERROR_FRAME, withEarlyStreamKeepalive } =
  await import("../../open-sse/utils/earlyStreamKeepalive.ts");
const { buildResponsesInProgressFrame } =
  await import("../../open-sse/utils/responsesKeepaliveFrame.ts");
const { SYNTHETIC_RESPONSES_SEQUENCE_NUMBER } =
  await import("../../open-sse/utils/responsesSequence.ts");

const encoder = new TextEncoder();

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

function lastDataPayload(body: string): Record<string, unknown> {
  const dataLines = [...body.matchAll(/^data: (.+)$/gm)]
    .map((m) => m[1])
    .filter((payload) => payload !== "[DONE]");
  return JSON.parse(dataLines[dataLines.length - 1]);
}

test("static Responses error frame is a terminal response.failed event", () => {
  const payload = JSON.parse(
    new TextDecoder().decode(OPENAI_RESPONSES_ERROR_FRAME).replace(/^data: /, "")
  );
  assert.equal(payload.type, "response.failed");
  assert.equal((payload.response as { status?: string }).status, "failed");
  assert.equal((payload.response as { error?: { code?: string } }).error?.code, "stream_error");
});

test("Responses post-keepalive failure emits a terminal response.failed frame", async () => {
  const { promise: slowFail, resolve: resolveFailure } = Promise.withResolvers<Response>();
  const result = await withEarlyStreamKeepalive(slowFail, {
    thresholdMs: 20,
    intervalMs: 20,
    errorFrame: OPENAI_RESPONSES_ERROR_FRAME,
  });
  resolveFailure(
    new Response(JSON.stringify({ error: { message: "boom", code: "bad_request" } }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    })
  );

  assert.equal(result.status, 200);
  const payload = lastDataPayload(await readAll(result));
  assert.equal(payload.type, "response.failed");
  const responseBody = payload.response as { status?: string; error?: { message?: string } };
  assert.equal(responseBody.status, "failed");
  assert.equal(responseBody.error?.message, "boom");
});

test("each stream's synthesized failure carries its own response id", async () => {
  const ids: unknown[] = [];
  for (let i = 0; i < 2; i++) {
    const { promise, reject } = Promise.withResolvers<Response>();
    const result = await withEarlyStreamKeepalive(promise, {
      thresholdMs: 20,
      intervalMs: 1000,
      errorFrame: OPENAI_RESPONSES_ERROR_FRAME,
    });
    reject(new Error("handler failed"));
    const payload = lastDataPayload(await readAll(result));
    assert.equal(payload.type, "response.failed");
    ids.push((payload.response as { id?: string }).id);
  }
  assert.match(String(ids[0]), /^resp_error_/);
  assert.notEqual(ids[0], ids[1]);
});

test("a failure after the keepalive's response.in_progress names that response and continues its sequence", async () => {
  const { promise, reject } = Promise.withResolvers<Response>();
  const result = await withEarlyStreamKeepalive(promise, {
    thresholdMs: 20,
    intervalMs: 1000,
    startupFrame: buildResponsesInProgressFrame({ id: "resp_keepalive_test", model: "m" }),
    errorFrame: OPENAI_RESPONSES_ERROR_FRAME,
  });
  reject(new Error("handler failed"));
  const payload = lastDataPayload(await readAll(result));
  assert.equal(payload.type, "response.failed");
  assert.equal((payload.response as { id?: string }).id, "resp_keepalive_test");
  assert.equal(payload.sequence_number, SYNTHETIC_RESPONSES_SEQUENCE_NUMBER + 1);
});

test("a failure after the upstream's own events names that response, not the keepalive's", async () => {
  const events = [
    {
      type: "response.created",
      sequence_number: 4,
      response: {
        id: "resp_x",
        object: "response",
        created_at: 1,
        model: "m",
        status: "in_progress",
      },
    },
    {
      type: "response.output_text.delta",
      sequence_number: 5,
      item_id: "msg_1",
      output_index: 0,
      content_index: 0,
      delta: "hi",
    },
  ].map((event) => encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
  let next = 0;
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (next < events.length) controller.enqueue(events[next++]);
      else controller.error(new Error("upstream reset"));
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
  const payload = lastDataPayload(await readAll(result));
  assert.equal(payload.type, "response.failed");
  assert.equal((payload.response as { id?: string }).id, "resp_x");
  assert.equal(payload.sequence_number, 6);
});

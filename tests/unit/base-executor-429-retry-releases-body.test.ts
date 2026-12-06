import test from "node:test";
import assert from "node:assert/strict";

const { getExecutor } = await import("../../open-sse/executors/index.ts");

const OK_BODY = JSON.stringify({
  id: "x",
  object: "chat.completion",
  choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
  usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
});

// A 429 whose body stays open: nobody reads it, so only an explicit cancel releases it.
function openRateLimitResponse(record: { cancelled: boolean }) {
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode('{"error":{"message":"slow down"}}'));
    },
  });
  const cancel = stream.cancel.bind(stream);
  stream.cancel = (reason?: unknown) => {
    record.cancelled = true;
    return cancel(reason);
  };
  const response = new Response(stream, {
    status: 429,
    headers: { "retry-after": "1", "content-type": "application/json" },
  });
  Object.defineProperty(response, "body", { get: () => stream });
  return response;
}

async function runWith(rateLimited: number) {
  const originalFetch = globalThis.fetch;
  const records: Array<{ cancelled: boolean }> = [];
  let calls = 0;
  globalThis.fetch = (async () => {
    calls += 1;
    if (calls > rateLimited) {
      return new Response(OK_BODY, {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }
    const record = { cancelled: false };
    records.push(record);
    return openRateLimitResponse(record);
  }) as typeof fetch;
  try {
    const executor = await getExecutor("deepseek");
    const { response } = await executor.execute({
      model: "deepseek-chat",
      body: { model: "deepseek-chat", messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: { apiKey: "k", connectionId: "c17" },
      signal: null,
      log: null,
    });
    return { calls, records, status: response.status };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("a 429 that the intra-retry discards has its body cancelled", async () => {
  const { calls, records, status } = await runWith(2);
  assert.equal(status, 200);
  assert.equal(calls, 3);
  assert.equal(records.length, 2);
  assert.deepEqual(
    records.map((record) => record.cancelled),
    [true, true]
  );
});

test("the last 429 is returned to the caller with its body still open", async () => {
  // Three 429s: the first two are retried (discarded), the third is the answer.
  const { calls, records, status } = await runWith(3);
  assert.equal(status, 429);
  assert.equal(calls, 3);
  assert.deepEqual(
    records.map((record) => record.cancelled),
    [true, true, false]
  );
});

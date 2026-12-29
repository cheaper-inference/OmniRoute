import test from "node:test";
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";

import { resetDbInstance } from "../../src/lib/db/core.ts";

const { getExecutor } = await import("../../open-sse/executors/index.ts");

test.after(() => resetDbInstance());

const OK_BODY = JSON.stringify({
  id: "x",
  object: "chat.completion",
  choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
  usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
});

// A 429 whose body stays open: nobody reads it, so only an explicit cancel releases it.
function openRateLimitResponse(record: { cancelled: boolean }, cancel?: () => Promise<void>) {
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode('{"error":{"message":"slow down"}}'));
    },
    cancel() {
      record.cancelled = true;
      return cancel?.();
    },
  });
  return new Response(stream, {
    status: 429,
    headers: { "retry-after": "1", "content-type": "application/json" },
  });
}

async function runWith(
  rateLimited: number,
  { cancel, signal = null }: { cancel?: () => Promise<void>; signal?: AbortSignal | null } = {}
) {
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
    return openRateLimitResponse(record, cancel);
  }) as typeof fetch;
  try {
    const executor = await getExecutor("deepseek");
    const { response } = await executor.execute({
      model: "deepseek-chat",
      body: { model: "deepseek-chat", messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: { apiKey: "k", connectionId: "c17" },
      signal,
      log: null,
    });
    return { calls, records, response };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("a 429 that the intra-retry discards has its body cancelled", async () => {
  const { calls, records, response } = await runWith(2);
  assert.equal(response.status, 200);
  assert.equal(calls, 3);
  assert.equal(records.length, 2);
  assert.deepEqual(
    records.map((record) => record.cancelled),
    [true, true]
  );
});

test("the last 429 is returned to the caller with its body still open", async () => {
  // Three 429s: the first two are retried (discarded), the third is the answer.
  const { calls, records, response } = await runWith(3);
  assert.equal(response.status, 429);
  assert.equal(calls, 3);
  assert.deepEqual(
    records.map((record) => record.cancelled),
    [true, true, false]
  );
});

async function within<T>(execution: Promise<T>, ms: number, failure: string): Promise<T> {
  const watchdog = new AbortController();
  try {
    return await Promise.race([
      execution,
      delay(ms, undefined, { signal: watchdog.signal }).then(() => assert.fail(failure)),
    ]);
  } finally {
    watchdog.abort();
  }
}

test("the retry completes with a readable response while discarded 429 cancellation is pending", async () => {
  const cleanup = Promise.withResolvers<void>();
  const execution = runWith(1, { cancel: () => cleanup.promise });
  try {
    const { calls, records, response } = await within(
      execution,
      5000,
      "retry did not complete while discarded 429 cancellation was pending"
    );
    assert.equal(calls, 2);
    assert.deepEqual(records, [{ cancelled: true }]);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), OK_BODY);
  } finally {
    cleanup.resolve();
    await Promise.allSettled([execution]);
  }
});

test("aborting the retry wait rejects while discarded 429 cancellation is pending", async () => {
  const client = new AbortController();
  const cancelStarted = Promise.withResolvers<void>();
  const cleanup = Promise.withResolvers<void>();
  const execution = runWith(1, {
    signal: client.signal,
    cancel() {
      cancelStarted.resolve();
      return cleanup.promise;
    },
  });
  try {
    await within(
      Promise.race([cancelStarted.promise, execution]),
      5000,
      "discarded 429 cancellation did not start"
    );
    client.abort();
    await within(
      assert.rejects(execution, { name: "AbortError" }),
      1000,
      "executor did not reject after abort while discarded 429 cancellation was pending"
    );
  } finally {
    client.abort();
    cleanup.resolve();
    await Promise.allSettled([execution]);
  }
});

import assert from "node:assert/strict";
import test from "node:test";
import { setTimeout as delay } from "node:timers/promises";

import { BaseExecutor } from "../../open-sse/executors/base.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

const urls = ["https://primary.example/v1", "https://fallback.example/v1"];
const input = {
  model: "test-model",
  body: { messages: [{ role: "user", content: "hello" }] },
  stream: false,
  credentials: { apiKey: "test-key" },
};

class RetryExecutor extends BaseExecutor {
  readonly attempts: string[] = [];

  constructor(
    private readonly fetchUpstream: typeof fetch,
    timeoutMs?: number
  ) {
    super("test", { baseUrls: urls, timeoutMs });
  }

  protected override dispatchRequest(url: string, init: RequestInit): Promise<Response> {
    this.attempts.push(url);
    return this.fetchUpstream(url, init);
  }
}

test(
  "client abort during 429 backoff stops the retry and URL failover",
  { timeout: 10_000 },
  async () => {
    const client = new AbortController();
    const backoff = Promise.withResolvers<void>();
    const executor = new RetryExecutor(async () => {
      if (executor.attempts.length === 1) {
        return new Response(null, { status: 429, headers: { "Retry-After": "4" } });
      }
      if (executor.attempts.length === 2) throw new Error("primary unavailable");
      return new Response("unexpected fallback");
    });

    const execution = executor.execute({
      ...input,
      signal: client.signal,
      log: {
        debug(tag, message) {
          if (tag === "RETRY" && message.startsWith("429 intra-retry")) backoff.resolve();
        },
      },
    });
    const result = assert.rejects(execution, { name: "AbortError" });
    const watchdog = new AbortController();
    try {
      await Promise.race([backoff.promise, execution]);
      client.abort();

      await Promise.race([
        result,
        delay(1000, undefined, { signal: watchdog.signal }).then(() => {
          assert.fail("executor was still waiting after the client aborted the 429 backoff");
        }),
      ]);
      assert.deepEqual(executor.attempts, [urls[0]]);
    } finally {
      watchdog.abort();
      await Promise.allSettled([result]);
    }
  }
);

test(
  "an upstream response-start timeout still falls back to the next URL",
  { timeout: 2000 },
  async () => {
    const client = new AbortController();
    const executor = new RetryExecutor(async (url, init) => {
      if (url === urls[1]) return new Response("fallback succeeded");
      const signal = init?.signal;
      assert.ok(signal);
      signal.throwIfAborted();
      return new Promise<Response>((_, reject) => {
        signal.addEventListener("abort", () => reject(signal.reason), { once: true });
      });
    }, 25);

    const result = await executor.execute({ ...input, signal: client.signal });
    const response = result instanceof Response ? result : result.response;
    assert.equal(await response.text(), "fallback succeeded");
    assert.deepEqual(executor.attempts, urls);
    assert.equal(client.signal.aborted, false);
  }
);

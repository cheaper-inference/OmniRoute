import test from "node:test";
import assert from "node:assert/strict";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";

const realFetch = globalThis.fetch;
const realSetTimeout = globalThis.setTimeout;
const realCancel = ReadableStream.prototype.cancel;

test.afterEach(() => {
  globalThis.fetch = realFetch;
  globalThis.setTimeout = realSetTimeout;
  ReadableStream.prototype.cancel = realCancel;
});

test("a WAF content_blocked answer that is retried has its discarded body cancelled", async () => {
  const answers: Response[] = [];
  const cancelledStreams = new Set<unknown>();
  // The retry reads a clone of the answer, which leaves the answer with a new body stream, and a
  // closed source never sees cancel(). So record which stream objects get cancel() called on them.
  ReadableStream.prototype.cancel = function (this: ReadableStream, ...args: [unknown?]) {
    cancelledStreams.add(this);
    return realCancel.apply(this, args);
  };
  globalThis.fetch = (async () => {
    const answer = new Response(JSON.stringify({ error: { code: "content_blocked" } }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
    answers.push(answer);
    return answer;
  }) as typeof fetch;
  // fast-forward long retry timers
  globalThis.setTimeout = ((fn: () => void, ms?: number, ...a: unknown[]) => {
    if (typeof ms === "number" && ms >= 500) return realSetTimeout(fn, 0, ...a);
    return realSetTimeout(fn, ms, ...a);
  }) as typeof setTimeout;

  await new DefaultExecutor("agentrouter").execute({
    model: "claude-sonnet-4-5",
    body: { model: "claude-sonnet-4-5", messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: { apiKey: "k" },
  } as never);

  assert.equal(answers.length, 3, "the WAF branch retried twice");
  // Every answer that was retried is discarded and must be released, not left to the GC.
  for (const [index, answer] of answers.slice(0, -1).entries()) {
    assert.ok(
      cancelledStreams.has(answer.body),
      `retried answer ${index + 1} had its body cancelled`
    );
  }
});

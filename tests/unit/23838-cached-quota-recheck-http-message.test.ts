// #23838: the 429 a client receives must not call the capped recheck time a reset. The
// handler appends `retryAfterHuman` to the message, so both parts are checked on the wire.
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("23838-http");
const quota = await import("../../src/domain/quotaCache.ts");
const originalFetch = globalThis.fetch;
const PARK_CAP_MS = 30 * 60_000;

test.after(async () => {
  globalThis.fetch = originalFetch;
  await h.cleanup();
});

async function requestWithExhaustedWindow(resetInMs: number) {
  await h.resetStorage();
  quota.__clearForTests();
  const connection = await h.seedConnection("openai");
  const resetAt = new Date(Date.now() + resetInMs).toISOString();
  quota.setQuotaCache(connection.id, "openai", {
    total: { remainingPercentage: 0, resetAt },
  });
  let calls = 0;
  globalThis.fetch = (async () => {
    calls++;
    return h.buildOpenAIResponse("unexpected upstream call");
  }) as typeof fetch;
  const response = await h.handleChat(
    h.buildRequest({
      body: {
        model: "openai/gpt-4o-mini",
        stream: false,
        messages: [{ role: "user", content: "hello" }],
      },
    })
  );
  const text = await response.text();
  return { response, text, resetAt, calls };
}

test("a window resetting after the recheck reads as a recheck in the HTTP message", async () => {
  const { response, text, resetAt, calls } = await requestWithExhaustedWindow(8 * 24 * 60 * 60_000);

  assert.equal(calls, 0, "cached exhaustion must not reach upstream");
  assert.equal(response.status, 429, text);
  const retryAfterSec = Number(response.headers.get("Retry-After"));
  assert.ok(retryAfterSec > 0 && retryAfterSec * 1000 <= PARK_CAP_MS + 1000, text);
  const message = String(JSON.parse(text).error.message);
  assert.ok(message.includes(`quota window resets at ${resetAt}`), message);
  assert.match(message, /next recheck after [\dhms ]+;/);
  assert.match(message, /\(recheck after [\dhms ]+\)$/);
  assert.doesNotMatch(message, /reset after/);
});

test("a window resetting before the recheck keeps the reset wording on the wire", async () => {
  const { response, text } = await requestWithExhaustedWindow(10 * 60_000);

  assert.equal(response.status, 429, text);
  const message = String(JSON.parse(text).error.message);
  assert.match(message, /earliest reset after [\dhms ]+\)/);
  assert.match(message, /\(reset after [\dhms ]+\)$/);
  assert.doesNotMatch(message, /recheck|quota window resets at/);
});

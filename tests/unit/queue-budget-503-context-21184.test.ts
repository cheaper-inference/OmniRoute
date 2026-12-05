import test from "node:test";
import assert from "node:assert/strict";
import { formatQueueBudgetTimeoutMessage } from "../../open-sse/services/rateLimitManager/queueBudgetMessage.ts";

// #21184: the fail-closed queue-budget 503 named only the provider/model and a UUID, so an
// operator could not tell a saturated per-connection queue apart from an upstream outage, nor
// what to change. The message now carries the queue depth observed at rejection, states that
// the provider was never contacted, and names the setting to raise.

const shaped = {
  provider: "openai-compatible-chat",
  model: "gpt-6.1-sol",
  maxWaitMs: 30_000,
  queued: 6,
  executionMaxWaitMs: 600_000,
};

test("names the wait budget, the queue depth at rejection and the execution backstop", () => {
  const message = formatQueueBudgetTimeoutMessage(shaped);
  assert.match(message, /maxWaitMs=30000ms/);
  assert.match(message, /openai-compatible-chat\/gpt-6\.1-sol/);
  assert.match(message, /6 request\(s\) still queued/);
  assert.match(message, /executionMaxWaitMs=600000ms/);
});

test("says the provider was not contacted, so the 503 is not read as an upstream outage", () => {
  const message = formatQueueBudgetTimeoutMessage(shaped);
  assert.match(message, /the provider was not contacted/);
});

test("tells the operator what to change instead of only what failed", () => {
  const message = formatQueueBudgetTimeoutMessage(shaped);
  assert.match(message, /resilienceSettings\.requestQueue\.maxWaitMs/);
  assert.match(message, /lower concurrency/);
});

test("a missing model and an empty queue stay readable", () => {
  const message = formatQueueBudgetTimeoutMessage({ ...shaped, model: undefined, queued: 0 });
  assert.match(message, /for openai-compatible-chat with 0 request\(s\) still queued/);
  assert.doesNotMatch(message, /undefined|null/);
});

test("a non-positive wait budget is still reported verbatim (no invented value)", () => {
  const message = formatQueueBudgetTimeoutMessage({ ...shaped, maxWaitMs: 0 });
  assert.match(message, /maxWaitMs=0ms/);
});

test("a nonsensical queue depth is normalized instead of printed raw", () => {
  // The depth is sampled from the live limiter; a negative/NaN reading must never reach the
  // operator as a negative request count.
  assert.match(
    formatQueueBudgetTimeoutMessage({ ...shaped, queued: -3 }),
    /with 0 request\(s\) still queued/
  );
  assert.match(
    formatQueueBudgetTimeoutMessage({ ...shaped, queued: Number.NaN }),
    /with 0 request\(s\) still queued/
  );
});

test("names a connection-level maxWaitMs override, because raising the global value would not help", () => {
  const message = formatQueueBudgetTimeoutMessage({ ...shaped, connectionMaxWaitMs: 5_000 });
  assert.match(message, /rateLimitOverrides\.maxWaitMs/);
  // The global knob stays the documented fallback.
  assert.match(message, /or resilienceSettings\.requestQueue\.maxWaitMs/);
  assert.doesNotMatch(
    message,
    /raise resilienceSettings\.requestQueue\.maxWaitMs or lower concurrency/,
    "the global-only advice must not be the whole hint when an override governs"
  );
});

test("falls back to the global setting when the override is absent or non-positive", () => {
  for (const connectionMaxWaitMs of [undefined, 0, -1, Number.NaN]) {
    const message = formatQueueBudgetTimeoutMessage({ ...shaped, connectionMaxWaitMs });
    assert.match(message, /raise resilienceSettings\.requestQueue\.maxWaitMs or lower concurrency/);
  }
});

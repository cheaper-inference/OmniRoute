import assert from "node:assert/strict";
import { test } from "node:test";
import { waitForCooldownAwareRetry } from "../../src/sse/services/cooldownAwareRetry.ts";

test("an early timer keeps waiting for the provider cooldown deadline", async (t) => {
  let now = Date.UTC(2026, 10, 20);
  t.mock.method(Date, "now", () => now);
  t.mock.timers.enable({ apis: ["setTimeout"] });

  const retryAfter = new Date(now + 100).toISOString();
  let settled = false;
  const pending = waitForCooldownAwareRetry(100, null, retryAfter).then((result) => {
    settled = true;
    return result;
  });

  now += 99;
  t.mock.timers.tick(100);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(settled, false, "the one remaining millisecond must not consume a retry");

  now += 1;
  t.mock.timers.tick(1);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(settled, false, "a model lock still holds on its last millisecond");

  now += 1;
  t.mock.timers.tick(1);
  assert.equal(await pending, true);
});

test("a wait that starts on the last millisecond of a lock still ends after it", async (t) => {
  let now = Date.UTC(2026, 10, 20);
  t.mock.method(Date, "now", () => now);
  t.mock.timers.enable({ apis: ["setTimeout"] });

  let settled = false;
  const pending = waitForCooldownAwareRetry(0, null, new Date(now).toISOString()).then((result) => {
    settled = true;
    return result;
  });
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(settled, false);

  now += 1;
  t.mock.timers.tick(1);
  assert.equal(await pending, true);
});

test("a deadline that has passed needs no wait", async (t) => {
  const now = Date.UTC(2026, 10, 20);
  t.mock.method(Date, "now", () => now);
  t.mock.timers.enable({ apis: ["setTimeout"] });
  assert.equal(await waitForCooldownAwareRetry(0, null, new Date(now - 1).toISOString()), true);
});

test("a clock that stands still on the deadline ends the wait and leaves it abortable", async (t) => {
  const now = Date.UTC(2026, 10, 20);
  t.mock.method(Date, "now", () => now);
  const retryAfter = new Date(now).toISOString();

  const start = performance.now();
  assert.equal(await waitForCooldownAwareRetry(0, null, retryAfter), true);
  assert.ok(performance.now() - start < 2_000, "the wait must not depend on the clock moving");

  const client = new AbortController();
  const pending = waitForCooldownAwareRetry(0, client.signal, retryAfter);
  client.abort();
  assert.equal(await pending, false);
});

test("an early cooldown timer keeps the remaining wait abortable", async (t) => {
  let now = Date.UTC(2026, 10, 20);
  t.mock.method(Date, "now", () => now);
  t.mock.timers.enable({ apis: ["setTimeout"] });

  const client = new AbortController();
  const retryAfter = new Date(now + 100).toISOString();
  const pending = waitForCooldownAwareRetry(100, client.signal, retryAfter);

  now += 99;
  t.mock.timers.tick(100);
  client.abort();
  assert.equal(await pending, false);
});

test("relative retry waits need no provider cooldown deadline", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  for (const retryAfter of [undefined, null, "not a date"]) {
    let settled = false;
    const pending = waitForCooldownAwareRetry(100, null, retryAfter).then((result) => {
      settled = true;
      return result;
    });
    t.mock.timers.tick(99);
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(settled, false);
    t.mock.timers.tick(1);
    assert.equal(await pending, true);
  }
});

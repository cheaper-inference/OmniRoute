import { afterEach, test } from "node:test";
import assert from "node:assert/strict";

import {
  isPollingTimeout,
  isTabVisible,
  startVisiblePolling,
} from "../../src/shared/utils/visiblePolling.ts";
import {
  getNormalizedLocaleMessages,
  normalizeComplianceEventTypes,
} from "../../src/i18n/request.ts";

type Listener = () => void;

function fakeDocument(visibilityState: string) {
  const listeners = new Set<Listener>();
  return {
    visibilityState,
    addEventListener: (_type: string, listener: Listener) => listeners.add(listener),
    removeEventListener: (_type: string, listener: Listener) => listeners.delete(listener),
    fire: () => listeners.forEach((listener) => listener()),
    listeners,
  };
}

const flush = () => new Promise<void>((resolve) => setImmediate(resolve));

afterEach(() => {
  delete (globalThis as { document?: unknown }).document;
});

test("isTabVisible is true without a document, so server rendering never skips", () => {
  assert.equal(isTabVisible(), true);
});

test("polls on start while visible, and stops after the returned cleanup", async () => {
  const doc = fakeDocument("visible");
  (globalThis as { document?: unknown }).document = doc;
  let calls = 0;
  const stop = startVisiblePolling(() => {
    calls += 1;
  }, 60_000);
  await flush();
  assert.equal(calls, 1);

  stop();
  assert.equal(doc.listeners.size, 0, "the visibilitychange listener must be removed");
  doc.fire();
  assert.equal(calls, 1);
});

test("skips while hidden and catches up when the tab returns", async () => {
  const doc = fakeDocument("hidden");
  (globalThis as { document?: unknown }).document = doc;
  let calls = 0;
  const stop = startVisiblePolling(() => {
    calls += 1;
  }, 60_000);
  await flush();
  assert.equal(calls, 0, "a hidden tab must not poll on mount");

  doc.fire();
  assert.equal(calls, 0, "a change that leaves the tab hidden must not poll");

  doc.visibilityState = "visible";
  doc.fire();
  assert.equal(calls, 1, "returning to the tab must refresh at once");
  stop();
});

test("does not poll if stopped before the first tick", async () => {
  (globalThis as { document?: unknown }).document = fakeDocument("visible");
  let calls = 0;
  const stop = startVisiblePolling(() => {
    calls += 1;
  }, 60_000);
  stop();
  await flush();
  assert.equal(calls, 0);
});

test("does not overlap pending polls, and resumes after a failure", async () => {
  const doc = fakeDocument("visible");
  (globalThis as { document?: unknown }).document = doc;
  let calls = 0;
  let rejectPending: (error: Error) => void = () => {};
  const stop = startVisiblePolling(() => {
    calls += 1;
    return new Promise<void>((_resolve, reject) => {
      rejectPending = reject;
    });
  }, 60_000);
  try {
    await flush();
    doc.fire();
    doc.fire();
    assert.equal(calls, 1, "visibility events must not overlap a pending request");
    rejectPending(new Error("synthetic polling failure"));
    await flush();
    doc.fire();
    assert.equal(calls, 2, "subsequent polls must recover after failure");
    rejectPending(new Error("synthetic cleanup"));
    await flush();
  } finally {
    stop();
  }
});

/** Starts a poller whose reads never settle on their own; each call records its signal. */
function startStalledPoller(intervalMs: number, options?: { timeoutMs?: number }) {
  const signals: AbortSignal[] = [];
  const settlers: Array<() => void> = [];
  const stop = startVisiblePolling(
    (signal) => {
      signals.push(signal);
      return new Promise<void>((resolve) => {
        settlers.push(resolve);
      });
    },
    intervalMs,
    options
  );
  return { signals, settlers, stop };
}

test("a stalled read is aborted at the deadline and the next visible poll runs", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "setInterval"] });
  const doc = fakeDocument("visible");
  (globalThis as { document?: unknown }).document = doc;
  const { signals, stop } = startStalledPoller(10_000);
  try {
    await flush();
    assert.equal(signals.length, 1);

    t.mock.timers.tick(20_000);
    doc.fire();
    await flush();
    assert.equal(signals.length, 1, "no duplicate read while the first one is still in time");
    assert.equal(signals[0].aborted, false);

    t.mock.timers.tick(10_000);
    await flush();
    assert.equal(signals[0].aborted, true, "the stalled read must be cancelled at the deadline");
    assert.equal(isPollingTimeout(signals[0]), true, "a deadline abort is reported as a timeout");

    doc.fire();
    await flush();
    assert.equal(signals.length, 2, "the next visible poll must run after the deadline");
    assert.equal(signals[1].aborted, false);
  } finally {
    stop();
  }
});

test("a caller-supplied timeoutMs replaces the three-interval deadline", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "setInterval"] });
  (globalThis as { document?: unknown }).document = fakeDocument("visible");
  const { signals, stop } = startStalledPoller(10_000, { timeoutMs: 100_000 });
  try {
    await flush();
    t.mock.timers.tick(99_999);
    await flush();
    assert.equal(signals.length, 1);
    assert.equal(signals[0].aborted, false, "a slow read must outlive three intervals");

    t.mock.timers.tick(1);
    await flush();
    assert.equal(
      isPollingTimeout(signals[0]),
      true,
      "the custom deadline still cuts a stalled read"
    );
  } finally {
    stop();
  }
});

test("a late settle of an aborted read does not release the newer pending read", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "setInterval"] });
  const doc = fakeDocument("visible");
  (globalThis as { document?: unknown }).document = doc;
  const { signals, settlers, stop } = startStalledPoller(10_000);
  try {
    await flush();
    t.mock.timers.tick(30_000);
    await flush();
    doc.fire();
    await flush();
    assert.equal(signals.length, 2);

    settlers[0]();
    await flush();
    doc.fire();
    await flush();
    assert.equal(signals.length, 2, "the second read is still pending, so nothing may overlap it");
  } finally {
    stop();
  }
});

test("stop aborts the read in flight", async () => {
  (globalThis as { document?: unknown }).document = fakeDocument("visible");
  const { signals, stop } = startStalledPoller(60_000);
  await flush();
  assert.equal(signals[0].aborted, false);
  stop();
  assert.equal(signals[0].aborted, true, "cleanup must cancel the pending read");
  assert.equal(isPollingTimeout(signals[0]), false, "stopping is not a timeout");
});

test("a hidden tab stays suspended after a stalled read is cancelled", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "setInterval"] });
  const doc = fakeDocument("visible");
  (globalThis as { document?: unknown }).document = doc;
  const { signals, stop } = startStalledPoller(10_000);
  try {
    await flush();
    doc.visibilityState = "hidden";
    t.mock.timers.tick(40_000);
    doc.fire();
    await flush();
    assert.equal(signals[0].aborted, true);
    assert.equal(signals.length, 1, "no read may start while the tab is hidden");

    doc.visibilityState = "visible";
    doc.fire();
    await flush();
    assert.equal(signals.length, 2, "returning to the tab must refresh at once");
  } finally {
    stop();
  }
});

test("normalized catalogs are computed once per loaded catalog", () => {
  const catalog = { compliance: { eventTypes: { "auth.login": "Login" } } };
  const first = getNormalizedLocaleMessages(catalog);
  assert.equal(getNormalizedLocaleMessages(catalog), first, "second read must reuse the result");
  assert.deepEqual(first, normalizeComplianceEventTypes(catalog));
  assert.notEqual(getNormalizedLocaleMessages({ ...catalog }), first);
});

test("a completed poll cannot time out while the tab is hidden", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "setInterval"] });
  const doc = fakeDocument("visible");
  (globalThis as { document?: unknown }).document = doc;
  const { signals, settlers, stop } = startStalledPoller(1000);
  try {
    await flush();
    settlers[0]();
    await flush();
    doc.visibilityState = "hidden";
    doc.fire();
    t.mock.timers.tick(3000);
    assert.equal(signals.length, 1);
    assert.equal(signals[0].aborted, false);
  } finally {
    stop();
  }
});

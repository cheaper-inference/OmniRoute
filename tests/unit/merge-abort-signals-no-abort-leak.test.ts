import test from "node:test";
import assert from "node:assert/strict";
import { getEventListeners } from "node:events";

const { mergeAbortSignals, mergeAbortSignalsUnpinned } =
  await import("../../open-sse/executors/base/mergeAbortSignals.ts");

const listenerCount = (signal: AbortSignal) =>
  getEventListeners(signal as unknown as EventTarget, "abort").length;

test("merges that never abort leave no listener on the long-lived signal", () => {
  const longLived = new AbortController();
  for (let i = 0; i < 50; i++) {
    const merged = mergeAbortSignals(longLived.signal, new AbortController().signal);
    assert.equal(merged.aborted, false);
  }
  assert.equal(listenerCount(longLived.signal), 0);
});

test("the merged signal still aborts with the reason of the source that fired", () => {
  const primary = new AbortController();
  const secondary = new AbortController();
  const merged = mergeAbortSignals(primary.signal, secondary.signal);
  const reason = new Error("secondary fired");
  secondary.abort(reason);
  assert.equal(merged.aborted, true);
  assert.equal(merged.reason, reason);
});

test("an already aborted input gives an aborted merged signal with its reason", () => {
  const primary = new AbortController();
  const reason = new Error("primary done");
  primary.abort(reason);
  const merged = mergeAbortSignals(primary.signal, new AbortController().signal);
  assert.equal(merged.aborted, true);
  assert.equal(merged.reason, reason);
});

// The stream deadline paths use the plain-controller merge: an `AbortSignal.any` composite is
// pinned by Node while it has an abort listener (see stream-deadline-signal.test.ts).
test("unpinned merge aborts with the reason of the source that fired and frees its listeners", () => {
  const primary = new AbortController();
  const secondary = new AbortController();
  const merged = mergeAbortSignalsUnpinned(primary.signal, secondary.signal);
  assert.equal(merged.aborted, false);
  assert.equal(listenerCount(primary.signal), 1);
  assert.equal(listenerCount(secondary.signal), 1);
  const reason = new Error("secondary fired");
  secondary.abort(reason);
  assert.equal(merged.aborted, true);
  assert.equal(merged.reason, reason);
  assert.equal(listenerCount(primary.signal), 0);
  assert.equal(listenerCount(secondary.signal), 0);
});

test("unpinned merge of an already aborted input is aborted with its reason and adds no listener", () => {
  const primary = new AbortController();
  const secondary = new AbortController();
  const reason = new Error("primary done");
  primary.abort(reason);
  const merged = mergeAbortSignalsUnpinned(primary.signal, secondary.signal);
  assert.equal(merged.aborted, true);
  assert.equal(merged.reason, reason);
  assert.equal(listenerCount(secondary.signal), 0);
});

test("unpinned merge keeps the first reason when an abort listener cancels the other input", () => {
  const primary = new AbortController();
  const secondary = new AbortController();
  const merged = mergeAbortSignalsUnpinned(primary.signal, secondary.signal);
  const reason = new Error("client disconnected");
  const cleanup = new Error("stop deadline timer");
  let events = 0;
  merged.addEventListener("abort", () => {
    events++;
    secondary.abort(cleanup);
  });

  primary.abort(reason);

  assert.equal(events, 1);
  assert.equal(secondary.signal.reason, cleanup);
  assert.equal(merged.reason, reason);
  assert.equal(listenerCount(primary.signal), 0);
  assert.equal(listenerCount(secondary.signal), 0);
});

test("unpinned merge observes an expired secondary deadline without subscribing to the client", () => {
  const client = new AbortController();
  const reason = new Error("deadline expired");
  const merged = mergeAbortSignalsUnpinned(client.signal, AbortSignal.abort(reason));

  assert.equal(merged.aborted, true);
  assert.equal(merged.reason, reason);
  assert.equal(listenerCount(client.signal), 0);
  assert.equal(client.signal.aborted, false);
});

import test from "node:test";
import assert from "node:assert/strict";

const { StreamTracker, STREAM_STATES, createStreamTracker, getActiveStreams, archiveStream } =
  await import("../../src/sse/services/streamState.ts");

// A stream can fail during setup — before it ever reaches CONNECTING (e.g. credential
// selection throws). fail() must record that as FAILED, not leave the tracker stuck in
// INITIALIZED with an error set (an inconsistent record that archiveStream then persists).
test("StreamTracker: fail() from INITIALIZED records FAILED (setup-time failure)", () => {
  const t = new StreamTracker("req-setup-fail");
  assert.equal(t.state, STREAM_STATES.INITIALIZED);

  t.fail(new Error("credential setup failed"));

  assert.equal(t.state, STREAM_STATES.FAILED, "a setup-time failure must be recorded as FAILED");
  assert.equal(t.error, "credential setup failed");
  assert.equal(t.isTerminal(), true, "a failed stream is terminal");
});

test("registered streams keep transition details and byte totals until archived", (t) => {
  const id = "req-stream-lifecycle";
  const tracker = createStreamTracker(id, { model: "test-model" });
  t.after(() => archiveStream(id));
  assert.equal(tracker.transition(STREAM_STATES.CONNECTING), true);
  assert.equal(tracker.transition(STREAM_STATES.STREAMING, { attempt: 2 }), true);
  assert.equal(tracker.transitions[1].attempt, 2);
  tracker.recordChunk(12);
  tracker.recordChunk(5);
  tracker.fail("stream closed");

  const summary = getActiveStreams().find((stream) => stream.requestId === id);
  assert.ok(summary);
  assert.equal(summary.model, "test-model");
  assert.equal(summary.state, STREAM_STATES.FAILED);
  assert.equal(summary.error, "stream closed");
  assert.equal(summary.chunkCount, 2);
  assert.equal(summary.totalBytes, 17);
  archiveStream(id);
  assert.equal(
    getActiveStreams().some((stream) => stream.requestId === id),
    false
  );
});

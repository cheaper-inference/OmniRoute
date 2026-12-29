import assert from "node:assert/strict";
import test from "node:test";

import { buildStreamFailureSnapshot } from "../../open-sse/utils/streamFailureSnapshot";

test("a failed event count still allows a provider summary", (t) => {
  const debug = t.mock.method(console, "debug", () => {});
  const failure = { stage: "count" };
  const summary = { events: ["partial"] };
  const snapshot = buildStreamFailureSnapshot({
    getEventCount() {
      throw failure;
    },
    getSummary: () => summary,
  });
  assert.deepEqual(snapshot, { providerEventCount: 0, providerSummary: summary });
  assert.equal(debug.mock.calls.length, 1);
  assert.equal(debug.mock.calls[0].arguments[1], failure);
});

test("a failed summary preserves an explicit zero count without consulting the collector count", (t) => {
  const debug = t.mock.method(console, "debug", () => {});
  const count = t.mock.fn(() => 8);
  const snapshot = buildStreamFailureSnapshot(
    {
      getEventCount: count,
      getSummary() {
        throw "summary unavailable";
      },
    },
    0
  );
  assert.deepEqual(snapshot, { providerEventCount: 0 });
  assert.equal(count.mock.callCount(), 0);
  assert.equal(debug.mock.calls.length, 1);
  assert.equal(debug.mock.calls[0].arguments[1], "summary unavailable");
});

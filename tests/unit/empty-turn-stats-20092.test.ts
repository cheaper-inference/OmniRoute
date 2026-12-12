import test from "node:test";
import assert from "node:assert/strict";

import {
  getEmptyTurnsByModel,
  recordEmptyTurn,
  resetEmptyTurnStats,
} from "../../open-sse/utils/emptyTurnStats.ts";
import { rejectEmptyChoicesStream } from "../../open-sse/utils/streamEmptyChoices.ts";

test.beforeEach(resetEmptyTurnStats);

test("records totals, source counts, and the latest observation per model", () => {
  recordEmptyTurn({ model: " m-a ", source: "empty_stream", nowMs: 0 });
  recordEmptyTurn({ model: "m-b", source: "buffered_retry", nowMs: 1_000 });
  recordEmptyTurn({ model: "m-a", source: "buffered_retry", nowMs: 2_000 });

  assert.deepEqual(getEmptyTurnsByModel(), {
    "m-a": {
      total: 2,
      emptyStream: 1,
      bufferedRetry: 1,
      lastAt: "1970-01-01T00:00:02.000Z",
    },
    "m-b": {
      total: 1,
      emptyStream: 0,
      bufferedRetry: 1,
      lastAt: "1970-01-01T00:00:01.000Z",
    },
  });
});

test("groups blank and missing models under unknown", () => {
  recordEmptyTurn({ model: " \t ", source: "empty_stream", nowMs: 0 });
  recordEmptyTurn({ model: null, source: "buffered_retry", nowMs: 0 });
  recordEmptyTurn({ source: "empty_stream", nowMs: 0 });

  assert.deepEqual(getEmptyTurnsByModel(), {
    unknown: {
      total: 3,
      emptyStream: 2,
      bufferedRetry: 1,
      lastAt: "1970-01-01T00:00:00.000Z",
    },
  });
});

test("health snapshots do not expose mutable counter state", () => {
  recordEmptyTurn({ model: "m-a", source: "empty_stream", nowMs: 0 });
  const snapshot = getEmptyTurnsByModel();
  snapshot["m-a"].total = 99;
  snapshot["m-added"] = snapshot["m-a"];
  delete snapshot["m-a"];

  const nextSnapshot = getEmptyTurnsByModel();
  assert.deepEqual(Object.keys(nextSnapshot), ["m-a"]);
  assert.equal(nextSnapshot["m-a"].total, 1);
});

test("a new model at capacity evicts the model with the oldest lastAt", () => {
  for (let index = 0; index < 200; index++) {
    recordEmptyTurn({ model: `m-${index}`, source: "empty_stream", nowMs: index });
  }
  recordEmptyTurn({ model: "m-0", source: "empty_stream", nowMs: 200 });
  assert.equal(Object.keys(getEmptyTurnsByModel()).length, 200);
  recordEmptyTurn({ model: "m-new", source: "buffered_retry", nowMs: 201 });

  const snapshot = getEmptyTurnsByModel();
  assert.equal(Object.keys(snapshot).length, 200);
  assert.equal(snapshot["m-1"], undefined);
  assert.equal(snapshot["m-0"].total, 2);
  assert.equal(snapshot["m-new"].total, 1);
});

test("trims and caps model IDs at 200 characters", () => {
  const cappedId = "m".repeat(200);
  recordEmptyTurn({ model: ` ${cappedId}suffix `, source: "empty_stream", nowMs: 0 });
  assert.deepEqual(Object.keys(getEmptyTurnsByModel()), [cappedId]);
});

test("an invalid timestamp does not throw or record a partial observation", () => {
  assert.doesNotThrow(() => {
    recordEmptyTurn({ model: "m-a", source: "empty_stream", nowMs: Number.NaN });
  });
  assert.deepEqual(getEmptyTurnsByModel(), {});
});

test("reset clears the model counters", () => {
  recordEmptyTurn({ model: "m-a", source: "empty_stream", nowMs: 0 });
  resetEmptyTurnStats();
  assert.deepEqual(getEmptyTurnsByModel(), {});
});

const collector = {
  getEventCount: () => 0,
  getSummary: () => ({}),
  build: () => ({}),
};
const streamContext = {
  hasValidUsage: false,
  model: "m-empty",
  providerPayloadCollector: collector,
  clientPayloadCollector: collector,
};

test("rejecting an empty stream records one emptyStream for its model", () => {
  assert.equal(rejectEmptyChoicesStream({ ...streamContext, forwardedValuableChunk: false }), true);
  const stats = getEmptyTurnsByModel()["m-empty"];
  assert.equal(stats?.total, 1);
  assert.equal(stats?.emptyStream, 1);
  assert.equal(stats?.bufferedRetry, 0);
});

test("a stream that forwarded a valuable chunk records nothing", () => {
  assert.equal(rejectEmptyChoicesStream({ ...streamContext, forwardedValuableChunk: true }), false);
  assert.deepEqual(getEmptyTurnsByModel(), {});
});

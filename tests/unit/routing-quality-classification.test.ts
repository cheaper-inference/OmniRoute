import assert from "node:assert/strict";
import test from "node:test";

import {
  classifyQuality,
  getProviderQuality,
  getQualitySnapshot,
  recordQualityEvent,
  resetQualityTracker,
  setSemanticQuality,
} from "../../open-sse/services/routing/quality.ts";

test("operational classification waits for half confidence even with a strong evaluator score", (t) => {
  resetQualityTracker();
  t.after(resetQualityTracker);
  const provider = "fixture";
  const model = "family/variant";
  const read = () => getProviderQuality(provider, model);
  setSemanticQuality(provider, model, 1, 1);
  assert.equal(classifyQuality(read()), "cold");
  assert.equal(read().recencyMs, null);
  const failure = { provider, model, outcome: "error", status: 500, latencyMs: 20 };
  for (let i = 0; i < 24; i++) recordQualityEvent(failure);
  assert.equal(classifyQuality(read()), "warming");
  recordQualityEvent(failure);
  assert.equal(read().confidence, 0.5);
  assert.equal(classifyQuality(read()), "degraded");
  for (let i = 0; i < 25; i++) recordQualityEvent({ ...failure, outcome: "success", status: 200 });
  assert.equal(classifyQuality(read()), "healthy");
  assert.equal(read().semantic, 1);
});

test("only finite nonnegative first-token times seed and update the streaming average", (t) => {
  resetQualityTracker();
  t.after(resetQualityTracker);
  const event = {
    provider: "fixture",
    model: "stream",
    outcome: "success",
    status: 200,
    latencyMs: 200,
  };
  const read = () => getProviderQuality(event.provider, event.model).ttftEwmaMs;
  recordQualityEvent({ ...event, ttftMs: NaN });
  assert.equal(read(), null);
  recordQualityEvent({ ...event, ttftMs: 100 });
  assert.equal(read(), 100);
  for (const ttftMs of [-1, Infinity, null]) recordQualityEvent({ ...event, ttftMs });
  assert.equal(read(), 100);
  recordQualityEvent({ ...event, ttftMs: 0 });
  assert.equal(read(), 90);
});

test("snapshot limits use event timestamps and preserve model paths across reads", (t) => {
  resetQualityTracker();
  t.after(resetQualityTracker);
  const event = { provider: "fixture", outcome: "error", status: 429, latencyMs: NaN };
  recordQualityEvent({ ...event, model: "group/newest", ts: 200 });
  recordQualityEvent({ ...event, model: "older", ts: 100 });
  getProviderQuality("fixture", "older");
  const [latest] = getQualitySnapshot(1);
  assert.equal(latest.model, "group/newest");
  assert.equal(latest.rateLimited, 1);
  assert.equal(latest.latencyEwmaMs, 0);
  assert.deepEqual(
    getQualitySnapshot(1).map((entry) => entry.model),
    ["group/newest"]
  );
});

test("missing identifiers share the unknown bucket and invalid evaluator values stay neutral", (t) => {
  resetQualityTracker();
  t.after(resetQualityTracker);
  setSemanticQuality("", "", NaN, Infinity);
  recordQualityEvent({
    provider: "",
    model: "",
    outcome: "success",
    status: 200,
    latencyMs: 20,
    ts: 123,
  });
  const [entry] = getQualitySnapshot();
  assert.equal(entry.provider, "unknown");
  assert.equal(entry.model, "unknown");
  assert.equal(entry.semantic, 0.5);
  assert.equal(entry.semanticConfidence, 0);
  assert.equal(entry.samples, 1);
  assert.equal(entry.lastTs, 123);
});

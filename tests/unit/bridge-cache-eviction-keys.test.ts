import assert from "node:assert/strict";
import test from "node:test";

import { BridgeCache } from "../../src/lib/guardrails/modalityBridge/bridgeCache.ts";

test("byte pressure evicts multiple oldest keys including an empty string", () => {
  const options = { maxEntries: 4, ttlMs: 1000, now: () => 0 };
  const reference = new BridgeCache(options);
  reference.set("new", "large value");
  const cache = new BridgeCache({ ...options, maxBytes: reference.bytes });
  cache.set("", "a");
  cache.set("b", "c");
  assert.equal(cache.size, 2);
  cache.set("new", "large value");
  assert.equal(cache.size, 1);
  assert.equal(cache.get(""), undefined);
  assert.equal(cache.get("b"), undefined);
  assert.equal(cache.get("new"), "large value");
  assert.equal(cache.bytes, reference.bytes);
});

test("a non-Error during metadata serialization leaves unrelated entries intact", (t) => {
  const cache = new BridgeCache({ maxEntries: 1, ttlMs: 1000, now: () => 0 });
  cache.set("keep", "existing");
  const before = cache.bytes;
  const debug = t.mock.method(console, "debug", () => {});
  cache.setEntry("skip", {
    value: "ignored",
    metadata: {
      toJSON() {
        throw "private";
      },
    },
  });
  assert.equal(cache.get("keep"), "existing");
  assert.equal(cache.get("skip"), undefined);
  assert.equal(cache.bytes, before);
  assert.deepEqual(debug.mock.calls[0].arguments[1], { errorType: "string" });
});

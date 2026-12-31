import assert from "node:assert/strict";
import test from "node:test";
import {
  clearCache,
  detectAndLearn,
  getSignatures,
} from "../../open-sse/services/signatureCache.ts";

test("repeated new tags are reported in order and learned only for the current session", (t) => {
  t.after(clearCache);
  const context = { sessionId: "tag-learning" };
  const pair = ["<draftThinking>", "</draftThinking>"];
  const text = "<draftThinking>a</draftThinking><draftThinking>b</draftThinking>";

  assert.deepEqual(detectAndLearn(text, context), { found: [...pair, ...pair], cleaned: "ab" });
  assert.deepEqual(detectAndLearn(text, context), { found: pair, cleaned: "ab" });
  const other = getSignatures({ sessionId: "other" });
  for (const tag of pair) assert.ok(!other.includes(tag));
});

test("the first learned session is evicted when the cache fills", (t) => {
  t.after(clearCache);
  for (let i = 0; i <= 100; i++) {
    detectAndLearn("<draftThinking>", { sessionId: String(i) });
  }
  assert.ok(!getSignatures({ sessionId: "0" }).includes("<draftThinking>"));
  assert.ok(getSignatures({ sessionId: "1" }).includes("<draftThinking>"));
  assert.ok(getSignatures({ sessionId: "100" }).includes("<draftThinking>"));
});

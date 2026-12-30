import assert from "node:assert/strict";
import test from "node:test";

import {
  MAX_PREFIX_ENTRIES,
  extractStablePrefixHash,
  getPrefixObservations,
  observePrefix,
  resetPrefixFreeze,
} from "../../../open-sse/services/compression/prefixFreeze.ts";
import {
  MEMO_CAP,
  clearMemoStore,
  getMemoStats,
  memoLookup,
  memoStore,
} from "../../../open-sse/services/compression/resultMemo.ts";

test("updating a full memo preserves insertion order until a new key arrives", (t) => {
  clearMemoStore();
  t.after(clearMemoStore);
  const result = { body: {}, compressed: false, stats: null };
  memoStore("", result);
  for (let i = 1; i < MEMO_CAP; i++) memoStore(String(i), result);

  const updated = { ...result, body: { updated: true } };
  memoStore("", updated);
  assert.deepEqual(memoLookup(""), updated);
  assert.equal(getMemoStats().size, MEMO_CAP);

  memoStore("new", result);
  assert.equal(memoLookup(""), null);
  assert.deepEqual(memoLookup("1"), result);
  assert.deepEqual(memoLookup("new"), result);
  assert.equal(getMemoStats().size, MEMO_CAP);
});

test("repeated observations at capacity keep the oldest prefix first for eviction", (t) => {
  resetPrefixFreeze();
  t.after(resetPrefixFreeze);
  observePrefix("");
  for (let i = 1; i < MAX_PREFIX_ENTRIES; i++) observePrefix(String(i));

  observePrefix("");
  assert.equal(getPrefixObservations(""), 2);
  observePrefix("new");
  assert.equal(getPrefixObservations(""), 0);
  assert.equal(getPrefixObservations("1"), 1);
  assert.equal(getPrefixObservations("new"), 1);
});

test("only system text contributes to the prefix in mixed message arrays", () => {
  const expected = extractStablePrefixHash({ system: "first\nsecond" });
  assert.ok(expected);
  assert.equal(
    extractStablePrefixHash({
      messages: [
        null,
        42,
        { role: "user", content: "skip" },
        { role: "system", content: [false, { text: "first" }, { parts: [null, "second"] }] },
      ],
    }),
    expected
  );
});

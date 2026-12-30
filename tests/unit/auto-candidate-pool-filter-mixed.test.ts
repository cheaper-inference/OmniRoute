import assert from "node:assert/strict";
import test from "node:test";

import { filterExcludedCandidates } from "../../open-sse/services/autoCombo/candidateOverrides.ts";

test("mixed pools preserve candidate order and copy only groups whose fallback list changes", () => {
  const unaffected = { model: "first", connectionId: null, allowedConnectionIds: ["a", "b"] };
  const direct = { model: "second", connectionId: "c" };
  const partial = { model: "third", connectionId: null, allowedConnectionIds: ["d", "c", "a"] };
  const unpinned = { model: "last", connectionId: null };
  const pool = [unaffected, direct, partial, unpinned];
  const original = structuredClone(pool);

  const result = filterExcludedCandidates(pool, new Set(["c"]));

  assert.deepEqual(result, [
    unaffected,
    { ...partial, allowedConnectionIds: ["d", "a"] },
    unpinned,
  ]);
  assert.strictEqual(result[0], unaffected);
  assert.notStrictEqual(result[1], partial);
  assert.strictEqual(result[2], unpinned);
  assert.deepEqual(pool, original);
});

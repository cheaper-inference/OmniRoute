import { test } from "node:test";
import assert from "node:assert";
import { evaluateFileSizes } from "../../scripts/check/check-file-size.mjs";

const cap = 800;

test("frozen file at exactly its baseline passes", () => {
  const r = evaluateFileSizes({ "a.ts": 1000 }, { "a.ts": 1000 }, cap);
  assert.deepEqual(r.violations, []);
  assert.deepEqual(r.improvements, []);
});

test("frozen file that grew is a violation", () => {
  const r = evaluateFileSizes({ "a.ts": 1001 }, { "a.ts": 1000 }, cap);
  assert.equal(r.violations.length, 1);
  assert.match(r.violations[0], /a\.ts/);
});

test("frozen file that shrank is an improvement, not a violation", () => {
  const r = evaluateFileSizes({ "a.ts": 950 }, { "a.ts": 1000 }, cap);
  assert.deepEqual(r.violations, []);
  assert.deepEqual(r.improvements, [["a.ts", 950]]);
});

test("new file over the cap is a violation", () => {
  const r = evaluateFileSizes({ "new.ts": 801 }, {}, cap);
  assert.equal(r.violations.length, 1);
  assert.match(r.violations[0], /new\.ts/);
});

test("new file at or under the cap passes", () => {
  const r = evaluateFileSizes({ "new.ts": 800 }, {}, cap);
  assert.deepEqual(r.violations, []);
});

// --- Test-file path (Layer 1 anti-reinflation: same evaluateFileSizes, testCap=800) ---
// The test-file gate reuses evaluateFileSizes with (currentTestLoc, testFrozen, testCap),
// so we exercise it directly with test-file-shaped inputs.

const testCap = 800;

test("new test file over the testCap is a violation", () => {
  const r = evaluateFileSizes({ "tests/unit/huge.test.ts": 1200 }, {}, testCap);
  assert.equal(r.violations.length, 1);
  assert.match(r.violations[0], /huge\.test\.ts/);
});

test("new test file at or under the testCap passes", () => {
  const r = evaluateFileSizes({ "tests/unit/small.test.ts": 800 }, {}, testCap);
  assert.deepEqual(r.violations, []);
  assert.deepEqual(r.improvements, []);
});

test("frozen test file that grew is a violation", () => {
  const r = evaluateFileSizes(
    { "tests/unit/combo-routing-engine.test.ts": 3300 },
    { "tests/unit/combo-routing-engine.test.ts": 3213 },
    testCap
  );
  assert.equal(r.violations.length, 1);
  assert.match(r.violations[0], /combo-routing-engine\.test\.ts/);
});

test("frozen test file that shrank is an improvement, not a violation", () => {
  const r = evaluateFileSizes(
    { "tests/unit/combo-routing-engine.test.ts": 3000 },
    { "tests/unit/combo-routing-engine.test.ts": 3213 },
    testCap
  );
  assert.deepEqual(r.violations, []);
  assert.deepEqual(r.improvements, [["tests/unit/combo-routing-engine.test.ts", 3000]]);
});

// --- Redundant entries (#8584): an entry that no longer needs to exist ---
// `--update` could only ever delete an entry from inside the improvement branch
// (loc < frozen), so a file sitting at EXACTLY its frozen value while already
// within the new-file cap could never leave the baseline, however far under the
// cap it was. Those entries are reported separately as `redundant`.

test("frozen file sitting at its baseline but already within the cap is redundant", () => {
  const r = evaluateFileSizes({ "a.ts": 500 }, { "a.ts": 500 }, cap);
  assert.deepEqual(r.violations, []);
  assert.deepEqual(r.improvements, []);
  assert.deepEqual(r.redundant, ["a.ts"]);
});

test("frozen file sitting at its baseline but still over the cap is NOT redundant", () => {
  const r = evaluateFileSizes({ "a.ts": 1000 }, { "a.ts": 1000 }, cap);
  assert.deepEqual(r.violations, []);
  assert.deepEqual(r.improvements, []);
  assert.deepEqual(r.redundant, []);
});

test("frozen file exactly at the cap is redundant (cap is inclusive)", () => {
  const r = evaluateFileSizes({ "a.ts": 800 }, { "a.ts": 800 }, cap);
  assert.deepEqual(r.redundant, ["a.ts"]);
});

test("a file that shrank stays an improvement and is not double-counted as redundant", () => {
  const r = evaluateFileSizes({ "a.ts": 500 }, { "a.ts": 1000 }, cap);
  assert.deepEqual(r.improvements, [["a.ts", 500]]);
  assert.deepEqual(r.redundant, []);
});

test("a frozen file that grew is a violation and never redundant", () => {
  const r = evaluateFileSizes({ "a.ts": 1001 }, { "a.ts": 1000 }, cap);
  assert.equal(r.violations.length, 1);
  assert.deepEqual(r.redundant, []);
});

test("the real residual entries from #8584 are reported as redundant", () => {
  // Measured on release/v3.8.49 @ 4053e2314: each sits at exactly its frozen
  // value and far below the 800 cap, yet survived a full `--update` run.
  const frozen = {
    "src/app/(dashboard)/dashboard/providers/[id]/ProviderDetailPageClient.tsx": 798,
    "src/app/(dashboard)/dashboard/providers/[id]/hooks/useProviderModels.ts": 155,
    "src/app/(dashboard)/dashboard/providers/[id]/hooks/useProviderSettings.ts": 264,
  };
  const r = evaluateFileSizes({ ...frozen }, frozen, cap);
  assert.deepEqual(r.violations, []);
  assert.deepEqual(r.improvements, []);
  assert.deepEqual(r.redundant.sort(), Object.keys(frozen).sort());
});

test("redundant applies to the test-file path too", () => {
  const r = evaluateFileSizes(
    { "tests/unit/small.test.ts": 300 },
    { "tests/unit/small.test.ts": 300 },
    testCap
  );
  assert.deepEqual(r.redundant, ["tests/unit/small.test.ts"]);
});

// --- PR mode (--base-ref): a frozen file that exists on the PR base must not grow ---
// The headroom between a frozen file's current size and its frozen ceiling is a budget the
// open PRs compete for: two PRs that each fit it can overflow it together in the merge-queue
// candidate. In PR mode the limit is therefore the file's size on the base (delta <= 0),
// which composes: the deltas of a batch sum to <= 0 too.

test("PR mode: frozen file that grows within the headroom to its ceiling is a violation", () => {
  const r = evaluateFileSizes({ "src/chat.ts": 3230 }, { "src/chat.ts": 3237 }, cap, {
    "src/chat.ts": 3226,
  });
  assert.equal(r.violations.length, 1);
  assert.match(r.violations[0], /^src\/chat\.ts: 3230 lines > 3226 on the PR base/);
  assert.deepEqual(r.improvements, []);
});

test("PR mode: frozen file at its base size passes", () => {
  const r = evaluateFileSizes({ "src/chat.ts": 3226 }, { "src/chat.ts": 3237 }, cap, {
    "src/chat.ts": 3226,
  });
  assert.deepEqual(r.violations, []);
});

test("PR mode: frozen file that shrinks below its base size is an improvement", () => {
  const r = evaluateFileSizes({ "src/chat.ts": 3200 }, { "src/chat.ts": 3237 }, cap, {
    "src/chat.ts": 3226,
  });
  assert.deepEqual(r.violations, []);
  assert.deepEqual(r.improvements, [["src/chat.ts", 3200]]);
});

test("PR mode: base already above the frozen ceiling and head equal to it passes", () => {
  const r = evaluateFileSizes({ "src/a.ts": 1010 }, { "src/a.ts": 1000 }, cap, {
    "src/a.ts": 1010,
  });
  assert.deepEqual(r.violations, []);
  assert.deepEqual(r.improvements, []);
});

test("PR mode: base above the frozen ceiling and head above the base is a violation", () => {
  const r = evaluateFileSizes({ "src/a.ts": 1011 }, { "src/a.ts": 1000 }, cap, {
    "src/a.ts": 1010,
  });
  assert.equal(r.violations.length, 1);
  assert.match(r.violations[0], /^src\/a\.ts: 1011 lines > 1010 on the PR base \(frozen 1000\)/);
});

test("PR mode: frozen file absent from the base keeps its frozen ceiling", () => {
  const atCeiling = evaluateFileSizes({ "src/moved.ts": 1000 }, { "src/moved.ts": 1000 }, cap, {});
  assert.deepEqual(atCeiling.violations, []);
  const over = evaluateFileSizes({ "src/moved.ts": 1001 }, { "src/moved.ts": 1000 }, cap, {});
  assert.equal(over.violations.length, 1);
  assert.match(over.violations[0], /src\/moved\.ts: 1001 > congelado 1000/);
});

test("PR mode: new file above the cap is a violation", () => {
  const r = evaluateFileSizes({ "src/new.ts": 801 }, {}, cap, {});
  assert.equal(r.violations.length, 1);
  assert.match(r.violations[0], /src\/new\.ts: 801 > cap 800/);
});

test("PR mode: file outside the baseline keeps the cap rule (max of cap and base size)", () => {
  const grewUnderCap = evaluateFileSizes({ "src/b.ts": 700 }, {}, cap, { "src/b.ts": 600 });
  assert.deepEqual(grewUnderCap.violations, []);
  const driftedUnchanged = evaluateFileSizes({ "src/b.ts": 900 }, {}, cap, { "src/b.ts": 900 });
  assert.deepEqual(driftedUnchanged.violations, []);
  const driftedGrew = evaluateFileSizes({ "src/b.ts": 901 }, {}, cap, { "src/b.ts": 900 });
  assert.equal(driftedGrew.violations.length, 1);
});

test("PR mode: the growth violation names the base and head sizes, the cut and the reason", () => {
  const r = evaluateFileSizes({ "src/chat.ts": 3230 }, { "src/chat.ts": 3237 }, cap, {
    "src/chat.ts": 3226,
  });
  assert.equal(
    r.violations[0],
    "src/chat.ts: 3230 lines > 3226 on the PR base (frozen 3237): cut 4 line(s). " +
      "In PR mode a frozen file must not grow: PRs that each fit the headroom up to the " +
      "frozen size can overflow it together in a merge-queue candidate, while per-PR " +
      "deltas <= 0 always sum to <= 0."
  );
});

test("without a base the frozen ceiling still allows growth up to it", () => {
  const r = evaluateFileSizes({ "src/chat.ts": 3237 }, { "src/chat.ts": 3237 }, cap);
  assert.deepEqual(r.violations, []);
});

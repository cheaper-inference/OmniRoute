// C9: duration-balanced unit shards (scripts/ci/unit-shard-balance.mjs), the generator of
// their timings (scripts/ci/unit-shard-timings.mjs) and the hook in run-tests-with-retry.mjs.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  balanceShardCommand,
  defaultWeight,
  listTestFiles,
  parseShard,
  parseTimings,
  planShards,
  readTimings,
  roundRobinShards,
} from "../../../scripts/ci/unit-shard-balance.mjs";
import {
  chargeResults,
  fitOverhead,
  foldSegments,
  parseSpecLog,
  scriptSegments,
  segmentPatterns,
  topLevelTitles,
} from "../../../scripts/ci/unit-shard-timings.mjs";
import { shardCommand } from "../../../scripts/ci/run-tests-with-retry.mjs";

const timings = { version: 1, files: { a: 10, b: 7, c: 5, d: 3, e: 2 } };

test("planShards deals longest first to the least loaded shard", () => {
  const plan = planShards(["a", "b", "c", "d", "e", "f"], timings, 2);
  // f has no time: it weighs the median (5); c and f tie and go by path.
  assert.deepEqual(
    plan.map((shard) => shard.files),
    [
      ["a", "e", "f"],
      ["b", "c", "d"],
    ]
  );
  assert.deepEqual(
    plan.map((shard) => shard.ms),
    [17, 15]
  );
  assert.equal(defaultWeight(timings), 5);
});

test("planShards is complete, disjoint and independent of the input order", () => {
  const files = ["e", "c", "a", "d", "b"];
  const plan = planShards(files, timings, 3);
  const again = planShards([...files].reverse(), timings, 3);
  assert.deepEqual(plan, again);
  const dealt = plan.flatMap((shard) => shard.files).sort((x, y) => (x < y ? -1 : 1));
  assert.deepEqual(dealt, ["a", "b", "c", "d", "e"]);
});

test("roundRobinShards is node's own deal: file i to shard (i % N) + 1", () => {
  const plan = roundRobinShards(["a", "b", "c", "d", "e"], timings, 2);
  assert.deepEqual(
    plan.map((shard) => shard.files),
    [
      ["a", "c", "e"],
      ["b", "d"],
    ]
  );
});

test("parseShard and parseTimings reject what they cannot use", () => {
  assert.deepEqual(parseShard("3/16"), { index: 3, total: 16 });
  for (const bad of ["0/16", "17/16", "3", "", undefined]) assert.throws(() => parseShard(bad));
  assert.throws(() => parseTimings('{"version":2,"files":{}}'));
  assert.throws(() => parseTimings('{"version":1,"files":{"a":0}}'));
});

test("balanceShardCommand swaps --test-shard and the globs for the shard's files", () => {
  const argv = [
    "node",
    "--test",
    "--test-force-exit",
    "--test-shard=1/1",
    "tests/unit/serial/**/*.test.ts",
  ];
  const balanced = balanceShardCommand(argv, timings);
  assert.ok(balanced.files.length > 0);
  assert.deepEqual(balanced.argv.slice(0, 3), ["node", "--test", "--test-force-exit"]);
  assert.ok(!balanced.argv.some((arg) => arg.startsWith("--test-shard")));
  assert.deepEqual(balanced.files, listTestFiles(["tests/unit/serial/**/*.test.ts"]));
  assert.equal(balanceShardCommand(["node", "--test", "x.test.ts"], timings), null);
});

test("shardCommand leaves the command alone unless OMNI_UNIT_SHARD_BALANCE=1", () => {
  const argv = ["node", "--test", "--test-shard=2/16", "tests/unit/serial/**/*.test.ts"];
  assert.equal(shardCommand(argv, {}), argv);
  assert.equal(shardCommand(argv, { OMNI_UNIT_SHARD_BALANCE: "0" }), argv);
  const balanced = shardCommand(argv, { OMNI_UNIT_SHARD_BALANCE: "1" });
  assert.ok(Array.isArray(balanced));
  assert.ok(!balanced.includes("--test-shard=2/16"));
  // An unreadable timings file fails closed.
  assert.equal(shardCommand(argv, { OMNI_UNIT_SHARD_BALANCE: "1" }, "/nonexistent"), null);
});

test("the 16 planned shards of every segment of test:unit:ci:shard cover each file once", () => {
  const real = readTimings();
  const script = JSON.parse(readFileSync("package.json", "utf8")).scripts["test:unit:ci:shard"];
  for (const words of scriptSegments(script)) {
    const files = listTestFiles(segmentPatterns(words));
    const dealt = planShards(files, real, 16).flatMap((shard) => shard.files);
    assert.equal(dealt.length, files.length);
    assert.deepEqual(new Set(dealt), new Set(files));
  }
});

test("ci.yml runs 16 balanced unit shards and folds 16 partials", () => {
  const ci = readFileSync(".github/workflows/ci.yml", "utf8");
  assert.match(ci, /shard: \[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16\]/);
  assert.equal(ci.match(/TEST_SHARD: \$\{\{ matrix\.shard \}\}\/16/g)?.length, 3);
  assert.match(ci, /OMNI_UNIT_SHARD_BALANCE: "1"/);
  assert.match(ci, /select-v8-coverage\.mjs coverage\/coverage-selection\.json 16 partial/);
  assert.match(ci, /combine coverage-partials coverage-partials-verified 16 /);
});

test("parseSpecLog reads top-level results; foldSegments drops nested summaries", () => {
  const log = [
    "2026-11-29T15:42:53.9721328Z \u2714 first (465.5ms)",
    "2026-11-29T15:42:53.9721328Z   \u2714 nested child (1ms)",
    "2026-11-29T15:42:54.0000000Z \u2139 duration_ms 10",
    "2026-11-29T15:42:55.0000000Z \u2716 second (2.5ms)",
    "2026-11-29T15:42:55.0000000Z \uFE63 skipped (0.5ms) # SKIP",
    "2026-11-29T15:42:56.0000000Z \u2139 duration_ms 1000",
    "2026-11-29T15:42:57.0000000Z \u2714 serial (4ms)",
    "2026-11-29T15:42:58.0000000Z \u2139 duration_ms 20",
  ].join("\n");
  const chunks = parseSpecLog(log);
  assert.equal(chunks.length, 3);
  const [main, serial] = foldSegments(chunks, 2);
  assert.deepEqual(
    main.results.map((r) => r.title),
    ["first", "second", "skipped"]
  );
  assert.equal(main.durationMs, 1000);
  assert.deepEqual(serial.results, [{ title: "serial", ms: 4 }]);
  assert.equal(foldSegments(chunks, 4), null);
});

test("topLevelTitles and chargeResults charge each result to its file", () => {
  const titles = {
    "a.test.ts": topLevelTitles(
      'test("alpha", () => {});\n  test("inner", () => {});\ndescribe(\'beta\', () => {});'
    ),
    "b.test.ts": topLevelTitles(
      'await test(`gamma ${1}`, () => {});\ntest.skip("delta", () => {});'
    ),
  };
  assert.deepEqual(
    titles["a.test.ts"].map((t) => t.value),
    ["alpha", "beta"]
  );
  assert.deepEqual(titles["b.test.ts"], [
    { value: "gamma ", prefix: true },
    { value: "delta", prefix: false },
  ]);
  const { charged, matched } = chargeResults(["a.test.ts", "b.test.ts"], (f) => titles[f], [
    { title: "alpha", ms: 1 },
    { title: "unknown", ms: 2 },
    { title: "gamma 1", ms: 4 },
    { title: "delta", ms: 8 },
  ]);
  assert.equal(matched, 3);
  assert.deepEqual(
    [...charged],
    [
      ["a.test.ts", 3],
      ["b.test.ts", 12],
    ]
  );
});

test("fitOverhead fits the per-file cost the spec reporter does not show", () => {
  // 10 files, 4 workers, 100 ms measured: 400 worker-ms, 200 charged, so 20 ms per file.
  assert.equal(fitOverhead([{ files: 10, chargedMs: 200, durationMs: 100 }]), 20);
  assert.equal(fitOverhead([{ files: 10, chargedMs: 900, durationMs: 100 }]), 0);
  assert.equal(fitOverhead([]), 0);
});

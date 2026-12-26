// The shadow comparison of the two ways to merge V8 coverage: what it calls equal, what it
// reports apart, and what it refuses to call equivalent.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(fileURLToPath(new URL("../../../", import.meta.url)));
const scriptPath = join(root, "scripts/ci/compare-v8-coverage-shadow.mjs");
const { compareCoverageShadow, countProfile, renderShadowComparison } = await import(
  pathToFileURL(scriptPath).href
);
const SOURCE_ROOT = "/work/repo";
const url = (path) => "file://" + SOURCE_ROOT + "/" + path;
const ranges = (list) =>
  list.map(([startOffset, endOffset, count]) => ({ startOffset, endOffset, count }));
const fn = (name, list, isBlockCoverage = true) => ({
  functionName: name,
  ranges: ranges(list),
  isBlockCoverage,
});
const aggregate = (scripts, maps = {}) => ({
  result: Object.entries(scripts).map(([path, functions], index) => ({
    scriptId: String(index),
    url: url(path),
    functions,
  })),
  "source-map-cache": maps,
});
const metric = (covered, total) => ({ total, covered, skipped: 0, pct: 0 });
const summary = (total, files = {}) => ({
  total: {
    statements: metric(...total.statements),
    lines: metric(...total.lines),
    functions: metric(...total.functions),
    branches: metric(...total.branches),
  },
  ...Object.fromEntries(
    Object.entries(files).map(([path, value]) => [
      SOURCE_ROOT + "/" + path,
      {
        statements: metric(...value.statements),
        lines: metric(...value.lines),
        functions: metric(...value.functions),
        branches: metric(...value.branches),
      },
    ])
  ),
});
const TOTALS = {
  statements: [800, 1000],
  lines: [800, 1000],
  functions: [40, 50],
  branches: [8000, 10000],
};
const FILE = { statements: [8, 10], lines: [8, 10], functions: [1, 2], branches: [3, 4] };
const binding = { candidateSha: "a".repeat(40), runId: "7", runAttempt: "1" };
const receipts = {
  reference: { ...binding, manifestHashes: ["1".repeat(64), "2".repeat(64)], aggregateSha256: "r" },
  shadow: {
    ...binding,
    packManifestHashes: ["1".repeat(64), "2".repeat(64)],
    aggregateSha256: "s",
  },
};
const NESTED = [
  [0, 200, 3],
  [10, 30, 2],
  [10, 20, 1],
];
const SIBLINGS = [
  [0, 200, 3],
  [10, 20, 1],
  [20, 30, 2],
];

function compare({ reference, shadow, referenceSummary, shadowSummary, shadowReceipt, limit }) {
  return compareCoverageShadow({
    reference: {
      aggregate: reference,
      summary: referenceSummary ?? summary(TOTALS, { "src/a.ts": FILE }),
      receipt: receipts.reference,
    },
    shadow: {
      aggregate: shadow ?? reference,
      summary: shadowSummary ?? referenceSummary ?? summary(TOTALS, { "src/a.ts": FILE }),
      receipt: shadowReceipt ?? receipts.shadow,
    },
    sourceRoot: SOURCE_ROOT,
    limit,
  });
}

test("a count profile is the execution count at every offset, whatever the nesting", () => {
  assert.deepEqual(countProfile(ranges(NESTED)), [
    [0, 3],
    [10, 1],
    [20, 2],
    [30, 3],
    [200, null],
  ]);
  assert.deepEqual(countProfile(ranges(SIBLINGS)), countProfile(ranges(NESTED)));
  // A range that changes nothing, an empty range and a range that ends where its parent ends.
  assert.deepEqual(
    countProfile(
      ranges([
        [0, 100, 2],
        [10, 20, 2],
        [30, 30, 9],
        [40, 100, 0],
      ])
    ),
    [
      [0, 2],
      [40, 0],
      [100, null],
    ]
  );
  assert.notDeepEqual(
    countProfile(
      ranges([
        [0, 200, 3],
        [10, 20, 0],
      ])
    ),
    countProfile(
      ranges([
        [0, 200, 3],
        [10, 20, 2],
      ])
    )
  );
});

test("identical aggregates are equivalent", () => {
  const one = aggregate({ "src/a.ts": [fn("alpha", NESTED), fn("beta", [[300, 400, 0]], false)] });
  const report = compare({ reference: one });
  assert.equal(report.equivalent, true);
  assert.equal(report.acceptable, true);
  assert.deepEqual(report.reasons, []);
  assert.deepEqual(report.offsets.functions, {
    compared: 2,
    identical: 2,
    sameCountsDifferentRanges: 0,
    differentGranularity: 0,
    differentCounts: 0,
    onlyInReference: 0,
    onlyInShadow: 0,
  });
  assert.deepEqual(report.totals.statements, {
    reference: { covered: 800, total: 1000, pct: 80 },
    shadow: { covered: 800, total: 1000, pct: 80 },
    deltaCovered: 0,
    deltaTotal: 0,
    deltaPoints: 0,
    identical: true,
  });
  assert.deepEqual(report.files, {
    compared: 1,
    onlyInReference: 0,
    onlyInShadow: 0,
    differing: 0,
    listed: [],
  });
  assert.deepEqual(report.provenance, {
    sameCandidate: true,
    sameRun: true,
    sameInputs: true,
    referenceAggregateSha256: "r",
    shadowAggregateSha256: "s",
  });
});

test("another nesting of the same counts is equivalent and reported apart", () => {
  const report = compare({
    reference: aggregate({ "src/a.ts": [fn("alpha", NESTED)] }),
    shadow: aggregate({ "src/a.ts": [fn("alpha", SIBLINGS)] }),
    shadowSummary: summary(
      { ...TOTALS, branches: [8004, 10004] },
      { "src/a.ts": { ...FILE, branches: [4, 5] } }
    ),
  });
  assert.equal(report.equivalent, true);
  assert.equal(report.offsets.functions.sameCountsDifferentRanges, 1);
  assert.equal(report.offsets.functions.differentCounts, 0);
  // Branches are the one total that follows the nesting: reported with the known order noise.
  assert.deepEqual(report.totals.branches, {
    reference: { covered: 8000, total: 10000, pct: 80 },
    shadow: { covered: 8004, total: 10004, pct: 80.01 },
    deltaCovered: 4,
    deltaTotal: 4,
    deltaPoints: 0.01,
    identical: false,
    knownOrderNoise: { share: 0.0005, counts: 5 },
    withinKnownOrderNoise: true,
  });
  assert.equal(report.acceptable, true);
  assert.deepEqual(report.files.listed, [
    { file: "src/a.ts", branches: { reference: [3, 4], shadow: [4, 5] } },
  ]);
  assert.equal(report.files.differing, 1);
});

test("a branch difference beyond the known order noise is not acceptable", () => {
  const report = compare({
    reference: aggregate({ "src/a.ts": [fn("alpha", NESTED)] }),
    shadow: aggregate({ "src/a.ts": [fn("alpha", SIBLINGS)] }),
    shadowSummary: summary({ ...TOTALS, branches: [8006, 10006] }, { "src/a.ts": FILE }),
  });
  assert.equal(report.equivalent, true);
  assert.equal(report.totals.branches.withinKnownOrderNoise, false);
  assert.equal(report.acceptable, false);
  assert.deepEqual(report.reasons, ["branches differ by more than the known order noise (6 > 5)"]);
});

test("a different execution count is not equivalent, and names the function", () => {
  const report = compare({
    reference: aggregate({
      "src/a.ts": [
        fn("alpha", [
          [0, 200, 3],
          [10, 20, 2],
        ]),
      ],
      "src/b.ts": [fn("same", [[0, 9, 1]])],
    }),
    shadow: aggregate({
      "src/a.ts": [
        fn("alpha", [
          [0, 200, 1],
          [10, 20, 0],
        ]),
      ],
      "src/b.ts": [fn("same", [[0, 9, 1]])],
    }),
  });
  assert.equal(report.equivalent, false);
  assert.equal(report.acceptable, false);
  assert.equal(report.offsets.functions.differentCounts, 1);
  assert.deepEqual(report.offsets.divergent, [
    {
      script: "src/a.ts",
      functions: 1,
      first: { functionName: "alpha", startOffset: 0, endOffset: 200 },
    },
  ]);
  assert.deepEqual(report.reasons, ["execution counts differ in 1 function of 1 script"]);
});

test("block and function granularity for the same counts is reported apart", () => {
  const report = compare({
    reference: aggregate({ "src/a.ts": [fn("alpha", [[0, 200, 0]], false)] }),
    shadow: aggregate({ "src/a.ts": [fn("alpha", [[0, 200, 0]], true)] }),
  });
  assert.equal(report.equivalent, true);
  assert.equal(report.offsets.functions.differentGranularity, 1);
  assert.equal(report.offsets.functions.identical, 0);
});

test("a script, a function or a source map present on one side only is not equivalent", () => {
  const map = { lineLengths: [1], data: null, url: null };
  const report = compare({
    reference: aggregate(
      {
        "src/a.ts": [fn("alpha", NESTED), fn("only", [[300, 400, 1]])],
        "src/gone.ts": [fn("x", [[0, 9, 1]])],
      },
      { [url("src/a.ts")]: map }
    ),
    shadow: aggregate(
      { "src/a.ts": [fn("alpha", NESTED)], "src/new.ts": [fn("y", [[0, 9, 1]])] },
      { [url("src/a.ts")]: { ...map, lineLengths: [2] } }
    ),
  });
  assert.equal(report.equivalent, false);
  assert.deepEqual(report.offsets.scripts, {
    compared: 1,
    onlyInReference: ["src/gone.ts"],
    onlyInShadow: ["src/new.ts"],
    sourceMapsDifferent: ["src/a.ts"],
  });
  assert.equal(report.offsets.functions.onlyInReference, 1);
  assert.deepEqual(report.reasons, [
    "1 script only in the reference, 1 only in the shadow",
    "1 function only in the reference, 0 only in the shadow",
    "the source map of 1 script differs",
  ]);
});

test("statements, lines and functions must be identical; the differing files are listed up to the limit", () => {
  const files = Object.fromEntries(
    Array.from({ length: 60 }, (_, index) => [
      "src/f" + String(index).padStart(2, "0") + ".ts",
      FILE,
    ])
  );
  const moved = Object.fromEntries(
    Object.entries(files).map(([path, value]) => [
      path,
      { ...value, statements: [9, 10], lines: [9, 10] },
    ])
  );
  const report = compare({
    reference: aggregate({ "src/a.ts": [fn("alpha", NESTED)] }),
    referenceSummary: summary(TOTALS, files),
    shadowSummary: summary({ ...TOTALS, statements: [860, 1000], lines: [860, 1000] }, moved),
    limit: 50,
  });
  assert.equal(report.equivalent, false);
  assert.equal(report.files.differing, 60);
  assert.equal(report.files.listed.length, 50);
  assert.deepEqual(report.files.listed[0], {
    file: "src/f00.ts",
    statements: { reference: [8, 10], shadow: [9, 10] },
    lines: { reference: [8, 10], shadow: [9, 10] },
  });
  assert.equal(report.totals.statements.deltaPoints, 6);
  assert.deepEqual(report.reasons, [
    "statements differ (800/1000 against 860/1000)",
    "lines differ (800/1000 against 860/1000)",
  ]);
});

test("partials merged from other artifacts than the reference read are not equivalent", () => {
  const one = aggregate({ "src/a.ts": [fn("alpha", NESTED)] });
  const other = compare({
    reference: one,
    shadowReceipt: { ...receipts.shadow, packManifestHashes: ["1".repeat(64), "9".repeat(64)] },
  });
  assert.equal(other.provenance.sameInputs, false);
  assert.equal(other.equivalent, false);
  assert.deepEqual(other.reasons, [
    "the partials were not merged from the artifacts the reference read",
  ]);
  const foreign = compare({
    reference: one,
    shadowReceipt: { ...receipts.shadow, candidateSha: "b".repeat(40), runId: "8" },
  });
  assert.deepEqual(
    [foreign.provenance.sameCandidate, foreign.provenance.sameRun, foreign.equivalent],
    [false, false, false]
  );
});

test("the summary states the verdict, the four totals and what diverged", () => {
  const text = renderShadowComparison(
    compare({
      reference: aggregate({ "src/a.ts": [fn("alpha", NESTED)] }),
      shadow: aggregate({ "src/a.ts": [fn("alpha", SIBLINGS)] }),
      shadowSummary: summary(
        { ...TOTALS, branches: [8004, 10004] },
        { "src/a.ts": { ...FILE, branches: [4, 5] } }
      ),
    })
  );
  assert.match(text, /^### Coverage shadow: per-shard merge against the reference$/m);
  assert.match(text, /^Runs on pull requests only\. No check reads this comparison: /m);
  assert.match(text, /^\*\*Acceptable\*\*: the execution count is the same at every offset/m);
  assert.match(
    text,
    /^\| branches \| 8000\/10000 \(80%\) \| 8004\/10004 \(80\.01%\) \| \+4 \/ \+4 \| \+0\.01 \|$/m
  );
  assert.match(
    text,
    /^\| statements \| 800\/1000 \(80%\) \| 800\/1000 \(80%\) \| 0 \/ 0 \| 0 \|$/m
  );
  assert.match(text, /1 function with the same counts and another nesting/);
  assert.match(text, /^- src\/a\.ts: branches 3\/4 → 4\/5$/m);
});

test("the command line writes the report and warns without failing on a divergence", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "v8-shadow-compare-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const put = async (name, value) => {
    await writeFile(join(dir, name), JSON.stringify(value));
    return join(dir, name);
  };
  const run = (args, env = {}) =>
    spawnSync(process.execPath, [scriptPath, ...args], {
      cwd: dir,
      encoding: "utf8",
      env: { ...process.env, GITHUB_STEP_SUMMARY: join(dir, "summary.md"), ...env },
    });
  const reference = await put("reference.json", aggregate({ "src/a.ts": [fn("alpha", NESTED)] }));
  const same = await put("same.json", aggregate({ "src/a.ts": [fn("alpha", SIBLINGS)] }));
  const other = await put("other.json", aggregate({ "src/a.ts": [fn("alpha", [[0, 200, 9]])] }));
  const totals = await put("summary.json", summary(TOTALS, { "src/a.ts": FILE }));
  const first = await put("preparation.json", receipts.reference);
  const second = await put("combination.json", receipts.shadow);
  const output = join(dir, "compare.json");
  const good = run([reference, same, totals, totals, first, second, output, SOURCE_ROOT]);
  assert.equal(good.status, 0, good.stderr);
  assert.match(good.stdout, /^::notice title=Coverage shadow::acceptable: /m);
  const written = JSON.parse(await readFile(output, "utf8"));
  assert.equal(written.schemaVersion, 1);
  assert.equal(written.acceptable, true);
  assert.match(await readFile(join(dir, "summary.md"), "utf8"), /^### Coverage shadow/m);
  const bad = run([reference, other, totals, totals, first, second, output, SOURCE_ROOT]);
  assert.equal(bad.status, 0, "a divergence is a finding of the shadow, not a failed step");
  assert.match(
    bad.stdout,
    /^::warning title=Coverage shadow::not acceptable: execution counts differ in 1 function of 1 script$/m
  );
  assert.equal(JSON.parse(await readFile(output, "utf8")).acceptable, false);
  const missing = run([reference, join(dir, "absent.json"), totals, totals, first, second, output]);
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /^\[coverage-shadow\] /m);
  assert.equal(run([]).status, 1);
});

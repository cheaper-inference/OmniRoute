import test from "node:test";
import assert from "node:assert/strict";

// Pure helpers of the release-green validator (Solution C). The orchestration is
// guarded behind a direct-run check, so importing the module here is side-effect-free.
const mod = await import("../../scripts/quality/validate-release-green.mjs");
const {
  firstFailureLine,
  eslintCounts,
  evaluateEslintRun,
  parseEslintJson,
  parseCognitiveCount,
  isDrift,
  computeVerdict,
  classifyRunError,
  extractCiGates,
  FULL_CI_SKIP,
  fullCiTimeoutFor,
  curatedEquivalentId,
  fullCiKindFor,
  ESLINT_TIMEOUT_MS,
  unitShardCountFromCi,
  shardCountFromCi,
  hostedSuiteNames,
  parseHostedSuiteResult,
  foldHostedSuiteResults,
  unitShardPool,
  runPool,
  mergeUnitShardResults,
} = mod;

const extract = extractCiGates as (
  yamlText: string,
  opts?: { jobs?: string[]; skip?: Set<string>; envMap?: Record<string, Record<string, string>> }
) => { id: string; job: string; args: string[]; env?: Record<string, string> }[];

test("eslintCounts sums errors + warnings across files", () => {
  const parsed = [{ errorCount: 2, warningCount: 5 }, { errorCount: 0, warningCount: 3 }, {}];
  assert.deepEqual(eslintCounts(parsed), { errors: 2, warnings: 8 });
});

test("ESLint JSON with zero findings cannot hide a failed process", () => {
  const results = evaluateEslintRun({ code: 42, out: '[{"errorCount":0,"warningCount":0}]' }, 0);
  assert.equal(computeVerdict(results).releaseGreen, false);
  assert.match(results[0].detail, /42/);
});

test("timeout diagnostics retain partial stdout and stderr", () => {
  const result = classifyRunError(
    { code: "ETIMEDOUT", stdout: "last completed test\n", stderr: "worker diagnostic\n" },
    1000
  );
  assert.equal(result.code, 124);
  assert.match(result.out, /last completed test/);
  assert.match(result.out, /worker diagnostic/);
});

test("parseEslintJson tolerates a leading non-JSON banner", () => {
  const out = 'npm warn something\n[{"errorCount":0,"warningCount":1}]';
  assert.deepEqual(parseEslintJson(out), [{ errorCount: 0, warningCount: 1 }]);
  assert.equal(parseEslintJson("no json here"), null);
});

test("parseEslintJson tolerates ESLint's trailing unpruned-suppressions stderr sentence (#7837)", () => {
  // ESLint 9.x's `--suppressions-location` feature prints the valid `--format json` report to
  // stdout first, then — if the suppressions file has stale/"unpruned" entries — appends this
  // exact sentence to stderr and exits 2. The gate concatenates stdout+stderr, so
  // parseEslintJson() must recover the JSON report even with this trailing text glued on.
  const eslintJsonReport = JSON.stringify([
    { filePath: "open-sse/executors/example.ts", errorCount: 0, warningCount: 0, messages: [] },
  ]);
  const stderrTail =
    "There are suppressions left that do not occur anymore. Consider re-running the command with `--prune-suppressions`.\n";
  assert.deepEqual(parseEslintJson(eslintJsonReport + stderrTail), [
    { filePath: "open-sse/executors/example.ts", errorCount: 0, warningCount: 0, messages: [] },
  ]);
});

test("evaluateEslintRun preserves an ESLint timeout instead of misreporting invalid JSON", () => {
  const timedOut = classifyRunError({ killed: true, code: "ETIMEDOUT" }, 30 * 60 * 1000);

  assert.deepEqual(evaluateEslintRun(timedOut, 0), [
    {
      id: "lint",
      label: "ESLint",
      kind: "hard",
      ok: false,
      detail:
        "gate exceeded its 1800s ceiling and was killed — treat as a hung/failed gate (e.g. an unreleased DB handle in the unit suite); does NOT pass",
    },
  ]);
  assert.equal(ESLINT_TIMEOUT_MS, 60 * 60 * 1000, "cold release lint needs >30m headroom");
});

test("parseCognitiveCount reads the gate's count (en + pt)", () => {
  assert.equal(
    parseCognitiveCount("[cognitive-complexity] 797 function(s) exceed the threshold (15)."),
    797
  );
  assert.equal(
    parseCognitiveCount("[cognitive-complexity] REGRESSÃO — 801 violações > baseline 797"),
    801
  );
  assert.equal(parseCognitiveCount("no number"), null);
});

test("parseCognitiveCount ignores the cyclomatic count in the combined ratchets output (#7009)", () => {
  // `check:complexity-ratchets` runs ONE shared ESLint walk and prints BOTH ratchets.
  // The cyclomatic "N violações" summary is emitted FIRST, so a bare `\\d+ violações`
  // regex captured 2056 (cyclomatic) instead of 890 (cognitive) — a phantom drift in
  // every pre-flight report. Prefer the unambiguous machine-readable `cognitiveComplexity=N`.
  const combined = [
    "complexity=2056",
    "cognitiveComplexity=890",
    "[complexity] OK — 2056 violações (baseline 2056)",
    "[cognitive-complexity] OK — 890 violações (baseline 890)",
  ].join("\n");
  assert.equal(parseCognitiveCount(combined), 890);
});

test("isDrift flags only growth past the committed baseline (down-direction ratchets)", () => {
  assert.equal(isDrift(3900, 3867), true); // grew → drift
  assert.equal(isDrift(3867, 3867), false); // equal → ok
  assert.equal(isDrift(3800, 3867), false); // improved → ok
  assert.equal(isDrift(10, null), false); // no baseline → never drift
  assert.equal(isDrift(null, 10), false); // unparsed → never drift
});

test("firstFailureLine surfaces the meaningful failure, not boilerplate", () => {
  const out = [
    "> omniroute@3.8.34 typecheck:core",
    "src/x.ts(10,5): error TS2322: Type 'string' is not assignable to 'number'.",
    "done",
  ].join("\n");
  assert.match(firstFailureLine(out), /error TS2322/);
});

test("computeVerdict: releaseGreen iff zero HARD failures (drift never blocks)", () => {
  const onlyDrift = computeVerdict([
    { kind: "hard", ok: true },
    { kind: "drift", ok: false },
  ]);
  assert.equal(onlyDrift.releaseGreen, true);
  assert.equal(onlyDrift.drift.length, 1);

  const hardFail = computeVerdict([
    { kind: "hard", ok: false },
    { kind: "drift", ok: false },
  ]);
  assert.equal(hardFail.releaseGreen, false);
  assert.equal(hardFail.hardFailures.length, 1);

  const allGreen = computeVerdict([
    { kind: "hard", ok: true },
    { kind: "drift", ok: true },
  ]);
  assert.equal(allGreen.releaseGreen, true);
});

test("computeVerdict: full-coverage classification — ratchets are drift, defects are hard", () => {
  // Mirrors the expanded check set: the ratchets that historically surfaced in
  // layers on the release PR (complexity/openapi/zizmor/…) are DRIFT → never block;
  // the new real-defect gates (docs-all, integration) are HARD → block.
  const results = [
    { id: "complexity", kind: "drift", ok: false },
    { id: "openapi-coverage", kind: "drift", ok: false },
    { id: "workflow-lint", kind: "drift", ok: false },
    { id: "dead-code", kind: "drift", ok: true },
    { id: "codeql-ratchet", kind: "drift", ok: true },
    { id: "docs-all", kind: "hard", ok: true },
    { id: "integration", kind: "hard", ok: true },
  ];
  const v = computeVerdict(results);
  // Three ratchets drifted but NONE block — release is still green, all reported.
  assert.equal(v.releaseGreen, true);
  assert.equal(v.drift.length, 3);

  // A hard gate (integration assertion regression) flips it red.
  const withHardFail = computeVerdict([...results, { id: "integration", kind: "hard", ok: false }]);
  assert.equal(withHardFail.releaseGreen, false);
  assert.equal(withHardFail.hardFailures.length, 1);
});

test("classifyRunError: a killed gate under a timeout surfaces as a visible non-zero failure (not an infinite hang)", () => {
  // execFileSync kills the child on timeout → err.killed === true. The unit suite wedged on an
  // unreleased SQLite handle must become a reported failure, never an infinite block that gets
  // the pre-flight killed before it surfaces the unit reds (the v3.8.42 miss).
  const r = classifyRunError({ killed: true, signal: "SIGTERM" }, 45 * 60 * 1000);
  assert.equal(r.code, 124);
  assert.match(r.out, /ceiling/);
  assert.match(r.out, /hung\/failed gate/);
});

test("classifyRunError: Node's ETIMEDOUT shape is reported as a timeout", () => {
  const r = classifyRunError({ code: "ETIMEDOUT", signal: "SIGTERM" }, 10 * 60 * 1000);
  assert.equal(r.code, 124);
  assert.match(r.out, /600s ceiling/);
});

test("fullCiTimeoutFor gives test-masking enough time without weakening other gates", () => {
  assert.equal(fullCiTimeoutFor("check:test-masking"), 30 * 60 * 1000);
  assert.equal(fullCiTimeoutFor("check:file-size"), 10 * 60 * 1000);
});

test("classifyRunError: a normal non-zero exit keeps its status + combined output", () => {
  const r = classifyRunError({ status: 1, stdout: "boom-out", stderr: "boom-err" }, undefined);
  assert.equal(r.code, 1);
  assert.equal(r.out, "boom-outboom-err");
});

test("classifyRunError: a kill WITHOUT a configured timeout is not misreported as a timeout", () => {
  // No timeout set → a killed/odd error falls through to the generic branch (code 1), so we never
  // claim a hang ceiling that was not actually configured.
  const r = classifyRunError({ killed: true }, undefined);
  assert.equal(r.code, 1);
  assert.doesNotMatch(r.out, /ceiling/);
});

test("pre-flight wires the test-masking PR-context gate against origin/main (v3.8.43 gap fix)", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(
    new URL("../../scripts/quality/validate-release-green.mjs", import.meta.url),
    "utf8"
  );
  // The gate must run check:test-masking, pin the base to main, and be classified HARD —
  // it caught a real net-assert reduction that only surfaced on the release PR before.
  assert.match(src, /check:test-masking/, "test-masking gate must be wired into the pre-flight");
  assert.match(src, /GITHUB_BASE_REF:\s*"main"/, "test-masking must diff against origin/main");
  assert.match(
    src,
    /id:\s*"test-masking"[\s\S]*?kind:\s*"hard"/,
    "test-masking must be a HARD gate (non-allowlisted weakening blocks the release)"
  );
  // run() must honor a per-gate env override so GITHUB_BASE_REF actually reaches the child
  // (routed through buildGateEnv since the --hermetic scrub was added).
  assert.match(
    src,
    /env:\s*buildGateEnv\(opts\.env\)/,
    "run() must merge opts.env into the child env"
  );
  assert.match(
    src,
    /\.\.\.\(extra \|\| \{\}\)/,
    "buildGateEnv must spread the per-gate env override"
  );
});

test("pre-flight reports pricing freshness as drift, not as a hard failure", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(
    new URL("../../scripts/quality/validate-release-green.mjs", import.meta.url),
    "utf8"
  );
  // The gate reads git history (KNOWN_MODEL_PRICING untouched for 90 days), so it turns red
  // by itself as time passes: a drift entry keeps it visible without blocking a release.
  assert.match(
    src,
    /driftCmd\(\s*"pricing-freshness"[\s\S]*?"check:pricing-freshness"/,
    "pricing-freshness must run check:pricing-freshness as a drift check"
  );
  assert.doesNotMatch(
    src,
    /hardCmd\(\s*"pricing-freshness"/,
    "pricing-freshness must not be a HARD gate"
  );
});

test("migration-numbering and migrations-fresh are HARD gates, numbering first", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(
    new URL("../../scripts/quality/validate-release-green.mjs", import.meta.url),
    "utf8"
  );
  // Timestamped migrations can depend on a later-dated one; only a fresh-install run of the
  // whole set catches it, and it has to block the release (it runs in --quick as well).
  assert.match(
    src,
    /hardCmd\(\s*"migrations-fresh"[\s\S]*?"run",\s*"test:migrations:fresh"/,
    "migrations-fresh must run test:migrations:fresh as a HARD gate"
  );
  assert.doesNotMatch(src, /driftCmd\(\s*"migrations-fresh"/);
  // The static numbering gate runs as a HARD step right before it (cheaper, clearer message
  // for a duplicated timestamp than the runner's collision error inside the fresh run).
  assert.match(
    src,
    /hardCmd\(\s*"migration-numbering"[\s\S]*?"run",\s*"check:migration-numbering"/,
    "migration-numbering must run check:migration-numbering as a HARD gate"
  );
  assert.doesNotMatch(src, /driftCmd\(\s*"migration-numbering"/);
  // Push/schedule runs have no PR base: the step compares the tree with the newest release
  // tag instead, so a non-commuting pair that landed by a manual merge is still caught.
  assert.match(
    src,
    /hardCmd\(\s*"migration-numbering"[\s\S]*?\["run",\s*"check:migration-numbering",\s*"--",\s*"--base-latest-tag"\]/,
    "migration-numbering must compare with the latest release tag (--base-latest-tag)"
  );
  const numberingAt = src.search(/hardCmd\(\s*"migration-numbering"/);
  const freshAt = src.search(/hardCmd\(\s*"migrations-fresh"/);
  assert.ok(
    numberingAt !== -1 && numberingAt < freshAt,
    "migration-numbering must run before migrations-fresh"
  );
  const pkg = JSON.parse(
    fs.readFileSync(new URL("../../package.json", import.meta.url), "utf8")
  ) as { scripts: Record<string, string> };
  assert.match(
    pkg.scripts["check:migration-numbering"] ?? "",
    /scripts\/check\/check-migration-numbering\.mjs/,
    "check:migration-numbering must run the numbering gate"
  );
  assert.match(
    pkg.scripts["test:migrations:fresh"] ?? "",
    /tests\/unit\/db\/migrations-fresh-database\.test\.ts/,
    "test:migrations:fresh must run the fresh-database migration test"
  );
});

test("pre-flight --hermetic scrubs the live-test trigger vars (2026-07-05 false-positive fix)", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(
    new URL("../../scripts/quality/validate-release-green.mjs", import.meta.url),
    "utf8"
  );
  // A dev machine with OMNIROUTE_API_KEY set runs 17+ live tests that CI skips —
  // the pre-flight must be able to reproduce the CI env exactly.
  assert.match(src, /HERMETIC_SCRUB\s*=\s*\["OMNIROUTE_API_KEY",\s*"OMNIROUTE_URL"\]/);
  assert.match(src, /args\.has\("--hermetic"\)/, "--hermetic flag must be parsed");
  // Per-gate logs: a red must be diagnosable from _artifacts/release-green/<gate>.log
  // without re-running the gate.
  assert.match(src, /saveGateLog/, "per-gate output must be persisted");
  assert.match(src, /_artifacts[/", ]+release-green/, "logs must land in _artifacts/release-green");
});

test("pre-flight runs the heavy lanes one at a time, with unit split like ci.yml (2026-10-19 sweep)", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(
    new URL("../../scripts/quality/validate-release-green.mjs", import.meta.url),
    "utf8"
  );
  // The 2026-10-18/19 full sweeps killed unit, integration and the package build at their
  // ceilings in the same parallel wave: the webpack build (14-16 GB) pushed the 20 GB
  // omni-release slot past memory.high, and the app's own pressure guard answered 503 inside
  // unit tests. The lanes now run one after another; the parallelism moves inside unit.
  assert.match(src, /async function main\(\)/, "main must be async to await each lane");
  assert.match(src, /await runGateProcess\(/, "commands must use the asynchronous supervisor");
  assert.match(src, /const runAsync = run/, "slow lanes must use the same supervised runner");
  assert.doesNotMatch(src, /Promise\.all\(\s*slow\.map\(/, "no parallel wave of heavy lanes");
  assert.match(
    src,
    /for \(const g of lanes\) \{\s*announce\(g\.label\);\s*const result = await \(/,
    "each heavy lane must be awaited before the next one starts"
  );
  const wave = src.slice(src.indexOf("const slow = ["), src.indexOf("for (const g of lanes)"));
  const order = ["unit", "integration", "vitest", "pack-artifact"].map((id) =>
    wave.indexOf(`id: "${id}"`)
  );
  assert.ok(
    order.every((at) => at >= 0),
    `every heavy lane is planned: ${order}`
  );
  assert.deepEqual(
    [...order].sort((a, b) => a - b),
    order,
    "unit → integration → vitest → build"
  );
  // unit runs ci.yml's own shards, not one --test-concurrency=4 process over 32k tests
  assert.match(wave, /run: \(timeout\) => runUnitShards\(/, "unit must run as ci.yml shards");
  assert.match(src, /\["run", "test:unit:ci:shard"\]/, "the shard script ci.yml runs");
  assert.match(src, /TEST_SHARD: `\$\{shard\}\/\$\{total\}`/, "TEST_SHARD=<i>/<n> like ci.yml");
  // Each lane saves its per-gate log and is reported as soon as it ends (a ~1 h sequence
  // must not stay silent until the last lane).
  assert.match(
    src,
    /const result = await \([\s\S]*?saveGateLog\(g\.id, result\.out\);\s*record\(\{/,
    "each slow gate persists its log and is recorded right away"
  );
});

test("unit shards: the count comes from ci.yml's unit job (matrix and TEST_SHARD agree)", () => {
  const job = (matrix: string, shardEnv: string) => `
jobs:
  test-unit:
    strategy:
      matrix:
        shard: ${matrix}
    steps:
      - run: npm ci
      - name: Unit tests
        env:
          TEST_SHARD: ${shardEnv}
        run: npm run test:unit:ci:shard
`;
  assert.equal(unitShardCountFromCi(job("[1, 2, 3, 4, 5, 6, 7, 8]", "${{ matrix.shard }}/8")), 8);
  assert.equal(unitShardCountFromCi(job("[1, 2, 3]", "${{ matrix.shard }}/3")), 3);
  // anything the validator cannot reproduce exactly falls back to the unsharded suite
  assert.equal(unitShardCountFromCi(job("[1, 2, 3]", "${{ matrix.shard }}/4")), null);
  assert.equal(unitShardCountFromCi(job("[1, 3, 4]", "${{ matrix.shard }}/3")), null);
  assert.equal(unitShardCountFromCi(job("[1]", "${{ matrix.shard }}/1")), null);
  assert.equal(unitShardCountFromCi("jobs: {}"), null);
  assert.equal(unitShardCountFromCi("jobs: [unclosed"), null);
});

test("unit shards: the REAL ci.yml yields its shard count and the shard script exists", async () => {
  const fs = await import("node:fs");
  const ci = fs.readFileSync(new URL("../../.github/workflows/ci.yml", import.meta.url), "utf8");
  const shards = unitShardCountFromCi(ci);
  assert.ok(Number.isInteger(shards) && shards >= 2, `ci.yml unit shards: ${shards}`);
  const pkg = JSON.parse(
    fs.readFileSync(new URL("../../package.json", import.meta.url), "utf8")
  ) as { scripts: Record<string, string> };
  assert.match(pkg.scripts["test:unit:ci:shard"], /--test-shard=\$TEST_SHARD/);
  assert.match(pkg.scripts["test:unit:ci:shard"], /--test-concurrency=4/);
});

test("hosted unit jobs use the native CI budget in both observer matrices", async () => {
  const { readFileSync } = await import("node:fs");
  const { load } = await import("js-yaml");
  type Workflow = { jobs: Record<string, { "timeout-minutes": number | string }> };
  const readWorkflow = (file: string) =>
    load(
      readFileSync(new URL(`../../.github/workflows/${file}`, import.meta.url), "utf8")
    ) as Workflow;

  // ci.yml gives a pull request the minutes of its coverage shadow steps ("… && 42 || 35"); every
  // other event, the observer's included, gets the number after the last "|| ".
  const rawBudget = readWorkflow("ci.yml").jobs["test-unit"]["timeout-minutes"];
  const unitBudget =
    typeof rawBudget === "number"
      ? rawBudget
      : Number(String(rawBudget).split(" || ").pop()?.replace(" }}", ""));
  assert.ok(Number.isInteger(unitBudget), String(rawBudget));
  const observer = readWorkflow("nightly-release-green.yml");
  const expected = "${{ matrix.script == 'test:unit:ci:shard' && " + unitBudget + " || 30 }}";
  for (const job of ["suites", "main-suites"]) {
    assert.equal(observer.jobs[job]["timeout-minutes"], expected, job);
  }
});

test("hosted unit jobs prepare the lockfile-pinned Bun in both observer matrices", async () => {
  const { readFileSync } = await import("node:fs");
  const { load } = await import("js-yaml");
  type Step = { uses?: string; with?: Record<string, string> };
  type Workflow = { jobs: Record<string, { steps: Step[] }> };
  const observer = load(
    readFileSync(
      new URL("../../.github/workflows/nightly-release-green.yml", import.meta.url),
      "utf8"
    )
  ) as Workflow;

  // `npm ci --ignore-scripts` leaves node_modules/bun/bin/bun.exe as the placeholder that
  // exits 1 with "Bun's postinstall script was not run." (docs/ops/BUILD_WARNINGS.md). The
  // unit suite spawns that binary (tests/unit/repo-checks-isolate-datadir.test.ts runs the
  // Bun-hosted check scripts), so a unit shard without the `ci-bun-gates` profile fails two
  // tests on a clean runner — exactly how release/v3.8.55 went red (#21833).
  for (const job of ["suites", "main-suites"]) {
    const install = observer.jobs[job].steps.find((step) =>
      String(step.uses ?? "").includes("/.github/actions/npm-ci-retry")
    );
    assert.ok(install, `${job}: npm-ci-retry step not found`);
    const profile = install.with?.["install-scripts-profile"] ?? "";
    assert.match(
      profile,
      /test:unit:ci:shard'?\s*&&\s*'ci-bun-gates'/,
      `${job}: unit shards must prepare the lockfile-pinned Bun: ${profile}`
    );
    // The integration lane keeps its own profile; the two must not overwrite each other.
    assert.match(
      profile,
      /test:integration:ci'?\s*&&\s*'opencode-integration'/,
      `${job}: integration shards keep their opencode profile: ${profile}`
    );
  }
});

test("unit shards: the pool gives each running shard four cores (its --test-concurrency)", () => {
  // availableParallelism() honours the runner's cgroup cpu.max: omniroute-113-6 (CPUQuota=800%)
  // reports 8 on a 32-core box, measured 2026-10-19.
  assert.equal(unitShardPool(8, 8), 2, "omni-release: 2 shards × 4 test files on 8 cores");
  assert.equal(unitShardPool(8, 4), 1, "hosted ubuntu-latest: one shard at a time");
  assert.equal(unitShardPool(8, 16), 4);
  assert.equal(unitShardPool(8, 12), 3);
  assert.equal(unitShardPool(8, 1), 1);
  assert.equal(unitShardPool(8, 64), 8, "never more workers than shards");
  assert.equal(unitShardPool(3, 32), 3);
});

test("runPool never exceeds its limit and keeps results in input order", async () => {
  let active = 0;
  let peak = 0;
  const started: number[] = [];
  const results = await runPool([1, 2, 3, 4, 5, 6, 7], 3, async (n: number) => {
    started.push(n);
    active += 1;
    peak = Math.max(peak, active);
    await new Promise((resolve) => setTimeout(resolve, (8 - n) * 3));
    active -= 1;
    return n * 10;
  });
  assert.deepEqual(results, [10, 20, 30, 40, 50, 60, 70]);
  assert.equal(peak, 3);
  assert.deepEqual(started.slice(0, 3), [1, 2, 3], "the first shards start first");
  assert.deepEqual(await runPool([], 4, async () => 1), []);
});

test("unit shard results: a failed or timed-out shard fails the gate and is named first", () => {
  const merged = mergeUnitShardResults([
    { shard: 1, total: 3, code: 0, out: "ℹ pass 10\n" },
    {
      shard: 2,
      total: 3,
      code: 124,
      out: "[BATCHES] Create failed: Error: SQLITE_CANTOPEN\nGate execution TIMEOUT; see a.log.json\n",
    },
    { shard: 3, total: 3, code: 1, out: "✔ fine (1ms)\n✖ broken test (5ms)\n" },
  ]);
  assert.equal(merged.code, 124, "the first failing shard decides the exit code");
  assert.equal(merged.detail, "unit shard 2/3 TIMEOUT, 3/3 exit 1 — ✖ broken test (5ms)");
  assert.match(merged.out, /──── unit shard 1\/3: PASS ────\nℹ pass 10/);
  assert.match(merged.out, /──── unit shard 2\/3: TIMEOUT ────/);
  assert.match(merged.out, /──── unit shard 3\/3: exit 1 ────\n✔ fine/);

  // A timeout alone names no failure line: the log's fixture errors are not the cause.
  const hung = mergeUnitShardResults([
    { shard: 1, total: 2, code: 124, out: "Error: fixture noise\nGate execution TIMEOUT\n" },
    { shard: 2, total: 2, code: 0, out: "" },
  ]);
  assert.equal(hung.detail, "unit shard 1/2 TIMEOUT");

  const green = mergeUnitShardResults([
    { shard: 1, total: 2, code: 0, out: "a" },
    { shard: 2, total: 2, code: 0, out: "b" },
  ]);
  assert.equal(green.code, 0);
  assert.equal(green.detail, "pass");
});

test("pre-flight runs tarball boot only after the package artifact builder completes", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(
    new URL("../../scripts/quality/validate-release-green.mjs", import.meta.url),
    "utf8"
  );
  const laneLoop = src.indexOf("for (const g of lanes)");
  const packBoot = src.indexOf('id: "pack-boot"');

  assert.ok(laneLoop >= 0, "the sequential slow-lane loop must exist");
  assert.ok(packBoot > laneLoop, "pack-boot must be declared after the artifact build lane");
  assert.match(
    src,
    /packArtifactResult[\s\S]*?check:pack-boot/,
    "pack-boot must be explicitly sequenced from the package-artifact result"
  );
});

test("pack gate builds, stamps dist/BUILD_SHA, then validates against the tree under test (#10427)", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(
    new URL("../../scripts/quality/validate-release-green.mjs", import.meta.url),
    "utf8"
  );
  const gate = src.slice(src.indexOf("async function runPackArtifactGate"));
  assert.ok(gate.length > 0, "the pack gate runner must exist");
  const buildAt = gate.indexOf('"build:cli"');
  const stampAt = gate.indexOf("scripts/build/write-build-sha.mjs");
  const checkAt = gate.indexOf('"check:pack-artifact"');
  // `build:cli` never writes dist/BUILD_SHA, so a bare `check:pack-artifact` always failed
  // the provenance guard with "dist/BUILD_SHA is missing" — the same trap ci.yml avoids.
  assert.ok(buildAt >= 0 && stampAt > buildAt, "BUILD_SHA must be stamped after build:cli");
  assert.ok(checkAt > stampAt, "the artifact must be validated only after it is stamped");
  assert.match(
    gate.slice(checkAt, checkAt + 200),
    /env: PACK_GATE_ENV/,
    "a release-branch tip is never an ancestor of origin/main mid-cycle"
  );
  assert.match(src, /const PACK_GATE_ENV = \{ OMNIROUTE_RELEASE_REF: "HEAD" \}/);
  // Both entry points (the build lane and --with-build --quick) must use it.
  assert.equal(src.match(/runPackArtifactGate\b/g)?.length, 3);
  assert.doesNotMatch(src, /runAsync\(npmCmd, \["run", "check:pack-artifact"\]/);
  assert.doesNotMatch(src, /id: "pack-artifact",[^}]*args:/);
});

// ─── --full-ci gate extraction (P0, v3.8.46 post-mortem) ─────────────────────

const CI_FIXTURE = `
name: CI
jobs:
  lint:
    steps:
      - run: npm ci
      - run: npm run lint
      - run: npm run check:route-validation:t06
  quality-extended:
    steps:
      - name: Bundle size
        run: npm run check:bundle-size -- --ratchet
      - name: Build
        run: npm run build
  docs-sync-strict:
    steps:
      - run: |
          npm run check:docs-all
          npm run check:docs-symbols
  pr-test-policy:
    steps:
      - run: npm run check:test-masking
      - run: npm run check:pr-evidence
  quality-gate:
    steps:
      - run: npm run check:codeql-ratchet
  test-unit:
    steps:
      - run: npm run test:unit
`;

test("extractCiGates: pulls npm-run gate steps from the ci.yml gate jobs only", () => {
  const gates = extract(CI_FIXTURE);
  const ids = gates.map((g) => g.id);
  // gate scripts from the target jobs are present…
  assert.ok(ids.includes("lint"), "lint gate");
  assert.ok(ids.includes("check:route-validation:t06"), "colon-suffixed gate id survives");
  assert.ok(ids.includes("check:bundle-size"), "quality-extended gate");
  assert.ok(ids.includes("check:test-masking"), "pr-test-policy gate");
  // …a `run: |` multi-line block is scanned line-by-line…
  assert.ok(ids.includes("check:docs-all") && ids.includes("check:docs-symbols"), "multi-line run");
  // …and NON-gate steps + jobs outside the gate set are ignored.
  assert.ok(!ids.includes("build") && !ids.some((i) => i.startsWith("test:")), "no build/test-run");
  assert.equal(
    gates.find((g) => g.job === "test-unit"),
    undefined,
    "test-unit job is not scanned"
  );
});

test("extractCiGates: preserves `-- <args>` so ratchet flags reach the script", () => {
  const g = extract(CI_FIXTURE).find((x) => x.id === "check:bundle-size");
  assert.deepEqual(g?.args, ["run", "check:bundle-size", "--", "--ratchet"]);
  const plain = extract(CI_FIXTURE).find((x) => x.id === "lint");
  assert.deepEqual(plain?.args, ["run", "lint"], "no `--` when the step has no extra args");
});

test("extractCiGates: skips the non-local gates (pr-evidence, codeql-ratchet)", () => {
  const ids = extract(CI_FIXTURE).map((g) => g.id);
  assert.ok(!ids.includes("check:pr-evidence"), "pr-evidence needs a PR body — skipped");
  assert.ok(
    !ids.includes("check:codeql-ratchet"),
    "codeql-ratchet is a remote-main check — skipped"
  );
  assert.ok(FULL_CI_SKIP.has("check:pr-evidence") && FULL_CI_SKIP.has("check:codeql-ratchet"));
});

test("extractCiGates: attaches GITHUB_BASE_REF=main env to test-masking + de-dups", () => {
  const gates = extract(CI_FIXTURE + "\n  lint2:\n    steps:\n      - run: npm run lint\n", {
    jobs: [
      "lint",
      "lint2",
      "quality-extended",
      "docs-sync-strict",
      "pr-test-policy",
      "quality-gate",
    ],
  });
  const tm = gates.find((g) => g.id === "check:test-masking");
  assert.deepEqual(tm?.env, { GITHUB_BASE_REF: "main" }, "test-masking compares against main");
  // `lint` declared in two jobs appears once (dedup by script id).
  assert.equal(gates.filter((g) => g.id === "lint").length, 1, "de-duplicated across jobs");
});

test("extractCiGates: the REAL ci.yml yields the base-reds that leaked in v3.8.46", async () => {
  const fs = await import("node:fs");
  const yaml = fs.readFileSync(new URL("../../.github/workflows/ci.yml", import.meta.url), "utf8");
  const ids = new Set(extract(yaml).map((g) => g.id));
  // The exact gates that leaked to the v3.8.46 release PR because the pre-flight
  // never ran them — --full-ci now reproduces every one.
  for (const g of [
    "check:route-validation:t06",
    // openapi-routes + docs-symbols collapsed into one FS walk (#6716).
    "check:api-docs-refs",
    "check:bundle-size",
    "check:test-masking",
    "check:file-size",
  ]) {
    assert.ok(ids.has(g), `real ci.yml must expose ${g} to --full-ci`);
  }
  assert.ok(ids.size >= 20, "the real gate set is substantial (>= 20 static gates)");
});

test("validate-release-green parses workflow YAML via the declared js-yaml dependency", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(
    new URL("../../scripts/quality/validate-release-green.mjs", import.meta.url),
    "utf8"
  );
  assert.match(src, /from ["']js-yaml["']/);
  assert.doesNotMatch(src, /from ["']yaml["']/);
});

// ─── Verdict accuracy (review of the #9985 release-green verdict) ────────────

test("firstFailureLine never blames a PASSING line whose test FILE NAME contains 'fail' (#9985)", () => {
  // Observed in the 2026-08-23 verdict: the reported "cause" of the unit red was
  //   ✓ …fail-fast-concurrency-gate.test.ts (4 tests) 203ms
  // i.e. a GREEN line, matched only because the unanchored /FAIL/i marker hit the
  // substring "fail" inside the file name. The real ✖ line was three lines below.
  const out = [
    "> omniroute@3.8.50 test:unit",
    " ✓ tests/unit/runtime/fail-fast-concurrency-gate.test.ts (4 tests) 203ms",
    " ✓ tests/unit/router/failover-budget.test.ts (9 tests) 41ms",
    " ✖ tests/unit/router/pricing.test.ts > picks the cheapest candidate",
    "AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 2 !== 3",
  ].join("\n");
  const hit = firstFailureLine(out);
  assert.doesNotMatch(hit, /fail-fast-concurrency-gate/, "a green line is never the failure cause");
  assert.doesNotMatch(hit, /failover-budget/, "a green line is never the failure cause");
  assert.match(hit, /pricing\.test\.ts/, "the real failing line must be reported instead");
});

test("firstFailureLine still recognises every legitimate failure marker", () => {
  const cases: [string, RegExp][] = [
    ["ok 1 - warms up\nnot ok 2 - routes to the cheapest key\n", /not ok 2/],
    ["Test Files 1 failed\nFAIL tests/unit/router/pricing.test.ts\n", /^FAIL /],
    ["src/x.ts(10,5): error TS2322: Type 'string' is not assignable.", /error TS2322/],
    ["✗ db-rules: raw sqlite handle left open", /db-rules/],
    ["Error: ENOENT: no such file or directory, open 'dist/server.js'", /ENOENT/],
    ["[cognitive-complexity] REGRESSÃO — 801 violações > baseline 797", /REGRESS/],
    ["[file-size] REGRESSED: open-sse/router.ts 1204 > cap 1100", /REGRESSED/],
  ];
  for (const [out, expected] of cases) {
    assert.match(firstFailureLine(out), expected, `marker lost for: ${out.slice(0, 40)}`);
  }
});

test("firstFailureLine falls back to the last line when nothing matches", () => {
  assert.equal(firstFailureLine("warming up\nall quiet\n"), "all quiet");
  assert.equal(firstFailureLine(""), "failed");
});

test("curatedEquivalentId maps a ci.yml gate script onto the curated pass id (#9985)", () => {
  assert.equal(curatedEquivalentId("check:file-size"), "file-size");
  assert.equal(curatedEquivalentId("check:compression-budget"), "compression-budget");
  // Curated ids that are NOT just the script name minus "check:".
  assert.equal(curatedEquivalentId("check:workflows"), "workflow-lint");
  assert.equal(curatedEquivalentId("check:complexity-ratchets"), "complexity");
  assert.equal(curatedEquivalentId("lint"), "lint-errors");
  // An uncurated gate keeps a stable, non-colliding identity.
  assert.equal(curatedEquivalentId("check:route-validation:t06"), "route-validation:t06");
});

test("fullCiKindFor honours the curated classification of an already-known gate (#9985)", () => {
  const curated = [
    { id: "file-size", kind: "drift", ok: false },
    { id: "compression-budget", kind: "drift", ok: false },
    { id: "workflow-lint", kind: "drift", ok: false },
    { id: "docs-all", kind: "hard", ok: true },
    { id: "lint-errors", kind: "hard", ok: true },
  ];
  // Ratchets curated as DRIFT must stay drift when --full-ci re-runs them from ci.yml...
  assert.equal(fullCiKindFor("check:file-size", curated), "drift");
  assert.equal(fullCiKindFor("check:compression-budget", curated), "drift");
  assert.equal(fullCiKindFor("check:workflows", curated), "drift");
  // ...real-defect gates stay hard...
  assert.equal(fullCiKindFor("check:docs-all", curated), "hard");
  assert.equal(fullCiKindFor("lint", curated), "hard");
  // ...and a gate the curated pass never ran defaults to hard (the --full-ci contract).
  assert.equal(fullCiKindFor("check:bundle-size", curated), "hard");
  assert.equal(fullCiKindFor("check:route-validation:t06", curated), "hard");
});

test("one gate can never land in BOTH verdict buckets of the same report (#9985)", () => {
  // The 2026-08-23 verdict listed file-size and compression-budget as hard failures
  // AND as drift, in the same table, because the --full-ci pass re-recorded every
  // ci.yml gate as kind:"hard" and the dedupe only compared raw ids.
  const curated = [
    { id: "file-size", kind: "drift", ok: false },
    { id: "compression-budget", kind: "drift", ok: false },
  ];
  const fromCiYaml = ["check:file-size", "check:compression-budget"].map((id) => ({
    id,
    kind: fullCiKindFor(id, curated),
    ok: false,
  }));
  const v = computeVerdict([...curated, ...fromCiYaml]);
  const hardGates = new Set(v.hardFailures.map((r) => curatedEquivalentId(r.id)));
  const contradictions = v.drift
    .map((r) => curatedEquivalentId(r.id))
    .filter((id) => hardGates.has(id));
  assert.deepEqual(
    contradictions,
    [],
    "a gate reported as hard must not also be reported as drift"
  );
  assert.equal(
    v.releaseGreen,
    true,
    "a curated-drift ratchet must not block the release via the --full-ci path"
  );
});

test("the --full-ci loop uses the declared policy and keeps curated buckets consistent", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(
    new URL("../../scripts/quality/validate-release-green.mjs", import.meta.url),
    "utf8"
  );
  assert.match(
    src,
    /kind:\s*fullCiKindFor\(g\.id,\s*results,\s*g\.kind\)/,
    "--full-ci must classify using the reviewed static policy"
  );
});

test("extractCiGates: skips steps guarded to pull_request events (no PR range outside a PR)", () => {
  const yaml = `
jobs:
  lint:
    steps:
      - run: npm run check:public-creds
      - name: AI attribution
        if: github.event_name == 'pull_request'
        run: |
          printf '%s' "$PR_BODY" > "$RUNNER_TEMP/pr-body.md"
          npm run check:ai-attribution -- --range "$PR_BASE_SHA..$PR_HEAD_SHA"
      - name: still local
        if: github.event_name != 'pull_request'
        run: npm run check:db-rules
`;
  const ids = extract(yaml).map((g) => g.id);
  assert.deepEqual(ids, ["check:public-creds", "check:db-rules"]);
});

// ─── Hosted suites (2026-10-20): unit/integration/vitest run as hosted jobs ──────

test("hosted suites: the REAL ci.yml yields the integration shard count too", async () => {
  const fs = await import("node:fs");
  const ci = fs.readFileSync(new URL("../../.github/workflows/ci.yml", import.meta.url), "utf8");
  const integration = shardCountFromCi(ci, "test-integration");
  assert.ok(
    Number.isInteger(integration) && integration >= 2,
    `integration shards: ${integration}`
  );
  assert.equal(shardCountFromCi(ci, "no-such-job"), null);
});

test("hosted suites: names list unit shards, integration shards, then vitest", () => {
  assert.deepEqual(hostedSuiteNames(2, 2), [
    "unit-1",
    "unit-2",
    "integration-1",
    "integration-2",
    "vitest",
  ]);
});

test("hosted suites: a malformed result file is no result", () => {
  assert.deepEqual(parseHostedSuiteResult('{"name":"unit-1","code":0,"detail":"pass"}'), {
    name: "unit-1",
    code: 0,
    detail: "pass",
  });
  assert.equal(parseHostedSuiteResult("not json"), null);
  assert.equal(parseHostedSuiteResult('{"name":"unit-1","code":"0"}'), null);
  assert.equal(parseHostedSuiteResult('{"code":0}'), null);
});

test("hosted suites fold into the unit/integration/vitest gates the verdict already reads", () => {
  const green = foldHostedSuiteResults(
    [
      { name: "unit-1", code: 0, detail: "pass" },
      { name: "unit-2", code: 0, detail: "pass" },
      { name: "integration-1", code: 0, detail: "pass" },
      { name: "vitest", code: 0, detail: "pass" },
    ],
    { unitShards: 2, integrationShards: 1 }
  );
  assert.deepEqual(
    green.map((g) => [g.id, g.kind, g.ok, g.detail]),
    [
      ["unit", "hard", true, "pass"],
      ["integration", "hard", true, "pass"],
      ["vitest", "hard", true, "pass"],
    ]
  );

  const red = foldHostedSuiteResults(
    [
      { name: "unit-1", code: 124, detail: "Error: fixture noise" },
      { name: "unit-3", code: 1, detail: "✖ broken test (5ms)" },
      { name: "integration-1", code: 0, detail: "pass" },
      null,
    ],
    { unitShards: 3, integrationShards: 2 }
  );
  const byId = Object.fromEntries(red.map((g) => [g.id, g]));
  assert.equal(byId.unit.ok, false);
  assert.equal(
    byId.unit.detail,
    "unit-1 TIMEOUT, unit-2 no result, unit-3 exit 1 — ✖ broken test (5ms)"
  );
  assert.equal(byId.integration.ok, false, "a shard that never reported fails the lane");
  assert.equal(byId.integration.detail, "integration-2 no result");
  assert.equal(byId.vitest.ok, false);
  assert.equal(byId.vitest.detail, "vitest no result");
});

test("--suites-from replaces the local suite lanes and keeps only the build on the slot", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(
    new URL("../../scripts/quality/validate-release-green.mjs", import.meta.url),
    "utf8"
  );
  assert.match(src, /process\.argv\.indexOf\("--suites-from"\)/);
  assert.match(
    src,
    /const lanes = SUITES_FROM \? slow\.filter\(\(g\) => g\.id === "pack-artifact"\) : slow;/
  );
  assert.match(src, /foldHostedSuiteResults\(results, \{ unitShards, integrationShards \}\)/);
  // the webpack build gets the docker-publish heap instead of build-next-isolated's 8192 MB
  assert.match(src, /const BUILD_GATE_ENV = \{ OMNIROUTE_BUILD_MEMORY_MB: "12288" \};/);
  assert.match(src, /args: \["run", "build:cli"\], env: BUILD_GATE_ENV/);
});

// ─── Gate modes (plan "derived numbers resolved only at release", 2026-11-13) ───────────────

test("HARD items run in pr gate mode unless the caller already chose one", () => {
  const withMode = mod.withHardGateMode as (
    extra?: Record<string, string>,
    baseEnv?: Record<string, string | undefined>
  ) => Record<string, string>;
  assert.equal(mod.HARD_GATE_MODE, "pr");
  assert.deepEqual(withMode(undefined, {}), { OMNIROUTE_GATE_MODE: "pr" });
  assert.deepEqual(withMode({ TEST_SHARD: "1/8" }, {}), {
    TEST_SHARD: "1/8",
    OMNIROUTE_GATE_MODE: "pr",
  });
  // explicit per-gate value wins
  assert.deepEqual(withMode({ OMNIROUTE_GATE_MODE: "release" }, {}), {
    OMNIROUTE_GATE_MODE: "release",
  });
  // a value in the validator's own environment is inherited by the child, not overridden
  assert.deepEqual(withMode({ GITHUB_BASE_REF: "main" }, { OMNIROUTE_GATE_MODE: "release" }), {
    GITHUB_BASE_REF: "main",
  });
  // blank counts as unset
  assert.deepEqual(withMode(undefined, { OMNIROUTE_GATE_MODE: "  " }), {
    OMNIROUTE_GATE_MODE: "pr",
  });
});

test("every HARD command of the pre-flight goes through withHardGateMode; drift ones do not", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(
    new URL("../../scripts/quality/validate-release-green.mjs", import.meta.url),
    "utf8"
  );
  const hardCmd = src.slice(
    src.indexOf("const hardCmd = async"),
    src.indexOf("const driftCmd = async")
  );
  assert.match(
    hardCmd,
    /run\(cmd, cmdArgs, \{ \.\.\.opts, env: withHardGateMode\(opts\?\.env\) \}\)/
  );
  const driftCmd = src.slice(
    src.indexOf("const driftCmd = async"),
    src.indexOf('process.stderr.write("🔎')
  );
  assert.doesNotMatch(driftCmd, /withHardGateMode/, "drift items keep the strict (release) view");
  for (const wiring of [
    /env: withHardGateMode\(\{ GITHUB_BASE_REF: "main" \}\)/, // test-masking
    /env: withHardGateMode\(\{ TEST_SHARD: `\$\{shard\}\/\$\{total\}` \}\)/, // unit shards
    /runAsync\(npmCmd, g\.args, \{ timeout: g\.timeout, env: withHardGateMode\(g\.env\) \}\)/, // lanes
    /env: withHardGateMode\(step\.env\)/, // package artifact
    /"check:pack-boot"\][\s\S]{0,80}env: withHardGateMode\(\)/, // tarball boot
    /hardGate = fullCiKindFor\(g\.id, results, g\.kind\) === "hard"/, // --full-ci bucket
    /env: hardGate \? withHardGateMode\(gateEnv\) : gateEnv/, // --full-ci, HARD bucket only
  ]) {
    assert.match(src, wiring);
  }
});

test("derived-refresh is a DRIFT item running release:refresh-derived --check, skipped when absent", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(
    new URL("../../scripts/quality/validate-release-green.mjs", import.meta.url),
    "utf8"
  );
  assert.match(
    src,
    /driftCmd\(\s*"derived-refresh",[\s\S]*?\["run", "release:refresh-derived", "--", "--check"\]/
  );
  assert.doesNotMatch(src, /hardCmd\(\s*"derived-refresh"/, "never a base-red");
  assert.match(
    src,
    /if \(hasNpmScript\("release:refresh-derived"\)\) \{[\s\S]*?\} else \{\s*record\(\{\s*id: "derived-refresh",[\s\S]*?kind: "drift",\s*ok: true,\s*detail: "skipped: /
  );
  // The derived item sits with the other drift items, before the HARD docs gate.
  assert.ok(src.indexOf('"derived-refresh"') < src.indexOf('hardCmd("docs-all"'));
  assert.ok(src.indexOf('"pricing-freshness"') < src.indexOf('"derived-refresh"'));

  const hasNpmScript = mod.hasNpmScript as (name: string, root?: string) => boolean;
  assert.equal(hasNpmScript("check:docs-all"), true);
  assert.equal(hasNpmScript("no-such-script-for-release-green"), false);
  assert.equal(hasNpmScript("check:docs-all", "/nonexistent-root-for-release-green"), false);
});

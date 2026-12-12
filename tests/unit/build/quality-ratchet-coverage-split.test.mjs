// The metric ratchet of config/quality/quality-baseline.json is split between two ci.yml jobs so
// the Quality Ratchet job leaves the critical path:
//   - test-coverage ("Coverage") judges `--only coverage.` right after it builds the merged
//     report, strict (a missing coverage metric fails);
//   - quality-gate ("Quality Ratchet") judges `--except coverage.` and no longer waits for it.
// Every baseline metric must be judged by exactly one of the two.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { load as parseYaml } from "js-yaml";
import { metricSelected, parseMetricFilter } from "../../../scripts/quality/lib/metric-filter.mjs";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const ci = parseYaml(readFileSync(join(root, ".github/workflows/ci.yml"), "utf8"));
const baseline = JSON.parse(
  readFileSync(join(root, "config/quality/quality-baseline.json"), "utf8")
);
const RATCHET = "scripts/quality/check-quality-ratchet.mjs";
const COLLECT = "scripts/quality/collect-metrics.mjs";

const commandLines = (step) =>
  String(step.run ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));
/** Every invocation of `script` in a job: the step it lives in, its index and its argv. */
function callsOf(jobId, script) {
  return ci.jobs[jobId].steps.flatMap((step, index) =>
    commandLines(step)
      .filter((line) => line.includes(script))
      .map((line) => ({ step, index, argv: line.split(/\s+/) }))
  );
}
/** The one metric filter every ratchet invocation of a job uses. */
function jobFilter(jobId) {
  const calls = callsOf(jobId, RATCHET);
  assert.ok(calls.length > 0, `${jobId} runs the metric ratchet`);
  const filters = calls.map((call) => parseMetricFilter(call.argv));
  for (const filter of filters) assert.deepEqual(filter, filters[0], `${jobId}: one filter`);
  return filters[0];
}
const downloads = (jobId, artifact) =>
  ci.jobs[jobId].steps.filter(
    (step) =>
      String(step.uses ?? "").startsWith("actions/download-artifact@") &&
      step.with?.name === artifact
  );

// ───────────────────────────── the filter itself ─────────────────────────────

test("parseMetricFilter reads --only / --except and refuses an ambiguous filter", () => {
  assert.deepEqual(parseMetricFilter(["node", "x.mjs"]), { only: null, except: null });
  assert.deepEqual(parseMetricFilter(["--only", "coverage."]), { only: "coverage.", except: null });
  assert.deepEqual(parseMetricFilter(["--allow-missing", "--except", "coverage."]), {
    only: null,
    except: "coverage.",
  });
  for (const argv of [
    ["--only"],
    ["--only", "--require-tighten"],
    ["--except", ""],
    ["--only", "a", "--except", "b"],
    ["--except", "a", "--except", "b"],
  ]) {
    assert.throws(() => parseMetricFilter(argv), /--only|--except/, argv.join(" "));
  }
});

test("metricSelected matches the start of the metric name", () => {
  const only = parseMetricFilter(["--only", "coverage."]);
  const except = parseMetricFilter(["--except", "coverage."]);
  const none = parseMetricFilter([]);
  for (const [key, inSlice] of [
    ["coverage.lines", true],
    ["coverage.chatCore.lines", true],
    ["openapiCoverage.pct", false],
    ["i18nUiCoverage.pct", false],
    ["eslintWarnings", false],
  ]) {
    assert.equal(metricSelected(key, only), inSlice, `--only: ${key}`);
    assert.equal(metricSelected(key, except), !inSlice, `--except: ${key}`);
    assert.equal(metricSelected(key, none), true, `no filter: ${key}`);
  }
});

// ───────────────────────────── ci.yml contract ─────────────────────────────

test("Quality Ratchet no longer waits for Coverage nor reads its artifact", () => {
  const job = ci.jobs["quality-gate"];
  assert.deepEqual(job.needs, ["changes", "lint"]);
  assert.deepEqual(downloads("quality-gate", "coverage-report"), []);
  assert.doesNotMatch(String(job.if), /test-coverage/);
  // Still fed by the lint job's ESLint report, strictly, and still running after a lint failure.
  assert.equal(downloads("quality-gate", "eslint-results").length, 1);
  assert.match(String(job.if), /!cancelled\(\)/);
  assert.match(String(job.if), /needs\.lint\.result == 'failure'/);
  const calls = callsOf("quality-gate", RATCHET);
  assert.equal(calls.length, 2, "ratchet + require-tighten");
  assert.equal(calls.filter((call) => call.argv.includes("--require-tighten")).length, 1);
  assert.deepEqual(jobFilter("quality-gate"), { only: null, except: "coverage." });
});

test("Coverage judges the coverage metrics after it builds the report, fail closed", () => {
  const job = ci.jobs["test-coverage"];
  const report = job.steps.findIndex((step) => step.name === "Merge + report + gate");
  assert.ok(report >= 0, "the step that writes coverage/coverage-summary.json");
  assert.match(job.steps[report].run, /--reporter=json-summary/);

  const collects = callsOf("test-coverage", COLLECT);
  assert.equal(collects.length, 1, "one collect");
  const collect = collects[0];
  assert.ok(collect.index > report, "collect runs after the report");
  assert.deepEqual(parseMetricFilter(collect.argv), { only: "coverage.", except: null });

  const calls = callsOf("test-coverage", RATCHET);
  assert.equal(calls.length, 2, "ratchet + require-tighten");
  assert.equal(calls.filter((call) => call.argv.includes("--require-tighten")).length, 1);
  assert.deepEqual(jobFilter("test-coverage"), { only: "coverage.", except: null });
  for (const call of [collect, ...calls]) {
    assert.ok(call.index > report && call.index >= collect.index, "after the report and collect");
    assert.ok(!call.argv.includes("--allow-missing"), "a missing coverage metric must fail");
    // Each one is the step's whole command, runs only when everything before it passed, and
    // its failure fails the job.
    assert.deepEqual(commandLines(call.step), [call.argv.join(" ")]);
    assert.equal(call.step.if, undefined);
    assert.equal(call.step["continue-on-error"], undefined);
  }
  assert.equal(job["continue-on-error"], undefined);
});

test("Coverage does not start depending on Lint or on its ESLint report", () => {
  const job = ci.jobs["test-coverage"];
  assert.equal(job.needs, "test-unit");
  assert.deepEqual(downloads("test-coverage", "eslint-results"), []);
  for (const step of job.steps) {
    assert.equal(step.env?.ESLINT_RESULTS_JSON, undefined);
    assert.doesNotMatch(String(step.run ?? ""), /npm run (lint|quality:collect)\b/);
  }
});

test("the coverage-report artifact is still published, and both jobs still reach the gate", () => {
  const upload = ci.jobs["test-coverage"].steps.find(
    (step) =>
      String(step.uses ?? "").startsWith("actions/upload-artifact@") &&
      step.with?.name === "coverage-report"
  );
  assert.ok(upload, "coverage-report upload");
  assert.equal(upload.if, "always()");
  assert.match(upload.with.path, /coverage\/coverage-summary\.json/);
  assert.match(upload.with.path, /coverage\/lcov\.info/);
  const verdict = [ci.jobs["admission-verdict"].needs].flat();
  assert.ok(verdict.includes("quality-gate") && verdict.includes("test-coverage"));
});

test("every baseline metric is judged by exactly one of the two jobs", () => {
  const keys = Object.keys(baseline.metrics);
  assert.ok(keys.length > 0);
  const slice = (jobId) => {
    const filter = jobFilter(jobId);
    return keys.filter((key) => metricSelected(key, filter));
  };
  const coverage = slice("test-coverage");
  const rest = slice("quality-gate");
  assert.deepEqual([...coverage, ...rest].sort(), [...keys].sort(), "union = every metric");
  assert.deepEqual(
    coverage.filter((key) => rest.includes(key)),
    [],
    "intersection = empty"
  );
  // The Coverage slice is exactly the coverage.* family (what the merged report measures).
  assert.deepEqual(
    coverage,
    keys.filter((key) => key.startsWith("coverage."))
  );
  assert.ok(coverage.includes("coverage.lines") && coverage.includes("coverage.chatCore.lines"));
  assert.ok(rest.includes("eslintWarnings") && rest.includes("openapiCoverage.pct"));
});

// ───────────────────────────── collect-metrics.mjs ─────────────────────────────

/** A directory with a merged coverage summary and NO ESLint binary: a lint walk would throw. */
function coverageOnlyTree(t) {
  const dir = mkdtempSync(join(tmpdir(), "collect-coverage-only-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, "coverage"), { recursive: true });
  mkdirSync(join(dir, "config/quality"), { recursive: true });
  const pct = (value) => ({ pct: value });
  writeFileSync(
    join(dir, "coverage/coverage-summary.json"),
    JSON.stringify({
      total: { statements: pct(71), lines: pct(72), functions: pct(73), branches: pct(74) },
      [join(dir, "open-sse/handlers/chatCore.ts")]: { lines: pct(65) },
    })
  );
  const collect = (args, env = {}) =>
    spawnSync(process.execPath, [join(root, COLLECT), ...args], {
      cwd: dir,
      encoding: "utf8",
      timeout: 30000,
      env: { ...process.env, ESLINT_RESULTS_JSON: "", ...env },
    });
  const metrics = () =>
    JSON.parse(readFileSync(join(dir, "config/quality/quality-metrics.json"), "utf8"));
  return { dir, collect, metrics };
}

test("collect --only coverage. reads the merged report and never runs ESLint", (t) => {
  const tree = coverageOnlyTree(t);
  // Control: the unfiltered collect needs ESLint, which this tree does not have.
  assert.notEqual(tree.collect([]).status, 0);
  const result = tree.collect(["--only", "coverage."]);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.deepEqual(tree.metrics(), {
    "coverage.statements": 71,
    "coverage.lines": 72,
    "coverage.functions": 73,
    "coverage.branches": 74,
    "coverage.chatCore.lines": 65,
  });
});

test("collect --except coverage. leaves the coverage metrics to the other job", (t) => {
  const tree = coverageOnlyTree(t);
  writeFileSync(
    join(tree.dir, "eslint.json"),
    JSON.stringify([{ filePath: "/repo/source.ts", errorCount: 0, warningCount: 2 }])
  );
  const result = tree.collect(["--except", "coverage."], { ESLINT_RESULTS_JSON: "eslint.json" });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.deepEqual(tree.metrics(), { eslintWarnings: 2, eslintErrors: 0 });
});

test("collect refuses a malformed filter instead of collecting everything", (t) => {
  const tree = coverageOnlyTree(t);
  const result = tree.collect(["--only"]);
  assert.equal(result.status, 2, result.stdout + result.stderr);
  assert.match(result.stderr, /--only/);
});

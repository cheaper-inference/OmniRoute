import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { load as parseYaml } from "js-yaml";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const report = [{ filePath: "/repo/source.ts", errorCount: 0, warningCount: 2 }];

function fixture(run) {
  mkdirSync(join(root, "_artifacts"), { recursive: true });
  const dir = mkdtempSync(join(root, "_artifacts/eslint-measurement-"));
  try {
    for (const path of [
      "config/quality",
      "scripts/quality/lib",
      "bin",
      ".artifacts",
      "node_modules/.bin",
    ])
      mkdirSync(join(dir, path), { recursive: true });
    for (const name of [
      "collect-metrics.mjs",
      "validate-release-green.mjs",
      "gate-process.mjs",
      "release-green-static-profile.mjs",
      "eslint-measurement.mjs",
      "lib/metric-filter.mjs",
    ]) {
      const source = join(root, "scripts/quality", name);
      if (existsSync(source)) copyFileSync(source, join(dir, "scripts/quality", name));
    }
    const lookup = join(root, "scripts/i18n/message-lookup.mjs");
    if (existsSync(lookup)) {
      mkdirSync(join(dir, "scripts/i18n"), { recursive: true });
      copyFileSync(lookup, join(dir, "scripts/i18n/message-lookup.mjs"));
    }
    writeFileSync(join(dir, "package.json"), JSON.stringify({ type: "commonjs" }));
    const executable = (name, body) =>
      writeFileSync(join(dir, name), `#!${process.execPath}\n${body}`, { mode: 0o755 });
    const execute = (script, args = [], extraEnv = {}) =>
      spawnSync(process.execPath, [join(dir, "scripts/quality", script), ...args], {
        cwd: dir,
        encoding: "utf8",
        timeout: 30000,
        env: { ...process.env, ESLINT_RESULTS_JSON: "", ...extraEnv },
      });
    return run({ dir, executable, execute });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("an explicitly missing lint receipt cannot fall back to a new scan", () =>
  fixture(({ dir, executable, execute }) => {
    executable(
      "node_modules/.bin/eslint",
      `console.log(${JSON.stringify(JSON.stringify(report))});`
    );
    const result = execute("collect-metrics.mjs", [], {
      ESLINT_RESULTS_JSON: join(dir, "missing.json"),
    });
    assert.notEqual(result.status, 0, result.stdout + result.stderr);
    assert.equal(existsSync(join(dir, "config/quality/quality-metrics.json")), false);
  }));

test("an absent ESLint binary cannot be reported as zero warnings and errors", () =>
  fixture(({ dir, execute }) => {
    const result = execute("collect-metrics.mjs");
    assert.notEqual(result.status, 0, result.stdout + result.stderr);
    assert.equal(existsSync(join(dir, "config/quality/quality-metrics.json")), false);
  }));

test("standalone collection ignores an unselected old report and uses the lint suppression policy", () =>
  fixture(({ dir, executable, execute }) => {
    writeFileSync(
      join(dir, ".artifacts/eslint-results.json"),
      JSON.stringify([{ ...report[0], warningCount: 999 }])
    );
    writeFileSync(join(dir, "config/quality/eslint-suppressions.json"), "{}");
    executable(
      "node_modules/.bin/eslint",
      `
      if(!process.argv.includes("--pass-on-unpruned-suppressions")) process.exit(2);
      console.log(${JSON.stringify(JSON.stringify(report))});
    `
    );
    const result = execute("collect-metrics.mjs");
    assert.equal(result.status, 0, result.stdout + result.stderr);
    const metrics = JSON.parse(readFileSync(join(dir, "config/quality/quality-metrics.json")));
    assert.equal(metrics.eslintWarnings, 2);
  }));

test("CI explicitly selects the same-run lint artifact and cannot ignore its failed download", () => {
  const workflow = parseYaml(readFileSync(join(root, ".github/workflows/ci.yml"), "utf8"));
  const steps = workflow.jobs["quality-gate"].steps;
  const collect = steps.find((step) => step.run === "npm run quality:collect");
  const download = steps.find((step) => step.name === "Download ESLint results");
  assert.equal(collect.env?.ESLINT_RESULTS_JSON, ".artifacts/eslint-results.json");
  assert.notEqual(download["continue-on-error"], true);
});

// quality-gate still runs when the lint job failed (its `if:` accepts needs.lint.result ==
// 'failure'), and its ESLint download is strict. So the lint job must produce the artifact even
// when a step before the JSON report failed (check:node-runtime, audit:deps): otherwise the
// download fails and the complexity / duplication / dead-code ratchets never run.
test("the lint job produces the ESLint artifact even after an earlier lint step failed", () => {
  const workflow = parseYaml(readFileSync(join(root, ".github/workflows/ci.yml"), "utf8"));
  assert.match(workflow.jobs["quality-gate"].if, /needs\.lint\.result == 'failure'/);
  const steps = workflow.jobs.lint.steps;
  const runsAfterFailure = (step) => /!cancelled\(\)|always\(\)/.test(String(step.if ?? ""));
  // The one ESLint walk of a candidate (C7): the report quality-gate reads and the no-new-warnings
  // verdict of the former quality.yml lint-guard job, in one step.
  const report = steps.findIndex((step) => /^npm run lint:json(\s|$)/.test(String(step.run ?? "")));
  assert.equal(steps[report]?.run, "npm run lint:json -- --max-warnings 0");
  const upload = steps.findIndex((step) => step.name === "Upload ESLint results");
  assert.ok(report > 0 && upload > report);
  // C7: the Lint gates are non-fail-fast, so every gate step before the report also runs after a
  // failed step; the report must still follow real gate steps (check:node-runtime, audit:deps),
  // and the steps that can skip it are only the setup ones (checkout, the fetch that completes
  // it, setup-node, npm ci). That fetch is the network half of the former full clone: it comes
  // right after the checkout, before any tool is set up, and no gate can run without it.
  const HISTORY_FETCH = "Checkout history (tested commit and base branch)";
  assert.equal(
    steps.findIndex((step) => step.name === HISTORY_FETCH),
    steps.findIndex((step) => String(step.uses ?? "").startsWith("actions/checkout@")) + 1
  );
  const gatesBefore = steps
    .slice(0, report)
    .filter((step) => step.run && step.name !== HISTORY_FETCH);
  assert.ok(gatesBefore.length > 0, "the report really follows failable lint steps");
  assert.deepEqual(
    gatesBefore.filter((step) => !runsAfterFailure(step)).map((step) => step.run),
    [],
    "no gate before the report can skip it"
  );
  assert.ok(runsAfterFailure(steps[report]), "ESLint (JSON report) runs after a failed step");
  assert.ok(runsAfterFailure(steps[upload]), "the upload runs after a failed step");
  const cache = steps.find((step) => step.name === "Restore ESLint file cache");
  assert.ok(runsAfterFailure(cache), "the report keeps its cache after a failed step");
  assert.match(cache.if, /github\.event_name == 'pull_request'/);
});

for (const invalid of [
  [],
  {},
  [{ filePath: "/repo/a.ts" }],
  [{ ...report[0], warningCount: -1 }],
]) {
  test(`incomplete lint measurement is rejected: ${JSON.stringify(invalid)}`, () =>
    fixture(({ dir, execute }) => {
      const file = join(dir, "report.json");
      writeFileSync(file, JSON.stringify(invalid));
      const result = execute("collect-metrics.mjs", [], { ESLINT_RESULTS_JSON: file });
      assert.notEqual(result.status, 0, result.stdout + result.stderr);
      assert.equal(existsSync(join(dir, "config/quality/quality-metrics.json")), false);
    }));
}

test("a completed exit-one lint scan keeps its measured violations", () =>
  fixture(({ dir, executable, execute }) => {
    const errors = [{ ...report[0], errorCount: 3 }];
    executable(
      "node_modules/.bin/eslint",
      `console.log(${JSON.stringify(JSON.stringify(errors))}); process.exit(1);`
    );
    const result = execute("collect-metrics.mjs");
    assert.equal(result.status, 0, result.stdout + result.stderr);
    const metrics = JSON.parse(readFileSync(join(dir, "config/quality/quality-metrics.json")));
    assert.equal(metrics.eslintErrors, 3);
    assert.equal(metrics.eslintWarnings, 2);
  }));

test("an abnormal lint exit cannot hide behind valid-looking JSON", () =>
  fixture(({ executable, execute }) => {
    executable(
      "node_modules/.bin/eslint",
      `console.log(${JSON.stringify(JSON.stringify(report))}); process.exit(2);`
    );
    const result = execute("collect-metrics.mjs");
    assert.notEqual(result.status, 0, result.stdout + result.stderr);
  }));

function observe(lintOutput, lintCode = 0, collectionCode = 0) {
  return fixture(({ dir, executable, execute }) => {
    mkdirSync(join(dir, ".github/workflows"), { recursive: true });
    const aliases = ["quality:collect", "quality:ratchet", "check:fixture-a", "check:fixture-b"];
    const scripts = Object.fromEntries(aliases.map((alias) => [alias, "node fixture.mjs"]));
    writeFileSync(join(dir, "package.json"), JSON.stringify({ type: "commonjs", scripts }));
    writeFileSync(
      join(dir, "config/quality/quality-baseline.json"),
      JSON.stringify({
        metrics: { cognitiveComplexity: { value: 0 }, eslintWarnings: { value: 2 } },
      })
    );
    writeFileSync(
      join(dir, "config/quality/release-green-static-profile.json"),
      JSON.stringify({
        schemaVersion: 1,
        sourceJobs: [],
        exclusions: [],
        gates: aliases.map((id) => ({
          id,
          job: "fixture",
          args: ["run", id],
          kind: "hard",
          command: scripts[id],
        })),
      })
    );
    writeFileSync(join(dir, ".github/workflows/ci.yml"), "jobs: {}\n");
    writeFileSync(
      join(dir, ".github/workflows/quality.yml"),
      `jobs:
  fixture:
    steps:
      - run: |
          gates=(
            fixture-a
          )
          new_code_gates=(
            fixture-b
          )
`
    );
    const stalePath = join(dir, ".artifacts/eslint-results.json");
    writeFileSync(stalePath, JSON.stringify([{ ...report[0], warningCount: 999 }]));
    executable("bin/git", `console.log("${"1".repeat(40)}");`);
    executable("bin/npx", `console.log(${JSON.stringify(lintOutput)}); process.exit(${lintCode});`);
    executable(
      "bin/npm",
      `
      const fs = require("node:fs");
      const script = process.argv[3];
      if(script === "check:complexity-ratchets") console.log("complexity=0\\ncognitiveComplexity=0\\n[complexity] OK — 0 violações (baseline 0)\\n[cognitive-complexity] OK — 0 violações (baseline 0)");
      if(script === "check:workflows") console.log("workflowAuditState=MEASURED\\nworkflowFindings=0\\nprovenanceRunnerFindings=0\\nscheduledGuardFindings=0");
      if(script === "quality:collect") {
        fs.writeFileSync("collector-invoked", "yes");
        const path = process.env.ESLINT_RESULTS_JSON;
        if(!path || path === ${JSON.stringify(stalePath)}) process.exit(31);
        const measured = JSON.parse(fs.readFileSync(path));
        if(measured[0].warningCount !== 2) process.exit(32);
        fs.writeFileSync("collected-path", path);
        process.exit(${collectionCode});
      }
      if(script === "quality:ratchet") fs.writeFileSync("ratchet-invoked", "yes");
    `
    );
    const result = execute("validate-release-green.mjs", ["--quick", "--full-ci", "--json"], {
      PATH: join(dir, "bin"),
      ESLINT_RESULTS_JSON: stalePath,
    });
    assert.equal(result.error, undefined);
    return {
      status: result.status,
      report: JSON.parse(result.stdout),
      invoked: existsSync(join(dir, "collector-invoked")),
      ratchetInvoked: existsSync(join(dir, "ratchet-invoked")),
      stderr: result.stderr,
    };
  });
}

test("the observer gives metrics its own completed lint report, overriding stale ambient input", () => {
  const result = observe(JSON.stringify(report));
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.invoked, true);
  assert.equal(result.ratchetInvoked, true);
  assert.equal(result.report.checks.find((check) => check.id === "quality:collect").ok, true);
});

for (const [output, code] of [
  ["", 0],
  ["[]", 0],
  [JSON.stringify(report), 2],
]) {
  test(`an incomplete observer lint measurement prevents collection (exit ${code}, ${output})`, () => {
    const result = observe(output, code);
    assert.equal(result.status, 1);
    assert.equal(result.invoked, false, "must not reuse stale evidence or launch a second scan");
    assert.equal(result.ratchetInvoked, false, "old metrics cannot validate the current ratchet");
    assert.equal(result.report.checks.find((check) => check.id === "quality:collect").ok, false);
  });
}

test("a failed metrics collection cannot feed old values into the ratchet", () => {
  const result = observe(JSON.stringify(report), 0, 9);
  assert.equal(result.status, 1);
  assert.equal(result.invoked, true);
  assert.equal(result.ratchetInvoked, false);
  assert.equal(result.report.checks.find((check) => check.id === "quality:ratchet").ok, false);
});

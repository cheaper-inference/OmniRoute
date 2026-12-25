import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { load as parseYaml } from "js-yaml";

// The full Release-Green sweep runs unit/integration/vitest as hosted jobs (2026-10-20): on the
// 8-core omni-release slot they took ~4h15 per sweep and failed timing tests on CPU starvation.
const read = (path: string) => readFileSync(new URL(`../../../${path}`, import.meta.url), "utf8");
const { shardCountFromCi } = await import("../../../scripts/quality/validate-release-green.mjs");
const { suiteResult } = await import("../../../scripts/ci/release-green-suite.mjs");
const { suiteMatrix } = await import("../../../scripts/ci/release-green-suite-matrix.mjs");

type Job = {
  env?: Record<string, string>;
  needs?: string | string[];
  if?: string;
  "runs-on"?: string;
  outputs?: Record<string, string>;
  strategy?: { matrix?: { include?: { name: string; script: string; shard: string }[] } };
  steps?: {
    uses?: string;
    run?: string;
    with?: Record<string, unknown>;
    env?: Record<string, string>;
  }[];
};
const workflow = parseYaml(read(".github/workflows/nightly-release-green.yml")) as {
  jobs: Record<string, Job>;
};
const ci = read(".github/workflows/ci.yml");

test("the hosted suite matrix has exactly ci.yml's unit and integration shards plus vitest", () => {
  const include = workflow.jobs.suites.strategy?.matrix?.include ?? [];
  const units = shardCountFromCi(ci, "test-unit");
  const integrations = shardCountFromCi(ci, "test-integration");
  const expected = [
    ...Array.from({ length: units }, (_, i) => ({
      name: `unit-${i + 1}`,
      script: "test:unit:ci:shard",
      shard: `${i + 1}/${units}`,
    })),
    ...Array.from({ length: integrations }, (_, i) => ({
      name: `integration-${i + 1}`,
      script: "test:integration:ci",
      shard: `${i + 1}/${integrations}`,
    })),
    { name: "vitest", script: "test:vitest", shard: "" },
  ];
  assert.deepEqual(include, expected);
  const pkg = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
  for (const script of [
    "test:unit:ci:shard",
    "test:integration:ci",
    "test:vitest",
    "test:vitest:ui",
  ]) {
    assert.ok(pkg.scripts[script], `package.json has ${script}`);
  }
});

test("the sweep runs the exact Node patch of the PR and queue unit shards", () => {
  // Release-Green followed the floating "24" to 24.24.0 on 2026-12-18 while ci.yml's unit
  // shards stayed on CI_V8_NODE_VERSION; a test file then hung at exit in 2 of 4 sweeps
  // (#23606) and never in the queue. Every sweep leg inherits resolve-target's runtime.
  const pinned = (parseYaml(ci) as { env: Record<string, string> }).env.CI_V8_NODE_VERSION;
  assert.match(pinned, /^\d+\.\d+\.\d+$/);
  const runtime = workflow.jobs["resolve-target"].steps?.find((s) =>
    s.uses?.startsWith("actions/setup-node@")
  );
  assert.equal(runtime?.with?.["node-version"], pinned);
  assert.equal(
    workflow.jobs["resolve-target"].outputs?.["node-version"],
    "${{ steps.runtime.outputs.node-version }}"
  );
});

test("hosted suites run in pr gate mode, like every HARD item of the observer", () => {
  // Plan "derived numbers and texts resolved only at release" (2026-11-13): a HARD red answers
  // "did the base break?", never "is a derived value behind?". validate-release-green gives its
  // own HARD gates OMNIROUTE_GATE_MODE=pr (withHardGateMode); these hosted suites feed the same
  // verdict through --suites-from, so they take the same mode. Without it a scheduled run
  // resolves to release mode and the release-only locale-parity tests (key parity with en.json)
  // fail on every key a feature PR adds to en.json: unit-1/unit-4 on 2026-11-16.
  // main-suites feeds main-green the same way.
  for (const name of ["suites", "main-suites"]) {
    const job = workflow.jobs[name];
    assert.equal(job.env?.OMNIROUTE_GATE_MODE, "pr", `${name} runs in pr mode`);
    for (const step of job.steps ?? []) {
      assert.equal(step.env?.OMNIROUTE_GATE_MODE, undefined, `${name}: no per-step override`);
    }
  }
});

test("suites run hosted on the resolved commit and only outside push", () => {
  const suites = workflow.jobs.suites;
  assert.equal(suites["runs-on"], "ubuntu-latest");
  assert.equal(suites.needs, "resolve-target");
  assert.match(suites.if ?? "", /github\.event_name != 'push'/);
  const checkout = suites.steps?.find((s) => s.uses?.startsWith("actions/checkout@"));
  assert.equal(checkout?.with?.ref, "${{ needs.resolve-target.outputs.sha }}");
  const runtime = suites.steps?.find((s) => s.uses?.startsWith("actions/setup-node@"));
  assert.equal(runtime?.with?.["node-version"], "${{ needs.resolve-target.outputs.node-version }}");
  assert.match(workflow.jobs["resolve-target"].if ?? "", /github\.event_name != 'push'/);
  assert.deepEqual(Object.keys(workflow.jobs["resolve-target"].outputs ?? {}).sort(), [
    "node-version",
    "sha",
    "target",
  ]);
});

test("the slot validation waits for the suites, reads their results and still runs on push", () => {
  const job = workflow.jobs["release-green"];
  assert.deepEqual(job.needs, ["resolve-target", "suites"]);
  assert.match(job.if ?? "", /^\$\{\{ !cancelled\(\) && /, "push skips the suites, not this job");
  const steps = job.steps ?? [];
  const download = steps.find((s) => s.uses?.startsWith("actions/download-artifact@"));
  assert.equal(download?.with?.pattern, "release-green-suite-${{ github.run_attempt }}-*");
  assert.equal(download?.with?.path, "suite-results");
  const upload = workflow.jobs.suites.steps?.find((s) =>
    s.uses?.startsWith("actions/upload-artifact@")
  );
  assert.equal(
    upload?.with?.name,
    "release-green-suite-${{ github.run_attempt }}-${{ matrix.name }}"
  );
  const validate = steps.find((s) => s.run?.includes("validate-release-green.mjs"));
  assert.match(validate?.run ?? "", /--suites-workflow-sha "\$GITHUB_WORKFLOW_SHA"/);
  assert.match(validate?.run ?? "", /MODE="--with-build --full-ci --suites-from suite-results"/);
  assert.match(validate?.run ?? "", /MODE="--quick"/, "push keeps the quick profile");
  const checkout = steps.find((s) => s.run?.includes("SWEEP_SHA"));
  assert.equal(checkout?.env?.SWEEP_SHA, "${{ needs.resolve-target.outputs.sha }}");
});

test("main-green consumes hosted suites run on main's resolved commit", () => {
  const job = workflow.jobs["main-green"];
  assert.deepEqual(job.needs, ["resolve-target", "resolve-main", "main-suites"]);
  assert.match(job.if ?? "", /^\$\{\{ !cancelled\(\) && /);
  const validate = (job.steps ?? []).find((s) => s.run?.includes("validate-release-green.mjs"));
  assert.match(validate?.run ?? "", /MODE="--with-build --full-ci --suites-from suite-results"/);
  assert.match(validate?.run ?? "", /MODE="--quick"/);
  assert.match(validate?.run ?? "", /--suites-workflow-sha "\$GITHUB_WORKFLOW_SHA"/);
  const download = (job.steps ?? []).find((s) => s.uses?.startsWith("actions/download-artifact@"));
  assert.equal(download?.with?.pattern, "main-green-suite-${{ github.run_attempt }}-*");

  const suites = workflow.jobs["main-suites"];
  assert.equal(suites["runs-on"], "ubuntu-latest");
  // main-green validates with main's own ci.yml, so the matrix is read from main's ci.yml at
  // the resolved commit, never copied from the branch the workflow runs from.
  assert.equal(
    suites.strategy?.matrix?.include as unknown,
    "${{ fromJSON(needs.resolve-main.outputs.suites) }}"
  );
  const resolve = workflow.jobs["resolve-main"];
  assert.equal(resolve.outputs?.suites, "${{ steps.suites.outputs.suites }}");
  const reader = resolve.steps?.find((s) => s.run?.includes("release-green-suite-matrix.mjs"));
  assert.equal(reader?.env?.MAIN_SHA, "${{ steps.resolve.outputs.sha }}");
  assert.match(
    reader?.run ?? "",
    /contents\/\.github\/workflows\/ci\.yml\?ref=\$MAIN_SHA" > "\$RUNNER_TEMP\/main-ci\.yml"/
  );
  assert.match(
    reader?.run ?? "",
    /release-green-suite-matrix\.mjs < "\$RUNNER_TEMP\/main-ci\.yml"\)/
  );
  const own = resolve.steps?.find((s) => s.uses?.startsWith("actions/checkout@"));
  assert.equal(own?.with?.ref, "${{ github.workflow_sha }}", "the reader is this workflow's");
  const checkout = suites.steps?.find((s) => s.uses?.startsWith("actions/checkout@"));
  assert.equal(checkout?.with?.ref, "${{ needs.resolve-main.outputs.sha }}");
  const runtime = suites.steps?.find((s) => s.uses?.startsWith("actions/setup-node@"));
  assert.equal(runtime?.with?.["node-version"], "${{ needs.resolve-target.outputs.node-version }}");
  const mainRuntime = (job.steps ?? []).find((s) => s.uses?.startsWith("actions/setup-node@"));
  assert.equal(
    mainRuntime?.with?.["node-version"],
    "${{ needs.resolve-target.outputs.node-version || '24' }}"
  );
});

test("main-green stays on main when resolve-main produced no commit", () => {
  const steps = workflow.jobs["main-green"].steps ?? [];
  const checkout = steps.find((s) => s.uses?.startsWith("actions/checkout@"));
  // An empty ref makes actions/checkout use the workflow's own ref, i.e. the release tip.
  assert.equal(
    checkout?.with?.ref,
    "${{ github.event_name == 'push' && github.sha || needs.resolve-main.outputs.sha || 'main' }}"
  );
});

test("a suite job reports its name, exit code and first failure line", () => {
  assert.deepEqual(suiteResult("unit-3", "0", "ℹ pass 10"), {
    name: "unit-3",
    code: 0,
    detail: "pass",
  });
  assert.deepEqual(suiteResult("integration-2", "1", "✔ ok (1ms)\n✖ broken (2ms)\n"), {
    name: "integration-2",
    code: 1,
    detail: "✖ broken (2ms)",
  });
  assert.throws(() => suiteResult("unit-x; rm -rf /", "0", ""), /unknown suite name/);
  assert.throws(() => suiteResult("vitest", "abc", ""), /invalid exit code/);
});

test("the hosted suite matrix follows the shard counts of the ci.yml it reads", () => {
  // This branch's ci.yml gives exactly the release sweep's matrix.
  assert.deepEqual(suiteMatrix(ci), workflow.jobs.suites.strategy?.matrix?.include);
  // A ci.yml with eight unit shards (main's before the 16-shard switch) gives unit-1..8 with
  // "k/8": the shard each main receipt must carry for main-green to accept it.
  const unit = shardCountFromCi(ci, "test-unit");
  const eight = ci
    .replace(
      /shard: \[1(, \d+)+\]\n    env:\n      JWT_SECRET/,
      "shard: [1, 2, 3, 4, 5, 6, 7, 8]\n    env:\n      JWT_SECRET"
    )
    .split("TEST_SHARD: ${{ matrix.shard }}/" + unit)
    .join("TEST_SHARD: ${{ matrix.shard }}/8");
  assert.equal(shardCountFromCi(eight, "test-unit"), 8);
  const units = suiteMatrix(eight).filter((entry) => entry.script === "test:unit:ci:shard");
  assert.deepEqual(
    units.map((entry) => entry.shard),
    ["1/8", "2/8", "3/8", "4/8", "5/8", "6/8", "7/8", "8/8"]
  );
  assert.equal(suiteMatrix(eight).at(-1)?.name, "vitest");
  // Unreadable shard counts give no matrix: resolve-main fails and main-green reports it.
  assert.equal(suiteMatrix("jobs: {}"), null);
  assert.equal(suiteMatrix("{"), null);
});

test("the matrix script takes ci.yml on stdin and opens no path it is given", () => {
  const src = read("scripts/ci/release-green-suite-matrix.mjs");
  assert.match(src, /readFileSync\(0, "utf8"\)/);
  assert.doesNotMatch(src, /process\.argv\[2\]/);
});

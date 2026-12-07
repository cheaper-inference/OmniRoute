// omni-queue candidate verdict (scripts/merge-queue/checks.mjs) for the jobs the Gate's admission
// policy marks advisory. GitHub reports a job that failed under `continue-on-error: true` as a
// check run in `failure` while its workflow run, and the gate that needs it, pass: such a failure
// must not make a candidate red, and it stays reported (advisoryFailures).
import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import { evaluateChecks } from "../../../scripts/merge-queue/checks.mjs";

const config = loadConfig();
const [GATE_CI, GATE_QUALITY, INTEGRITY] = config.requiredChecks;
/**
 * The advisory jobs of config/quality/admission-policy.json, as their workflows name them: those of
 * the ci profile but for PROTOCOLS (advisory for the gate and still deciding in the queue, the
 * exception of advisory-contract.test.mjs), then the quality profile's TIA shadow job (C4).
 */
const ADVISORY_JOBS = [
  "Docs Lint (prose — advisory)",
  "i18n Validation (all languages)",
  "SonarQube",
  "PR Coverage Comment",
  "Impacted unit tests (TIA shadow)",
];
const PROTOCOLS = "Protocol Clients E2E (live server, advisory)";
const STARTED = "2026-11-13T10:00:00.000Z";
const NOW = "2026-11-13T11:00:00.000Z";

let nextId = 1;
function run(name, conclusion = "success") {
  const id = nextId++;
  return {
    id,
    name,
    status: conclusion === null ? "in_progress" : "completed",
    conclusion,
    startedAt: STARTED,
    completedAt: conclusion === null ? null : NOW,
    htmlUrl: `https://github.com/o/r/actions/runs/1/job/${id}`,
    appSlug: "github-actions",
    output: { title: null, summary: null, text: null },
  };
}
const required = (ci = "success") => [run(GATE_CI, ci), run(GATE_QUALITY), run(INTEGRITY)];
const evaluate = (checkRuns) => evaluateChecks({ checkRuns, config, startedAt: STARTED, now: NOW });

test("the shipped advisory checks are the advisory jobs of the gate", () => {
  assert.deepEqual(config.advisoryChecks, ADVISORY_JOBS);
});

for (const name of ADVISORY_JOBS) {
  for (const conclusion of ["failure", "cancelled", "timed_out"]) {
    test(`${name} in ${conclusion} with every required check green → green, reported`, () => {
      const failed = run(name, conclusion);
      const result = evaluate([...required(), run("Lint"), failed]);
      assert.equal(result.verdict, "green");
      assert.deepEqual(result.advisoryFailures, [failed]);
      assert.deepEqual(result.failures, []);
      assert.deepEqual(result.pending, []);
    });
  }

  test(`${name} failing next to a red required check → red, and only the required one is a failure`, () => {
    const failed = run(name, "failure");
    const checks = required("failure");
    const result = evaluate([...checks, failed]);
    assert.equal(result.verdict, "red");
    assert.deepEqual(result.failures, [checks[0]]);
    assert.deepEqual(result.advisoryFailures, [failed]);
  });

  test(`${name} failing next to another job's failure → red`, () => {
    const unit = run("Unit Tests (3/8)", "failure");
    const result = evaluate([...required(), run(name, "failure"), unit]);
    assert.equal(result.verdict, "red");
    assert.deepEqual(result.failures, [unit]);
  });

  test(`${name} still running holds the verdict, as any pending check`, () => {
    const result = evaluate([...required(), run(name, null)]);
    assert.equal(result.verdict, "pending");
    assert.deepEqual(result.pending, [name]);
  });

  test(`${name} failing while a required check runs → pending, never red`, () => {
    const result = evaluate([
      run(GATE_CI, null),
      run(GATE_QUALITY),
      run(INTEGRITY),
      run(name, "failure"),
    ]);
    assert.equal(result.verdict, "pending");
    assert.deepEqual(result.failures, []);
  });
}

test("Protocol Clients E2E is no advisory check of the queue: its failure is red with every required check green", () => {
  assert.equal(config.advisoryChecks.includes(PROTOCOLS), false);
  for (const conclusion of ["failure", "cancelled", "timed_out"]) {
    const failed = run(PROTOCOLS, conclusion);
    const result = evaluate([...required(), failed]);
    assert.equal(result.verdict, "red", conclusion);
    assert.deepEqual(result.failures, [failed], conclusion);
    assert.deepEqual(result.advisoryFailures, [], conclusion);
  }
});

test("a job the gate requires is no advisory check: its failure is red", () => {
  for (const name of ["Lint", "Build", "i18n UI Coverage", "Docs Sync (Strict)"]) {
    const failed = run(name, "failure");
    const result = evaluate([...required(), failed]);
    assert.equal(result.verdict, "red", name);
    assert.deepEqual(result.failures, [failed], name);
  }
});

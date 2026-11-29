// omni-queue advisory checks and the Gate's admission policy name the same jobs.
//
// A candidate is CI'd by the workflows that run on a push to omni-queue/**, and each one ends in
// an aggregate gate (scripts/quality/admission-verdict.mjs) that ignores the result of the jobs
// config/quality/admission-policy.json marks "advisory". GitHub reports a job that failed under
// `continue-on-error: true` as a check run in `failure` although its workflow run passes, and
// the queue's verdict reads check runs: a job the gate ignores must be in config.advisoryChecks,
// or a pull request the gate accepted turns its batch red and is blamed for it. The other way
// round, a name in advisoryChecks that the gate does not ignore would hide a failure nothing
// else catches, and a name of no job is a dead entry. The two lists cannot drift apart silently:
// this file fails first.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { load } from "js-yaml";
import { validateConfig } from "../../../scripts/merge-queue/config.mjs";

const ROOT = new URL("../../../", import.meta.url);
const WORKFLOW_DIR = new URL(".github/workflows/", ROOT);
const readJson = (rel) => JSON.parse(readFileSync(new URL(rel, ROOT), "utf8"));
const CANDIDATE_GLOB = "omni-queue/**";
const VERDICT_SCRIPT = "scripts/quality/admission-verdict.mjs";
const isRecord = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

/** True when a push to a candidate ref (omni-queue/**) starts `workflow`. */
function runsOnCandidate(workflow) {
  const on = workflow.on ?? workflow[true];
  if (on === "push" || (Array.isArray(on) && on.includes("push"))) return true;
  if (!isRecord(on) || !Object.hasOwn(on, "push")) return false;
  const push = on.push;
  if (!isRecord(push)) return true; // `push:` without a filter: every branch
  if (Array.isArray(push.branches)) return push.branches.includes(CANDIDATE_GLOB);
  return !Object.hasOwn(push, "tags") && !Object.hasOwn(push, "branches-ignore");
}

/** True when a step of `workflow` runs the admission verdict of policy profile `profile`. */
function evaluatesProfile(workflow, profile) {
  return Object.values(workflow.jobs ?? {}).some((job) =>
    (job.steps ?? []).some((step) => {
      const words = String(step.run ?? "").split(/\s+/);
      const at = words.findIndex((word) => word.endsWith(VERDICT_SCRIPT));
      return at !== -1 && words[at + 1] === profile;
    })
  );
}

/**
 * Where config.advisoryChecks and the admission policy disagree:
 *  - `expected`: the check run names of the jobs the policy marks advisory, in the workflows
 *    that run on a candidate;
 *  - `missing`: those advisoryChecks does not name;
 *  - `unknown`: the names of advisoryChecks that are no such job;
 *  - `problems`: what stops the comparison (a profile no candidate workflow evaluates, or more
 *    than one; an advisory job the workflow does not have; a job whose check run is not named
 *    as its `name:` is written, which advisoryChecks could not match).
 * @param {{policy: object, workflows: Object<string, object>, advisoryChecks: string[]}} input
 */
function advisoryContract({ policy, workflows, advisoryChecks }) {
  const expected = [];
  const problems = [];
  for (const [profileName, profile] of Object.entries(policy.profiles)) {
    const owners = Object.entries(workflows).filter(([, wf]) => evaluatesProfile(wf, profileName));
    if (owners.length !== 1) {
      problems.push(`profile ${profileName}: evaluated by ${owners.length} candidate workflows`);
      continue;
    }
    const [file, workflow] = owners[0];
    for (const [id, rule] of Object.entries(profile.jobs)) {
      if (rule.disposition !== "advisory") continue;
      const job = workflow.jobs[id];
      if (!job) {
        problems.push(`${file}: no job ${id}`);
        continue;
      }
      const name = String(job.name ?? id);
      if (name.includes("${{") || job.strategy?.matrix)
        problems.push(`${file} job ${id}: its check run is not named as written`);
      expected.push(name);
    }
  }
  return {
    expected,
    problems,
    missing: expected.filter((name) => !advisoryChecks.includes(name)),
    unknown: advisoryChecks.filter((name) => !expected.includes(name)),
  };
}

const policy = readJson("config/quality/admission-policy.json");
const config = readJson("config/merge-queue/config.json");
const workflows = Object.fromEntries(
  readdirSync(WORKFLOW_DIR)
    .filter((file) => file.endsWith(".yml") || file.endsWith(".yaml"))
    .map((file) => [file, load(readFileSync(new URL(file, WORKFLOW_DIR), "utf8"))])
    .filter(([, workflow]) => runsOnCandidate(workflow))
);
const shipped = () =>
  advisoryContract({ policy, workflows, advisoryChecks: config.advisoryChecks });
const clone = (value) => structuredClone(value);
/** The list that agrees with the policy, whatever the shipped config says (the mutation tests). */
const agreed = () => advisoryContract({ policy, workflows, advisoryChecks: [] }).expected;

test("the candidate workflows are the ones whose gates the queue requires", () => {
  assert.deepEqual(new Set(Object.keys(workflows)), new Set(["ci.yml", "quality.yml"]));
  assert.deepEqual(shipped().problems, []);
});

test("every job the admission policy marks advisory, in a workflow that runs on a candidate, is an advisory check of the queue", () => {
  const { expected, missing } = shipped();
  assert.ok(expected.length > 0, "the policy marks advisory jobs");
  assert.deepEqual(missing, [], "advisory jobs of the gate missing from config.advisoryChecks");
});

test("every advisory check of the queue is a job the admission policy marks advisory", () => {
  assert.deepEqual(
    shipped().unknown,
    [],
    "config.advisoryChecks names that are no advisory job of a candidate workflow's gate"
  );
});

test("no advisory check is a check the queue requires, aggregates or classifies without a re-run", () => {
  assert.deepEqual(validateConfig(config).errors, []);
  const decides = [
    ...config.requiredChecks,
    ...config.aggregateChecks,
    ...config.deterministicChecks,
  ];
  assert.deepEqual(
    config.advisoryChecks.filter((name) => decides.includes(name)),
    []
  );
});

// The comparison itself, on mutated copies: each way the two lists can drift apart is caught.

test("contract: an advisory job of the gate left out of advisoryChecks is missing", () => {
  const [dropped, ...rest] = agreed();
  const result = advisoryContract({ policy, workflows, advisoryChecks: rest });
  assert.deepEqual(result.missing, [dropped]);
  assert.deepEqual(result.unknown, []);
});

test("contract: a job the policy turns advisory must be added to advisoryChecks", () => {
  const mutated = clone(policy);
  mutated.profiles.ci.jobs.lint = { ...mutated.profiles.ci.jobs.lint, disposition: "advisory" };
  mutated.profiles.ci.jobs.lint.reason = "test";
  const result = advisoryContract({
    policy: mutated,
    workflows,
    advisoryChecks: agreed(),
  });
  assert.deepEqual(result.missing, ["Lint"]);
});

test("contract: a job the gate requires is no advisory check", () => {
  const result = advisoryContract({
    policy,
    workflows,
    advisoryChecks: [...agreed(), "Lint"],
  });
  assert.deepEqual(result.unknown, ["Lint"]);
});

test("contract: a job the policy turns required must leave advisoryChecks", () => {
  const mutated = clone(policy);
  mutated.profiles.ci.jobs["docs-lint"].disposition = "required";
  const result = advisoryContract({
    policy: mutated,
    workflows,
    advisoryChecks: agreed(),
  });
  assert.deepEqual(result.unknown, [workflows["ci.yml"].jobs["docs-lint"].name]);
});

test("contract: a name of no job is a dead entry", () => {
  const result = advisoryContract({
    policy,
    workflows,
    advisoryChecks: [...agreed(), "Build (advisory)"],
  });
  assert.deepEqual(result.unknown, ["Build (advisory)"]);
});

test("contract: an advisory job renamed in the workflow no longer matches its entry", () => {
  const renamed = clone(workflows);
  renamed["ci.yml"].jobs["docs-lint"].name = "Docs Lint";
  const result = advisoryContract({
    policy,
    workflows: renamed,
    advisoryChecks: agreed(),
  });
  assert.deepEqual(result.missing, ["Docs Lint"]);
  assert.deepEqual(result.unknown, [workflows["ci.yml"].jobs["docs-lint"].name]);
});

test("contract: what stops the comparison is a problem, never a silent pass", () => {
  const noGate = clone(workflows);
  delete noGate["quality.yml"];
  assert.deepEqual(
    advisoryContract({ policy, workflows: noGate, advisoryChecks: agreed() }).problems,
    ["profile quality: evaluated by 0 candidate workflows"]
  );
  const noJob = clone(workflows);
  delete noJob["ci.yml"].jobs.i18n;
  assert.deepEqual(
    advisoryContract({ policy, workflows: noJob, advisoryChecks: agreed() }).problems,
    ["ci.yml: no job i18n"]
  );
  const matrix = clone(workflows);
  matrix["ci.yml"].jobs.i18n.strategy = { matrix: { shard: [1, 2] } };
  assert.deepEqual(
    advisoryContract({ policy, workflows: matrix, advisoryChecks: agreed() }).problems,
    ["ci.yml job i18n: its check run is not named as written"]
  );
});

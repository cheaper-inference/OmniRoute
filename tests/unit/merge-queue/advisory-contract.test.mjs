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
// this file fails first. The one difference between them is written down here, by name
// (KEPT_DECIDING), and a name in the list must be the name of exactly one job: a second job of
// that name, outside the gates, would have its failure ignored too.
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

/**
 * Jobs the admission policy marks advisory whose failure still makes a candidate red in the
 * queue, by policy profile: the exceptions to "every advisory job of the gate is an advisory
 * check of the queue". An entry needs its reason here, and the day it stops applying it must go:
 * an exception that names no job of the policy, a job the policy does not mark advisory, or a
 * job whose name is in config.advisoryChecks fails this file.
 */
const KEPT_DECIDING = Object.freeze({
  ci: Object.freeze([
    // "Protocol Clients E2E (live server, advisory)". Ordinary pull requests skip this job (the
    // full-matrix lane runs on push, dispatch, merge_group and queue candidates only), so the
    // queue's verdict on the candidate is today the only place where its failure stops a merge.
    // ci.yml keeps it advisory "until #10049 is resolved" and says to flip it to blocking then;
    // #10049 was closed on 2026-08-13. Taking it out of the verdict would loosen a guard, and
    // whether the gate starts requiring it or the queue starts ignoring it is the owner's
    // decision: until then it is left out of config.advisoryChecks on purpose.
    "test-protocols-e2e",
  ]),
});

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
 *    that run on a candidate, without the `keptDeciding` exceptions;
 *  - `kept`: the check run names of those exceptions;
 *  - `missing`: the expected names advisoryChecks does not have;
 *  - `unknown`: the names of advisoryChecks that are not expected (an exception included);
 *  - `shared`: the names of advisoryChecks that more than one job of the candidate workflows
 *    has, each with those jobs (the verdict matches a check run by name alone);
 *  - `problems`: what stops the comparison (a profile no candidate workflow evaluates, or more
 *    than one; an advisory job the workflow does not have; a job whose check run is not named
 *    as its `name:` is written, which advisoryChecks could not match) and every exception that
 *    no longer holds (no such profile or job in the policy, a job that is not advisory there, a
 *    job whose name is in advisoryChecks).
 * @param {{policy: object, workflows: Object<string, object>, advisoryChecks: string[],
 *          keptDeciding?: Object<string, string[]>}} input
 */
function advisoryContract({ policy, workflows, advisoryChecks, keptDeciding = KEPT_DECIDING }) {
  const expected = [];
  const kept = [];
  const problems = [];
  for (const [profileName, ids] of Object.entries(keptDeciding)) {
    const jobs = policy.profiles[profileName]?.jobs;
    if (!jobs) problems.push(`exception ${profileName}: no such profile in the policy`);
    for (const id of jobs ? ids : []) {
      if (!jobs[id]) problems.push(`exception ${profileName}.${id}: no such job in the policy`);
      else if (jobs[id].disposition !== "advisory")
        problems.push(`exception ${profileName}.${id}: not advisory in the policy`);
    }
  }
  for (const [profileName, profile] of Object.entries(policy.profiles)) {
    const exceptions = keptDeciding[profileName] ?? [];
    const owners = Object.entries(workflows).filter(([, wf]) => evaluatesProfile(wf, profileName));
    if (owners.length !== 1) {
      problems.push(`profile ${profileName}: evaluated by ${owners.length} candidate workflows`);
      continue;
    }
    const [file, workflow] = owners[0];
    // An independent advisory (#21061: SonarQube) is outside the gate's needs, so it is no entry
    // of `jobs`, but its check run still lands on the commit: it is an advisory job of the policy
    // all the same. Absent today, so this changes nothing until #21061 lands.
    const independent = Object.keys(profile.independentAdvisories ?? {}).map((id) => [
      id,
      { disposition: "advisory" },
    ]);
    for (const [id, rule] of [...Object.entries(profile.jobs), ...independent]) {
      if (rule.disposition !== "advisory") continue;
      const job = workflow.jobs[id];
      if (!job) {
        problems.push(`${file}: no job ${id}`);
        continue;
      }
      const name = String(job.name ?? id);
      if (name.includes("${{") || job.strategy?.matrix)
        problems.push(`${file} job ${id}: its check run is not named as written`);
      if (!exceptions.includes(id)) {
        expected.push(name);
        continue;
      }
      kept.push(name);
      if (advisoryChecks.includes(name))
        problems.push(`exception ${profileName}.${id}: ${name} is in advisoryChecks`);
    }
  }
  const jobs = Object.entries(workflows).flatMap(([file, workflow]) =>
    Object.entries(workflow.jobs ?? {}).map(([id, job]) => ({
      where: `${file} ${id}`,
      name: String(job.name ?? id),
    }))
  );
  const shared = [];
  for (const name of advisoryChecks) {
    const owners = jobs.filter((job) => job.name === name).map((job) => job.where);
    if (owners.length > 1) shared.push(`${name}: ${owners.join(", ")}`);
  }
  return {
    expected,
    kept,
    problems,
    missing: expected.filter((name) => !advisoryChecks.includes(name)),
    unknown: advisoryChecks.filter((name) => !expected.includes(name)),
    shared,
  };
}

const policy = readJson("config/quality/admission-policy.json");
const config = readJson("config/merge-queue/config.json");
const independentPushChecks = new Set(["gitleaks.yml"]);
const workflows = Object.fromEntries(
  readdirSync(WORKFLOW_DIR)
    .filter((file) => file.endsWith(".yml") || file.endsWith(".yaml"))
    .map((file) => [file, load(readFileSync(new URL(file, WORKFLOW_DIR), "utf8"))])
    .filter(([file, workflow]) => runsOnCandidate(workflow) && !independentPushChecks.has(file))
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

test("every job the admission policy marks advisory, in a workflow that runs on a candidate, is an advisory check of the queue, but for the named exceptions", () => {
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

test("every advisory check of the queue is the name of exactly one job of the candidate workflows", () => {
  assert.deepEqual(
    shipped().shared,
    [],
    "config.advisoryChecks names that a second job has: its failure would be ignored too"
  );
});

test("the named exceptions hold: advisory for the gate, still deciding in the queue", () => {
  const { kept, problems } = shipped();
  assert.deepEqual(problems, []);
  assert.deepEqual(kept, ["Protocol Clients E2E (live server, advisory)"]);
  assert.deepEqual(
    kept.filter((name) => config.advisoryChecks.includes(name)),
    []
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

test("contract: a second job with the name of an advisory check is caught, inside or outside the gates", () => {
  const renamed = clone(workflows);
  renamed["ci.yml"].jobs["ci-summary"].name = "SonarQube";
  const result = advisoryContract({ policy, workflows: renamed, advisoryChecks: agreed() });
  assert.deepEqual(result.shared, ["SonarQube: ci.yml sonarqube, ci.yml ci-summary"]);
  // the comparison with the policy alone does not see it: the policy's job is still there
  assert.deepEqual([result.missing, result.unknown, result.problems], [[], [], []]);
  const other = clone(workflows);
  other["quality.yml"].jobs["docs-gates"].name = "PR Coverage Comment";
  assert.deepEqual(
    advisoryContract({ policy, workflows: other, advisoryChecks: agreed() }).shared,
    ["PR Coverage Comment: ci.yml coverage-pr-comment, quality.yml docs-gates"]
  );
});

test("contract: an exception whose job is listed after all is a dead exception", () => {
  const [name] = shipped().kept;
  const result = advisoryContract({ policy, workflows, advisoryChecks: [...agreed(), name] });
  assert.deepEqual(result.problems, [
    `exception ci.test-protocols-e2e: ${name} is in advisoryChecks`,
  ]);
  assert.deepEqual(result.unknown, [name]);
});

test("contract: an exception must name an advisory job of the policy", () => {
  const run = (keptDeciding, mutated = policy) =>
    advisoryContract({ policy: mutated, workflows, advisoryChecks: agreed(), keptDeciding })
      .problems;
  assert.deepEqual(run({ ci: ["no-such-job"] }), [
    "exception ci.no-such-job: no such job in the policy",
  ]);
  assert.deepEqual(run({ ci: ["lint"] }), ["exception ci.lint: not advisory in the policy"]);
  assert.deepEqual(run({ nightly: ["lint"] }), [
    "exception nightly: no such profile in the policy",
  ]);
  // the day the policy requires the excepted job, the exception must go
  const required = clone(policy);
  required.profiles.ci.jobs["test-protocols-e2e"].disposition = "required";
  assert.deepEqual(run(KEPT_DECIDING, required), [
    "exception ci.test-protocols-e2e: not advisory in the policy",
  ]);
});

test("contract: without the exception its job is expected in advisoryChecks", () => {
  const result = advisoryContract({
    policy,
    workflows,
    advisoryChecks: config.advisoryChecks,
    keptDeciding: {},
  });
  assert.deepEqual(result.missing, ["Protocol Clients E2E (live server, advisory)"]);
});

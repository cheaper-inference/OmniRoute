import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { load as loadYaml } from "js-yaml";
import { evaluateAdmission } from "../../scripts/quality/admission-verdict.mjs";

const policy = JSON.parse(
  readFileSync(new URL("../../config/quality/admission-policy.json", import.meta.url))
);
const context = {
  event: "pull_request",
  sha: "a".repeat(40),
  runId: "123",
  runAttempt: "1",
  draft: false,
};
const queueContext = {
  ...context,
  draft: true,
  headRef: "mergify/merge-queue/5cff6771d5",
  author: { id: 37929162, login: "mergify[bot]", type: "Bot" },
  repositoryId: 1157102282,
  headRepositoryId: 1157102282,
  baseRepositoryId: 1157102282,
};
// e2eSurface (2026-11-29) defaults to a diff off the browser E2E surface, as every fixture
// below was written; the tests of the e2e-surface condition set it themselves.
function needsFor(
  profile,
  outputs = { code: "true", docs: "true", i18n: "true", workflow: "true", testsOnly: "false" }
) {
  return Object.fromEntries(
    Object.keys(policy.profiles[profile].jobs).map((id) => [
      id,
      {
        result: "success",
        ...(id === "changes" ? { outputs: { e2eSurface: "false", ...outputs } } : {}),
      },
    ])
  );
}
const run = (needs, ctx = context, profile = "ci", candidatePolicy = policy) =>
  evaluateAdmission(candidatePolicy, profile, ctx, needs);

test("real CLI binds receipts to checkout SHA/run/attempt and preserves rejection exits", () => {
  const root = mkdtempSync(join(tmpdir(), "omniroute-admission-cli-"));
  const script = fileURLToPath(
    new URL("../../scripts/quality/admission-verdict.mjs", import.meta.url)
  );
  try {
    execFileSync("git", ["init", "--quiet"], { cwd: root });
    execFileSync(
      "git",
      [
        "-c",
        "user.name=Admission Test",
        "-c",
        "user.email=admission@example.invalid",
        "commit",
        "--quiet",
        "--allow-empty",
        "-m",
        "candidate",
      ],
      { cwd: root }
    );
    const sha = execFileSync("git", ["rev-parse", "HEAD"], { cwd: root, encoding: "utf8" }).trim();
    mkdirSync(join(root, "config/quality"), { recursive: true });
    writeFileSync(join(root, "config/quality/admission-policy.json"), JSON.stringify(policy));
    const eventPath = join(root, "event.json");
    writeFileSync(eventPath, JSON.stringify({ pull_request: { draft: false } }));
    const env = {
      ...process.env,
      GITHUB_SHA: sha,
      GITHUB_EVENT_PATH: eventPath,
      GITHUB_EVENT_NAME: "pull_request",
      GITHUB_RUN_ID: "456",
      GITHUB_RUN_ATTEMPT: "2",
      GITHUB_STEP_SUMMARY: join(root, "summary.md"),
      NEEDS_JSON: JSON.stringify(needsFor("ci")),
    };
    const invoke = (patch = {}) =>
      spawnSync(process.execPath, [script, "ci"], {
        cwd: root,
        env: { ...env, ...patch },
        encoding: "utf8",
        timeout: 15_000,
      });
    let result = invoke();
    assert.equal(result.status, 0, result.stderr);
    const receipt = JSON.parse(readFileSync(join(root, ".artifacts/ci-admission.json"), "utf8"));
    assert.equal(receipt.sha, sha);
    assert.equal(receipt.runId, "456");
    assert.equal(receipt.runAttempt, "2");
    assert.equal(invoke({ GITHUB_SHA: "b".repeat(40) }).status, 1);
    assert.equal(invoke({ NEEDS_JSON: "not json" }).status, 1);
    const failed = needsFor("ci");
    failed["test-vitest"].result = "failure";
    result = invoke({ NEEDS_JSON: JSON.stringify(failed) });
    assert.equal(result.status, 1);
    assert.equal(
      JSON.parse(readFileSync(join(root, ".artifacts/ci-admission.json"), "utf8")).verdict,
      "FAIL"
    );
    const queueEvent = {
      repository: { id: queueContext.repositoryId },
      pull_request: {
        draft: true,
        user: queueContext.author,
        head: { ref: queueContext.headRef, repo: { id: queueContext.headRepositoryId } },
        base: { repo: { id: queueContext.baseRepositoryId } },
      },
    };
    writeFileSync(eventPath, JSON.stringify(queueEvent));
    assert.equal(invoke().status, 0, "a complete official queue candidate must pass the CLI");
    assert.equal(invoke({ NEEDS_JSON: JSON.stringify(failed) }).status, 1);
    queueEvent.pull_request.user = { id: 1, login: "contributor", type: "User" };
    writeFileSync(eventPath, JSON.stringify(queueEvent));
    assert.equal(invoke().status, 1, "a forged branch prefix must not grant draft admission");
    writeFileSync(eventPath, JSON.stringify({ merge_group: { head_sha: "c".repeat(40) } }));
    assert.equal(invoke({ GITHUB_EVENT_NAME: "merge_group" }).status, 1);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

for (const profile of ["ci", "quality"]) {
  test(`${profile}: official same-repository Mergify drafts require every applicable result`, () => {
    const needs = needsFor(profile);
    assert.equal(run(needs, queueContext, profile).verdict, "PASS");
    for (const [id, rule] of Object.entries(policy.profiles[profile].jobs)) {
      if (rule.disposition !== "required") continue;
      // The doc-pinned tests apply to a pull request without code, and this one carries code:
      // there a skip passes, and a failure, a cancel or a missing result still fail.
      const applicable = rule.when !== "pr-without-code";
      for (const status of ["failure", "cancelled", "skipped", "pending"]) {
        const changed = structuredClone(needs);
        changed[id].result = status;
        const expected = !applicable && status === "skipped" ? "PASS" : "FAIL";
        assert.equal(run(changed, queueContext, profile).verdict, expected, `${id}: ${status}`);
      }
      const missing = structuredClone(needs);
      delete missing[id];
      assert.equal(run(missing, queueContext, profile).verdict, "FAIL", `${id}: missing`);
    }
  });
  test(`${profile}: ordinary drafts and forged queue identities stay rejected`, () => {
    for (const patch of [
      { headRef: "release/v3.8.52" },
      { headRef: "mergify/merge-queue" },
      { author: { id: 1, login: "mergify[bot]", type: "Bot" } },
      { author: { id: 37929162, login: "contributor", type: "Bot" } },
      { author: { id: 37929162, login: "mergify[bot]", type: "User" } },
      { headRepositoryId: 42 },
      { baseRepositoryId: 42 },
      { repositoryId: undefined },
      { author: undefined },
      { draft: undefined },
    ]) {
      assert.equal(run(needsFor(profile), { ...queueContext, ...patch }, profile).verdict, "FAIL");
    }
  });
}

for (const profile of ["ci", "quality"]) {
  test(`${profile}: complete applicable job results pass`, () => {
    const result = run(needsFor(profile), context, profile);
    assert.equal(result.verdict, "PASS");
    assert.equal(result.sha, context.sha);
    assert.equal(result.runAttempt, "1");
  });
  for (const status of ["failure", "cancelled", "skipped", "pending", "unknown"]) {
    test(`${profile}: an applicable required job cannot pass as ${status}`, () => {
      const needs = needsFor(profile);
      const id = profile === "ci" ? "test-vitest" : "fast-gates";
      needs[id].result = status;
      assert.notEqual(run(needs, context, profile).verdict, "PASS");
    });
  }
  test(`${profile}: missing and unknown jobs fail closed`, () => {
    const needs = needsFor(profile);
    delete needs.changes;
    assert.notEqual(run(needs, context, profile).verdict, "PASS");
    needs.unmapped = { result: "success" };
    assert.notEqual(run(needs, context, profile).verdict, "PASS");
  });
}

test("docs-only can skip code lanes, but not the applicable docs gate", () => {
  const needs = needsFor("ci", {
    code: "false",
    docs: "true",
    i18n: "false",
    workflow: "false",
    testsOnly: "false",
  });
  for (const [id, job] of Object.entries(policy.profiles.ci.jobs)) {
    if (["code", "code-e2e", "code-or-i18n", "i18n"].includes(job.when))
      needs[id].result = "skipped";
  }
  assert.equal(run(needs).verdict, "PASS");
  needs["docs-sync-strict"].result = "skipped";
  assert.notEqual(run(needs).verdict, "PASS");
});

// 2026-11-28: a PR that changes only documents or message catalogs skips the unit, Vitest and
// integration jobs, and tests that read such a file ran only in the omni-queue batch (#21358
// turned batch b58 red). The test-doc-pinned job runs them on the PR; it is required there and
// nowhere else.
test("a PR without code must run the doc-pinned tests; a code PR and a push need not", () => {
  assert.equal(policy.profiles.ci.jobs["test-doc-pinned"].when, "pr-without-code");
  assert.equal(policy.profiles.ci.jobs["test-doc-pinned"].disposition, "required");
  const withoutCode = {
    "docs-only": {
      docs: "true",
      i18n: "false",
      skips: ["code", "code-e2e", "code-or-i18n", "i18n"],
    },
    "catalog-only": {
      docs: "false",
      i18n: "true",
      skips: ["code", "code-e2e", "code-or-docs", "docs"],
    },
    "docs and catalogs": { docs: "true", i18n: "true", skips: ["code", "code-e2e"] },
  };
  for (const [name, { docs, i18n, skips }] of Object.entries(withoutCode)) {
    const candidate = () => {
      const needs = needsFor("ci", {
        code: "false",
        docs,
        i18n,
        workflow: "false",
        testsOnly: "false",
      });
      for (const [id, job] of Object.entries(policy.profiles.ci.jobs)) {
        if (skips.includes(job.when)) needs[id].result = "skipped";
      }
      return needs;
    };
    assert.equal(run(candidate()).verdict, "PASS", name);
    for (const status of ["skipped", "failure", "cancelled", "pending"]) {
      const needs = candidate();
      needs["test-doc-pinned"].result = status;
      const result = run(needs);
      assert.equal(result.verdict, "FAIL", `${name}: ${status}`);
      assert.ok(result.errors.some((error) => error.startsWith("test-doc-pinned: ")));
    }
    const missing = candidate();
    delete missing["test-doc-pinned"];
    assert.equal(run(missing).verdict, "FAIL", `${name}: missing`);
  }

  // With code in the diff the unit, Vitest and integration jobs run every test.
  const codePr = needsFor("ci");
  codePr["test-doc-pinned"].result = "skipped";
  assert.equal(run(codePr).verdict, "PASS");
  codePr["test-doc-pinned"].result = "failure";
  assert.equal(run(codePr).verdict, "FAIL", "a job that ran and failed is never waived");

  for (const event of ["push", "workflow_dispatch", "merge_group"]) {
    const needs = needsFor("ci");
    needs["pr-test-policy"].result = "skipped";
    needs["test-doc-pinned"].result = "skipped";
    assert.equal(run(needs, { ...context, event }).verdict, "PASS", event);
  }
});

test("catalog-only still requires i18n validation", () => {
  const needs = needsFor("ci", {
    code: "false",
    docs: "false",
    i18n: "true",
    workflow: "false",
    testsOnly: "false",
  });
  for (const [id, job] of Object.entries(policy.profiles.ci.jobs)) {
    if (["code", "code-e2e", "code-or-docs", "docs"].includes(job.when))
      needs[id].result = "skipped";
  }
  assert.equal(run(needs).verdict, "PASS");
  needs["i18n-ui-coverage"].result = "failure";
  assert.notEqual(run(needs).verdict, "PASS");
});

test("tests-only skips browser E2E, never Vitest or Node", () => {
  const needs = needsFor("ci");
  needs.changes.outputs.testsOnly = "true";
  needs["test-e2e"].result = "skipped";
  assert.equal(run(needs).verdict, "PASS");
  needs["test-unit"].result = "skipped";
  assert.notEqual(run(needs).verdict, "PASS");
});

for (const event of ["push", "workflow_dispatch", "merge_group"]) {
  test(`${event}: full validation cannot inherit a docs-only shortcut`, () => {
    const needs = needsFor("ci", {
      code: "false",
      docs: "true",
      i18n: "false",
      workflow: "false",
      testsOnly: "true",
    });
    needs["pr-test-policy"].result = "skipped";
    assert.equal(run(needs, { ...context, event }).verdict, "PASS");
    needs["test-vitest"].result = "skipped";
    assert.notEqual(run(needs, { ...context, event }).verdict, "PASS");
  });
}

test("draft, bad identity, unsupported event and malformed classifier do not pass", () => {
  for (const patch of [
    { draft: true },
    { sha: "main" },
    { runId: "" },
    { runAttempt: "0" },
    { event: "pull_request_target" },
  ]) {
    assert.notEqual(run(needsFor("ci"), { ...context, ...patch }).verdict, "PASS");
  }
  for (const outputs of [
    {},
    { code: "maybe" },
    { ...needsFor("ci").changes.outputs, code: "false", workflow: "true" },
  ]) {
    const needs = needsFor("ci", outputs);
    assert.notEqual(run(needs).verdict, "PASS");
  }
});

test("forks and hotfix labels do not waive an applicable required result", () => {
  const needs = needsFor("ci");
  needs["test-coverage"].result = "skipped";
  assert.notEqual(run(needs, { ...context, fork: true, labels: ["hotfix"] }).verdict, "PASS");
});

test("only explicitly advisory jobs can fail without blocking", () => {
  const needs = needsFor("ci");
  needs["test-protocols-e2e"].result = "failure";
  const result = run(needs);
  assert.equal(result.verdict, "PASS");
  assert.ok(
    result.jobs.some(
      (job) =>
        job.id === "test-protocols-e2e" &&
        job.result === "failure" &&
        job.disposition === "advisory"
    )
  );
  needs["test-vitest"].result = "failure";
  assert.notEqual(run(needs).verdict, "PASS");
});

test("invalid or weakened policy shape is rejected", () => {
  const candidatePolicy = structuredClone(policy);
  candidatePolicy.profiles.ci.jobs["test-unit"].when = "sometimes";
  assert.notEqual(run(needsFor("ci"), context, "ci", candidatePolicy).verdict, "PASS");
  assert.notEqual(run(needsFor("ci"), context, "absent").verdict, "PASS");
});

test("CI admission can finish while the SonarQube advisory is running", () => {
  const { jobs } = loadYaml(
    readFileSync(new URL("../../.github/workflows/ci.yml", import.meta.url), "utf8")
  );
  assert.deepEqual(jobs.sonarqube.needs, ["test-coverage", "test-vitest"]);
  const sonarDependents = Object.keys(jobs).filter((id) =>
    [jobs[id].needs].flat().includes("sonarqube")
  );
  assert.deepEqual(sonarDependents, ["ci-summary"]);

  const needs = needsFor("ci");
  const receipt = run(needs);
  assert.equal(receipt.verdict, "PASS");
  assert.equal(
    receipt.jobs.some(({ id }) => id === "sonarqube"),
    false
  );
  assert.equal(run({ ...needs, sonarqube: { result: "success" } }).verdict, "FAIL");
  delete needs["test-coverage"];
  assert.equal(run(needs).verdict, "FAIL");
});

test("CI admission can finish while the PR coverage comment is still posting (C4)", () => {
  const { jobs } = loadYaml(
    readFileSync(new URL("../../.github/workflows/ci.yml", import.meta.url), "utf8")
  );
  assert.ok([jobs["coverage-pr-comment"].needs].flat().includes("test-coverage"));
  const dependents = Object.keys(jobs).filter((id) =>
    [jobs[id].needs].flat().includes("coverage-pr-comment")
  );
  assert.deepEqual(dependents, ["ci-summary"]);
  const needs = needsFor("ci");
  const receipt = run(needs);
  assert.equal(receipt.verdict, "PASS");
  assert.equal(
    receipt.jobs.some(({ id }) => id === "coverage-pr-comment"),
    false
  );
  // Handing the gate its result is an unmapped job, never a silent pass.
  assert.equal(run({ ...needs, "coverage-pr-comment": { result: "success" } }).verdict, "FAIL");
});

// A self-hosted runner must never execute fork code. A runs-on expression satisfies that either by
// admitting a pull request only from this repository, or by keeping every pull_request off the
// self-hosted branch altogether — a pure conjunction (no `||`) that includes the exclusion, so no
// other clause can re-admit the event (ci.yml `Build`, 2026-10-18).
function keepsForkCodeOffSelfHosted(runsOn) {
  if (runsOn.includes("github.event.pull_request.head.repo.full_name == github.repository")) {
    return true;
  }
  const gate = runsOn.split(" && fromJSON(")[0];
  return gate.includes("github.event_name != 'pull_request'") && !gate.includes("||");
}

for (const profile of ["ci", "quality"]) {
  test(`${profile}: workflow jobs and dependencies match the versioned admission policy`, () => {
    const workflow = loadYaml(
      readFileSync(new URL(`../../.github/workflows/${profile}.yml`, import.meta.url), "utf8")
    );
    const verdict = workflow.jobs["admission-verdict"];
    const profilePolicy = policy.profiles[profile];
    const ids = Object.keys(profilePolicy.jobs).sort();
    const independentAdvisories = profilePolicy.independentAdvisories ?? {};
    const independentIds = Object.keys(independentAdvisories);
    assert.deepEqual(
      independentIds,
      profile === "ci" ? ["sonarqube", "coverage-pr-comment"] : ["tia-shadow"]
    );
    for (const id of independentIds) {
      assert.ok(independentAdvisories[id].trim(), `${id}: independent advisory needs a reason`);
      assert.ok(!ids.includes(id), `${id}: independent advisory cannot also be an admission job`);
    }
    assert.deepEqual([...verdict.needs].sort(), ids);
    assert.deepEqual(
      Object.keys(workflow.jobs)
        .filter((id) => !["ci-summary", "admission-verdict"].includes(id))
        .sort(),
      [...ids, ...independentIds].sort()
    );
    // Requested candidates keep the required name; unrequested drafts get no PASS receipt.
    const checkName = policy.profiles[profile].checkName;
    const unrequestedName = `Admission not requested / ${profile === "ci" ? "CI" : "Quality"}`;
    assert.ok(verdict.name.endsWith(`&& '${checkName}' || '${unrequestedName}' }}`), verdict.name);
    // Classification failure still reaches always(); PR title/body edits remain excluded.
    // Gate / CI also stays off an omni-queue preflight ref. The term is true when `changes` gives
    // no output, so a failed classification still reaches the gate.
    const preflight = profile === "ci" ? "needs.changes.outputs.preflight != 'true' && " : "";
    const metadataEdit =
      "!(github.event_name == 'pull_request' && github.event.action == 'edited' && !github.event.changes.base && (github.event.changes.body || github.event.changes.title))";
    assert.ok(
      verdict.if.startsWith(`\${{ always() && ${preflight}${metadataEdit} && `),
      verdict.if
    );
    assert.deepEqual(workflow.on.pull_request.branches, ["main", "release/**"]);
    // Push runs only for main since 2026-10-18: each change already ran the matrix on its
    // PR and Release-Green validates the merged combination on release/** (the per-push
    // runs there were cancelled by the next merge, 24 of 24 in a day, while holding up to
    // 30 hosted slots). See tests/unit/build/push-storm-diet.test.ts.
    // omni-queue/** (2026-11-13): the omni-queue merge-queue candidates run the full profile
    // on push (tests/unit/merge-queue/workflows.test.mjs).
    // quality.yml leaves out the preflight refs (a negative pattern starts no run).
    assert.deepEqual(
      workflow.on.push.branches,
      profile === "ci" ? ["main", "omni-queue/**"] : ["main", "omni-queue/**", "!omni-queue/*/pf*"]
    );
    assert.ok(workflow.on.merge_group.types.includes("checks_requested"));
    for (const [id, job] of Object.entries(workflow.jobs)) {
      assert.ok(!String(job.if).includes("'hotfix'"), "a label cannot waive candidate evidence");
      if (String(job["runs-on"]).includes("self-hosted")) {
        assert.ok(job["runs-on"].includes("github.event_name != 'merge_group'"));
        assert.ok(
          keepsForkCodeOffSelfHosted(job["runs-on"]),
          `${profile}:${id} must never run fork pull-request code on a self-hosted runner`
        );
        // A push-capable self-hosted gate must also exclude omni-queue/** candidates: they are
        // pushes whose tree carries fork code.
        if (!job["runs-on"].includes("github.event_name == 'pull_request' &&")) {
          assert.ok(
            job["runs-on"].includes("!startsWith(github.ref, 'refs/heads/omni-queue/')"),
            `${profile}:${id} must keep omni-queue/** candidates off the self-hosted runner`
          );
        }
      }
    }
    // "lint" carries the no-new-warnings ESLint verdict since C7 (it was quality.yml lint-guard).
    for (const id of ["lint", "merge-integrity"]) {
      if (workflow.jobs[id]) assert.equal(workflow.jobs[id]["continue-on-error"], undefined);
    }
    const evaluator = verdict.steps.find((step) =>
      step.run?.startsWith("node scripts/quality/admission-verdict.mjs")
    );
    assert.equal(evaluator.env.NEEDS_JSON, "${{ toJSON(needs) }}");
    assert.equal(verdict.steps[0].with.ref, "${{ github.sha }}");
    assert.equal(verdict.steps[0].with["persist-credentials"], false);
    assert.equal(verdict.steps.at(-1).with["if-no-files-found"], "error");
  });
}

// Full-matrix lane (2026-10-27): E2E, Electron, package, ecosystem, protocol clients and Bun
// run on push / dispatch / merge_group and on the Mergify queue candidate, not on every push
// to an ordinary PR (the org's Free plan caps hosted runners at 20 jobs). Integration left
// this lane on 2026-11-28: it only ran in the omni-queue batch, so a PR that broke it was
// green on its own and red in the batch (#21405, #21356). Browser E2E left it on 2026-11-29
// for the same reason (#21442, batch b89): its condition is e2e-surface, tested below.
const FULL_LANE = Object.entries(policy.profiles.ci.jobs)
  .filter(([, job]) => job.when.startsWith("full-"))
  .map(([id]) => id);

test("full-matrix lanes cover the heavy jobs and nothing the fast lane needs", () => {
  for (const id of ["electron-package-smoke", "package-artifact", "test-ecosystem"])
    assert.ok(FULL_LANE.includes(id), `${id} belongs to the full-matrix lane`);
  assert.ok(!FULL_LANE.includes("test-e2e"), "test-e2e runs on a PR that touches its surface");
  for (const id of [
    "lint",
    "build",
    "test-unit",
    "test-vitest",
    "test-coverage",
    "test-security",
    "test-integration",
  ])
    assert.ok(!FULL_LANE.includes(id), `${id} must keep running on every code PR`);
});

test("an ordinary code PR cannot skip the integration suite", () => {
  const needs = needsFor("ci");
  for (const id of FULL_LANE) needs[id].result = "skipped";
  needs["test-integration"].result = "skipped";
  assert.notEqual(run(needs).verdict, "PASS");
  assert.equal(
    policy.profiles.ci.jobs["test-integration"].when,
    policy.profiles.ci.jobs["test-unit"].when
  );
});

test("an ordinary code PR may skip the full-matrix lanes; the queue candidate and push may not", () => {
  const needs = needsFor("ci");
  for (const id of FULL_LANE) needs[id].result = "skipped";
  assert.equal(run(needs).verdict, "PASS");
  assert.notEqual(run(needs, queueContext).verdict, "PASS");
  assert.notEqual(run(needs, { ...context, event: "push" }).verdict, "PASS");
  assert.notEqual(run(needs, { ...context, event: "workflow_dispatch" }).verdict, "PASS");
});

test("a full-matrix lane that ran and failed still fails an ordinary PR", () => {
  const needs = needsFor("ci");
  for (const id of FULL_LANE) needs[id].result = "skipped";
  needs["test-ecosystem"].result = "failure";
  assert.notEqual(run(needs).verdict, "PASS");
});

test("tests-only queue candidates still skip browser E2E", () => {
  const needs = needsFor("ci");
  needs.changes.outputs.testsOnly = "true";
  needs["test-e2e"].result = "skipped";
  assert.equal(run(needs, queueContext).verdict, "PASS");
});

test("ci.yml gates every full-matrix job on the queue candidate, not on PR readiness", () => {
  const workflow = loadYaml(
    readFileSync(new URL("../../.github/workflows/ci.yml", import.meta.url), "utf8")
  );
  for (const id of FULL_LANE) {
    const cond = String(workflow.jobs[id].if ?? "");
    assert.ok(
      cond.includes("github.event_name != 'pull_request'") &&
        cond.includes("needs.changes.outputs.queueCandidate == 'true'"),
      `${id}: if must admit non-PR events and the queue candidate only`
    );
    assert.ok(!cond.includes("draft == false"), `${id}: a ready PR alone must not start it`);
    const needs = [workflow.jobs[id].needs].flat();
    assert.ok(needs.includes("changes"), `${id} must depend on changes to read queueCandidate`);
  }
});

// 2026-11-29: browser E2E ran only on the full matrix, so the first run of a spec against a
// PR's change was the omni-queue batch. #21442 changed the create-key modal, was green on its
// own (E2E skipped by design) and failed tests/e2e/api-keys-flow.spec.ts in batch b89, which
// cost a bisection. A PR whose diff touches the E2E surface (the classifier's e2eSurface: the
// interface, an entry every page goes through or the suite's own files) now owes the matrix
// itself.
const E2E_SKIPPED_OR_WORSE = ["skipped", "failure", "cancelled", "pending"];
const prOutputs = (patch = {}) => ({
  code: "true",
  docs: "false",
  i18n: "false",
  workflow: "false",
  testsOnly: "false",
  e2eSurface: "false",
  ...patch,
});
function prNeeds(patch) {
  const needs = needsFor("ci", prOutputs(patch));
  for (const id of FULL_LANE) needs[id].result = "skipped";
  for (const id of ["docs-lint", "i18n", "test-doc-pinned"]) needs[id].result = "skipped";
  return needs;
}

test("a PR on the E2E surface must run browser E2E; skipped is not a pass", () => {
  assert.equal(policy.profiles.ci.jobs["test-e2e"].when, "e2e-surface");
  assert.equal(policy.profiles.ci.jobs["test-e2e"].disposition, "required");
  assert.equal(run(prNeeds({ e2eSurface: "true" })).verdict, "PASS");
  for (const status of E2E_SKIPPED_OR_WORSE) {
    const needs = prNeeds({ e2eSurface: "true" });
    needs["test-e2e"].result = status;
    const result = run(needs);
    assert.equal(result.verdict, "FAIL", status);
    assert.ok(result.errors.includes(`test-e2e: required result is ${status}`), status);
  }
  const missing = prNeeds({ e2eSurface: "true" });
  delete missing["test-e2e"];
  assert.equal(run(missing).verdict, "FAIL", "missing");
  const applicable = (needs) => run(needs).jobs.find((job) => job.id === "test-e2e").applicable;
  assert.equal(applicable(prNeeds({ e2eSurface: "true" })), true);
  assert.equal(applicable(prNeeds()), false);
});

test("a PR off the E2E surface may skip browser E2E, and a run that failed still fails", () => {
  const offSurface = {
    "backend only": {},
    "unit tests only": { testsOnly: "true" },
    "code and documents": { docs: "true" },
  };
  for (const [name, patch] of Object.entries(offSurface)) {
    const needs = prNeeds(patch);
    if (patch.docs === "true") needs["docs-lint"].result = "success";
    needs["test-e2e"].result = "skipped";
    assert.equal(run(needs).verdict, "PASS", name);
    for (const status of ["failure", "cancelled"]) {
      needs["test-e2e"].result = status;
      assert.equal(run(needs).verdict, "FAIL", `${name}: ${status}`);
    }
  }
});

test("the full matrix owes browser E2E whatever the surface flag says", () => {
  for (const e2eSurface of ["true", "false"]) {
    const needs = needsFor("ci", prOutputs({ e2eSurface }));
    for (const id of ["docs-lint", "i18n", "test-doc-pinned"]) needs[id].result = "skipped";
    assert.equal(run(needs, queueContext).verdict, "PASS", `queue, e2eSurface ${e2eSurface}`);
    needs["test-e2e"].result = "skipped";
    assert.equal(run(needs, queueContext).verdict, "FAIL", `queue, e2eSurface ${e2eSurface}`);
  }
  // A tests-only queue candidate skips it, as before the surface flag existed.
  const testsOnly = needsFor("ci", prOutputs({ testsOnly: "true" }));
  for (const id of ["docs-lint", "i18n", "test-doc-pinned"]) testsOnly[id].result = "skipped";
  testsOnly["test-e2e"].result = "skipped";
  assert.equal(run(testsOnly, queueContext).verdict, "PASS");
  // Push, dispatch and merge group never read the classifier: the whole tree is the surface.
  for (const event of ["push", "workflow_dispatch", "merge_group"]) {
    const needs = needsFor("ci", prOutputs({ testsOnly: "true" }));
    for (const id of ["pr-test-policy", "test-doc-pinned"]) needs[id].result = "skipped";
    assert.equal(run(needs, { ...context, event }).verdict, "PASS", event);
    needs["test-e2e"].result = "skipped";
    const result = run(needs, { ...context, event });
    assert.equal(result.verdict, "FAIL", event);
    assert.ok(result.errors.includes("test-e2e: required result is skipped"), event);
  }
});

// ci.yml's changes job exposes e2eSurface; quality.yml's does not, and no condition of the
// quality profile reads it. A profile that uses the condition without the flag fails closed.
test("only a profile with the e2e-surface condition needs the E2E-surface flag", () => {
  for (const value of [undefined, "", "maybe", true]) {
    const needs = prNeeds({ e2eSurface: "true" });
    if (value === undefined) delete needs.changes.outputs.e2eSurface;
    else needs.changes.outputs.e2eSurface = value;
    const result = run(needs);
    assert.equal(result.verdict, "FAIL", String(value));
    assert.ok(result.errors.includes("missing or malformed change classification"), String(value));
  }
  const quality = needsFor("quality");
  delete quality.changes.outputs.e2eSurface;
  assert.equal(run(quality, context, "quality").verdict, "PASS");
  // A quality-profile job that adopted the condition would need the flag too.
  const adopted = structuredClone(policy);
  adopted.profiles.quality.jobs["fast-gates"].when = "e2e-surface";
  assert.equal(run(quality, context, "quality", adopted).verdict, "FAIL");
});

test("the retired omni-queue-base-check condition is rejected, not silently accepted", () => {
  // quality.yml's base-check-unit shards were its only user and left with the TIA step (C4).
  const candidatePolicy = structuredClone(policy);
  candidatePolicy.profiles.quality.jobs["fast-gates"].when = "omni-queue-base-check";
  const result = run(needsFor("quality"), context, "quality", candidatePolicy);
  assert.equal(result.verdict, "FAIL");
  assert.ok(result.errors.includes("invalid job policy: fast-gates"));
});

test("the retired full-code-e2e condition is rejected, not silently accepted", () => {
  const candidatePolicy = structuredClone(policy);
  candidatePolicy.profiles.ci.jobs["test-e2e"].when = "full-code-e2e";
  const result = run(needsFor("ci"), context, "ci", candidatePolicy);
  assert.equal(result.verdict, "FAIL");
  assert.ok(result.errors.includes("invalid job policy: test-e2e"));
});

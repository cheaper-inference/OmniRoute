import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { load } from "js-yaml";
import { evaluateAdmission } from "../../scripts/quality/admission-verdict.mjs";
import { classifyPaths, touchesE2eSurface } from "../../scripts/quality/classify-pr-changes.mjs";

const workflow = load(
  readFileSync(new URL("../../.github/workflows/ci.yml", import.meta.url), "utf8")
);
const policy = JSON.parse(
  readFileSync(new URL("../../config/quality/admission-policy.json", import.meta.url), "utf8")
);
const ready = {
  "github.event_name": "pull_request",
  "github.event.action": "synchronize",
  "github.event.pull_request.draft": false,
  "github.head_ref": "fix/example",
  "github.event.pull_request.user.id": 1,
  "github.event.pull_request.user.login": "contributor",
  "github.event.pull_request.user.type": "User",
  "github.event.repository.id": 1157102282,
  "github.event.pull_request.head.repo.id": 1157102282,
  "github.event.pull_request.base.repo.id": 1157102282,
  // An `edited` event's `changes`: none on any other action.
  "github.event.changes.base": null,
  "github.event.changes.body": null,
  "github.event.changes.title": null,
  "needs.changes.result": "success",
  "needs.changes.outputs.code": "true",
  "needs.changes.outputs.docs": "true",
  "needs.changes.outputs.i18n": "true",
  "needs.changes.outputs.testsOnly": "false",
  // A diff off the browser E2E surface (2026-11-29); the E2E cases below set it.
  "needs.changes.outputs.e2eSurface": "false",
  // Empty on a pull request: only a push of an omni-queue ref resolves it.
  "needs.changes.outputs.preflight": "",
  "needs.lint.result": "success",
  "needs.test-unit.result": "success",
};
// The one event that skips the matrix: a PR title/body edit, on any PR (bots edit descriptions
// several times per PR). A base change (a retarget) is an `edited` event too and runs it all.
const METADATA_EDIT =
  "github.event_name == 'pull_request' && github.event.action == 'edited' && !github.event.changes.base && (github.event.changes.body || github.event.changes.title)";
const ADMISSION_REQUESTED =
  "github.event_name != 'pull_request' || github.event.pull_request.draft == false || needs.changes.outputs.queueCandidate == 'true' || needs.changes.result != 'success'";
// 'true' only on a push of an omni-queue preflight ref, where Gate / CI does not run
// (tests/unit/merge-queue/workflows.test.mjs).
const NOT_PREFLIGHT = "needs.changes.outputs.preflight != 'true'";
const ADMISSION_IF = `\${{ always() && ${NOT_PREFLIGHT} && !(${METADATA_EDIT}) && (${ADMISSION_REQUESTED}) }}`;

const queue = {
  ...ready,
  "github.event.pull_request.draft": true,
  "github.head_ref": "mergify/merge-queue/5cff6771d5",
  "github.event.pull_request.user.id": 37929162,
  "github.event.pull_request.user.login": "mergify[bot]",
  "github.event.pull_request.user.type": "Bot",
};

// Evaluate only the boolean/comparison subset used by these job guards. Reject
// unknown syntax instead of executing workflow text as JavaScript or shell code.
function condition(expression, values) {
  let text = String(expression).replace(/^\$\{\{\s*|\s*\}\}$/g, "");
  text = text.replace(/'([^']*)'/g, (_, value) => JSON.stringify(value));
  text = text.replace(/(?:github|needs)\.[\w.-]+/g, (key) => {
    assert.ok(Object.hasOwn(values, key), `unsupported context: ${key}`);
    const value = values[key];
    // An object (the `changes.base` of a retarget) is only ever read for its truthiness.
    return value !== null && typeof value === "object" ? "true" : JSON.stringify(value);
  });
  text = text.replace(/startsWith\(("[^"]*"),\s*("[^"]*")\)/g, (_, value, prefix) =>
    String(JSON.parse(value).startsWith(JSON.parse(prefix)))
  );
  text = text.replace(/always\(\)/g, "true").replace(/cancelled\(\)/g, "false");
  text = text.replace(
    /("[^"]*"|true|false|null|\d+)\s*(==|!=|>)\s*("[^"]*"|true|false|null|\d+)/g,
    (_, left, operator, right) => {
      const a = JSON.parse(left);
      const b = JSON.parse(right);
      return String(operator === "==" ? a === b : operator === "!=" ? a !== b : a > b);
    }
  );
  // A bare operand left after the comparisons is read for its truthiness, as GitHub does.
  text = text.replace(/"[^"]*"|\bnull\b|\b\d+\b/g, (literal) => {
    const value = JSON.parse(literal);
    return String(!(value === null || value === "" || value === 0));
  });
  const tokens = text.match(/true|false|&&|\|\||[!()]/g) ?? [];
  assert.equal(tokens.join(""), text.replace(/\s/g, ""), `unsupported guard: ${text}`);
  let index = 0;
  function primary() {
    const token = tokens[index++];
    if (token === "!") return !primary();
    if (token === "(") {
      const value = disjunction();
      assert.equal(tokens[index++], ")");
      return value;
    }
    assert.ok(["true", "false"].includes(token), `unexpected token: ${token}`);
    return token === "true";
  }
  function conjunction() {
    let value = primary();
    while (tokens[index] === "&&") {
      index++;
      const next = primary();
      value = value && next;
    }
    return value;
  }
  function disjunction() {
    let value = conjunction();
    while (tokens[index] === "||") {
      index++;
      const next = conjunction();
      value = value || next;
    }
    return value;
  }
  const result = disjunction();
  assert.equal(index, tokens.length);
  return result;
}

function jobValues(values) {
  const guard = workflow.jobs.changes.outputs.queueCandidate ?? "false";
  return {
    ...values,
    "needs.changes.outputs.queueCandidate": String(condition(guard, values)),
  };
}

const required = Object.entries(policy.profiles.ci.jobs)
  .filter(([, rule]) => rule.disposition === "required")
  .map(([id]) => id);

function scheduled(id, values) {
  const job = workflow.jobs[id];
  return (
    [job.needs ?? []].flat().every((dependency) => scheduled(dependency, values)) &&
    condition(job.if ?? "true", values)
  );
}

test("an official queue draft enables every applicable required CI lane", () => {
  const values = jobValues(queue);
  assert.equal(values["needs.changes.outputs.queueCandidate"], "true");
  for (const id of required) {
    const job = workflow.jobs[id];
    // The doc-pinned tests apply to a diff without code, and this candidate carries code.
    assert.equal(scheduled(id, values), policy.profiles.ci.jobs[id].when !== "pr-without-code", id);
    if (String(job.if).includes("needs.changes.")) {
      assert.ok([job.needs].flat().includes("changes"), `${id} must receive classifier outputs`);
    }
  }
  // Full-matrix lane (2026-10-27): the build-dependent heavy jobs also read the classifier
  // so an ordinary PR skips them and the queue candidate runs them.
  assert.deepEqual(workflow.jobs["package-artifact"].needs, ["build", "changes"]);
  assert.deepEqual(workflow.jobs["electron-package-smoke"].needs, ["build", "changes"]);
  assert.deepEqual(workflow.jobs["test-coverage"].needs, "test-unit");
});

test("ordinary drafts, forged prefixes, forks and missing app authority stay skipped", () => {
  const negatives = [
    { ...ready, "github.event.pull_request.draft": true },
    { ...queue, "github.event.pull_request.user.id": 1 },
    { ...queue, "github.event.pull_request.user.login": "contributor" },
    { ...queue, "github.event.pull_request.user.type": "User" },
    { ...queue, "github.event.pull_request.user.id": null },
    { ...queue, "github.event.pull_request.head.repo.id": 42 },
    { ...queue, "github.event.pull_request.base.repo.id": 42 },
    { ...queue, "github.event.repository.id": 0 },
    { ...queue, "github.head_ref": "mergify/merge-queue" },
  ];
  for (const values of negatives) {
    const context = jobValues(values);
    assert.equal(context["needs.changes.outputs.queueCandidate"], "false");
    for (const id of required.filter((id) => id !== "changes")) {
      assert.equal(scheduled(id, context), false, id);
    }
  }
});

// omni-queue (2026-11-13): the omni-queue merge queue pushes each candidate (base + the batch's
// merge commits) to a fresh omni-queue/** branch. That push runs the full profile, exactly
// like merge_group: every required lane except the pull-request-only ones.
const omniQueuePush = {
  ...Object.fromEntries(Object.keys(ready).map((key) => [key, null])),
  "github.event_name": "push",
  "github.event.action": null,
  "github.head_ref": "",
  "github.ref": "refs/heads/omni-queue/release-v3.8.54/b1-0123456789ab",
  "github.event.repository.id": 1157102282,
  "needs.changes.outputs.code": "true",
  "needs.changes.outputs.docs": "true",
  "needs.changes.outputs.i18n": "true",
  "needs.changes.outputs.testsOnly": "false",
  // A batch candidate: candidate-base.mjs prints PREFLIGHT=false.
  "needs.changes.outputs.preflight": "false",
  "needs.lint.result": "success",
  "needs.test-unit.result": "success",
};

test("an omni-queue candidate push enables every applicable required CI lane", () => {
  const values = jobValues(omniQueuePush);
  assert.equal(values["needs.changes.outputs.queueCandidate"], "false", "not a Mergify draft");
  for (const id of required) {
    const prOnly = ["pr", "pr-without-code"].includes(policy.profiles.ci.jobs[id].when);
    assert.equal(scheduled(id, values), !prOnly, id);
  }
  assert.equal(condition(workflow.jobs["admission-verdict"].if, values), true);
});

test("a pull request whose head is named omni-queue/* is an ordinary pull request", () => {
  // Only a push of the ref itself is a candidate; a contributor branch name grants nothing.
  const values = jobValues({
    ...queue,
    "github.event.pull_request.user.id": 1,
    "github.event.pull_request.user.login": "contributor",
    "github.event.pull_request.user.type": "User",
    "github.head_ref": "omni-queue/release-v3.8.54/b1-0123456789ab",
  });
  assert.equal(values["needs.changes.outputs.queueCandidate"], "false");
  for (const id of required.filter((id) => id !== "changes")) {
    assert.equal(scheduled(id, values), false, `${id} stays skipped on a draft`);
  }
});

const fullLane = new Set(
  Object.entries(policy.profiles.ci.jobs)
    .filter(([, rule]) => rule.when.startsWith("full-"))
    .map(([id]) => id)
);

test("ready PRs run the fast lane, skip the full matrix, and classification still rules", () => {
  for (const id of required) {
    // `ready` carries code: the doc-pinned tests are for a diff without code (asserted below).
    // It is off the browser E2E surface too, so test-e2e skips (the E2E cases are below).
    const skipped =
      fullLane.has(id) ||
      ["pr-without-code", "e2e-surface"].includes(policy.profiles.ci.jobs[id].when);
    assert.equal(
      scheduled(id, jobValues(ready)),
      !skipped,
      `${id} ${skipped ? "does not run on a ready code PR" : "must run on a ready PR"}`
    );
  }
  const docsOnly = jobValues({
    ...queue,
    "needs.changes.outputs.code": "false",
    "needs.changes.outputs.i18n": "false",
  });
  for (const id of [
    "lint",
    "build",
    "test-unit",
    "test-vitest",
    "test-integration",
    "test-security",
  ])
    assert.equal(condition(workflow.jobs[id].if, docsOnly), false, id);
  assert.equal(condition(workflow.jobs["docs-sync-strict"].if, docsOnly), true);
  assert.equal(condition(workflow.jobs["test-doc-pinned"].if, docsOnly), true);
  assert.equal(workflow.jobs["admission-verdict"].if, ADMISSION_IF);
});

// 2026-11-28: a docs-only PR skips the unit, Vitest and integration jobs (code=false), but some
// tests read a document as a file. #21358 trimmed AGENTS.md, was green on its own and broke
// tests/unit/routing-strategy-docs-sync-15159.test.ts in the omni-queue batch b58. The
// test-doc-pinned job runs, on the PR, the tests whose path literals name a changed document.
// Second round: message catalogs are the same hole (classifier: i18n only, code=false), so the
// job runs on every pull request without code that changes documents or catalogs.
const withoutCode = (docs, i18n) => ({
  ...ready,
  "needs.changes.outputs.code": "false",
  "needs.changes.outputs.docs": docs,
  "needs.changes.outputs.i18n": i18n,
});
const nonPullRequest = (event, ref) => ({
  ...omniQueuePush,
  "github.event_name": event,
  "github.ref": ref,
});
// name → [context, the job runs, the admission condition applies]
const DOC_PINNED_CASES = {
  "a docs PR": [withoutCode("true", "false"), true, true],
  "a catalog-only PR": [withoutCode("false", "true"), true, true],
  "a docs and catalogs PR": [withoutCode("true", "true"), true, true],
  "a code PR (the suites run every test)": [ready, false, false],
  "a PR that changes neither": [withoutCode("false", "false"), false, false],
  "a Mergify queue draft without code": [
    { ...queue, "needs.changes.outputs.code": "false" },
    true,
    true,
  ],
  "a fork PR without code": [
    { ...withoutCode("true", "false"), "github.event.pull_request.head.repo.id": 42 },
    true,
    true,
  ],
  "an omni-queue candidate push": [omniQueuePush, false, false],
  "a merge group": [
    nonPullRequest("merge_group", "refs/heads/gh-readonly-queue/main/pr-1"),
    false,
    false,
  ],
  "a manual dispatch": [nonPullRequest("workflow_dispatch", "refs/heads/main"), false, false],
  "a push to main": [nonPullRequest("push", "refs/heads/main"), false, false],
  "a push with a docs-only classification": [
    { ...nonPullRequest("push", "refs/heads/main"), "needs.changes.outputs.code": "false" },
    false,
    false,
  ],
  "a failed classification": [
    {
      ...withoutCode("", ""),
      "needs.changes.result": "failure",
      "needs.changes.outputs.code": "",
      "needs.changes.outputs.testsOnly": "",
    },
    false,
    false,
  ],
};

/** The admission report for the same context the job guard is evaluated in. */
function admissionReport(values) {
  const output = (name) => values[`needs.changes.outputs.${name}`];
  const needs = Object.fromEntries(
    Object.keys(policy.profiles.ci.jobs).map((id) => [id, { result: "success" }])
  );
  needs.changes = {
    result: values["needs.changes.result"],
    outputs: {
      code: output("code"),
      docs: output("docs"),
      i18n: output("i18n"),
      workflow: "false",
      testsOnly: output("testsOnly"),
      e2eSurface: output("e2eSurface"),
    },
  };
  return evaluateAdmission(
    policy,
    "ci",
    {
      event: values["github.event_name"],
      sha: "a".repeat(40),
      runId: "1",
      runAttempt: "1",
      draft: values["github.event.pull_request.draft"] ?? undefined,
      headRef: values["github.head_ref"],
      author: {
        id: values["github.event.pull_request.user.id"],
        login: values["github.event.pull_request.user.login"],
        type: values["github.event.pull_request.user.type"],
      },
      repositoryId: values["github.event.repository.id"],
      headRepositoryId: values["github.event.pull_request.head.repo.id"],
      baseRepositoryId: values["github.event.pull_request.base.repo.id"],
    },
    needs
  );
}
const docPinnedApplies = (values) =>
  admissionReport(values).jobs.find((job) => job.id === "test-doc-pinned").applicable;

test("the doc-pinned tests run on a pull request without code that changes documents or catalogs", () => {
  const job = workflow.jobs["test-doc-pinned"];
  assert.equal(job.name, "Doc-pinned Tests");
  assert.ok([job.needs].flat().includes("changes"));
  assert.ok(Number(job["timeout-minutes"]) > 0);
  for (const [name, [values, runs]] of Object.entries(DOC_PINNED_CASES))
    assert.equal(scheduled("test-doc-pinned", jobValues(values)), runs, name);

  // Required by Gate / CI exactly where it runs.
  assert.ok(workflow.jobs["admission-verdict"].needs.includes("test-doc-pinned"));
  assert.equal(policy.profiles.ci.jobs["test-doc-pinned"].when, "pr-without-code");
  assert.equal(policy.profiles.ci.jobs["test-doc-pinned"].disposition, "required");
  assert.equal(job["continue-on-error"], undefined);
});

// Gate / CI fails a required job that applies and did not succeed, and a job that does not
// apply may be skipped. So the two predicates must agree: a job that runs where the condition
// does not apply would go unrequired, and a condition that applies where the job skips would
// fail every such candidate.
test("the doc-pinned job guard and its admission condition agree case by case", () => {
  for (const [name, [values, runs, applies]] of Object.entries(DOC_PINNED_CASES)) {
    const context = jobValues(values);
    assert.equal(scheduled("test-doc-pinned", context), runs, `${name}: job guard`);
    assert.equal(docPinnedApplies(context), applies, `${name}: admission condition`);
    assert.equal(runs, applies, name);
  }
  assert.equal(admissionReport(jobValues(DOC_PINNED_CASES["a docs PR"][0])).verdict, "PASS");
  // A failed classification never passes, whatever the job did.
  const failed = jobValues(DOC_PINNED_CASES["a failed classification"][0]);
  assert.equal(admissionReport(failed).verdict, "FAIL");
  // The one divergence: an ordinary draft is no candidate. Its jobs skip, the verdict job is
  // not requested, and the evaluator rejects a draft outright.
  const draft = jobValues({
    ...withoutCode("true", "false"),
    "github.event.pull_request.draft": true,
  });
  assert.equal(scheduled("test-doc-pinned", draft), false);
  assert.equal(condition(workflow.jobs["admission-verdict"].if, draft), false);
  const report = admissionReport(draft);
  assert.equal(report.verdict, "FAIL");
  assert.ok(report.errors.includes("draft or unknown PR readiness"));
});

// The file list comes from the checked-out merge commit, never from an event SHA: CodeQL's
// workflow analysis (PR #21581, "Cache Poisoning via execution of untrusted code") follows
// github.event.pull_request.head.sha into a git fetch and from there to the cached install and
// the workspace scripts this job runs. With no event value and no fetch there is no such path.
test("the doc-pinned job reads the merge commit, never an event SHA, and runs the batch's suites", () => {
  const { steps, env } = workflow.jobs["test-doc-pinned"];
  // No expression is expanded inside a script, and no event value reaches the job at all:
  // not in a script, not through env, not as an action input.
  for (const step of steps.filter((step) => step.run))
    assert.ok(!step.run.includes("${{"), `expression inside run: ${step.name}`);
  for (const scope of [env, ...steps.flatMap((step) => [step.env, step.with, step.run])]) {
    assert.ok(
      !JSON.stringify(scope ?? "").includes("github.event."),
      `event value in the job: ${JSON.stringify(scope)}`
    );
  }
  for (const step of steps.filter((step) => step.run))
    assert.doesNotMatch(step.run, /\bgit\s+(fetch|pull|clone)\b/, "the job fetches nothing");
  // Depth 2: the pull request's merge commit and both of its parents.
  assert.match(steps[0].uses, /^actions\/checkout@/);
  assert.equal(steps[0].with["fetch-depth"], 2);
  assert.equal(steps[0].with.ref, undefined, "the default ref: the event's merge commit");
  assert.equal(steps[0].with["persist-credentials"], false);

  const select = steps.find((step) => step.id === "select");
  assert.equal(select.env, undefined);
  // HEAD^1 is the base tip, HEAD^2 the pull request head; --no-renames also lists the old path
  // of a renamed document. A HEAD with one parent fails the step before any list is written.
  const guard = select.run.indexOf('git rev-parse --verify --quiet "HEAD^2"');
  const diff = select.run.indexOf(
    'git diff --name-only --no-renames "HEAD^1" HEAD > changed-files.txt'
  );
  assert.ok(guard >= 0, "the step proves HEAD is a two-parent merge");
  assert.ok(diff > guard, "and only then reads the diff");
  assert.match(select.run.slice(guard, diff), /\bexit 1\b/);
  assert.ok(
    select.run.includes(
      "node scripts/quality/select-doc-pinned-tests.mjs changed-files.txt > doc-pinned-tests.txt"
    )
  );
  assert.ok(select.run.includes('>> "$GITHUB_STEP_SUMMARY"'), "an empty selection says so");

  // Nothing selected: no install, no run, a green job in seconds.
  const afterSelect = steps.slice(steps.indexOf(select) + 1);
  assert.ok(afterSelect.length >= 4);
  for (const step of afterSelect)
    assert.ok(
      String(step.if).includes("steps.select.outputs.count != '0'"),
      step.name ?? step.uses
    );

  const runner = (suite) =>
    steps.find(
      (step) =>
        step.run === `node scripts/quality/run-doc-pinned-tests.mjs doc-pinned-tests.txt ${suite}`
    );
  for (const suite of ["unit", "vitest", "integration"]) assert.ok(runner(suite), suite);
  // The integration suite gets the environment of the test-integration job; the unit and
  // Vitest runs keep one throwaway DATA_DIR per test process (tests/_setup/isolateDataDir.ts).
  const integrationEnv = workflow.jobs["test-integration"].env;
  assert.equal(runner("integration").env.INITIAL_PASSWORD, integrationEnv.INITIAL_PASSWORD);
  assert.ok(runner("integration").env.DATA_DIR);
  for (const key of ["JWT_SECRET", "API_KEY_SECRET", "DISABLE_SQLITE_AUTO_BACKUP"])
    assert.equal(env[key], workflow.jobs["test-unit"].env[key], key);
  for (const scope of [env, runner("unit").env ?? {}, runner("vitest").env ?? {}]) {
    assert.equal(scope.DATA_DIR, undefined);
    assert.equal(scope.INITIAL_PASSWORD, undefined);
  }
});

// The step's own shell, on a toy repository: the real selector and runner scripts, a base that
// moved after the pull request branched, and GitHub's merge commit of the two.
function docPinnedSandbox(t) {
  const repo = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
  const root = mkdtempSync(join(tmpdir(), "doc-pinned-step-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (...args) => {
    const run = spawnSync(
      "git",
      [
        "-c",
        "user.name=t",
        "-c",
        "user.email=t@example.invalid",
        "-c",
        "commit.gpgsign=false",
        ...args,
      ],
      { cwd: root, encoding: "utf8" }
    );
    assert.equal(run.status, 0, `git ${args.join(" ")}: ${run.stderr}`);
    return run.stdout.trim();
  };
  const put = (file, text) => {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    writeFileSync(join(root, file), text);
  };
  for (const file of [
    "package.json",
    "vitest.config.ts",
    "vitest.mcp.config.ts",
    "scripts/quality/select-doc-pinned-tests.mjs",
    "scripts/quality/run-doc-pinned-tests.mjs",
    "scripts/quality/classify-pr-changes.mjs",
    "scripts/quality/lib/pathLiteralEdges.mjs",
  ]) {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    cpSync(join(repo, file), join(root, file));
  }
  put("AGENTS.md", "agents v1\n");
  put("docs/GUIDE.md", "guide v1\n");
  put("src/lib/value.ts", "export const value = 1;\n");
  put("tests/unit/reads-agents.test.mjs", 'const text = read("AGENTS.md");\n');
  put("tests/unit/reads-guide.test.mjs", 'const text = read("docs/GUIDE.md");\n');
  git("init", "-q", "-b", "base");
  git("add", "-A");
  git("commit", "-q", "-m", "base");
  // The pull request: one document.
  git("checkout", "-q", "-b", "pr");
  put("AGENTS.md", "agents v2\n");
  git("commit", "-q", "-am", "docs: edit AGENTS.md");
  const head = git("rev-parse", "HEAD");
  // Meanwhile the base moved: code and another document, neither part of the pull request.
  git("checkout", "-q", "base");
  put("src/lib/value.ts", "export const value = 2;\n");
  put("docs/GUIDE.md", "guide v2\n");
  git("commit", "-q", "-am", "feat: base moved");
  // refs/pull/N/merge: first parent the base tip, second parent the pull request head.
  git("merge", "-q", "--no-ff", "-m", "Merge pr into base", "pr");
  const merge = git("rev-parse", "HEAD");
  assert.equal(git("rev-parse", "HEAD^2"), head);
  const step = workflow.jobs["test-doc-pinned"].steps.find((step) => step.id === "select");
  const runStep = (commit) => {
    git("checkout", "-q", "--detach", commit);
    for (const file of ["changed-files.txt", "doc-pinned-tests.txt", "output.txt", "summary.md"])
      rmSync(join(root, file), { force: true });
    const { NODE_TEST_CONTEXT: _context, ...parent } = process.env;
    const run = spawnSync("bash", ["--noprofile", "--norc", "-eo", "pipefail", "-c", step.run], {
      cwd: root,
      encoding: "utf8",
      env: {
        ...parent,
        GITHUB_OUTPUT: join(root, "output.txt"),
        GITHUB_STEP_SUMMARY: join(root, "summary.md"),
      },
    });
    const read = (file) =>
      existsSync(join(root, file)) ? readFileSync(join(root, file), "utf8") : null;
    return {
      run,
      changed: read("changed-files.txt"),
      selected: read("doc-pinned-tests.txt"),
      output: read("output.txt"),
    };
  };
  return { head, merge, runStep, git };
}

test("the doc-pinned select step lists what the PR changes on top of the base tip", (t) => {
  const { merge, runStep } = docPinnedSandbox(t);
  const { run, changed, selected, output } = runStep(merge);
  assert.equal(run.status, 0, run.stdout + run.stderr);
  // Not src/lib/value.ts and not docs/GUIDE.md: the base changed those, the PR did not. The
  // classifier's base.sha..head.sha diff would list both, reversed.
  assert.equal(changed, "AGENTS.md\n");
  assert.equal(selected, "tests/unit/reads-agents.test.mjs\n");
  assert.equal(output, "count=1\n");
});

test("the doc-pinned select step fails closed when HEAD is not a two-parent merge", (t) => {
  const { head, runStep } = docPinnedSandbox(t);
  const { run, changed, selected, output } = runStep(head);
  assert.notEqual(run.status, 0, "a single-parent HEAD must not read as an empty, green selection");
  assert.match(run.stdout + run.stderr, /merge commit/);
  // Nothing a later step could read as "nothing selected".
  assert.equal(changed, null);
  assert.equal(selected, null);
  assert.equal(output, null);
});

// 2026-11-28: integration ran only in the omni-queue batch, so a PR that broke it was green on
// its own and red in the batch (#21405: tests/integration/integration-wiring.test.ts; #21356:
// tests/integration/mcp-origin-host-e2e.test.ts). It now runs with the unit suite's guard.
test("the integration suite runs on every ready code PR, like the unit suite", () => {
  const integration = workflow.jobs["test-integration"];
  assert.equal(integration.if, workflow.jobs["test-unit"].if);
  assert.equal(scheduled("test-integration", jobValues(ready)), true);
  assert.equal(
    scheduled("test-integration", jobValues({ ...ready, "needs.changes.outputs.code": "false" })),
    false,
    "a docs-only or catalog-only PR skips it"
  );
  assert.equal(
    scheduled("test-integration", jobValues({ ...ready, "github.event.pull_request.draft": true })),
    false,
    "an ordinary draft skips it"
  );
  assert.equal(scheduled("test-integration", jobValues(omniQueuePush)), true);
  const run = integration.steps.find((step) => step.run === "npm run test:integration:ci");
  assert.equal(run.env.TEST_SHARD, "${{ matrix.shard }}/2");
  assert.deepEqual(integration.strategy.matrix.shard, [1, 2]);
  // The two shards split one glob, so the files of both incidents are in a PR's run.
  const { scripts } = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url)));
  assert.ok(
    scripts["test:integration:ci"].includes(
      " --test-shard=$TEST_SHARD tests/integration/*.test.ts "
    )
  );
  for (const file of ["integration-wiring.test.ts", "mcp-origin-host-e2e.test.ts"])
    assert.ok(existsSync(new URL(`../integration/${file}`, import.meta.url)), file);
});

// 2026-11-03: Mergify (its queue summary) and the Blacksmith app (its footer) edit a queue
// draft's description ~4 times in its first 30 s; bots do the same on every PR (CodeRabbit
// summary). In the shared concurrency group each edit cancelled the real run on the same head
// ("checks interrupted", #18853/#18858; #20142). A title/body edit run now gets its own group
// and runs nothing; a base change (a retarget) is an `edited` event too and runs everything.
const RETARGET = { ref: { from: "release/v3.8.54" }, sha: { from: "a".repeat(40) } };
const TITLE_BODY_EDITS = {
  "a body edit": { "github.event.changes.body": { from: "old body" } },
  "a title edit": { "github.event.changes.title": { from: "old title" } },
  "an edit of an empty body": { "github.event.changes.body": { from: "" } },
  "an edit of a null body": { "github.event.changes.body": { from: null } },
  "a title and body edit": {
    "github.event.changes.body": { from: "old body" },
    "github.event.changes.title": { from: "old title" },
  },
};
const PRS = {
  "a ready PR": ready,
  "a fork PR": { ...ready, "github.event.pull_request.head.repo.id": 42 },
  "an ordinary draft": { ...ready, "github.event.pull_request.draft": true },
  "a Mergify queue draft": queue,
};

function editRunValues(expression, base = queue, patch = TITLE_BODY_EDITS["a body edit"]) {
  const values = { ...base, ...patch, "github.event.action": "edited" };
  for (const key of String(expression).match(/(?:github|needs)\.[\w.-]+/g) ?? []) {
    // `changes` is skipped, so every job it gates is skipped and exposes no outputs.
    if (key.startsWith("needs.")) values[key] = key.endsWith(".result") ? "skipped" : "";
    else if (!Object.hasOwn(values, key)) values[key] = "";
  }
  return values;
}

for (const name of ["ci.yml", "quality.yml"]) {
  const wf = load(
    readFileSync(new URL(`../../.github/workflows/${name}`, import.meta.url), "utf8")
  );

  test(`${name}: \`edited\` stays a trigger so a retarget re-validates on the new base`, () => {
    assert.ok(wf.on.pull_request.types.includes("edited"));
  });

  test(`${name}: a title/body edit gets its own concurrency group`, () => {
    assert.equal(
      wf.concurrency.group,
      `\${{ github.workflow }}-\${{ github.ref }}\${{ (${METADATA_EDIT}) && format('-metadata-edit-{0}', github.run_id) || '' }}`
    );
    assert.equal(wf.concurrency["cancel-in-progress"], true);
    const suffix = (values) => condition(METADATA_EDIT, values);
    for (const [pr, base] of Object.entries(PRS)) {
      for (const [edit, patch] of Object.entries(TITLE_BODY_EDITS)) {
        assert.equal(suffix(editRunValues("", base, patch)), true, `${pr}, ${edit}`);
      }
      // The run of a retarget stays in the shared group: it cancels the stale run on the old base.
      for (const patch of [
        { "github.event.changes.base": RETARGET },
        { "github.event.changes.base": RETARGET, ...TITLE_BODY_EDITS["a body edit"] },
        {}, // an `edited` event GitHub explains with no known change runs everything
      ]) {
        assert.equal(suffix(editRunValues("", base, patch)), false, pr);
      }
    }
  });

  test(`${name}: a title/body edit runs no gate, no merge integrity and no matrix`, () => {
    for (const [pr, base] of Object.entries(PRS)) {
      for (const [edit, patch] of Object.entries(TITLE_BODY_EDITS)) {
        const label = `${name}, ${pr}, ${edit}`;
        const changes = wf.jobs.changes.if;
        assert.equal(condition(changes, editRunValues(changes, base, patch)), false, label);
        // Jobs without always()/cancelled() inherit success() and skip with `changes`; the rest,
        // and merge-integrity (no needs), must opt out themselves.
        for (const [id, job] of Object.entries(wf.jobs)) {
          // Repository variables at their worst case: switched on.
          const guard = String(job.if ?? "").replace(/vars\.\w+/g, "'true'");
          if (!/always\(\)|cancelled\(\)/.test(guard) && [job.needs ?? []].flat().length) continue;
          assert.equal(
            condition(guard, editRunValues(guard, base, patch)),
            false,
            `${label}:${id}`
          );
        }
      }
    }
  });

  test(`${name}: a retarget runs the classifier, merge integrity and the gate`, () => {
    for (const [pr, base] of Object.entries({
      "a ready PR": ready,
      "a Mergify queue draft": queue,
    })) {
      for (const patch of [
        { "github.event.changes.base": RETARGET },
        { "github.event.changes.base": RETARGET, ...TITLE_BODY_EDITS["a title edit"] },
      ]) {
        const v = jobValues(editRunValues("", base, patch));
        assert.equal(condition(wf.jobs.changes.if, v), true, pr);
        assert.equal(condition(wf.jobs["admission-verdict"].if, v), true, pr);
        if (wf.jobs["merge-integrity"]) {
          assert.equal(condition(wf.jobs["merge-integrity"].if, v), true, pr);
        }
      }
    }
  });

  test(`${name}: title/body edits and unrequested drafts keep distinct check names`, () => {
    // 2026-11-04: the edit run's skipped "Gate / CI" was the latest check of that name on draft
    // #18962, and Mergify dequeued #18961 on it before the real run reported. A skipped job is
    // named by its unevaluated `name:` expression (#20487's edit run, 2026-11-18), so only an
    // expression name keeps a skipped run from taking the required name.
    const checkName = name === "ci.yml" ? "Gate / CI" : "Gate / Quality";
    assert.equal(
      wf.jobs["admission-verdict"].name,
      `\${{ (${METADATA_EDIT}) && '${checkName} (PR metadata edit)' || (${ADMISSION_REQUESTED}) && '${checkName}' || 'Admission not requested / ${name === "ci.yml" ? "CI" : "Quality"}' }}`
    );
    if (name === "quality.yml") {
      assert.equal(
        wf.jobs["merge-integrity"].name,
        `\${{ (${METADATA_EDIT}) && 'Merge integrity (PR metadata edit)' || 'Merge integrity (changelog + generated skills)' }}`
      );
    }
  });

  test(`${name}: everything else still runs the gate and the classifier`, () => {
    for (const values of [
      ready,
      queue,
      { ...ready, "github.event.action": "edited" },
      { ...ready, "github.event.action": "edited", "github.event.changes.base": RETARGET },
      { ...queue, "github.event.action": "synchronize" },
    ]) {
      const v = jobValues({ ...editRunValues(""), ...values });
      assert.equal(condition(wf.jobs.changes.if, v), true);
      assert.equal(condition(wf.jobs["admission-verdict"].if, v), true);
    }
  });
}

// 2026-11-29: browser E2E was a full-matrix lane, so the first run of a spec against a PR's
// change was the omni-queue batch. #21442 changed the create-key modal, was green on its own
// with E2E skipped by design, and failed tests/e2e/api-keys-flow.spec.ts in batch b89 (a
// bisection: hours of queue for everyone). The job now also runs on a ready PR whose diff
// touches the E2E surface: the classifier's e2eSurface, the interface or the suite's own files.
const onSurface = { ...ready, "needs.changes.outputs.e2eSurface": "true" };
// name → [context, the job runs, the admission condition applies]
const E2E_CASES = {
  "a PR on the E2E surface": [onSurface, true, true],
  "a fork PR on the E2E surface": [
    { ...onSurface, "github.event.pull_request.head.repo.id": 42 },
    true,
    true,
  ],
  "a backend-only PR": [ready, false, false],
  "a tests-only PR": [{ ...ready, "needs.changes.outputs.testsOnly": "true" }, false, false],
  "a PR without code": [withoutCode("true", "false"), false, false],
  "a Mergify queue draft off the surface": [queue, true, true],
  "a Mergify queue draft on the surface": [
    { ...queue, "needs.changes.outputs.e2eSurface": "true" },
    true,
    true,
  ],
  "a tests-only Mergify queue draft": [
    { ...queue, "needs.changes.outputs.testsOnly": "true" },
    false,
    false,
  ],
  "a Mergify queue draft without code": [
    { ...queue, "needs.changes.outputs.code": "false" },
    false,
    false,
  ],
  "an omni-queue candidate push": [omniQueuePush, true, true],
  "a merge group": [
    nonPullRequest("merge_group", "refs/heads/gh-readonly-queue/main/pr-1"),
    true,
    true,
  ],
  "a manual dispatch": [nonPullRequest("workflow_dispatch", "refs/heads/main"), true, true],
  "a push to main": [nonPullRequest("push", "refs/heads/main"), true, true],
};
const e2eApplies = (values) =>
  admissionReport(values).jobs.find((job) => job.id === "test-e2e").applicable;

test("browser E2E runs on the full matrix and on a ready PR that touches its surface", () => {
  const job = workflow.jobs["test-e2e"];
  assert.deepEqual(job.needs, ["build", "changes"]);
  assert.equal(job["continue-on-error"], undefined);
  // The guard reads the classifier's flag, and the changes job exposes exactly that output.
  assert.ok(String(job.if).includes("needs.changes.outputs.e2eSurface == 'true'"));
  assert.equal(
    workflow.jobs.changes.outputs.e2eSurface,
    "${{ steps.classify.outputs.e2eSurface }}"
  );
  for (const [name, [values, runs]] of Object.entries(E2E_CASES))
    assert.equal(scheduled("test-e2e", jobValues(values)), runs, name);

  // Required by Gate / CI exactly where it runs.
  assert.ok(workflow.jobs["admission-verdict"].needs.includes("test-e2e"));
  assert.equal(policy.profiles.ci.jobs["test-e2e"].when, "e2e-surface");
  assert.equal(policy.profiles.ci.jobs["test-e2e"].disposition, "required");
});

// Same contract as the doc-pinned job: a job that runs where the condition does not apply
// would go unrequired, and a condition that applies where the job skips fails the candidate.
test("the browser E2E job guard and its admission condition agree case by case", () => {
  for (const [name, [values, runs, applies]] of Object.entries(E2E_CASES)) {
    const context = jobValues(values);
    assert.equal(scheduled("test-e2e", context), runs, `${name}: job guard`);
    assert.equal(e2eApplies(context), applies, `${name}: admission condition`);
    assert.equal(runs, applies, name);
  }
  assert.equal(admissionReport(jobValues(onSurface)).verdict, "PASS");
  // The one divergence, as for every job: an ordinary draft is no candidate. Its jobs skip
  // (the build this job needs included), the verdict job is not requested, and the evaluator
  // rejects a draft outright.
  const draft = jobValues({ ...onSurface, "github.event.pull_request.draft": true });
  assert.equal(condition(workflow.jobs["test-e2e"].if, draft), false);
  assert.equal(scheduled("test-e2e", draft), false);
  assert.equal(condition(workflow.jobs["admission-verdict"].if, draft), false);
  assert.ok(admissionReport(draft).errors.includes("draft or unknown PR readiness"));
});

// The same changed-file list decides both sides: the classifier's flags feed the job guard in
// ci.yml and the admission condition in the policy, so neither can drift from the other.
const E2E_FILE_LISTS = {
  "#21442 (the create-key modal)": [
    [
      "changelog.d/fixes/kea-9789-api-key-name-validation.md",
      "src/app/(dashboard)/dashboard/api-manager/ApiManagerPageClient.tsx",
      "src/app/(dashboard)/dashboard/api-manager/keyTemplatePolicyUtils.ts",
      "src/i18n/routeNamespaces.generated.json",
      "tests/unit/ui/api-key-create-name-validation.test.tsx",
    ],
    true,
  ],
  "a shared component": [["src/shared/components/Modal.tsx"], true],
  "a page outside the dashboard": [["src/app/login/page.tsx"], true],
  "the root layout and the global stylesheet": [
    ["src/app/layout.tsx", "src/app/globals.css"],
    true,
  ],
  "a UI kit component": [["packages/ui-kit/src/tooltip.tsx"], true],
  "the server Playwright starts": [["scripts/dev/run-next-playwright.mjs"], true],
  "an API route": [["src/app/api/v1/chat/completions/route.ts"], false],
  "route handlers outside api/": [["src/app/a2a/route.ts", "src/app/healthz/route.ts"], false],
  "an E2E spec alone": [["tests/e2e/api-keys-flow.spec.ts"], true],
  "the Playwright config": [["playwright.config.ts"], true],
  "the shard balancer and its timings": [
    ["scripts/quality/balance-e2e-shards.mjs", "config/quality/e2e-timings.json"],
    true,
  ],
  "backend code": [["open-sse/handlers/chatCore.ts", "src/lib/db/core.ts"], false],
  "unit tests only": [["tests/unit/foo.test.ts"], false],
  "documents only": [["docs/architecture/QUALITY_GATES.md"], false],
  "message catalogs only": [["src/i18n/messages/en.json"], false],
};

test("a changed-file list starts browser E2E on the PR exactly when Gate / CI requires it", () => {
  for (const [name, [files, expected]] of Object.entries(E2E_FILE_LISTS)) {
    const flags = classifyPaths(files);
    const context = jobValues({
      ...ready,
      "needs.changes.outputs.code": String(flags.code),
      "needs.changes.outputs.docs": String(flags.docs),
      "needs.changes.outputs.i18n": String(flags.i18n),
      "needs.changes.outputs.testsOnly": String(flags.testsOnly),
      "needs.changes.outputs.e2eSurface": String(touchesE2eSurface(files)),
    });
    assert.equal(scheduled("test-e2e", context), expected, `${name}: job guard`);
    assert.equal(e2eApplies(context), expected, `${name}: admission condition`);
    // The gate fails closed: on the surface, a skipped matrix is never a pass.
    const report = admissionReport(context);
    const skipped = evaluateAdmission(
      policy,
      "ci",
      { event: "pull_request", sha: report.sha, runId: "1", runAttempt: "1", draft: false },
      {
        ...Object.fromEntries(report.jobs.map((job) => [job.id, { result: "success" }])),
        "test-e2e": { result: "skipped" },
        changes: {
          result: "success",
          outputs: {
            code: String(flags.code),
            docs: String(flags.docs),
            i18n: String(flags.i18n),
            workflow: "false",
            testsOnly: String(flags.testsOnly),
            e2eSurface: String(touchesE2eSurface(files)),
          },
        },
      }
    );
    assert.equal(
      skipped.errors.includes("test-e2e: required result is skipped"),
      expected,
      `${name}: a skipped matrix`
    );
  }
});

// The job runs PR code with a restored install and browser cache. It reads the event's merge
// commit through the default checkout and takes no event SHA and no fetch (the path CodeQL's
// workflow analysis follows to "cache poisoning", PR #21581), and the build it needs publishes
// its artifact on a PR run too.
test("browser E2E on a PR reads the merge commit and the build artifact of its own run", () => {
  const { steps } = workflow.jobs["test-e2e"];
  assert.match(steps[0].uses, /^actions\/checkout@/);
  assert.equal(steps[0].with.ref, undefined, "the default ref: the event's merge commit");
  assert.equal(steps[0].with["persist-credentials"], false);
  for (const step of steps) {
    for (const scope of [step.env, step.with, step.run]) {
      const text = JSON.stringify(scope ?? "");
      assert.doesNotMatch(text, /[._]sha\b/, `event SHA in the job: ${text}`);
      assert.ok(!text.includes("github.event.pull_request"), `event value in the job: ${text}`);
    }
    if (step.run) assert.doesNotMatch(step.run, /\bgit\s+(fetch|pull|clone)\b/);
  }
  const upload = workflow.jobs.build.steps.find((step) => step.with?.name === "next-build");
  assert.match(upload.uses, /^actions\/upload-artifact@/);
  assert.equal(upload.if, undefined, "the build publishes its artifact on every run");
  const download = steps.find((step) => String(step.uses).startsWith("actions/download-artifact@"));
  assert.equal(download.with.name, "next-build");
  assert.equal(scheduled("build", jobValues(onSurface)), true);
});

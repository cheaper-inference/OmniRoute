// Checkout depth of every ci.yml / quality.yml job, and why (omni-queue upgrade plan, C8).
//
// A full clone of this repository (fetch-depth: 0: ~3.8 GB of history, ~9.6k refs) costs about
// three minutes per job, and every omni-queue batch runs both workflows. So a job checks out
// shallow unless a step of it reads history, and the table below names that step. Measured on
// 2026-12-02 (14 candidate runs, p50 of the checkout step): 141-189 s for the full clones,
// 15 s for the default depth 1; Package Artifact's 50-commit fetch of its provenance ref took
// 120-191 s, and that job is often the last one of a candidate's CI run.
//
// Three contracts:
//   - every job with a checkout is in the table, at the depth the table says;
//   - a job that keeps the full clone still runs the history-reading steps the table names
//     (drop the last one and the test asks for the job to become shallow);
//   - a job that is shallow on an omni-queue candidate runs, on a candidate, only the steps the
//     table lists as needing no history. A new step there fails until someone classifies it.
//     The history-reading gates were found by running each of them, with a git wrapper that logs
//     every git call, in a full clone and in a depth-1 checkout of the same candidate
//     (29536bc288a9, base 0a46d53bdb1b): check:test-masking diffs `<base>...HEAD` (no merge base
//     in a shallow clone: it judged 0 files and passed), check:agent-skills-sync,
//     check:generated-artifacts and the i18n key-completeness gate resolve the base with
//     `git merge-base` (unresolved: skipped, or judged nothing), check:provider-asset-provenance
//     proves an audited commit is an ancestor of HEAD, and the candidate-range AI-attribution
//     check reads every commit of the batch.
//
// Lint is the one job that holds history without the full clone (2026-12-04). Half of what the
// full clone downloads belongs to branches and tags no Lint gate reads: about 1.87 GB for every
// branch and tag against 0.97 GB for the ancestry of the release branch, measured in a local
// repository. So Lint checks out at depth 1 and its next step (TABLE historyFetch) fetches the
// COMPLETE history of the tested commit and of the one base branch its gates name. The rule
// that no shallow job deepens its clone stands for every other step: `--depth=N` / `--deepen`
// leave a window in which the gates above judge less and say nothing, and `--unshallow` with no
// refspec is the full clone again, paid in a step nobody measures. Lint's fetch names its two
// refs, leaves no window and fails the job when the repository is still shallow afterwards. The
// tests at the end of this file pin that step and RUN it against a real git repository.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";
import { load } from "js-yaml";
import { resolvePrDiffBase } from "../../../scripts/check/lib/gateMode.mjs";
import { isSetupStep } from "../../../scripts/merge-queue/classify.mjs";

const ROOT = new URL("../../../", import.meta.url);
const workflow = (name) => load(readFileSync(new URL(`.github/workflows/${name}`, ROOT), "utf8"));

/** Depth 1 on an omni-queue candidate push, the full clone on every other event. */
const CANDIDATE_SHALLOW = "${{ startsWith(github.ref, 'refs/heads/omni-queue/') && 1 || 0 }}";
const NOT_ON_CANDIDATE = "!startsWith(github.ref, 'refs/heads/omni-queue/')";
const DEFAULT = "(default: 1)";
/** Lint's one step that fetches history: the complete history of two refs, after a depth-1 checkout. */
const LINT_HISTORY_FETCH = "Checkout history (tested commit and base branch)";

// depth: the checkout's fetch-depth (DEFAULT when absent). history / historyUses: text of the run
// steps (or the action) that read history, each with the reason (jobs that hold history: the full
// clone, or historyFetch = the name of the step that fetches it after a shallow checkout).
// candidateRuns: for a job shallow on a candidate, every run step that can run there, with the
// reason it needs no history.
const TABLE = {
  "ci.yml": {
    changes: { depth: 1, why: "two trees; candidate-base.mjs walks the first-parent chain" },
    lint: {
      depth: 1,
      historyFetch: LINT_HISTORY_FETCH,
      history: {
        "npm run audit:deps":
          "pull request: lists origin/<base>...HEAD (unknown: the audit stays blocking)",
        'npm run check:boundary:ratchet -- --base-ref "$PR_BASE_SHA"':
          "exports src/ and open-sse/ of the base commit (unreadable: the absolute ceiling)",
        "npm run check:provider-asset-provenance":
          "proves config/providers auditedCommit is an ancestor of HEAD",
        "npm run check:migration-numbering":
          "pull request: compares with the first parent of the merge commit",
        "npm run check:ai-attribution":
          "pull request: refuses a shallow repository, then reads <merge base>..<head>",
        'npm run check:ai-attribution -- --range "$CANDIDATE_BASE..$GITHUB_SHA"':
          "reads every commit of the batch, the PR branches included",
        "npm run check:test-masking": "diffs <base>...HEAD, which needs the merge base",
        "npm run check:agent-skills-sync":
          "resolves its diff base with git merge-base (candidate: origin/release/v<version>)",
        "npm run check:generated-artifacts":
          "resolves its diff base with git merge-base (candidate: origin/release/v<version>)",
      },
    },
    "quality-gate": { depth: DEFAULT, why: "reads the working tree and the ESLint artifact" },
    "quality-extended": {
      depth: CANDIDATE_SHALLOW,
      why: "on a pull request the OpenAPI gate compares at the merge base",
      history: { "npm run check:openapi-breaking -- --ratchet": "merge base on a pull request" },
      candidateRuns: {
        "npm run check:circular-deps": "working tree only",
        "npm run check:bundle-size -- --ratchet": "working tree only",
        "bash scripts/ci/install-workflow-scanners.sh": "downloads pinned binaries",
        "npm run check:secrets -- --ratchet": "gitleaks dir: the working tree, no history",
        "npm run check:vuln-ratchet -- --ratchet": "lockfiles only",
        "npm run check:workflows -- --ratchet": "workflow files only",
        "npm run check:openapi-breaking -- --ratchet":
          "reads the base spec from the Omni-Queue-Base commit with git show (pinned, no merge base)",
      },
      candidateRunPrefixes: {
        "set +e": "installs the advisory scanners (downloads only)",
        'if [[ ! "$BASE_SHA"': "fetches the candidate base commit alone (--depth=1)",
      },
    },
    "docs-sync-strict": { depth: [2, DEFAULT], why: "merge commit + parents; base tree checkout" },
    "docs-lint": { depth: DEFAULT, why: "prose lint of the working tree" },
    "i18n-ui-coverage": {
      depth: 0,
      history: {
        "node scripts/i18n/check-key-completeness.mjs":
          "pr mode judges each changed catalog against the merge base (unresolved: none judged)",
        "node scripts/i18n/check-ui-value-drift.mjs":
          "release mode diffs en.json at the merge base",
        "node scripts/i18n/check-new-key-coverage.mjs": "release mode diffs at the merge base",
      },
    },
    "i18n-glossary-zhcn": { depth: DEFAULT, why: "catalog files only" },
    i18n: { depth: DEFAULT, why: "catalog files only" },
    "pr-test-policy": {
      depth: 0,
      history: {
        'git fetch --no-tags origin "${GITHUB_BASE_REF}"': "diffs the PR against origin/<base>",
      },
    },
    build: { depth: DEFAULT, why: "builds the working tree" },
    "candidate-preflight": { depth: 1, why: "static gates of the working tree" },
    "package-artifact": { depth: DEFAULT, why: "provenance ref = the stamped commit itself" },
    "electron-package-smoke": { depth: DEFAULT, why: "packages the build artifact" },
    "test-unit": { depth: DEFAULT, why: "test files of the working tree" },
    "test-bun-sqlite": { depth: DEFAULT, why: "test files of the working tree" },
    "test-vitest": { depth: DEFAULT, why: "test files of the working tree" },
    "test-coverage": { depth: DEFAULT, why: "coverage artifacts" },
    sonarqube: {
      depth: 0,
      historyUses: {
        "SonarSource/sonarqube-scan-action@":
          "Sonar blame and new-code period (never on a candidate)",
      },
    },
    "test-e2e": { depth: DEFAULT, why: "build artifact" },
    "test-integration": { depth: DEFAULT, why: "test files of the working tree" },
    "test-doc-pinned": { depth: 2, why: "HEAD^1..HEAD of the merge commit" },
    "test-security": { depth: DEFAULT, why: "test files of the working tree" },
    "test-ecosystem": { depth: DEFAULT, why: "build of the working tree" },
    "test-protocols-e2e": { depth: DEFAULT, why: "build of the working tree" },
    "admission-verdict": { depth: DEFAULT, why: "reads the check runs through the API" },
  },
  "quality.yml": {
    changes: { depth: 1, why: "two trees; candidate-base.mjs walks the first-parent chain" },
    "docs-gates": { depth: 2, why: "merge commit + parents" },
    "fast-gates": {
      depth: 0,
      history: {
        'run_gate npm run "check:$g" -- --base-ref "$PR_BASE_SHA"':
          "complexity-ratchets / dead-code list changed files with <merge-base>...HEAD",
      },
    },
    "tia-shadow": {
      depth: 0,
      history: {
        'git fetch --no-tags origin "$GITHUB_BASE_REF" || true':
          "pull requests only: the TIA selector diffs against the merge base with origin/<base>",
      },
    },
    "merge-integrity": {
      depth: CANDIDATE_SHALLOW,
      why: "on a pull request check:agent-skills-sync resolves its base with git merge-base",
      history: { "npm run check:agent-skills-sync": "merge base on a pull request" },
      candidateRuns: {
        'node scripts/merge-queue/candidate-base.mjs >> "$GITHUB_OUTPUT"':
          "walks the first-parent chain with depth-1 fetches, then fetches the base",
        "npm run check:changelog-integrity": "git show <base>:CHANGELOG.md (the base commit only)",
      },
    },
    "admission-verdict": { depth: DEFAULT, why: "reads the check runs through the API" },
  },
};

// ───── A small GitHub Actions expression evaluator (value semantics of && / ||, loose ==,
// case-insensitive startsWith, status functions), so conditions are evaluated, not matched as
// text. It never executes workflow text as code.
const truthy = (v) => !(v === false || v === 0 || v === "" || v === null || v === undefined);
const loose = (a, b) =>
  typeof a === "string" && typeof b === "string"
    ? a.toLowerCase() === b.toLowerCase()
    : (a ?? null) === (b ?? null);
const STATUS = { always: true, success: true, cancelled: false, failure: false };

function tokenize(text) {
  const tokens = [];
  const re = /\s*(?:'((?:[^']|'')*)'|(\d+)|([A-Za-z_][\w.-]*)|(==|!=|&&|\|\||[!(),]))/y;
  let m;
  while (/\S/.test(text.slice(re.lastIndex))) {
    const at = re.lastIndex;
    m = re.exec(text);
    assert.ok(m, `unsupported expression at ${at}: ${text}`);
    if (m[1] !== undefined) tokens.push({ str: m[1].replace(/''/g, "'") });
    else if (m[2] !== undefined) tokens.push({ num: Number(m[2]) });
    else if (m[3] !== undefined) tokens.push({ id: m[3] });
    else tokens.push({ op: m[4] });
  }
  return tokens;
}

function evaluate(expression, ctx) {
  const text = String(expression)
    .replace(/^\s*\$\{\{/, "")
    .replace(/\}\}\s*$/, "");
  const tokens = tokenize(text);
  let pos = 0;
  const isOp = (op) => tokens[pos]?.op === op;
  const lookup = (path) =>
    path.split(".").reduce((value, key) => (value == null ? undefined : value[key]), ctx);
  function primary() {
    const t = tokens[pos++];
    assert.ok(t, `unexpected end of ${text}`);
    if (t.op === "(") {
      const value = or();
      assert.ok(isOp(")"), `missing ) in ${text}`);
      pos++;
      return value;
    }
    if (t.str !== undefined) return t.str;
    if (t.num !== undefined) return t.num;
    assert.ok(t.id, `unexpected token in ${text}`);
    if (t.id === "true" || t.id === "false") return t.id === "true";
    if (!isOp("(")) return lookup(t.id);
    pos++;
    const args = [];
    while (!isOp(")")) {
      args.push(or());
      if (isOp(",")) pos++;
    }
    pos++;
    if (Object.hasOwn(STATUS, t.id)) return STATUS[t.id];
    assert.equal(t.id, "startsWith", `unsupported function ${t.id}`);
    return String(args[0] ?? "")
      .toLowerCase()
      .startsWith(String(args[1] ?? "").toLowerCase());
  }
  function compare() {
    const left = primary();
    if (isOp("==") || isOp("!=")) {
      const op = tokens[pos++].op;
      const equal = loose(left, primary());
      return op === "==" ? equal : !equal;
    }
    return left;
  }
  function unary() {
    if (isOp("!")) {
      pos++;
      return !truthy(unary());
    }
    return compare();
  }
  function and() {
    let value = unary();
    while (isOp("&&")) {
      pos++;
      const right = unary();
      value = truthy(value) ? right : value;
    }
    return value;
  }
  function or() {
    let value = and();
    while (isOp("||")) {
      pos++;
      const right = and();
      value = truthy(value) ? value : right;
    }
    return value;
  }
  const value = or();
  assert.equal(pos, tokens.length, `trailing tokens in ${text}`);
  return value;
}

/** A candidate push of the omni-queue App, as the jobs see it after the changes job. */
const CANDIDATE_PUSH = {
  github: {
    event_name: "push",
    ref: "refs/heads/omni-queue/release-v3.8.55/b1-0123456789ab",
    event: {},
  },
  needs: { changes: { outputs: { queueCandidate: "false", code: "true" } } },
};
const PULL_REQUEST = {
  github: {
    event_name: "pull_request",
    ref: "refs/pull/7/merge",
    event: { pull_request: { draft: false } },
  },
  needs: { changes: { outputs: { queueCandidate: "false", code: "true" } } },
};

const isCheckout = (step) => String(step.uses ?? "").startsWith("actions/checkout@");
const depthOf = (step) => step.with?.["fetch-depth"] ?? DEFAULT;
const runs = (job) => (job.steps ?? []).filter((s) => typeof s.run === "string");
const runsOnCandidate = (step) => !String(step.if ?? "").includes(NOT_ON_CANDIDATE);
// A fetch that brings history: --depth above 1, --deepen, --unshallow, --shallow-since/exclude.
const DEEP_FETCH = /--depth[= ](?!1\b)\d+|--deepen|--unshallow|--shallow-(since|exclude)/;

for (const [file, jobs] of Object.entries(TABLE)) {
  test(`${file}: every job with a checkout is in the depth table, at its depth`, () => {
    const wf = workflow(file);
    const withCheckout = Object.entries(wf.jobs).filter(([, job]) =>
      (job.steps ?? []).some(isCheckout)
    );
    assert.deepEqual(
      withCheckout.map(([id]) => id).sort(),
      Object.keys(jobs).sort(),
      "a job gained or lost a checkout: classify its depth in TABLE"
    );
    for (const [id, job] of withCheckout) {
      const depths = job.steps.filter(isCheckout).map(depthOf);
      const expected = [jobs[id].depth].flat();
      assert.deepEqual(depths, expected, `${file} ${id}: fetch-depth`);
    }
  });

  test(`${file}: a full-history job still runs the steps that need the history`, () => {
    const wf = workflow(file);
    for (const [id, row] of Object.entries(jobs)) {
      const holdsHistory =
        row.depth === 0 || row.depth === CANDIDATE_SHALLOW || Boolean(row.historyFetch);
      const reasons = Object.keys({ ...row.history, ...row.historyUses }).length;
      assert.equal(holdsHistory, reasons > 0, `${file} ${id}: history needs a named reason`);
      if (row.historyFetch) {
        const fetches = wf.jobs[id].steps.filter((s) => s.name === row.historyFetch);
        assert.equal(fetches.length, 1, `${file} ${id}: one step named ${row.historyFetch}`);
      }
      for (const [prefix, why] of Object.entries(row.historyUses ?? {})) {
        const found = wf.jobs[id].steps.some((s) => String(s.uses ?? "").startsWith(prefix));
        assert.ok(found, `${file} ${id}: no step uses ${prefix} (${why}) any more`);
      }
      for (const [text, why] of Object.entries(row.history ?? {})) {
        const found = runs(wf.jobs[id]).some((s) => s.run.includes(text));
        assert.ok(found, `${file} ${id}: no step runs ${JSON.stringify(text)} (${why}) any more`);
      }
    }
  });

  test(`${file}: no shallow job deepens its clone in a step`, () => {
    const wf = workflow(file);
    for (const [id, row] of Object.entries(jobs)) {
      if (row.depth === 0) continue;
      for (const step of runs(wf.jobs[id])) {
        // The one declared history fetch of a job is pinned, and run, by its own tests below.
        if (row.historyFetch && step.name === row.historyFetch) continue;
        assert.doesNotMatch(step.run, DEEP_FETCH, `${file} ${id}: ${step.name ?? step.run}`);
      }
    }
  });
}

test("the candidate-shallow depth is 1 on a candidate push and 0 on every other event", () => {
  assert.equal(evaluate(CANDIDATE_SHALLOW, CANDIDATE_PUSH), 1);
  assert.equal(evaluate(CANDIDATE_SHALLOW, PULL_REQUEST), 0);
  const main = { github: { event_name: "push", ref: "refs/heads/main", event: {} } };
  assert.equal(evaluate(CANDIDATE_SHALLOW, main), 0);
});

test("a job shallow on a candidate runs there only steps that read no history", () => {
  for (const [file, jobs] of Object.entries(TABLE)) {
    const wf = workflow(file);
    for (const [id, row] of Object.entries(jobs)) {
      if (row.depth !== CANDIDATE_SHALLOW) continue;
      const listed = new Set();
      for (const step of runs(wf.jobs[id]).filter(runsOnCandidate)) {
        const text = step.run.trim();
        const exact = Object.hasOwn(row.candidateRuns ?? {}, text);
        const prefix = Object.keys(row.candidateRunPrefixes ?? {}).find((p) => text.startsWith(p));
        assert.ok(
          exact || prefix,
          `${file} ${id}: step ${JSON.stringify(step.name ?? text)} runs on a depth-1 candidate ` +
            "checkout; list it in TABLE.candidateRuns with why it needs no history, or keep it " +
            `off candidates (if: ${NOT_ON_CANDIDATE})`
        );
        listed.add(exact ? text : prefix);
      }
      const stale = [
        ...Object.keys(row.candidateRuns ?? {}),
        ...Object.keys(row.candidateRunPrefixes ?? {}),
      ].filter((t) => !listed.has(t));
      assert.deepEqual(stale, [], `${file} ${id}: TABLE lists steps the job no longer runs`);
    }
  }
});

test("Quality Gates (Extended) fetches the candidate base commit alone before the OpenAPI gate", () => {
  const job = workflow("ci.yml").jobs["quality-extended"];
  assert.ok([job.needs].flat().includes("changes"), "receives the candidate base");
  const fetch = job.steps.findIndex((s) => s.name === "Fetch the omni-queue candidate base commit");
  const openapi = job.steps.findIndex((s) =>
    String(s.run).startsWith("npm run check:openapi-breaking")
  );
  assert.ok(fetch > 0 && fetch < openapi, "the base fetch runs before the OpenAPI gate");
  const step = job.steps[fetch];
  assert.equal(step.if, "startsWith(github.ref, 'refs/heads/omni-queue/')");
  assert.equal(step.env.BASE_SHA, "${{ needs.changes.outputs.candidateBase }}");
  assert.match(step.run, /git fetch --no-tags --depth=1 origin "\$BASE_SHA"/);
});

test("Merge integrity leaves the generated-skills gate to Lint on a candidate", () => {
  // On a depth-1 checkout check:agent-skills-sync cannot resolve its base and SKIPs
  // (tests/unit/build/merge-integrity-full-history.test.mjs). Lint runs the same command on
  // every candidate push, with the complete history of the candidate and of its base branch,
  // under Gate / CI.
  const mi = workflow("quality.yml").jobs["merge-integrity"];
  const skills = mi.steps.find((s) => s.run === "npm run check:agent-skills-sync");
  assert.equal(skills.if, "${{ " + NOT_ON_CANDIDATE + " }}");
  const lint = workflow("ci.yml").jobs.lint;
  const lintFetch = lint.steps.findIndex((s) => s.name === LINT_HISTORY_FETCH);
  assert.equal(lintFetch, lint.steps.findIndex(isCheckout) + 1, "Lint fetches the history");
  assert.equal(lint.steps[lintFetch].if, undefined, "on a candidate push too");
  assert.equal(truthy(evaluate(lint.if, CANDIDATE_PUSH)), true, "Lint runs on a candidate push");
  // Control: the same condition is false for a draft pull request (evaluated, not text-matched).
  const draft = structuredClone(PULL_REQUEST);
  draft.github.event.pull_request.draft = true;
  assert.equal(truthy(evaluate(lint.if, draft)), false, "a draft pull request skips Lint");
  const lintSkills = lint.steps.findIndex((s) => s.run === "npm run check:agent-skills-sync");
  assert.ok(lintSkills > lintFetch, "Lint runs the generated-skills gate, after the fetch");
  assert.equal(
    truthy(evaluate(lint.steps[lintSkills].if ?? "success()", CANDIDATE_PUSH)),
    true,
    "Lint's copy runs on a candidate push"
  );
  // ...and Merge integrity's copy runs everywhere else.
  assert.equal(truthy(evaluate(skills.if, CANDIDATE_PUSH)), false);
  assert.equal(truthy(evaluate(skills.if, PULL_REQUEST)), true);
});

test("Package Artifact pins its provenance ref to the stamped commit, not to a moving branch", () => {
  const job = workflow("ci.yml").jobs["package-artifact"];
  const stamp = job.steps.find((s) => String(s.run ?? "").includes("write-build-sha.mjs"));
  const ref = job.steps.find((s) => s.id === "provenance-ref");
  // The SHA the build stamps is the SHA the ancestry probe is pointed at: a branch that moved
  // after the run started cannot turn the probe red, and no history is fetched to tolerate it.
  assert.equal(ref.env.STAMPED_SHA, stamp.env.OMNIROUTE_BUILD_SHA);
  assert.match(ref.run, /echo "ref=\$STAMPED_SHA" >> "\$GITHUB_OUTPUT"/);
  // A value that is not a full commit SHA fails the step before any git call.
  const guard = ref.run.indexOf('if [[ ! "$STAMPED_SHA" =~ ^[0-9a-f]{40}$ ]]; then');
  assert.ok(guard >= 0, "the step validates STAMPED_SHA");
  assert.ok(guard < ref.run.indexOf("git "), "the guard comes before any git call");
  assert.match(ref.run.slice(guard).split("fi")[0], /exit 1/);
  const fetches = ref.run.split("\n").filter((line) => /git fetch\s+-/.test(line));
  assert.ok(fetches.length > 0, "a pull request's head commit is fetched when absent");
  for (const line of fetches)
    assert.match(line, /git fetch --no-tags --depth=1 origin "\$STAMPED_SHA"/);
  const pack = job.steps.find((s) => s.run === "npm run check:pack-artifact");
  assert.equal(pack.env.OMNIROUTE_RELEASE_REF, "${{ steps.provenance-ref.outputs.ref }}");
});

// ───── Lint: depth 1, then the complete history of the tested commit and of one base branch.
//
// The static contract first. Then the step itself, RUN with bash against real git: a bare origin
// served over file://, and a runner checkout made the way actions/checkout makes one at
// fetch-depth 1 (init, fetch --depth=1 of the tested SHA, checkout).

const lintSteps = () => workflow("ci.yml").jobs.lint.steps;
const lintFetchIndex = (steps) => steps.findIndex((s) => s.name === LINT_HISTORY_FETCH);
const lintFetchStep = () => lintSteps()[lintFetchIndex(lintSteps())];

test("Lint: the history fetch is the step right after the depth-1 checkout, on every event", () => {
  const steps = lintSteps();
  const checkout = steps.findIndex(isCheckout);
  assert.equal(steps[checkout].with["persist-credentials"], false, "the fetch is anonymous");
  const at = lintFetchIndex(steps);
  assert.equal(at, checkout + 1, "right after the checkout");
  const step = steps[at];
  assert.equal(step.if, undefined, "it runs on every event");
  assert.equal(step["continue-on-error"], undefined, "a failed fetch fails the job");
  // Lint is a deterministic check of the merge queue: a failure in a step of its own blames the
  // batch at once, with no re-run. The fetch fails on the network, like actions/checkout, so the
  // queue must read its name as a preparation step, as it reads "Run actions/checkout@…".
  assert.equal(isSetupStep(step.name), true, "the queue re-runs a job that failed in this step");
  // Values reach the script through the environment, never as ${{ }} inside it (Hard Rule #13).
  assert.doesNotMatch(step.run, /\$\{\{/);
  // The base commit two gates receive by SHA: the expression the boundary ratchet uses.
  const boundary = steps.find((s) => s.name === "Boundary ratchet (open-sse → src)");
  assert.deepEqual(step.env, { BASE_SHA: boundary.env.PR_BASE_SHA });
  assert.equal(
    step.env.BASE_SHA,
    "${{ github.event.pull_request.base.sha || needs.changes.outputs.candidateBase }}"
  );
  // Every step that reads history comes after it.
  for (const text of Object.keys(TABLE["ci.yml"].lint.history)) {
    const first = steps.findIndex((s) => String(s.run ?? "").includes(text));
    assert.ok(first > at, `${JSON.stringify(text)} runs after the history fetch`);
  }
});

test("Lint: one fetch, of the tested commit and the base branch, complete and tried 3 times", () => {
  const { run } = lintFetchStep();
  const fetches = run.split("\n").filter((line) => /\bgit fetch\b/.test(line));
  assert.deepEqual(
    fetches.map((line) => line.trim()),
    ['retry git fetch --no-tags --unshallow origin "${refspecs[@]}" || exit 1']
  );
  // The two refs, named: the tested commit by SHA, the base branch into origin/<base>.
  assert.match(run, /^refspecs=\("\$GITHUB_SHA"\)$/m);
  assert.match(run, /refspecs\+=\("\+refs\/heads\/\$base:refs\/remotes\/origin\/\$base"\)/);
  // Their complete history and nothing else: no depth window, no partial clone, no wildcard, no tag.
  assert.doesNotMatch(run, /--depth|--deepen|--shallow-|--filter|refs\/heads\/\*|refs\/tags/);
  // The 3 attempts of the neighbouring steps (waits of 2 s, then 5 s), then a failure.
  assert.match(run, /for attempt in 1 2 3; do/);
  assert.match(run, /if \[ "\$attempt" -eq 3 \]; then\n\s+echo "::error::[^\n]*after 3 attempts"/);
  assert.match(run, /sleep "\$\(\(attempt \* 3 - 1\)\)"/);
  // The step never ends on a shallow repository.
  assert.match(run, /git rev-parse --is-shallow-repository/);
});

const HISTORY_BASE = "release/v1.2.3";
// The real git, except: the first $FAIL_FETCHES fetches fail, and with $NOOP_FETCH a fetch
// succeeds without fetching.
const FAKE_GIT = [
  "#!/usr/bin/env bash",
  'if [ "$1" = fetch ]; then',
  '  count=$(($(cat "$FETCH_COUNT" 2>/dev/null || echo 0) + 1))',
  '  echo "$count" > "$FETCH_COUNT"',
  '  if [ "$count" -le "${FAIL_FETCHES:-0}" ]; then',
  '    echo "fatal: simulated network error" >&2',
  "    exit 128",
  "  fi",
  '  if [ -n "${NOOP_FETCH:-}" ]; then exit 0; fi',
  "fi",
  'exec "$REAL_GIT" "$@"',
  "",
].join("\n");
const FAKE_SLEEP = '#!/usr/bin/env bash\necho "$1" >> "$SLEEP_LOG"\n';

/**
 * An origin with: the base branch (b1 → b2 → b3, also main), a pull request branched at b1
 * (p1 → p2) with its merge commit on the base tip (refs/pull/7/merge), a queue candidate composed
 * on b2 (the base moved to b3 afterwards), a candidate whose package.json names a version with no
 * release branch, and a branch and a tag no gate reads.
 */
function historySandbox(t) {
  const root = mkdtempSync(join(tmpdir(), "lint-history-fetch-"));
  t.after(() => rmSync(root, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }));
  writeFileSync(join(root, "gitconfig"), "");
  // No inherited GIT_* (the suite can run inside a git hook), no user or system configuration.
  const env = Object.fromEntries(
    Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_"))
  );
  Object.assign(env, {
    GIT_CONFIG_NOSYSTEM: "1",
    GIT_CONFIG_GLOBAL: join(root, "gitconfig"),
    GIT_TERMINAL_PROMPT: "0",
    HOME: root,
    LC_ALL: "C",
    GIT_AUTHOR_NAME: "Sandbox Dev",
    GIT_AUTHOR_EMAIL: "dev@example.invalid",
    GIT_COMMITTER_NAME: "Sandbox Dev",
    GIT_COMMITTER_EMAIL: "dev@example.invalid",
  });
  const tryGit = (cwd, ...args) => spawnSync("git", args, { cwd, env, encoding: "utf8" });
  const git = (cwd, ...args) => {
    const res = tryGit(cwd, ...args);
    assert.equal(res.status, 0, `git ${args.join(" ")}: ${res.stderr}`);
    return res.stdout.trim();
  };

  const origin = join(root, "origin.git");
  const work = join(root, "work");
  git(root, "init", "--quiet", "--bare", origin);
  // GitHub serves a commit by SHA (the merge commit of a pull request, a candidate).
  git(origin, "config", "uploadpack.allowAnySHA1InWant", "true");
  git(root, "init", "--quiet", "--initial-branch=seed", work);
  git(work, "remote", "add", "origin", origin);
  let serial = 0;
  const commit = (from, file, content) => {
    if (from) git(work, "checkout", "--quiet", "--detach", from);
    writeFileSync(join(work, file), content);
    git(work, "add", "--all");
    git(work, "commit", "--quiet", "-m", `write ${file} (${++serial})`);
    return git(work, "rev-parse", "HEAD");
  };
  const merge = (first, second) => {
    git(work, "checkout", "--quiet", "--detach", first);
    git(work, "merge", "--quiet", "--no-ff", "-m", `merge (${++serial})`, second);
    return git(work, "rev-parse", "HEAD");
  };
  const publish = (sha, ref) => git(work, "push", "--quiet", "origin", `${sha}:${ref}`);
  const manifest = (version) => `${JSON.stringify({ name: "sandbox", version })}\n`;

  const b1 = commit(null, "package.json", manifest("1.2.3"));
  const b2 = commit(b1, "base.txt", "2\n");
  const b3 = commit(b2, "base.txt", "3\n");
  const p1 = commit(b1, "pr.txt", "1\n");
  const p2 = commit(p1, "pr.txt", "2\n");
  const unrelated = commit(b1, "other.txt", "x\n");
  publish(b3, `refs/heads/${HISTORY_BASE}`);
  publish(b3, "refs/heads/main");
  publish(unrelated, "refs/heads/feat/unrelated");
  publish(b1, "refs/tags/v1.0.0");
  const prMerge = merge(b3, p2);
  publish(prMerge, "refs/pull/7/merge");
  const candidate = merge(b2, p2);
  const candidateBranch = `omni-queue/release-v1.2.3/b1-${candidate.slice(0, 12)}`;
  publish(candidate, `refs/heads/${candidateBranch}`);
  const stray = commit(b2, "package.json", manifest("9.9.9"));
  const strayBranch = `omni-queue/release-v9.9.9/b2-${stray.slice(0, 12)}`;
  publish(stray, `refs/heads/${strayBranch}`);

  const bin = join(root, "bin");
  mkdirSync(bin);
  writeFileSync(join(bin, "git"), FAKE_GIT, { mode: 0o755 });
  writeFileSync(join(bin, "sleep"), FAKE_SLEEP, { mode: 0o755 });
  const realGit = spawnSync("bash", ["-c", "command -v git"], { env, encoding: "utf8" });
  const script = join(root, "step.sh");
  writeFileSync(script, lintFetchStep().run);

  return {
    git,
    tryGit,
    origin,
    commits: { b1, b2, b3, p2, unrelated, prMerge, candidate, stray },
    candidateBranch,
    strayBranch,
    /** What actions/checkout leaves at fetch-depth 1: the tested commit alone, checked out. */
    checkout(sha, tracking) {
      const dir = join(root, `runner-${++serial}`);
      git(root, "init", "--quiet", dir);
      git(dir, "remote", "add", "origin", pathToFileURL(origin).href);
      git(dir, "fetch", "--quiet", "--no-tags", "--depth=1", "origin", `+${sha}:${tracking}`);
      git(dir, "checkout", "--quiet", "--force", "--detach", tracking);
      assert.equal(git(dir, "rev-parse", "--is-shallow-repository"), "true");
      assert.equal(git(dir, "rev-list", "--count", "HEAD"), "1", "the tested commit only");
      return dir;
    },
    /** Runs the step as the runner does (`bash -e`), with sleep recorded instead of slept. */
    runStep(dir, github, faults = {}) {
      const sleepLog = join(root, `sleeps-${++serial}`);
      writeFileSync(sleepLog, "");
      const res = spawnSync("bash", ["--noprofile", "--norc", "-e", script], {
        cwd: dir,
        encoding: "utf8",
        env: {
          ...env,
          PATH: `${bin}:${env.PATH}`,
          REAL_GIT: realGit.stdout.trim(),
          SLEEP_LOG: sleepLog,
          FETCH_COUNT: join(root, `fetches-${serial}`),
          GITHUB_BASE_REF: "",
          BASE_SHA: "",
          ...github,
          ...faults,
        },
      });
      return {
        code: res.status,
        out: `${res.stdout}${res.stderr}`,
        sleeps: readFileSync(sleepLog, "utf8").split("\n").filter(Boolean),
        shallow: git(dir, "rev-parse", "--is-shallow-repository"),
        refs: git(dir, "for-each-ref", "--format=%(refname)").split("\n"),
        commits: git(dir, "rev-list", "--count", "HEAD"),
      };
    },
  };
}

test("Lint history fetch, pull request: the merge commit and origin/<base>, complete, nothing else", (t) => {
  const s = historySandbox(t);
  const { b2, b3, prMerge, unrelated } = s.commits;
  const dir = s.checkout(prMerge, "refs/remotes/pull/7/merge");
  const res = s.runStep(dir, {
    GITHUB_EVENT_NAME: "pull_request",
    GITHUB_REF: "refs/pull/7/merge",
    GITHUB_SHA: prMerge,
    GITHUB_BASE_REF: HISTORY_BASE,
    BASE_SHA: b2,
  });
  assert.equal(res.code, 0, res.out);
  assert.equal(res.shallow, "false");
  // Every commit a full clone reaches from the merge commit: 3 of the base, 2 of the PR, itself.
  assert.equal(res.commits, s.git(s.origin, "rev-list", "--count", prMerge));
  assert.equal(res.commits, "6");
  // What the gates do next works, offline: the base as they resolve it, the three-dot diff, a
  // blob of the (older) event base.
  assert.deepEqual(resolvePrDiffBase({ env: { GITHUB_BASE_REF: HISTORY_BASE }, cwd: dir }), {
    sha: b3,
    ref: `origin/${HISTORY_BASE}`,
  });
  assert.equal(s.git(dir, "diff", "--name-only", `origin/${HISTORY_BASE}...HEAD`), "pr.txt");
  assert.equal(s.git(dir, "show", `${b2}:base.txt`), "2");
  // The two refs only: no other branch, no tag, none of their objects.
  assert.deepEqual(res.refs, [`refs/remotes/origin/${HISTORY_BASE}`, "refs/remotes/pull/7/merge"]);
  assert.notEqual(s.tryGit(dir, "cat-file", "-e", unrelated).status, 0);
});

test("Lint history fetch, candidate push: the base branch gateMode names, release/v<version>", (t) => {
  const s = historySandbox(t);
  const { b2, candidate } = s.commits;
  const dir = s.checkout(candidate, `refs/remotes/origin/${s.candidateBranch}`);
  const res = s.runStep(dir, {
    GITHUB_EVENT_NAME: "push",
    GITHUB_REF: `refs/heads/${s.candidateBranch}`,
    GITHUB_SHA: candidate,
    BASE_SHA: b2,
  });
  assert.equal(res.code, 0, res.out);
  assert.equal(res.shallow, "false");
  assert.equal(res.commits, "5", "b1, b2, the 2 commits of the PR and the queue merge");
  // check:agent-skills-sync and check:generated-artifacts resolve their base as they did in
  // the full clone: a candidate has no GITHUB_BASE_REF, so gateMode falls back to the release
  // line of package.json. Without that ref the first one SKIPs and passes.
  assert.deepEqual(resolvePrDiffBase({ env: {}, cwd: dir }), {
    sha: b2,
    ref: `origin/${HISTORY_BASE}`,
  });
  assert.deepEqual(res.refs, [
    `refs/remotes/origin/${s.candidateBranch}`,
    `refs/remotes/origin/${HISTORY_BASE}`,
  ]);

  // A merge group is the other event gateMode judges in pr mode with no GITHUB_BASE_REF.
  const group = "gh-readonly-queue/release/v1.2.3/pr-7-0123456789ab";
  const groupDir = s.checkout(candidate, `refs/remotes/origin/${group}`);
  const grouped = s.runStep(groupDir, {
    GITHUB_EVENT_NAME: "merge_group",
    GITHUB_REF: `refs/heads/${group}`,
    GITHUB_SHA: candidate,
  });
  assert.equal(grouped.code, 0, grouped.out);
  assert.equal(grouped.shallow, "false");
  assert.ok(grouped.refs.includes(`refs/remotes/origin/${HISTORY_BASE}`));
});

test("Lint history fetch: no base branch where the full clone had none to offer the gates", (t) => {
  const s = historySandbox(t);
  const { b2, b3, stray } = s.commits;
  // A candidate whose package.json version has no release branch on origin: the full clone had
  // no origin/release/v9.9.9 either. The history is still complete, and the step says so.
  let dir = s.checkout(stray, `refs/remotes/origin/${s.strayBranch}`);
  let res = s.runStep(dir, {
    GITHUB_EVENT_NAME: "push",
    GITHUB_REF: `refs/heads/${s.strayBranch}`,
    GITHUB_SHA: stray,
    BASE_SHA: b2,
  });
  assert.equal(res.code, 0, res.out);
  assert.equal(res.shallow, "false");
  assert.match(res.out, /^::warning::origin has no branch release\/v9\.9\.9/m);
  assert.deepEqual(res.refs, [`refs/remotes/origin/${s.strayBranch}`]);
  assert.equal(resolvePrDiffBase({ env: {}, cwd: dir }), null);
  // A push to main (release mode): no gate reads a base branch, so none is fetched, although
  // release/v1.2.3 exists on origin.
  dir = s.checkout(b3, "refs/remotes/origin/main");
  res = s.runStep(dir, {
    GITHUB_EVENT_NAME: "push",
    GITHUB_REF: "refs/heads/main",
    GITHUB_SHA: b3,
  });
  assert.equal(res.code, 0, res.out);
  assert.equal(res.shallow, "false");
  assert.equal(res.commits, "3");
  assert.deepEqual(res.refs, ["refs/remotes/origin/main"]);
});

test("Lint history fetch: retries a failed fetch, and fails rather than go on with less", (t) => {
  const s = historySandbox(t);
  const { b2, b3, prMerge, unrelated } = s.commits;
  const event = {
    GITHUB_EVENT_NAME: "pull_request",
    GITHUB_REF: "refs/pull/7/merge",
    GITHUB_SHA: prMerge,
    GITHUB_BASE_REF: HISTORY_BASE,
    BASE_SHA: b2,
  };
  const run = (github, faults) =>
    s.runStep(s.checkout(prMerge, "refs/remotes/pull/7/merge"), { ...event, ...github }, faults);

  // A transient error: the second attempt succeeds, after the 2 s wait.
  let res = run({}, { FAIL_FETCHES: "1" });
  assert.equal(res.code, 0, res.out);
  assert.deepEqual([res.shallow, res.commits, res.sleeps], ["false", "6", ["2"]]);

  // Three failures: the step fails, after waits of 2 s and 5 s.
  res = run({}, { FAIL_FETCHES: "3" });
  assert.equal(res.code, 1, res.out);
  assert.deepEqual(res.sleeps, ["2", "5"]);
  assert.match(res.out, /^::error::git fetch [^\n]* failed after 3 attempts$/m);

  // The base branch of the pull request is not on origin: the same three attempts, then a failure.
  res = run({ GITHUB_BASE_REF: "release/v0.0.0" });
  assert.equal(res.code, 1, res.out);
  assert.deepEqual(res.sleeps, ["2", "5"]);

  // A fetch that reports success and leaves the repository shallow.
  res = run({}, { NOOP_FETCH: "1" });
  assert.equal(res.code, 1, res.out);
  assert.match(res.out, /^::error::the repository is still shallow/m);

  // A base commit the gates would receive by SHA and not find.
  res = run({ BASE_SHA: unrelated });
  assert.equal(res.code, 1, res.out);
  assert.match(
    res.out,
    new RegExp(`^::error::base commit ${unrelated} is not in the fetched history`, "m")
  );

  // A checkout that is not the tested commit.
  res = run({ GITHUB_SHA: b3 });
  assert.equal(res.code, 1, res.out);
  assert.match(res.out, /^::error::the checkout is not at the tested commit/m);
});

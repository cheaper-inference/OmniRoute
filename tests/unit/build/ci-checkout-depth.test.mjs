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
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { load } from "js-yaml";

const ROOT = new URL("../../../", import.meta.url);
const workflow = (name) => load(readFileSync(new URL(`.github/workflows/${name}`, ROOT), "utf8"));

/** Depth 1 on an omni-queue candidate push, the full clone on every other event. */
const CANDIDATE_SHALLOW = "${{ startsWith(github.ref, 'refs/heads/omni-queue/') && 1 || 0 }}";
const NOT_ON_CANDIDATE = "!startsWith(github.ref, 'refs/heads/omni-queue/')";
const DEFAULT = "(default: 1)";

// depth: the checkout's fetch-depth (DEFAULT when absent). history / historyUses: text of the run
// steps (or the action) that read history, each with the reason (jobs that keep the full clone). candidateRuns: for a job shallow on
// a candidate, every run step that can run there, with the reason it needs no history.
const TABLE = {
  "ci.yml": {
    changes: { depth: 1, why: "two trees; candidate-base.mjs walks the first-parent chain" },
    lint: {
      depth: 0,
      history: {
        "npm run check:provider-asset-provenance":
          "proves config/providers auditedCommit is an ancestor of HEAD",
        'npm run check:ai-attribution -- --range "$CANDIDATE_BASE..$GITHUB_SHA"':
          "reads every commit of the batch, the PR branches included",
        "npm run check:test-masking": "diffs <base>...HEAD, which needs the merge base",
        "npm run check:agent-skills-sync": "resolves its diff base with git merge-base",
        "npm run check:generated-artifacts": "resolves its diff base with git merge-base",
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
    "candidate-preflight": {
      depth: 1,
      why: "static gates of the working tree; the boundary gate's base commit is fetched alone",
    },
    "package-artifact": { depth: DEFAULT, why: "provenance ref = the stamped commit itself" },
    "electron-package-smoke": { depth: DEFAULT, why: "packages the build artifact" },
    "install-scripts-policy": {
      depth: 1,
      why: "reads the tracked lockfiles and the reviewed install-scripts list of the working tree",
    },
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
      const keepsFullClone = row.depth === 0 || row.depth === CANDIDATE_SHALLOW;
      const reasons = Object.keys({ ...row.history, ...row.historyUses }).length;
      assert.equal(keepsFullClone, reasons > 0, `${file} ${id}: a full clone needs a named reason`);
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
  // every candidate push, with the full clone, under Gate / CI.
  const mi = workflow("quality.yml").jobs["merge-integrity"];
  const skills = mi.steps.find((s) => s.run === "npm run check:agent-skills-sync");
  assert.equal(skills.if, "${{ " + NOT_ON_CANDIDATE + " }}");
  const lint = workflow("ci.yml").jobs.lint;
  assert.equal(lint.steps.find(isCheckout).with["fetch-depth"], 0);
  assert.equal(truthy(evaluate(lint.if, CANDIDATE_PUSH)), true, "Lint runs on a candidate push");
  // Control: the same condition is false for a draft pull request (evaluated, not text-matched).
  const draft = structuredClone(PULL_REQUEST);
  draft.github.event.pull_request.draft = true;
  assert.equal(truthy(evaluate(lint.if, draft)), false, "a draft pull request skips Lint");
  const lintSkills = lint.steps.find((s) => s.run === "npm run check:agent-skills-sync");
  assert.ok(lintSkills, "Lint runs the generated-skills gate");
  assert.equal(
    truthy(evaluate(lintSkills.if ?? "success()", CANDIDATE_PUSH)),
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

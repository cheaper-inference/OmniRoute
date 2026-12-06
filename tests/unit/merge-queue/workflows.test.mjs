// omni-queue WP5: the queue's own workflow (omni-queue.yml) and the candidate profile of
// ci.yml / quality.yml on `push` to omni-queue/**, plus the guarantee that no deploy or
// publication workflow ever fires for a candidate ref.
//
// Guards are EVALUATED, not string-matched: a small GitHub Actions expression evaluator (value
// semantics of && / ||, loose ==, case-insensitive startsWith, fromJSON) runs every `if:` and
// `runs-on:` against concrete event contexts. It never executes workflow text as code.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  chmodSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { load } from "js-yaml";
import {
  baseCheckRef,
  batchIdFor,
  botIdentity,
  candidateRef,
  preflightIdFor,
} from "../../../scripts/merge-queue/contracts.mjs";
import { normalizeCheckName } from "../../../scripts/merge-queue/classify.mjs";
import { signingKeyPath } from "../../../scripts/merge-queue/compose.mjs";
import { TICK_ACTIONS } from "../../../scripts/merge-queue/tick.mjs";
import { evaluateAdmission } from "../../../scripts/quality/admission-verdict.mjs";

const ROOT = new URL("../../../", import.meta.url);
const WORKFLOW_DIR = new URL(".github/workflows/", ROOT);
const readText = (rel) => readFileSync(new URL(rel, ROOT), "utf8");
const loadWorkflow = (name) => load(readFileSync(new URL(name, WORKFLOW_DIR), "utf8"));
const WORKFLOW_FILES = readdirSync(WORKFLOW_DIR)
  .filter((f) => /\.ya?ml$/.test(f))
  .sort();
const policy = JSON.parse(readText("config/quality/admission-policy.json"));

const CANDIDATE_SHA = "0123456789ab".padEnd(40, "d");
const CANDIDATE_BRANCH = candidateRef("release/v3.8.54", "b1", CANDIDATE_SHA);
const CANDIDATE_REF = `refs/heads/${CANDIDATE_BRANCH}`;
const BASE_SHA = "b".repeat(40);
const OMNI_QUEUE_EXCLUSION = "!startsWith(github.ref, 'refs/heads/omni-queue/')";
const SHA_PIN = /^[^@\s]+@[0-9a-f]{40}$/;

// ───────────────────────────── expression evaluator ─────────────────────────────

const isRecord = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const truthy = (v) => !(v === false || v === 0 || v === "" || v === null || Number.isNaN(v));
const toNumber = (v) => {
  if (v === null) return 0;
  if (typeof v === "boolean") return v ? 1 : 0;
  if (typeof v === "number") return v;
  if (typeof v === "string") return v.trim() === "" ? 0 : Number(v);
  return Number.NaN;
};
function looseEqual(a, b) {
  if (typeof a === "string" && typeof b === "string") return a.toLowerCase() === b.toLowerCase();
  if (typeof a === typeof b) return a === b;
  return toNumber(a) === toNumber(b);
}

function tokenize(text) {
  const tokens = [];
  let i = 0;
  while (i < text.length) {
    const ch = text[i];
    if (/\s/.test(ch)) {
      i++;
    } else if (ch === "'") {
      let value = "";
      i++;
      for (;;) {
        assert.ok(i < text.length, `unterminated string in: ${text}`);
        if (text[i] === "'" && text[i + 1] === "'") {
          value += "'";
          i += 2;
        } else if (text[i] === "'") {
          i++;
          break;
        } else value += text[i++];
      }
      tokens.push({ type: "str", value });
    } else if (/[0-9]/.test(ch)) {
      const m = /^[0-9]+(?:\.[0-9]+)?/.exec(text.slice(i));
      tokens.push({ type: "num", value: Number(m[0]) });
      i += m[0].length;
    } else if (/[A-Za-z_]/.test(ch)) {
      const m = /^[A-Za-z_][A-Za-z0-9_-]*/.exec(text.slice(i));
      tokens.push({ type: "id", value: m[0] });
      i += m[0].length;
    } else {
      const two = text.slice(i, i + 2);
      if (["==", "!=", "<=", ">=", "&&", "||"].includes(two)) {
        tokens.push({ type: "op", value: two });
        i += 2;
      } else if ("!<>().,[]*".includes(ch)) {
        tokens.push({ type: "op", value: ch });
        i++;
      } else assert.fail(`unsupported character ${JSON.stringify(ch)} in: ${text}`);
    }
  }
  return tokens;
}

function parse(text) {
  const tokens = tokenize(text);
  let pos = 0;
  const peek = () => tokens[pos];
  const isOp = (v) => peek()?.type === "op" && peek().value === v;
  const expect = (v) => {
    assert.ok(isOp(v), `expected ${v} in: ${text}`);
    pos++;
  };
  function primary() {
    const t = tokens[pos++];
    assert.ok(t, `unexpected end of: ${text}`);
    if (t.type === "op" && t.value === "!") return { k: "not", e: primary() };
    if (t.type === "op" && t.value === "(") {
      const e = or();
      expect(")");
      return postfix(e);
    }
    if (t.type === "str" || t.type === "num") return { k: "lit", v: t.value };
    assert.equal(t.type, "id", `unexpected token ${t.value} in: ${text}`);
    if (t.value === "true" || t.value === "false") return { k: "lit", v: t.value === "true" };
    if (t.value === "null") return { k: "lit", v: null };
    if (isOp("(")) {
      pos++;
      const args = [];
      while (!isOp(")")) {
        args.push(or());
        if (isOp(",")) pos++;
      }
      expect(")");
      return postfix({ k: "call", name: t.value, args });
    }
    return postfix({ k: "ctx", name: t.value });
  }
  function postfix(node) {
    let e = node;
    for (;;) {
      if (isOp(".")) {
        pos++;
        const t = tokens[pos++];
        assert.ok(t && (t.type === "id" || (t.type === "op" && t.value === "*")), text);
        e = { k: "prop", e, key: { k: "lit", v: t.value } };
      } else if (isOp("[")) {
        pos++;
        const key = or();
        expect("]");
        e = { k: "prop", e, key };
      } else return e;
    }
  }
  function comparison() {
    let left = primary();
    while (peek()?.type === "op" && ["==", "!=", "<", ">", "<=", ">="].includes(peek().value)) {
      const op = tokens[pos++].value;
      left = { k: "cmp", op, a: left, b: primary() };
    }
    return left;
  }
  function and() {
    let left = comparison();
    while (isOp("&&")) {
      pos++;
      left = { k: "and", a: left, b: comparison() };
    }
    return left;
  }
  function or() {
    let left = and();
    while (isOp("||")) {
      pos++;
      left = { k: "or", a: left, b: and() };
    }
    return left;
  }
  const ast = or();
  assert.equal(pos, tokens.length, `trailing tokens in: ${text}`);
  return ast;
}

// Object filter (`labels.*.name`): `.*` selects every element, the next key maps over them.
const FILTERED = Symbol("object filter");
const filtered = (values) => Object.assign(values, { [FILTERED]: true });

const FUNCTIONS = {
  startsWith: (a, b) =>
    String(a ?? "")
      .toLowerCase()
      .startsWith(String(b ?? "").toLowerCase()),
  endsWith: (a, b) =>
    String(a ?? "")
      .toLowerCase()
      .endsWith(String(b ?? "").toLowerCase()),
  contains: (a, b) =>
    Array.isArray(a)
      ? a.some((x) => looseEqual(x, b))
      : String(a ?? "")
          .toLowerCase()
          .includes(String(b ?? "").toLowerCase()),
  format: (fmt, ...args) => String(fmt).replace(/\{(\d+)\}/g, (_, n) => String(args[n] ?? "")),
  fromJSON: (s) => JSON.parse(String(s)),
  toJSON: (v) => JSON.stringify(v),
  hashFiles: () => "",
};

/**
 * The key of `obj` named `key`, compared as GitHub compares property names (case-insensitively),
 * or null. An exact match first (a Proxy context answers any name).
 */
function keyOf(obj, key) {
  if (typeof key !== "string") return key in obj ? key : null;
  if (key in obj) return key;
  const lower = key.toLowerCase();
  return Object.keys(obj).find((k) => k.toLowerCase() === lower) ?? null;
}

function evaluate(node, ctx) {
  switch (node.k) {
    case "lit":
      return node.v;
    case "not":
      return !truthy(evaluate(node.e, ctx));
    case "and": {
      const a = evaluate(node.a, ctx);
      return truthy(a) ? evaluate(node.b, ctx) : a;
    }
    case "or": {
      const a = evaluate(node.a, ctx);
      return truthy(a) ? a : evaluate(node.b, ctx);
    }
    case "cmp": {
      const a = evaluate(node.a, ctx);
      const b = evaluate(node.b, ctx);
      if (node.op === "==") return looseEqual(a, b);
      if (node.op === "!=") return !looseEqual(a, b);
      const [x, y] = [toNumber(a), toNumber(b)];
      return { "<": x < y, ">": x > y, "<=": x <= y, ">=": x >= y }[node.op];
    }
    case "ctx": {
      const root = keyOf(ctx, node.name);
      assert.ok(root !== null, `unknown context root: ${node.name}`);
      return ctx[root];
    }
    case "prop": {
      const obj = evaluate(node.e, ctx);
      const key = evaluate(node.key, ctx);
      if (obj === null || typeof obj !== "object") return null;
      if (key === "*") return filtered(Array.isArray(obj) ? [...obj] : Object.values(obj));
      if (obj[FILTERED]) {
        return filtered(
          obj.filter((x) => isRecord(x) && keyOf(x, key) !== null).map((x) => x[keyOf(x, key)])
        );
      }
      const own = keyOf(obj, key);
      return own === null ? null : (obj[own] ?? null);
    }
    case "call": {
      if (node.name === "always") return true;
      if (node.name === "cancelled") return ctx.__cancelled ?? false;
      if (node.name === "failure") return false;
      if (node.name === "success") return ctx.__success ?? true;
      assert.ok(Object.hasOwn(FUNCTIONS, node.name), `unsupported function ${node.name}`);
      return FUNCTIONS[node.name](...node.args.map((a) => evaluate(a, ctx)));
    }
    default:
      throw new Error(`bad node ${node.k}`);
  }
}

/** Value of a workflow field: `${{ expr }}` alone → value; mixed text → string; else literal. */
function render(value, ctx) {
  if (typeof value !== "string") return value;
  const whole = /^\s*\$\{\{([\s\S]*)\}\}\s*$/.exec(value);
  if (whole && !whole[1].includes("}}")) return evaluate(parse(whole[1]), ctx);
  return value.replace(/\$\{\{([\s\S]*?)\}\}/g, (_, e) => String(evaluate(parse(e), ctx) ?? ""));
}

/** An `if:` is an expression with or without the `${{ }}` wrapper. */
function condition(expr, ctx) {
  if (expr === undefined) return true;
  if (typeof expr === "boolean") return expr;
  const text = String(expr).trim();
  return truthy(text.includes("${{") ? render(text, ctx) : evaluate(parse(text), ctx));
}

const STATUS_FN = /\b(always|cancelled|failure|success)\(\)/;

/** Whether a job runs, given every dependency's own scheduling (dependencies succeed). */
function scheduledJobs(wf, ctx) {
  const memo = new Map();
  const visit = (id) => {
    if (memo.has(id)) return memo.get(id);
    const job = wf.jobs[id];
    assert.ok(job, `unknown job ${id}`);
    const needs = [job.needs ?? []].flat();
    // Visit every dependency first (no short-circuit): each needs.<dep>.result is independent.
    const depsOk = needs.map(visit).every(Boolean);
    const needsCtx = Object.fromEntries(
      needs.map((dep) => [
        dep,
        { result: memo.get(dep) ? "success" : "skipped", outputs: ctx.__outputs?.[dep] ?? {} },
      ])
    );
    const jobCtx = { ...ctx, needs: needsCtx, __success: depsOk };
    const runs = STATUS_FN.test(String(job.if ?? ""))
      ? condition(job.if, jobCtx)
      : depsOk && condition(job.if, jobCtx);
    memo.set(id, runs);
    return runs;
  };
  return Object.fromEntries(Object.keys(wf.jobs).map((id) => [id, visit(id)]));
}

const anyVar = (value) =>
  new Proxy(
    {},
    { has: () => true, get: (_, key) => (typeof key === "string" ? value : undefined) }
  );
const anyStep = new Proxy(
  {},
  {
    has: () => true,
    get: () => ({ outputs: {}, outcome: "success", conclusion: "success" }),
  }
);

/** Context of a push (or dispatch) on `ref`, every repository variable switched ON. */
function pushContext(ref, { eventName = "push", vars = anyVar("true") } = {}) {
  return {
    github: {
      event_name: eventName,
      ref,
      ref_name: ref.replace(/^refs\/heads\//, ""),
      head_ref: "",
      base_ref: "",
      sha: CANDIDATE_SHA,
      repository: "cheaper-inference/OmniRoute",
      repository_owner: "cheaper-inference",
      run_id: "42",
      run_attempt: "1",
      workflow: "CI",
      action: "",
      token: "***",
      event: {
        ref,
        before: "0".repeat(40),
        after: CANDIDATE_SHA,
        repository: {
          id: 1157102282,
          full_name: "cheaper-inference/OmniRoute",
          default_branch: "release/v3.8.54",
        },
      },
    },
    vars,
    secrets: anyVar("***"),
    env: {},
    inputs: {},
    matrix: {},
    steps: anyStep,
    runner: { os: "Linux", temp: "/tmp" },
    // `changes` on a non-PR event: every lane on (scripts/quality/classify-pr-changes.mjs is
    // only consulted for pull_request).
    __outputs: {
      changes: {
        code: "true",
        docs: "true",
        i18n: "true",
        workflow: "true",
        testsOnly: "false",
        queueCandidate: "false",
        candidateBase: ref.startsWith("refs/heads/omni-queue/") ? BASE_SHA : "",
        candidateSource: ref.startsWith("refs/heads/omni-queue/") ? "trailer" : "",
        // PREFLIGHT=false is what candidate-base.mjs prints for a batch or a base-check ref; a
        // preflight ref is preflightContext().
        preflight: ref.startsWith("refs/heads/omni-queue/") ? "false" : "",
        domains: "build,catalog,cli,core,db,docs,i18n,provider,routing,tests,ui,workflow",
      },
    },
  };
}

const MERGIFY_USER = { login: "mergify[bot]", id: 37929162, type: "Bot" };

/**
 * Context of a same-repository pull request whose head branch is `headRef` (refs/pull/… merge
 * ref, so github.ref never names the head), every repository variable switched ON. The
 * `changes` job's queueCandidate is ci.yml's own expression unless `queueCandidate` forces it.
 */
function prContext(
  headRef,
  { draft = false, user = { login: "someone", id: 1, type: "User" }, queueCandidate } = {}
) {
  const base = pushContext("refs/pull/1/merge", { eventName: "pull_request" });
  const repo = base.github.event.repository;
  const ctx = {
    ...base,
    github: {
      ...base.github,
      ref_name: "1/merge",
      head_ref: headRef,
      base_ref: "release/v3.8.54",
      action: "synchronize",
      event: {
        ...base.github.event,
        action: "synchronize",
        pull_request: {
          number: 1,
          draft,
          user,
          head: { ref: headRef, sha: CANDIDATE_SHA, repo: { ...repo, fork: false } },
          base: { ref: "release/v3.8.54", sha: BASE_SHA, repo },
        },
      },
    },
  };
  const expr = loadWorkflow("ci.yml").jobs.changes.outputs.queueCandidate;
  const changes = {
    ...base.__outputs.changes,
    queueCandidate: queueCandidate ?? String(render(expr, ctx)),
  };
  return { ...ctx, __outputs: { changes } };
}

test("the evaluator follows GitHub semantics on the constructs the guards use", () => {
  const ctx = pushContext(CANDIDATE_REF);
  assert.equal(render("${{ startsWith(github.ref, 'refs/heads/OMNI-queue/') }}", ctx), true);
  assert.equal(render("${{ github.event.pull_request.base.sha || 'x' }}", ctx), "x");
  assert.equal(render("${{ null == '' }}", ctx), true);
  assert.equal(render("${{ 'a' && 'b' }}", ctx), "b");
  assert.deepEqual(
    render(
      `\${{ (vars.X == 'true') && fromJSON('["self-hosted","omni-build"]') || 'ubuntu-latest' }}`,
      ctx
    ),
    ["self-hosted", "omni-build"]
  );
  assert.equal(
    render("x-${{ github.ref == 'refs/heads/main' && 'main' || 'other' }}", ctx),
    "x-other"
  );
  assert.equal(condition("github.event.action == 'labeled' || 'it''s'", ctx), true);
  // Object filter + contains(): an exact (case-insensitive) element match, never a substring.
  const labelled = {
    github: { event: { pull_request: { labels: [{ name: "A" }, { name: "bc" }] } } },
  };
  const has = (name) =>
    condition(`contains(github.event.pull_request.labels.*.name, '${name}')`, labelled);
  assert.deepEqual([has("a"), has("bc"), has("b"), has("")], [true, true, false, false]);
  assert.equal(condition("contains(github.event.pull_request.labels.*.name, 'a')", ctx), false);
  assert.throws(() => condition("unknownroot.value", ctx), /unknown context root/);
  assert.throws(() => condition("github.ref ~ 'x'", ctx), /unsupported character/);
});

test("scheduledJobs reads every dependency's own result, not the first falsy one", () => {
  // GitHub evaluates each needs.<dep>.result independently: a skipped `a` listed before `b` must
  // not hide that `b` ran from a status-function job that reads it. `c` comes first so that `b`
  // is not memoized yet when `c` is evaluated.
  const wf = {
    jobs: {
      c: { needs: ["a", "b"], if: "${{ always() && needs.b.result == 'success' }}" },
      d: { needs: ["a", "b"] },
      a: { if: "false" },
      b: {},
    },
  };
  const scheduled = scheduledJobs(wf, pushContext("refs/heads/main"));
  assert.deepEqual(scheduled, { c: true, d: false, a: false, b: true });
});

// ───────────────────────────── branch filters ─────────────────────────────

/** GitHub filter-pattern glob: `*` (no slash), `**` (anything), `?`/`+` quantifiers, `[]`. */
function ghGlobToRegExp(pattern) {
  let re = "";
  for (let i = 0; i < pattern.length; i++) {
    const ch = pattern[i];
    if (ch === "*" && pattern[i + 1] === "*") {
      re += ".*";
      i++;
    } else if (ch === "*") re += "[^/]*";
    else if (ch === "?" || ch === "+") re += ch;
    else if (ch === "[") {
      const end = pattern.indexOf("]", i);
      re += pattern.slice(i, end + 1);
      i = end;
    } else re += ch.replace(/[.^${}()|\\/]/g, "\\$&");
  }
  return new RegExp(`^${re}$`);
}

/** branches / branches-ignore of one trigger, against one branch name. */
function branchFilterMatches(spec, branch) {
  if (Array.isArray(spec?.branches)) {
    let matched = false;
    for (const raw of spec.branches) {
      const negated = String(raw).startsWith("!");
      if (ghGlobToRegExp(String(raw).slice(negated ? 1 : 0)).test(branch)) matched = !negated;
    }
    return matched;
  }
  if (Array.isArray(spec?.["branches-ignore"])) {
    return !spec["branches-ignore"].some((p) => ghGlobToRegExp(String(p)).test(branch));
  }
  return true;
}

function triggers(wf) {
  const on = wf.on ?? wf[true];
  if (typeof on === "string") return { [on]: null };
  if (Array.isArray(on)) return Object.fromEntries(on.map((e) => [e, null]));
  return on ?? {};
}

function pushFires(wf, branch) {
  const on = triggers(wf);
  if (!Object.hasOwn(on, "push")) return false;
  const spec = on.push ?? {};
  const branchFilter = "branches" in spec || "branches-ignore" in spec;
  // Only tags/tags-ignore defined → branch pushes never trigger (GitHub docs).
  if (!branchFilter) return !("tags" in spec || "tags-ignore" in spec);
  return branchFilterMatches(spec, branch);
}

/** Every workflow a push to `branch` starts, following workflow_run chains to a fixpoint. */
function workflowsFiredBy(branch) {
  const docs = Object.fromEntries(WORKFLOW_FILES.map((f) => [f, loadWorkflow(f)]));
  const fired = new Set(WORKFLOW_FILES.filter((f) => pushFires(docs[f], branch)));
  for (let changed = true; changed;) {
    changed = false;
    const names = new Set([...fired].map((f) => docs[f].name));
    for (const file of WORKFLOW_FILES) {
      if (fired.has(file)) continue;
      const run = triggers(docs[file]).workflow_run;
      if (!run) continue;
      // workflow_run branch filters apply to the head branch of the triggering run.
      if (run.workflows?.some((n) => names.has(n)) && branchFilterMatches(run, branch)) {
        fired.add(file);
        changed = true;
      }
    }
  }
  return [...fired].sort();
}

test("branch-filter globs follow GitHub's cheat sheet", () => {
  assert.ok(ghGlobToRegExp("omni-queue/**").test(CANDIDATE_BRANCH));
  assert.ok(!ghGlobToRegExp("release/**").test(CANDIDATE_BRANCH));
  assert.ok(!ghGlobToRegExp("release/v*").test(CANDIDATE_BRANCH));
  assert.ok(!ghGlobToRegExp("omni-queue/*").test(CANDIDATE_BRANCH), "* stops at a slash");
  assert.ok(ghGlobToRegExp("release/v*").test("release/v3.8.54"));
  assert.ok(!branchFilterMatches({ branches: ["**", "!omni-queue/**"] }, CANDIDATE_BRANCH));
  assert.ok(
    branchFilterMatches({ branches: ["**", "!omni-queue/**", "omni-queue/x/**"] }, "omni-queue/x/y")
  );
  assert.ok(!branchFilterMatches({ "branches-ignore": ["omni-queue/**"] }, CANDIDATE_BRANCH));
  assert.ok(
    pushFires({ on: { push: { paths: ["src/**"] } } }, CANDIDATE_BRANCH),
    "no branch filter"
  );
  assert.ok(!pushFires({ on: { push: { tags: ["v*"] } } }, CANDIDATE_BRANCH), "tags only");
});

test("a candidate push starts ci.yml, quality.yml and the queue's wake-up — nothing else", () => {
  assert.deepEqual(workflowsFiredBy(CANDIDATE_BRANCH), ["ci.yml", "omni-queue.yml", "quality.yml"]);
  // Positive control: the same machinery sees the deploy chain of a release push.
  const release = workflowsFiredBy("release/v3.8.54");
  for (const file of ["docker-publish.yml", "deploy-vps.yml", "lock-released-branch.yml"]) {
    assert.ok(release.includes(file), `${file} fires on a release push (control)`);
  }
  assert.ok(!release.includes("omni-queue.yml"), "release CI does not wake the queue");
  const fired = new Set(workflowsFiredBy(CANDIDATE_BRANCH));
  for (const file of [
    "docker-publish.yml",
    "deploy-vps.yml",
    "npm-publish.yml",
    "electron-release.yml",
    "wiki-sync.yml",
    "radar-export.yml",
    "release-acceptance.yml",
    "lock-released-branch.yml",
    "nightly-release-green.yml",
    "scorecard.yml",
    "forward-port.yml",
  ]) {
    assert.ok(WORKFLOW_FILES.includes(file), `${file} still exists`);
    assert.ok(!fired.has(file), `${file} must not run for omni-queue/**`);
  }
});

test("deploy-vps refuses an omni-queue head branch or ref even if its trigger ever fires", () => {
  const job = loadWorkflow("deploy-vps.yml").jobs.deploy;
  const ctx = (overrides) => {
    const base = pushContext("refs/heads/release/v3.8.54", { vars: { DEPLOY_ENABLED: "true" } });
    return { ...base, github: { ...base.github, ...overrides } };
  };
  // The upstream run must be a same-repository push/release/dispatch (deploy-vps.yml `if:`).
  const run = (branch, upstreamEvent = "push") =>
    condition(
      job.if,
      ctx({
        event_name: "workflow_run",
        ref: "refs/heads/release/v3.8.54",
        event: {
          repository: { id: 1 },
          workflow_run: {
            conclusion: "success",
            head_branch: branch,
            head_repository: { id: 1 },
            event: upstreamEvent,
          },
        },
      })
    );
  assert.equal(run("release/v3.8.54"), true, "control: a release publish deploys");
  assert.equal(run(CANDIDATE_BRANCH), false);
  assert.equal(run(CANDIDATE_BRANCH, "workflow_dispatch"), false);
  const dispatch = (ref) =>
    condition(job.if, ctx({ event_name: "workflow_dispatch", ref, event: {} }));
  assert.equal(dispatch("refs/heads/release/v3.8.54"), true, "control: manual deploy");
  assert.equal(dispatch(CANDIDATE_REF), false);
});

// ───────────────────────────── omni-queue.yml ─────────────────────────────

const queue = loadWorkflow("omni-queue.yml");
// Parsed content only (comments are allowed to name what the workflow must not use).
const queueText = JSON.stringify(queue);
const ordinaryQueue = { ...queue, jobs: { approval: queue.jobs.approval, tick: queue.jobs.tick } };

const queueConfig = JSON.parse(readText("config/merge-queue/config.json"));

/**
 * Context of one omni-queue.yml trigger. A pull_request_target event is, by default, one the
 * queue cares about: the pull request carries the queue label, and a labeled / unlabeled action
 * names that label. `label` (the event's label), `prLabels` (the labels the pull request carries
 * when the event fires), `merged` and `baseRef` (the pull request's base branch) model every
 * other pull request event.
 */
function queueContext(
  eventName,
  {
    enabled = "true",
    action = "",
    approval,
    label,
    prLabels,
    merged = false,
    baseRef = "release/v3.8.54",
  } = {}
) {
  const event = { action, repository: { default_branch: "release/v3.8.54" } };
  if (eventName === "pull_request_target") {
    event.number = 7;
    if (action === "labeled" || action === "unlabeled") {
      event.label = { name: label ?? queueConfig.label };
    }
    event.pull_request = {
      number: 7,
      merged,
      labels: (prLabels ?? [queueConfig.label]).map((name) => ({ name })),
      base: { ref: baseRef },
    };
  }
  return {
    github: {
      event_name: eventName,
      repository: "cheaper-inference/OmniRoute",
      ref: "refs/heads/release/v3.8.54",
      event,
    },
    vars: { OMNI_QUEUE_ENABLED: enabled },
    needs: approval ? { approval: { result: approval } } : {},
    secrets: anyVar("***"),
    inputs: {},
    steps: anyStep,
  };
}

test("omni-queue.yml triggers: cron, dispatch, candidate CI completion, PR label/push/close", () => {
  const on = triggers(queue);
  assert.deepEqual(Object.keys(on).sort(), [
    "pull_request_target",
    "schedule",
    "workflow_dispatch",
    "workflow_run",
  ]);
  assert.deepEqual(on.schedule, [{ cron: "*/5 * * * *" }]);
  const inputs = on.workflow_dispatch.inputs;
  assert.deepEqual(Object.keys(inputs).sort(), ["action", "base", "reason", "sha"]);
  assert.equal(inputs.base.type, "string");
  assert.equal(inputs.base.required, false);
  assert.equal(inputs.reason.type, "string");
  assert.equal(inputs.reason.required, false);
  assert.equal(inputs.sha.type, "string");
  assert.equal(inputs.sha.required, false);
  assert.equal(inputs.action.type, "choice");
  assert.equal(inputs.action.default, "tick");
  assert.deepEqual(inputs.action.options, ["tick", "pause", "resume", "dry-run", "bless"]);
  // Every action the workflow offers is one the tick accepts, and the other way round.
  assert.deepEqual(inputs.action.options, [...TICK_ACTIONS]);
  assert.deepEqual(on.workflow_run, {
    workflows: ["CI", "Quality Gates"],
    types: ["completed"],
    branches: ["omni-queue/**", "!omni-queue/*/pf*"],
  });
  // The names it listens to are the real names of the candidate workflows.
  assert.equal(loadWorkflow("ci.yml").name, "CI");
  assert.equal(loadWorkflow("quality.yml").name, "Quality Gates");
  assert.deepEqual(on.pull_request_target, {
    types: ["labeled", "unlabeled", "synchronize", "closed"],
  });
});

test("omni-queue.yml is inert without the OMNI_QUEUE_ENABLED kill switch", () => {
  assert.deepEqual(Object.keys(queue.jobs).sort(), ["approval", "preflight", "tick"]);
  const events = [
    ["schedule", ""],
    ["workflow_dispatch", ""],
    ["workflow_run", "completed"],
    ["pull_request_target", "labeled"],
    ["pull_request_target", "unlabeled"],
    ["pull_request_target", "synchronize"],
    ["pull_request_target", "closed"],
  ];
  for (const [event, action] of events) {
    for (const enabled of ["", "false", "TRUE ", "1"]) {
      for (const [id, job] of Object.entries(queue.jobs)) {
        const ctx = queueContext(event, { enabled, action, approval: "skipped" });
        assert.equal(
          condition(job.if, ctx),
          false,
          `${id} on ${event}/${action} with '${enabled}'`
        );
      }
    }
    // Switched on, the tick runs on every trigger.
    assert.equal(
      condition(queue.jobs.tick.if, queueContext(event, { action, approval: "skipped" })),
      true,
      `tick on ${event}/${action}`
    );
  }
});

test("approval runs only for label changes; the tick tolerates a skipped approval", () => {
  const approval = queue.jobs.approval;
  for (const action of ["labeled", "unlabeled"]) {
    assert.equal(condition(approval.if, queueContext("pull_request_target", { action })), true);
  }
  for (const [event, action] of [
    ["pull_request_target", "synchronize"],
    ["pull_request_target", "closed"],
    ["schedule", ""],
    ["workflow_dispatch", ""],
    ["workflow_run", "completed"],
  ]) {
    assert.equal(
      condition(approval.if, queueContext(event, { action })),
      false,
      `${event}/${action}`
    );
  }
  const tick = queue.jobs.tick;
  assert.deepEqual([tick.needs].flat(), ["approval"]);
  for (const approvalResult of ["success", "skipped"]) {
    assert.equal(
      condition(
        tick.if,
        queueContext("pull_request_target", { action: "labeled", approval: approvalResult })
      ),
      true
    );
  }
  assert.equal(
    condition(
      tick.if,
      queueContext("pull_request_target", { action: "labeled", approval: "failure" })
    ),
    false,
    "a failed approval binding does not tick on a half-written approval"
  );
  // An operator who cancels the run (mid-incident) stops the tick too: !cancelled(), not
  // always(), so a cancelled run never starts writing refs or state.
  for (const approvalResult of ["success", "skipped"]) {
    const cancelledRun = queueContext("pull_request_target", {
      action: "labeled",
      approval: approvalResult,
    });
    cancelledRun.__cancelled = true;
    assert.equal(
      condition(tick.if, cancelledRun),
      false,
      `cancelled run, approval ${approvalResult}`
    );
  }
  assert.doesNotMatch(String(tick.if), /\balways\(\)/);
  // Scheduled runs stay in the upstream repository (check-workflows scheduled-guard).
  const fork = queueContext("schedule", { approval: "skipped" });
  fork.github.repository = "someone/OmniRoute";
  assert.equal(condition(tick.if, fork), false);
});

test("only pull request events the queue cares about start the privileged jobs", () => {
  // Every pull_request_target run mints an App token. Unfiltered, any label on any pull request
  // started the approval job and any of the four actions started a tick: hundreds of privileged
  // runs a day on a busy repository, and a contributor could keep ticks running by pushing.
  const { label: queueLabel, protectedApprovalLabel, blockLabels } = queueConfig;
  const unrelated = ["bug", `${queueLabel}-dashboard`, `x-${queueLabel}`];
  for (const name of unrelated) {
    assert.ok(![queueLabel, protectedApprovalLabel, ...blockLabels].includes(name), name);
  }
  const jobs = (action, opts = {}) =>
    scheduledJobs(ordinaryQueue, queueContext("pull_request_target", { action, ...opts }));
  const neither = { approval: false, tick: false };
  const tickOnly = { approval: false, tick: true };
  const both = { approval: true, tick: true };

  for (const action of ["labeled", "unlabeled"]) {
    for (const label of unrelated) {
      // An unrelated label on a pull request that is not queued: nothing runs.
      assert.deepEqual(jobs(action, { label, prLabels: [label] }), neither, `${action} ${label}`);
      assert.deepEqual(jobs(action, { label, prLabels: [] }), neither, `${action} ${label}`);
      // On a queued pull request it only wakes the tick (the PR carries the queue label).
      assert.deepEqual(
        jobs(action, { label, prLabels: [queueLabel, label] }),
        tickOnly,
        `${action} ${label} on a queued PR`
      );
    }
    // The two approval labels bind / withdraw an approval and wake the tick, queued or not
    // (`unlabeled` fires after the label is gone from the pull request).
    for (const label of [queueLabel, protectedApprovalLabel]) {
      for (const prLabels of [[], [label], [queueLabel, protectedApprovalLabel]]) {
        assert.deepEqual(jobs(action, { label, prLabels }), both, `${action} ${label}`);
      }
    }
    // A block label changes eligibility: tick, never the approval job.
    for (const label of blockLabels) {
      assert.deepEqual(
        jobs(action, { label, prLabels: [queueLabel, label] }),
        tickOnly,
        `${action} ${label} on a queued PR`
      );
      assert.deepEqual(jobs(action, { label, prLabels: [] }), tickOnly, `${action} ${label}`);
    }
  }

  // A push: only when the pull request is queued (its approval is bound to the old head).
  assert.deepEqual(jobs("synchronize", { prLabels: [] }), neither);
  assert.deepEqual(
    jobs("synchronize", { prLabels: [protectedApprovalLabel, ...unrelated] }),
    neither
  );
  assert.deepEqual(jobs("synchronize", { prLabels: [queueLabel] }), tickOnly);
  assert.deepEqual(jobs("synchronize", { prLabels: ["bug", queueLabel] }), tickOnly);

  // closed: a merge moved a base (queued or not); an unmerged close matters only when queued.
  assert.deepEqual(jobs("closed", { prLabels: [], merged: true }), tickOnly);
  assert.deepEqual(jobs("closed", { prLabels: unrelated, merged: true }), tickOnly);
  assert.deepEqual(jobs("closed", { prLabels: [], merged: false }), neither);
  assert.deepEqual(jobs("closed", { prLabels: [queueLabel], merged: false }), tickOnly);
  // `merged` counts on `closed` only.
  assert.deepEqual(jobs("synchronize", { prLabels: [], merged: true }), neither);

  // Every other trigger is unchanged: the tick runs, the approval job does not.
  for (const [event, action] of [
    ["schedule", ""],
    ["workflow_run", "completed"],
    ["workflow_dispatch", ""],
  ]) {
    assert.deepEqual(
      scheduledJobs(ordinaryQueue, queueContext(event, { action })),
      tickOnly,
      event
    );
  }

  // The kill switch still wins over every one of the events that start a job.
  for (const [action, opts] of [
    ["labeled", { label: queueLabel }],
    ["labeled", { label: blockLabels[0] }],
    ["synchronize", {}],
    ["closed", { prLabels: [], merged: true }],
  ]) {
    assert.deepEqual(
      jobs(action, { ...opts, enabled: "false" }),
      neither,
      `${action} switched off`
    );
  }
});

/** Dotted path of a context access (`github.event.label.name`), or null for anything else. */
function contextPath(node) {
  if (node?.k === "ctx") return node.name;
  if (node?.k !== "prop" || node.key.k !== "lit") return null;
  const parent = contextPath(node.e);
  return parent === null ? null : `${parent}.${node.key.v}`;
}

/** The label names a job's `if:` compares the event's label and the PR's labels with. */
function labelLiterals(expr) {
  const out = { eventLabel: [], prLabels: [], eventLabelReads: 0, prLabelReads: 0 };
  const literal = (node) => {
    assert.equal(node?.k, "lit", `a label is compared with a literal in: ${expr}`);
    assert.equal(typeof node.v, "string");
    return node.v;
  };
  const walk = (node) => {
    if (node === null || typeof node !== "object") return;
    const path = contextPath(node);
    if (path === "github.event.label.name") out.eventLabelReads++;
    if (path === "github.event.pull_request.labels.*.name") out.prLabelReads++;
    if (path !== null) return;
    if (node.k === "cmp" && node.op === "==") {
      for (const [side, other] of [
        [node.a, node.b],
        [node.b, node.a],
      ]) {
        if (contextPath(side) === "github.event.label.name") out.eventLabel.push(literal(other));
      }
    }
    if (node.k === "call" && node.name === "contains") {
      if (contextPath(node.args[0]) === "github.event.pull_request.labels.*.name") {
        out.prLabels.push(literal(node.args[1]));
      }
    }
    for (const child of [node.e, node.a, node.b, ...(node.args ?? [])]) walk(child);
  };
  walk(parse(String(expr).trim()));
  // Every read of a label is one of the two shapes above (no !=, startsWith, …).
  assert.equal(out.eventLabelReads, out.eventLabel.length, expr);
  assert.equal(out.prLabelReads, out.prLabels.length, expr);
  return { eventLabel: out.eventLabel.sort(), prLabels: out.prLabels.sort() };
}

test("the label names in the queue's job filters are the ones in config.json", () => {
  // A workflow `if:` cannot read config/merge-queue/config.json, so omni-queue.yml repeats the
  // label names as literals. Renaming a label in one place only would silently stop approvals
  // (or ticks) from starting: both must change together.
  const { label, protectedApprovalLabel, blockLabels, lanes } = queueConfig;
  const laneLabels = [lanes.hotfixLabel, lanes.baseRepairLabel];
  const names = [label, protectedApprovalLabel, ...blockLabels, ...laneLabels];
  assert.ok(names.every((n) => typeof n === "string" && n.length > 0));
  assert.equal(new Set(names.map((n) => n.toLowerCase())).size, names.length, "distinct labels");
  assert.deepEqual(labelLiterals(queue.jobs.approval.if), {
    eventLabel: [label, protectedApprovalLabel].sort(),
    prLabels: [],
  });
  assert.deepEqual(labelLiterals(queue.jobs.tick.if), {
    eventLabel: [...names].sort(),
    prLabels: [label],
  });
});

test("the lane labels in the tick filter are the ones in config.json", () => {
  // Applying or removing a lane label changes what the queue does next (a hotfix goes first, a
  // base repair is the only thing a base-red pause composes): it wakes the tick, never the
  // approval job (a lane label binds no approval: it counts when an approver applied it).
  const { label: queueLabel, lanes } = queueConfig;
  const laneLabels = [lanes.hotfixLabel, lanes.baseRepairLabel];
  assert.deepEqual(laneLabels, ["omni-queue-hotfix", "omni-queue-base-repair"]);
  const literals = labelLiterals(queue.jobs.tick.if).eventLabel;
  for (const name of laneLabels) assert.ok(literals.includes(name), name);
  assert.ok(!labelLiterals(queue.jobs.approval.if).eventLabel.some((n) => laneLabels.includes(n)));
  for (const action of ["labeled", "unlabeled"]) {
    for (const name of laneLabels) {
      for (const prLabels of [[], [queueLabel, name]]) {
        assert.deepEqual(
          scheduledJobs(
            ordinaryQueue,
            queueContext("pull_request_target", { action, label: name, prLabels })
          ),
          { approval: false, tick: true },
          `${action} ${name}`
        );
      }
    }
  }
});

test("one global tick at a time, never cancelled; approvals outside that group", () => {
  assert.equal(queue.concurrency, undefined, "no workflow-level group (it would gate approvals)");
  assert.deepEqual(queue.jobs.tick.concurrency, {
    group: "omni-queue-tick",
    "cancel-in-progress": false,
  });
  // Approval runs are serialized per PR AND per label: two runs for the same label cannot
  // interleave their label re-read and status write (a stale `failure` landing after a newer
  // `success`). Keyed on the label too, because GitHub keeps ONE pending run per group and drops
  // the others: a PR-only group would let an unrelated label event, or the other approval label,
  // replace a pending "labeled omni-queue" run and lose the approval. A run replaced in its own
  // group is superseded by a newer event on the same label, which re-reads the current labels.
  // github.event.number is the PR number of a pull_request_target payload (the file names
  // github.event.pull_request only in the tick's trigger filter: see "the queue never checks out
  // or runs PR code").
  assert.deepEqual(queue.jobs.approval.concurrency, {
    group: "omni-queue-approval-${{ github.event.number }}-${{ github.event.label.name }}",
    "cancel-in-progress": false,
  });
});

test("least privilege: no default token scopes, App token scoped per job", () => {
  assert.deepEqual(queue.permissions, {});
  for (const job of Object.values(queue.jobs))
    assert.deepEqual(job.permissions, { contents: "read" });
  const appStep = (id) => {
    const steps = queue.jobs[id].steps.filter((s) =>
      String(s.uses ?? "").startsWith("actions/create-github-app-token@")
    );
    assert.equal(steps.length, 1, `${id} mints exactly one App token`);
    assert.equal(steps[0].id, "app-token");
    return steps[0].with;
  };
  const scopes = (w) =>
    Object.fromEntries(
      Object.entries(w)
        .filter(([k]) => k.startsWith("permission-"))
        .map(([k, v]) => [k.slice("permission-".length), v])
    );
  for (const id of ["approval", "tick"]) {
    const w = appStep(id);
    assert.equal(w["client-id"], "${{ secrets.OMNI_QUEUE_APP_CLIENT_ID }}");
    assert.equal(w["private-key"], "${{ secrets.OMNI_QUEUE_APP_PRIVATE_KEY }}");
    assert.equal(w.owner, undefined);
    assert.equal(w.repositories, undefined, "token limited to this repository");
  }
  assert.deepEqual(scopes(appStep("approval")), {
    contents: "read",
    "pull-requests": "read",
    issues: "write",
    statuses: "write",
  });
  assert.deepEqual(scopes(appStep("tick")), {
    contents: "write",
    // A pushed commit that touches .github/workflows/** needs it (candidates and landings).
    workflows: "write",
    "pull-requests": "write",
    issues: "write",
    // The land status (config.landing.statusContext) on a candidate, a PR head or a bless.
    statuses: "write",
    checks: "read",
    // POST /actions/runs/{id}/rerun-failed-jobs: a red candidate's failed jobs re-run once.
    actions: "write",
  });
  const secrets = [...queueText.matchAll(/secrets\.([A-Za-z0-9_]+)/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(secrets)].sort(), [
    "OMNI_QUEUE_ALERT_EMAIL_TO",
    "OMNI_QUEUE_APP_CLIENT_ID",
    "OMNI_QUEUE_APP_PRIVATE_KEY",
    "OMNI_QUEUE_LAND_TOKEN",
    "OMNI_QUEUE_SIGNING_KEY",
    "OMNI_QUEUE_SMTP_APP_PASSWORD",
    "OMNI_QUEUE_SMTP_USER",
  ]);
  assert.doesNotMatch(queueText, /GITHUB_TOKEN|github\.token/, "the queue never uses GITHUB_TOKEN");
});

test("omni-queue.yml: both jobs mint the token with client-id from OMNI_QUEUE_APP_CLIENT_ID, never app-id", () => {
  // actions/create-github-app-token deprecates its `app-id` input: `client-id` (the App's
  // Client ID, `Iv…`) is the supported one. The numeric App id stays an operator-side value of
  // scripts/merge-queue/apply-ruleset.mjs, never a secret of this workflow.
  const rawText = readText(".github/workflows/omni-queue.yml");
  assert.doesNotMatch(rawText, /^\s*app-id\s*:/m, "no step passes the deprecated app-id input");
  assert.doesNotMatch(queueText, /"app-id":/, "no mapping carries an app-id key");
  assert.doesNotMatch(
    queueText,
    /OMNI_QUEUE_APP_ID\b/,
    "the numeric App id is not a workflow secret"
  );
  for (const id of ["approval", "tick"]) {
    const steps = queue.jobs[id].steps.filter((s) =>
      String(s.uses ?? "").startsWith("actions/create-github-app-token@")
    );
    assert.equal(steps.length, 1, `${id} mints exactly one App token`);
    assert.equal(steps[0].with["client-id"], "${{ secrets.OMNI_QUEUE_APP_CLIENT_ID }}", id);
    assert.equal(steps[0].with["app-id"], undefined, id);
  }
});

test("omni-queue.yml: both jobs run in the omni-queue environment", () => {
  // The App's private key (and the owner's land token) live in the environment: a workflow on a
  // candidate branch, or on any ref the environment does not admit, cannot read them.
  // `deployment: false`: the environment's secrets and branch policy apply, but no deployment
  // record is created for every run (pull_request_target alone starts many).
  for (const [id, job] of Object.entries(queue.jobs)) {
    assert.deepEqual(job.environment, { name: "omni-queue", deployment: false }, id);
  }
});

test("omni-queue.yml: approval and tick skip pull requests whose base is not release/v*", () => {
  // The jobs concern only pull requests whose base is a release branch (the queue's bases):
  // filtering here avoids minting an App token for every other pull request.
  const { label: queueLabel, blockLabels } = queueConfig;
  const neither = { approval: false, tick: false };
  const pr = (action, opts) =>
    scheduledJobs(ordinaryQueue, queueContext("pull_request_target", { action, ...opts }));
  for (const baseRef of ["main", "feature/x", "release-v3.8.54", "omni-queue/release-v3.8.54"]) {
    for (const action of ["labeled", "unlabeled"]) {
      for (const label of [queueLabel, queueConfig.protectedApprovalLabel, blockLabels[0]]) {
        assert.deepEqual(
          pr(action, { label, baseRef }),
          neither,
          `${action} ${label} on ${baseRef}`
        );
      }
    }
    assert.deepEqual(pr("synchronize", { baseRef }), neither, `synchronize on ${baseRef}`);
    assert.deepEqual(pr("closed", { baseRef, merged: true }), neither, `merge into ${baseRef}`);
  }
  // A release base keeps today's behavior.
  assert.deepEqual(pr("labeled", { label: queueLabel }), { approval: true, tick: true });
  assert.deepEqual(pr("synchronize", {}), { approval: false, tick: true });
  assert.deepEqual(pr("closed", { prLabels: [], merged: true }), { approval: false, tick: true });
  // The other triggers carry no pull request: the base filter does not apply to them.
  for (const [event, action] of [
    ["schedule", ""],
    ["workflow_run", "completed"],
    ["workflow_dispatch", ""],
  ]) {
    assert.deepEqual(
      scheduledJobs(ordinaryQueue, queueContext(event, { action })),
      { approval: false, tick: true },
      event
    );
  }
});

test("omni-queue.yml: the tick may write statuses and receives the land token", () => {
  const scopes = queue.jobs.tick.steps.find((s) => s.id === "app-token").with;
  assert.equal(scopes["permission-statuses"], "write");
  // The owner's land token reaches the tick step only: no other step, no other job.
  const holders = Object.entries(queue.jobs).flatMap(([id, job]) =>
    job.steps
      .filter((s) => JSON.stringify(s).includes("OMNI_QUEUE_LAND_TOKEN"))
      .map((s) => `${id}: ${s.name}`)
  );
  assert.deepEqual(holders, ["tick: Run one queue tick"]);
  const step = stepNamed("tick", "Run one queue tick");
  assert.equal(step.env.OMNI_QUEUE_LAND_TOKEN, "${{ secrets.OMNI_QUEUE_LAND_TOKEN }}");
  // A bless is honoured only when both the original dispatcher (github.actor) and whoever
  // triggered this run (github.triggering_actor, the re-runner of a re-run) are approvers.
  assert.equal(step.env.GITHUB_ACTOR, "${{ github.actor }}");
  assert.equal(step.env.GITHUB_TRIGGERING_ACTOR, "${{ github.triggering_actor }}");
});

test("omni-queue.yml: only the tick step receives the e-mail secrets from the queue environment", () => {
  assert.equal(queue.jobs.tick.environment.name, "omni-queue");
  for (const secret of [
    "OMNI_QUEUE_ALERT_EMAIL_TO",
    "OMNI_QUEUE_SMTP_USER",
    "OMNI_QUEUE_SMTP_APP_PASSWORD",
  ]) {
    const holders = [...queueText.matchAll(new RegExp(`secrets\\.${secret}\\b`, "g"))];
    assert.equal(holders.length, 1, `${secret} appears once`);
    assert.equal(
      stepNamed("tick", "Run one queue tick").env[secret],
      "${{ secrets." + secret + " }}"
    );
  }
});

test("omni-queue.yml: the signing key reaches one step of the tick, and the approval job no owner secret", () => {
  const holders = Object.entries(queue.jobs).flatMap(([id, job]) =>
    job.steps
      .filter((s) => JSON.stringify(s).includes("OMNI_QUEUE_SIGNING_KEY"))
      .map((s) => `${id}: ${s.name}`)
  );
  assert.deepEqual(holders, ["tick: Write the merge-commit signing key"]);
  const write = stepNamed("tick", "Write the merge-commit signing key");
  assert.deepEqual(write.env, { OMNI_QUEUE_SIGNING_KEY: "${{ secrets.OMNI_QUEUE_SIGNING_KEY }}" });
  // The approval job runs on label events with minimal permissions: no owner secret at all.
  const approval = JSON.stringify(queue.jobs.approval);
  assert.doesNotMatch(approval, /OMNI_QUEUE_LAND_TOKEN|OMNI_QUEUE_SIGNING_KEY/);
  // Order: the key is on disk before the tick runs, and removed after it, whatever happened.
  const names = queue.jobs.tick.steps.map((s) => s.name ?? s.uses);
  const at = (name) => names.indexOf(name);
  assert.ok(at("Write the merge-commit signing key") < at("Run one queue tick"));
  assert.equal(names.at(-1), "Remove the merge-commit signing key");
  const remove = stepNamed("tick", "Remove the merge-commit signing key");
  assert.equal(remove.if, "always()", "removed on failure and on cancellation too");
  assert.equal(remove.env, undefined, "the removal needs no secret");
  // The tick reads the file at the path compose.signingKeyPath derives from RUNNER_TEMP.
  assert.equal(signingKeyPath("$RUNNER_TEMP"), "$RUNNER_TEMP/omni-queue-signing/signing-key");
  assert.match(String(write.run), /"\$RUNNER_TEMP\/omni-queue-signing\/signing-key"/);
  // The key is never printed: no tracing, no echo of the variable.
  for (const step of [write, remove]) {
    assert.doesNotMatch(String(step.run), /set\s+-[a-z]*x|\becho\b[^\n]*OMNI_QUEUE_SIGNING_KEY/);
  }
});

test("the signing-key steps write the key 0600 under RUNNER_TEMP, skip without a secret, and remove it", (t) => {
  const write = stepNamed("tick", "Write the merge-commit signing key");
  const remove = stepNamed("tick", "Remove the merge-commit signing key");
  const key =
    "-----BEGIN OPENSSH PRIVATE KEY-----\nAAAAfakekeymaterial\n-----END OPENSSH PRIVATE KEY-----";
  const temp = mkdtempSync(join(tmpdir(), "omni-queue-runner-temp-"));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const file = join(temp, "omni-queue-signing", "signing-key");

  const none = runStep(t, write, { RUNNER_TEMP: temp, OMNI_QUEUE_SIGNING_KEY: "" });
  assert.equal(none.code, 0, none.stderr);
  assert.equal(existsSync(file), false, "no secret: no file, the tick composes unsigned");

  const res = runStep(t, write, { RUNNER_TEMP: temp, OMNI_QUEUE_SIGNING_KEY: key });
  assert.equal(res.code, 0, res.stderr);
  assert.equal(readFileSync(file, "utf8"), `${key}\n`);
  assert.equal(statSync(file).mode & 0o777, 0o600, "readable by the runner user only");
  assert.equal(statSync(join(temp, "omni-queue-signing")).mode & 0o777, 0o700);
  assert.ok(!`${res.stdout}${res.stderr}`.includes("fakekeymaterial"), "never printed");
  assert.ok(!`${res.stdout}${res.stderr}`.includes(temp), "the path is not printed either");

  // A key that cannot be written never fails the job: the tick runs and composes unsigned.
  const notADir = join(temp, "plain-file");
  writeFileSync(notADir, "");
  const blocked = runStep(t, write, { RUNNER_TEMP: notADir, OMNI_QUEUE_SIGNING_KEY: key });
  assert.equal(blocked.code, 0, blocked.stderr);
  assert.match(blocked.stdout, /::warning::the merge-commit signing key could not be written/);
  assert.ok(!`${blocked.stdout}${blocked.stderr}`.includes("fakekeymaterial"));

  const gone = runStep(t, remove, { RUNNER_TEMP: temp });
  assert.equal(gone.code, 0, gone.stderr);
  assert.equal(existsSync(join(temp, "omni-queue-signing")), false);
  // Removing again (no key was written) is not an error.
  assert.equal(runStep(t, remove, { RUNNER_TEMP: temp }).code, 0);
});

test("the tick's test/sandbox overrides are never set by the real workflow", () => {
  // tick.createTickDeps honours them so the end-to-end test can point the queue at a local bare
  // repository, an alternative config and a fake API; production must use the real remote, the
  // config of the default branch and the API root that Actions provides.
  // OMNI_QUEUE_GIT_NAME / OMNI_QUEUE_GIT_EMAIL override every other identity (landing.identity
  // included): the workflow hands the bot identity over as OMNI_QUEUE_BOT_NAME / _EMAIL instead.
  for (const name of [
    "OMNI_QUEUE_REMOTE_URL",
    "OMNI_QUEUE_CONFIG",
    "GITHUB_API_URL",
    "OMNI_QUEUE_GIT_NAME",
    "OMNI_QUEUE_GIT_EMAIL",
  ]) {
    assert.ok(!queueText.includes(name), `omni-queue.yml must not set ${name}`);
  }
});

test("the queue never checks out or runs PR code", () => {
  // Nothing PR-controlled is read anywhere in the file (repos, titles, heads). The reads of the
  // pull request payload are the jobs' trigger filters: the labels the PR carries (applied by
  // people with triage rights, never by a fork author), `merged` and the base branch (one of
  // this repository's own branches), compared inside a job's `if:` and never handed to a step.
  const filterReads = /github\.event\.pull_request\.(labels\.\*\.name|merged|base\.ref)(?![\w.[])/g;
  const unfiltered = (job) => ({ ...job, if: String(job.if).replace(filterReads, "") });
  const withoutFilter = JSON.stringify({
    ...queue,
    jobs: { approval: unfiltered(queue.jobs.approval), tick: unfiltered(queue.jobs.tick) },
  });
  assert.doesNotMatch(
    withoutFilter,
    /github\.event\.pull_request|github\.head_ref|workflow_run\.head/
  );
  for (const [id, job] of Object.entries(queue.jobs)) {
    const checkouts = job.steps.filter((s) => String(s.uses ?? "").startsWith("actions/checkout@"));
    assert.equal(checkouts.length, 1, `${id} has one checkout`);
    const w = checkouts[0].with;
    assert.equal(
      w.ref,
      "${{ github.event.repository.default_branch }}",
      `${id} checks out the default branch`
    );
    assert.equal(w.repository, undefined, `${id} never checks out another repository`);
    assert.equal(w["persist-credentials"], false);
    assert.deepEqual(String(w["sparse-checkout"]).trim().split("\n"), [
      "scripts/merge-queue",
      "config/merge-queue",
    ]);
    // The App token is minted before the checkout but never handed to it.
    assert.equal(w.token, undefined);
    for (const step of job.steps) {
      const run = String(step.run ?? "");
      assert.doesNotMatch(
        run,
        /\bnpm\s+(ci|install|i)\b|\bnpx\b|\byarn\b|\bpnpm\b|\bbun\b/,
        `${id}: ${run}`
      );
      assert.doesNotMatch(
        run,
        /\$\{\{/,
        `${id}: no expression inside a run body (template injection)`
      );
      if (step.uses) {
        assert.match(step.uses, SHA_PIN, `${id}: ${step.uses} must be pinned by SHA`);
        assert.ok(!step.uses.startsWith("./"), `${id}: no local action from the checkout`);
      }
    }
  }
  const nodeSteps = (id) =>
    queue.jobs[id].steps.filter((s) => String(s.uses ?? "").startsWith("actions/setup-node@"));
  for (const id of ["approval", "tick"]) {
    const [setup] = nodeSteps(id);
    assert.equal(String(setup.with["node-version"]), "24");
    assert.equal(setup.with["package-manager-cache"], false);
    assert.equal(setup.with.cache, undefined);
  }
});

test("every module the queue runs resolves inside its sparse checkout", () => {
  // Zero-dependency runtime (no npm ci beside the App token): node built-ins and siblings only.
  const dir = new URL("scripts/merge-queue/", ROOT);
  const files = readdirSync(dir).filter((f) => f.endsWith(".mjs"));
  for (const entry of ["tick.mjs", "approve.mjs", "candidate-base.mjs", "contracts.mjs"]) {
    assert.ok(files.includes(entry), `${entry} exists`);
  }
  for (const file of files) {
    const text = readFileSync(new URL(file, dir), "utf8");
    const specifiers = [
      ...text.matchAll(/^\s*(?:import|export)\s[^;]*?from\s+"([^"]+)"/gm),
      ...text.matchAll(/^\s*import\s+"([^"]+)"/gm),
      ...text.matchAll(/\bimport\(\s*"([^"]+)"\s*\)/g),
    ].map((m) => m[1]);
    for (const spec of specifiers) {
      assert.ok(
        spec.startsWith("node:") || /^\.\/[A-Za-z0-9._-]+\.mjs$/.test(spec),
        `${file} imports ${spec}: only node: built-ins and ./siblings ship in the sparse checkout`
      );
    }
  }
});

// ───────────────────────────── omni-queue-watchdog.yml ─────────────────────────────

const watchdogText = readText(".github/workflows/omni-queue-watchdog.yml");
const watchdog = load(watchdogText);

function watchdogContext(
  eventName,
  { repository = "cheaper-inference/OmniRoute", enabled = "true" } = {}
) {
  return {
    github: {
      event_name: eventName,
      repository,
      ref: "refs/heads/release/v3.8.54",
      event: { repository: { default_branch: "release/v3.8.54" } },
    },
    vars: { OMNI_QUEUE_ENABLED: enabled },
    needs: {},
    secrets: anyVar("***"),
    inputs: {},
    steps: anyStep,
  };
}

test("omni-queue-watchdog.yml: every 30 minutes, in the production repository only, behind the kill switch", () => {
  const on = triggers(watchdog);
  assert.deepEqual(Object.keys(on).sort(), ["schedule", "workflow_dispatch"]);
  assert.deepEqual(on.schedule, [{ cron: "17,47 * * * *" }]);
  assert.deepEqual(Object.keys(watchdog.jobs), ["watchdog"]);
  const job = watchdog.jobs.watchdog;
  for (const event of ["schedule", "workflow_dispatch"]) {
    assert.equal(condition(job.if, watchdogContext(event)), true, event);
    for (const repository of ["someone/OmniRoute", "cheaper-inference/omni-queue-sandbox"]) {
      assert.equal(condition(job.if, watchdogContext(event, { repository })), false, repository);
    }
    for (const enabled of ["", "false", "TRUE ", "1"]) {
      assert.equal(condition(job.if, watchdogContext(event, { enabled })), false, enabled);
    }
  }
});

test("omni-queue-watchdog.yml: the default token with exactly contents read, issues write and pull-requests read, no App secret", () => {
  assert.deepEqual(watchdog.permissions, {});
  const job = watchdog.jobs.watchdog;
  // pull-requests: read lists the labeled PRs with their base; nothing PR-related is written.
  assert.deepEqual(job.permissions, {
    contents: "read",
    issues: "write",
    "pull-requests": "read",
  });
  assert.equal(job.environment, undefined, "no environment: the App's credentials stay out");
  assert.doesNotMatch(watchdogText, /secrets\./, "no secret at all, so none of the App's");
  assert.doesNotMatch(watchdogText, /create-github-app-token|OMNI_QUEUE_APP|OMNI_QUEUE_LAND/);
  const runs = job.steps.filter((s) => s.run !== undefined);
  assert.equal(runs.length, 1);
  assert.equal(String(runs[0].run).trim(), "node scripts/merge-queue/watchdog.mjs");
  assert.deepEqual(runs[0].env, { GITHUB_TOKEN: "${{ github.token }}" });
  assert.deepEqual(job.concurrency, { group: "omni-queue-watchdog", "cancel-in-progress": false });
  assert.ok(Number(job["timeout-minutes"]) <= 10);
});

test("omni-queue-watchdog.yml: a sparse checkout of the default branch, pinned actions, no PR code", () => {
  const job = watchdog.jobs.watchdog;
  const checkouts = job.steps.filter((s) => String(s.uses ?? "").startsWith("actions/checkout@"));
  assert.equal(checkouts.length, 1);
  const w = checkouts[0].with;
  assert.equal(w.ref, "${{ github.event.repository.default_branch }}");
  assert.equal(w.repository, undefined);
  assert.equal(w.token, undefined);
  assert.equal(w["persist-credentials"], false);
  assert.deepEqual(String(w["sparse-checkout"]).trim().split("\n"), [
    "scripts/merge-queue",
    "config/merge-queue",
  ]);
  const queuePins = new Set(
    Object.values(queue.jobs).flatMap((j) => j.steps.map((s) => s.uses).filter(Boolean))
  );
  for (const step of job.steps) {
    if (step.uses) {
      assert.match(step.uses, SHA_PIN);
      assert.ok(queuePins.has(step.uses), `${step.uses}: the same pin as omni-queue.yml`);
    }
    assert.doesNotMatch(String(step.run ?? ""), /\$\{\{/, "no expression inside a run body");
    assert.doesNotMatch(String(step.run ?? ""), /\bnpm\s+(ci|install|i)\b|\bnpx\b/);
  }
  const [setup] = job.steps.filter((s) => String(s.uses ?? "").startsWith("actions/setup-node@"));
  assert.equal(String(setup.with["node-version"]), "24");
  assert.equal(setup.with["package-manager-cache"], false);
  assert.doesNotMatch(JSON.stringify(watchdog), /pull_request|head_ref|workflow_run/);
});

function writeFake(dir, name, body) {
  const path = join(dir, name);
  writeFileSync(path, `#!/usr/bin/env bash\n${body}\n`);
  chmodSync(path, 0o755);
}

/** Runs one `run:` body the way the runner does (bash -e -o pipefail), with fake tools. */
function runStep(t, step, env) {
  const dir = mkdtempSync(join(tmpdir(), "omni-queue-wf-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const bin = join(dir, "bin");
  spawnSync("mkdir", [bin]);
  writeFake(
    bin,
    "node",
    `printf '%s\\n' "$@" > "$FAKE_ARGS"
printf '%s' "$FAKE_NODE_OUT"
case " $* " in *" --test "*) exit "\${FAKE_NODE_TEST_RC:-0}" ;; esac`
  );
  writeFake(bin, "gh", `printf '%s\\n' "$@" > "$FAKE_GH_ARGS"; printf '%s\\n' "$FAKE_GH_OUT"`);
  // FAKE_NPM_FAIL=<script>: only `npm run <script>` fails (exit 1); FAKE_NPM_RC applies to all.
  writeFake(
    bin,
    "npm",
    `printf '%s\\n' "$@" >> "$FAKE_NPM_ARGS"
[ -n "\${FAKE_NPM_FAIL:-}" ] && [ "$2" = "$FAKE_NPM_FAIL" ] && exit 1
exit "\${FAKE_NPM_RC:-0}"`
  );
  writeFake(bin, "git", "exit 0");
  const script = join(dir, "step.sh");
  writeFileSync(script, step.run);
  const files = {
    FAKE_ARGS: join(dir, "args"),
    FAKE_GH_ARGS: join(dir, "gh-args"),
    FAKE_NPM_ARGS: join(dir, "npm-args"),
    GITHUB_OUTPUT: join(dir, "output"),
    GITHUB_STEP_SUMMARY: join(dir, "summary"),
  };
  writeFileSync(files.GITHUB_OUTPUT, "");
  writeFileSync(files.GITHUB_STEP_SUMMARY, "");
  const res = spawnSync("bash", ["--noprofile", "--norc", "-eo", "pipefail", script], {
    cwd: dir,
    encoding: "utf8",
    env: { PATH: `${bin}:${process.env.PATH}`, ...files, ...env },
  });
  const read = (p) => {
    try {
      return readFileSync(p, "utf8");
    } catch {
      return null;
    }
  };
  return {
    code: res.status,
    stderr: res.stderr,
    stdout: res.stdout,
    args: read(files.FAKE_ARGS)?.split("\n").slice(0, -1) ?? null,
    ghArgs: read(files.FAKE_GH_ARGS)?.split("\n").slice(0, -1) ?? null,
    npmArgs: read(files.FAKE_NPM_ARGS)?.split("\n").slice(0, -1) ?? null,
    summary: read(files.GITHUB_STEP_SUMMARY),
    output: read(files.GITHUB_OUTPUT),
    dir,
  };
}

const stepNamed = (job, name) => {
  const step = queue.jobs[job].steps.find((s) => s.name === name);
  assert.ok(step, `${job}: step "${name}"`);
  return step;
};

test("approval binds through approve.mjs with the App token only", (t) => {
  const step = stepNamed("approval", "Bind the label to the head SHA");
  assert.deepEqual(step.env, { OMNI_QUEUE_TOKEN: "${{ steps.app-token.outputs.token }}" });
  const res = runStep(t, step, {});
  assert.equal(res.code, 0, res.stderr);
  assert.deepEqual(res.args, ["scripts/merge-queue/approve.mjs"]);
});

test("the bot identity is the App's noreply user (contracts.botIdentity)", (t) => {
  const step = stepNamed("tick", "Resolve the bot identity");
  assert.equal(step.id, "identity");
  assert.deepEqual(step.env, {
    GH_TOKEN: "${{ steps.app-token.outputs.token }}",
    APP_SLUG: "${{ steps.app-token.outputs.app-slug }}",
  });
  const ok = runStep(t, step, { APP_SLUG: "omni-queue", FAKE_GH_OUT: "123456" });
  assert.equal(ok.code, 0, ok.stderr);
  assert.deepEqual(ok.ghArgs, ["api", "/users/omni-queue[bot]", "--jq", ".id"]);
  const expected = botIdentity("omni-queue", 123456);
  assert.equal(ok.output, `name=${expected.name}\nemail=${expected.email}\n`);
  // An unexpected slug or user id stops the tick before any write.
  for (const [slug, id] of [
    ["Omni Queue", "1"],
    ["omni-queue\nx=y", "1"],
    ["", "1"],
    ["omni-queue", "12a"],
    ["omni-queue", ""],
  ]) {
    const bad = runStep(t, step, { APP_SLUG: slug, FAKE_GH_OUT: id });
    assert.notEqual(bad.code, 0, `${JSON.stringify(slug)} / ${JSON.stringify(id)}`);
    assert.equal(bad.output, "", "nothing written to GITHUB_OUTPUT");
  }
});

test("dispatch inputs reach tick.mjs as argv, never as shell text", (t) => {
  const step = stepNamed("tick", "Run one queue tick");
  assert.deepEqual(step.env, {
    OMNI_QUEUE_TOKEN: "${{ steps.app-token.outputs.token }}",
    OMNI_QUEUE_LAND_TOKEN: "${{ secrets.OMNI_QUEUE_LAND_TOKEN }}",
    OMNI_QUEUE_ALERT_EMAIL_TO: "${{ secrets.OMNI_QUEUE_ALERT_EMAIL_TO }}",
    OMNI_QUEUE_SMTP_USER: "${{ secrets.OMNI_QUEUE_SMTP_USER }}",
    OMNI_QUEUE_SMTP_APP_PASSWORD: "${{ secrets.OMNI_QUEUE_SMTP_APP_PASSWORD }}",
    OMNI_QUEUE_BOT_NAME: "${{ steps.identity.outputs.name }}",
    OMNI_QUEUE_BOT_EMAIL: "${{ steps.identity.outputs.email }}",
    GITHUB_ACTOR: "${{ github.actor }}",
    GITHUB_TRIGGERING_ACTOR: "${{ github.triggering_actor }}",
    EVENT_NAME: "${{ github.event_name }}",
    INPUT_BASE: "${{ inputs.base }}",
    INPUT_ACTION: "${{ inputs.action }}",
    INPUT_REASON: "${{ inputs.reason }}",
    INPUT_SHA: "${{ inputs.sha }}",
  });
  const hostile = 'flaky runner; $(touch pwned) `touch pwned2` "quoted"';
  const dispatch = runStep(t, step, {
    EVENT_NAME: "workflow_dispatch",
    INPUT_BASE: "release/v3.8.54",
    INPUT_ACTION: "pause",
    INPUT_REASON: hostile,
  });
  assert.equal(dispatch.code, 0, dispatch.stderr);
  assert.deepEqual(dispatch.args, [
    "scripts/merge-queue/tick.mjs",
    "--base",
    "release/v3.8.54",
    "--action",
    "pause",
    "--reason",
    hostile,
  ]);
  assert.deepEqual(
    readdirSync(dispatch.dir).filter((f) => f.startsWith("pwned")),
    []
  );
  const sha = "0123456789abcdef0123456789abcdef01234567";
  const bless = runStep(t, step, {
    EVENT_NAME: "workflow_dispatch",
    INPUT_BASE: "release/v3.8.54",
    INPUT_ACTION: "bless",
    INPUT_REASON: hostile,
    INPUT_SHA: sha,
  });
  assert.equal(bless.code, 0, bless.stderr);
  assert.deepEqual(bless.args, [
    "scripts/merge-queue/tick.mjs",
    "--base",
    "release/v3.8.54",
    "--action",
    "bless",
    "--reason",
    hostile,
    "--sha",
    sha,
  ]);
  const bare = runStep(t, step, {
    EVENT_NAME: "workflow_dispatch",
    INPUT_BASE: "",
    INPUT_ACTION: "",
  });
  assert.deepEqual(bare.args, ["scripts/merge-queue/tick.mjs", "--action", "tick"]);
  // Non-dispatch triggers pass nothing: the tick discovers the bases with work.
  for (const event of ["schedule", "workflow_run", "pull_request_target"]) {
    const res = runStep(t, step, {
      EVENT_NAME: event,
      INPUT_BASE: "release/v9.9.9",
      INPUT_ACTION: "bless",
      INPUT_SHA: sha,
    });
    assert.equal(res.code, 0, res.stderr);
    assert.deepEqual(res.args, ["scripts/merge-queue/tick.mjs"], event);
  }
});

// ───────────────────────────── ci.yml / quality.yml candidate profile ─────────────────────────────

const PROFILES = { ci: "ci.yml", quality: "quality.yml" };
const hosted = /^(ubuntu|windows|macos)-[a-z0-9.-]+$/;

/** Runner labels a job resolves to under `ctx` (every matrix os, when the label uses one). */
function labelsOf(job, ctx) {
  const raw = job["runs-on"];
  if (String(raw).includes("matrix.")) {
    const matrix = job.strategy?.matrix ?? {};
    const values = [...(matrix.os ?? []), ...(matrix.include ?? []).map((e) => e.os)];
    assert.ok(values.length > 0, "matrix runner without os values");
    return values.flatMap((os) => [render(raw, { ...ctx, matrix: { os } })].flat());
  }
  const value = render(raw, ctx);
  return isRecord(value) ? [value.labels ?? value.group].flat() : [value].flat();
}

// Jobs that send same-repository pull requests to the self-hosted pool when switched on.
// quality.yml has none since C7 (its one, lint-guard, ran the ESLint walk ci.yml Lint runs): there
// every job is hosted on every event, which the two tests below check directly.
const PR_SELF_HOSTED = { ci: ["test-unit", "test-vitest"], quality: [] };
const MERGIFY_HEAD = "mergify/merge-queue/release-v3.8.54/abc123";

for (const [profile, file] of Object.entries(PROFILES)) {
  const wf = loadWorkflow(file);

  test(`${file}: pushes to omni-queue/** run the workflow, release pushes still do not`, () => {
    const branches = triggers(wf).push.branches;
    assert.ok(branches.includes("omni-queue/**"));
    assert.ok(pushFires(wf, CANDIDATE_BRANCH));
    assert.ok(pushFires(wf, "main"));
    assert.ok(!pushFires(wf, "release/v3.8.54"), "release/** pushes stay off (push-storm diet)");
    assert.ok(!pushFires(wf, "omni-queue-state"), "state writes never start the matrix");
  });

  test(`${file}: a candidate push schedules every required job and admits on all-green`, () => {
    const ctx = pushContext(CANDIDATE_REF);
    const scheduled = scheduledJobs(wf, ctx);
    const rules = policy.profiles[profile].jobs;
    for (const [id, rule] of Object.entries(rules)) {
      if (rule.when === "pr" || rule.when === "pr-without-code") {
        assert.equal(scheduled[id], false, `${id} is pull-request only`);
      } else if (rule.disposition === "required") {
        assert.equal(scheduled[id], true, `${profile}:${id} must run on a candidate push`);
      }
    }
    assert.equal(scheduled["admission-verdict"], true, "the gate reports on the candidate SHA");
    const verdict = wf.jobs["admission-verdict"];
    assert.equal(verdict.steps[0].with.ref, "${{ github.sha }}");
    const needs = Object.fromEntries(
      Object.keys(rules).map((id) => [
        id,
        {
          result: scheduled[id] ? "success" : "skipped",
          outputs: id === "changes" ? ctx.__outputs.changes : {},
        },
      ])
    );
    const context = { event: "push", sha: CANDIDATE_SHA, runId: "42", runAttempt: "1" };
    const report = evaluateAdmission(policy, profile, context, needs);
    assert.equal(report.verdict, "PASS", report.errors.join("; "));
    // Negative controls: a red or skipped required job fails the candidate.
    const requiredId = profile === "ci" ? "test-e2e" : "merge-integrity";
    for (const result of ["failure", "skipped", "cancelled"]) {
      const bad = { ...needs, [requiredId]: { result, outputs: {} } };
      assert.equal(evaluateAdmission(policy, profile, context, bad).verdict, "FAIL", result);
    }
  });

  test(`${file}: no job can reach a self-hosted runner for an omni-queue/** ref`, () => {
    let selfHostedOnMain = 0;
    for (const [id, job] of Object.entries(wf.jobs)) {
      // Worst case: every repository variable on, candidate pushed or dispatched on its ref.
      for (const eventName of ["push", "workflow_dispatch"]) {
        for (const label of labelsOf(job, pushContext(CANDIDATE_REF, { eventName }))) {
          assert.match(String(label), hosted, `${file}:${id} → ${label} on ${eventName}`);
        }
      }
      // Control: the same evaluation does route main pushes to the box when switched on.
      const onMain = labelsOf(job, pushContext("refs/heads/main"));
      if (onMain.includes("self-hosted")) selfHostedOnMain++;
      // With the variables off nothing is ever self-hosted.
      for (const label of labelsOf(job, pushContext("refs/heads/main", { vars: anyVar("") }))) {
        assert.match(String(label), hosted, `${file}:${id} with variables off`);
      }
    }
    if (PR_SELF_HOSTED[profile].length) {
      assert.ok(selfHostedOnMain >= 1, `${file}: the control must exercise a self-hosted path`);
    } else {
      assert.equal(selfHostedOnMain, 0, `${file}: no job reaches the box, even on main`);
    }
    for (const [id, job] of Object.entries(wf.jobs)) {
      if (
        String(job["runs-on"]).includes("self-hosted") &&
        !String(job["runs-on"]).includes("github.event_name == 'pull_request' &&")
      ) {
        assert.ok(String(job["runs-on"]).includes(OMNI_QUEUE_EXCLUSION), `${file}:${id}`);
      }
    }
  });

  test(`${file}: a pull request opened from an omni-queue/** head stays off the self-hosted pool`, () => {
    // github.ref is refs/pull/<n>/merge on a pull request, so only github.head_ref names the
    // candidate branch. A same-repository PR opened by hand from a live candidate ref carries
    // the same fork code as the candidate push.
    const fromCandidate = prContext(CANDIDATE_BRANCH);
    for (const [id, job] of Object.entries(wf.jobs)) {
      for (const label of labelsOf(job, fromCandidate)) {
        assert.match(String(label), hosted, `${file}:${id} → ${label} on a candidate-head PR`);
      }
    }
    // Controls: Mergify queue drafts and ordinary same-repository PRs keep the pool, pushes and
    // merge_group keep their current selection.
    const mergify = prContext(MERGIFY_HEAD, { draft: true, user: MERGIFY_USER });
    const mergeGroup = pushContext("refs/heads/gh-readonly-queue/x", { eventName: "merge_group" });
    for (const id of PR_SELF_HOSTED[profile]) {
      const job = wf.jobs[id];
      assert.ok(job, `${file}:${id} exists`);
      assert.ok(labelsOf(job, mergify).includes("self-hosted"), `${id} on a Mergify draft`);
      assert.ok(labelsOf(job, prContext("fix/x")).includes("self-hosted"), `${id} on a PR`);
      assert.deepEqual(labelsOf(job, mergeGroup), ["ubuntu-latest"], `${id} on merge_group`);
      assert.deepEqual(labelsOf(job, pushContext(CANDIDATE_REF)), ["ubuntu-latest"], id);
    }
    if (!PR_SELF_HOSTED[profile].length) {
      // Every job of this workflow stays hosted on an ordinary PR, a Mergify draft and main too.
      for (const [id, job] of Object.entries(wf.jobs)) {
        for (const ctx of [prContext("fix/x"), mergify, pushContext("refs/heads/main")]) {
          for (const label of labelsOf(job, ctx))
            assert.match(String(label), hosted, `${file}:${id}`);
        }
      }
      return;
    }
    const onMainPush = labelsOf(
      wf.jobs[PR_SELF_HOSTED[profile][0]],
      pushContext("refs/heads/main")
    );
    assert.deepEqual(onMainPush, ["ubuntu-latest"], "main pushes keep their selection");
  });

  test(`${file}: the candidate base replaces github.event.before in the changes job`, () => {
    const changes = wf.jobs.changes;
    assert.equal(changes.outputs.candidateBase, "${{ steps.candidate.outputs.BASE_SHA }}");
    const checkout = changes.steps.find((s) =>
      String(s.uses ?? "").startsWith("actions/checkout@")
    );
    // Shallow: candidate-base.mjs proves the base along the candidate's first-parent chain
    // (integration/candidate-base-shallow.test.mjs); every other base is fetched alone.
    assert.equal(checkout.with["fetch-depth"], 1, "the changes job checks out shallow");
    const idx = changes.steps.findIndex((s) => s.id === "candidate");
    const resolver = changes.steps[idx];
    assert.equal(resolver.if, "startsWith(github.ref, 'refs/heads/omni-queue/')");
    assert.equal(resolver.run, 'node scripts/merge-queue/candidate-base.mjs >> "$GITHUB_OUTPUT"');
    assert.equal(resolver.env, undefined);
    const catalogIdx = changes.steps.findIndex(
      (s) => s.run === "npm run check:free-catalog-evidence"
    );
    assert.ok(idx >= 0 && idx < catalogIdx, "resolved before the evidence check");
    assert.ok(
      changes.steps.slice(0, idx).every((s) => !/npm (ci|install)/.test(String(s.run ?? ""))),
      "resolved before any install"
    );
    const baseExpr = changes.steps[catalogIdx].env.BASE_SHA;
    const withStep = (ctx, sha) => ({
      ...ctx,
      steps: { candidate: { outputs: { BASE_SHA: sha } } },
    });
    // Candidate push: the trailer base, not the all-zero `before` of a new branch.
    const cand = pushContext(CANDIDATE_REF);
    assert.equal(condition(resolver.if, cand), true);
    assert.equal(render(baseExpr, withStep(cand, BASE_SHA)), BASE_SHA);
    // Every other event keeps its previous source (the step is skipped → empty output).
    const main = pushContext("refs/heads/main");
    assert.equal(condition(resolver.if, main), false);
    main.github.event.before = "c".repeat(40);
    assert.equal(render(baseExpr, withStep(main, "")), "c".repeat(40));
    const mg = pushContext("refs/heads/gh-readonly-queue/x", { eventName: "merge_group" });
    mg.github.event.merge_group = { base_sha: "e".repeat(40) };
    assert.equal(render(baseExpr, withStep(mg, "")), "e".repeat(40));
    const pr = pushContext("refs/pull/7/merge", { eventName: "pull_request" });
    pr.github.event.pull_request = { base: { sha: "f".repeat(40) } };
    assert.equal(condition(resolver.if, pr), false, "a PR named omni-queue/* is not a candidate");
    assert.equal(render(baseExpr, withStep(pr, "")), "f".repeat(40));
  });

  test(`${file}: the changes job fetches the commits it compares from its shallow checkout`, () => {
    const steps = wf.jobs.changes.steps;
    const candidate = steps.findIndex((s) => s.id === "candidate");
    const fetchBase = steps.findIndex((s) => s.name === "Fetch the comparison base commit");
    const catalog = steps.findIndex((s) => s.run === "npm run check:free-catalog-evidence");
    assert.ok(candidate >= 0 && candidate < fetchBase, "after the candidate base is resolved");
    assert.ok(fetchBase < catalog, "before the evidence check reads the base tree");
    // The fetched commit is the one the evidence check compares against, on every event, and
    // a failed fetch fails the job.
    assert.equal(steps[fetchBase].env.BASE_SHA, steps[catalog].env.BASE_SHA);
    assert.equal(steps[fetchBase].if, undefined);
    assert.equal(steps[fetchBase]["continue-on-error"], undefined);
    const retried = (fetch) => [
      "for attempt in 1 2 3; do",
      `if ${fetch}; then break; fi`,
      'if [ "$attempt" -eq 3 ]; then',
    ];
    const linesOf = (step) => step.run.split("\n").map((line) => line.trim());
    /** `fetch` runs inside the three-attempt loop of `step`, which fails after the third. */
    const assertRetried = (step, fetch) => {
      const lines = linesOf(step);
      const at = lines.indexOf("for attempt in 1 2 3; do");
      assert.ok(at >= 0, `${step.name ?? step.id}: three attempts`);
      assert.deepEqual(lines.slice(at, at + 3), retried(fetch));
      const done = lines.indexOf("done", at);
      const body = lines.slice(at, done);
      assert.ok(
        body.some((line) => /failed after 3 attempts"$/.test(line)),
        "says so"
      );
      assert.ok(body.includes("exit 1"), "fails closed after the third attempt");
      assert.ok(body.includes('sleep "$((attempt * 3 - 1))"'), "waits 2 s, then 5 s");
      // The fetch command appears nowhere outside the loop.
      assert.equal(lines.filter((line) => line.includes("git fetch --")).length, 1);
      return at;
    };
    assertRetried(steps[fetchBase], 'git fetch --no-tags --depth=1 origin "$BASE_SHA"');
    // Pull request: both commits of the diff are fetched before the diff.
    const classify = steps.find((s) => s.id === "classify");
    assert.equal(classify.env.BASE_SHA, "${{ github.event.pull_request.base.sha }}");
    assert.equal(classify.env.HEAD_SHA, "${{ github.event.pull_request.head.sha }}");
    const lines = linesOf(classify);
    const fetch = assertRetried(
      classify,
      'git fetch --no-tags --depth=1 origin "$BASE_SHA" "$HEAD_SHA"'
    );
    // --no-renames: a rename is classified by both of its paths (the PR-hole fix).
    const diff = lines.indexOf(
      'git diff --name-only --no-renames "$BASE_SHA" "$HEAD_SHA" > changed-files.txt'
    );
    assert.ok(fetch >= 0 && fetch < diff, "the two commits are fetched before the diff");
    assert.ok(lines.indexOf("exit 0") < fetch, "only a pull request reaches the fetch");
    // No event value is interpolated into a script: each arrives through `env:`.
    for (const step of steps) {
      assert.doesNotMatch(String(step.run ?? ""), /\$\{\{/, step.name ?? step.id ?? step.run);
    }
  });

  test(`${file}: third-party uploads with service secrets skip omni-queue/** candidates`, () => {
    const firstParty = /^(actions\/|\.\/\.github\/actions\/)/;
    const secretsIn = (obj) =>
      [...JSON.stringify(obj ?? {}).matchAll(/secrets\.([A-Za-z0-9_]+)/g)]
        .map((m) => m[1])
        .filter((s) => s !== "GITHUB_TOKEN");
    const exposure = (ctx) => {
      const scheduled = scheduledJobs(wf, ctx);
      const hits = [];
      for (const [id, job] of Object.entries(wf.jobs)) {
        if (!scheduled[id]) continue;
        if (secretsIn(job.env).length) hits.push(`${id}:env`);
        for (const step of job.steps ?? []) {
          if (!secretsIn(step.with).length && !secretsIn(step.env).length) continue;
          if (step.uses && firstParty.test(step.uses)) continue;
          if (condition(step.if, { ...ctx, env: {}, __success: true }))
            hits.push(`${id}:${step.name}`);
        }
      }
      return hits;
    };
    assert.deepEqual(
      exposure(pushContext(CANDIDATE_REF)),
      [],
      "no service secret next to a candidate"
    );
    // A same-repository PR opened by hand from a candidate ref: github.ref is the PR merge ref,
    // only github.head_ref names the candidate.
    for (const queueCandidate of [undefined, "true"]) {
      // Worst case included: even classified as a queue draft (every PR job scheduled).
      assert.deepEqual(
        exposure(prContext(CANDIDATE_BRANCH, { queueCandidate })),
        [],
        `no service secret on a PR whose head is a candidate (queueCandidate ${queueCandidate})`
      );
    }
    if (profile === "ci") {
      // Control: a Mergify queue draft (same-repository head) still uploads to Trunk and Sonar.
      const mergify = exposure(prContext(MERGIFY_HEAD, { draft: true, user: MERGIFY_USER }));
      assert.ok(
        mergify.some((h) => h.startsWith("test-vitest:")),
        mergify.join(", ")
      );
      assert.ok(
        mergify.some((h) => h.startsWith("test-e2e:")),
        mergify.join(", ")
      );
      assert.ok(mergify.includes("sonarqube:env"), mergify.join(", "));
      // Control: main pushes still upload (Codecov + both Trunk uploads + the Sonar job env).
      const onMain = exposure(pushContext("refs/heads/main"));
      assert.ok(
        onMain.some((h) => h.startsWith("test-coverage:")),
        onMain.join(", ")
      );
      assert.ok(
        onMain.some((h) => h.startsWith("test-vitest:")),
        onMain.join(", ")
      );
      assert.ok(
        onMain.some((h) => h.startsWith("test-e2e:")),
        onMain.join(", ")
      );
      assert.ok(onMain.includes("sonarqube:env"), onMain.join(", "));
    }
  });
}

test("quality.yml: merge integrity and impact selection compare against the candidate base", () => {
  const wf = loadWorkflow("quality.yml");
  const mi = wf.jobs["merge-integrity"];
  assert.equal(mi.needs, undefined, "merge-integrity reads no classifier output");
  // Depth 1 on a candidate, the full clone on every other event (C8): the candidate needs only
  // its base commit, which candidate-base.mjs fetches (tests/unit/build/ci-checkout-depth.test.mjs).
  assert.equal(render(mi.steps[0].with["fetch-depth"], pushContext(CANDIDATE_REF)), 1);
  assert.equal(render(mi.steps[0].with["fetch-depth"], pushContext("refs/heads/main")), 0);
  const idx = mi.steps.findIndex((s) => s.id === "candidate");
  assert.equal(mi.steps[idx].if, "startsWith(github.ref, 'refs/heads/omni-queue/')");
  assert.equal(
    mi.steps[idx].run,
    'node scripts/merge-queue/candidate-base.mjs >> "$GITHUB_OUTPUT"'
  );
  const changelog = mi.steps.findIndex((s) => s.run === "npm run check:changelog-integrity");
  assert.ok(idx >= 0 && idx < changelog);
  const ref = mi.steps[changelog].env.CHANGELOG_BASE_REF;
  const ctx = (sha) => ({
    ...pushContext(CANDIDATE_REF),
    steps: { candidate: { outputs: { BASE_SHA: sha } } },
  });
  assert.equal(render(ref, ctx(BASE_SHA)), BASE_SHA);
  // Skipped resolver → empty → check-changelog-integrity falls back to GITHUB_BASE_REF.
  assert.equal(render(ref, ctx(null)), null);

  const fast = wf.jobs["fast-gates"];
  assert.deepEqual([fast.needs].flat(), ["changes"]);
  assert.equal(fast.steps[0].with["fetch-depth"], 0);
  const sibling = fast.steps.find((s) => s.name === "Forgotten sibling tests (advisory)");
  const cand = pushContext(CANDIDATE_REF);
  cand.needs = { changes: { outputs: cand.__outputs.changes } };
  assert.equal(render(sibling.env.GITHUB_BASE_SHA, cand), BASE_SHA);
  const pr = pushContext("refs/pull/7/merge", { eventName: "pull_request" });
  pr.github.event.pull_request = { base: { sha: "f".repeat(40) } };
  pr.needs = { changes: { outputs: { candidateBase: "" } } };
  assert.equal(render(sibling.env.GITHUB_BASE_SHA, pr), "f".repeat(40));
  // The impact selection left fast-gates (C4): it runs in the tia-shadow job, on pull requests
  // only, where the selector compares against GITHUB_BASE_REF.
  assert.equal(
    fast.steps.some((s) => /^Impacted unit tests/.test(s.name ?? "")),
    false,
    "fast-gates runs no impacted subset"
  );
  const tia = wf.jobs["tia-shadow"].steps.find((s) => s.id === "tia");
  assert.deepEqual(
    Object.keys(tia.env).sort((a, b) => a.localeCompare(b)),
    ["GITHUB_BASE_REF", "TIA_CI_UNIT_SHARDS"]
  );
});

const TIA_SHADOW_STEP = "Impacted unit tests (TIA subset; shadow)";

test("quality.yml: the TIA subset runs in shadow, on pull requests only, outside Gate / Quality", (t) => {
  const wf = loadWorkflow("quality.yml");
  const job = wf.jobs["tia-shadow"];
  assert.ok(job, "quality.yml defines the tia-shadow job");
  assert.equal(wf.jobs["base-check-unit"], undefined, "the base check's unit shards are gone");
  // Out of the verdict: Gate / Quality neither needs it nor has a policy entry for it.
  const gate = [wf.jobs["admission-verdict"].needs].flat();
  assert.equal(gate.includes("tia-shadow"), false);
  assert.equal(gate.includes("base-check-unit"), false);
  assert.equal(Object.hasOwn(policy.profiles.quality.jobs, "tia-shadow"), false);
  assert.equal(Object.hasOwn(policy.profiles.quality.jobs, "base-check-unit"), false);
  assert.deepEqual(
    gate.filter((id) => !wf.jobs[id]),
    [],
    "every need is a job"
  );
  // No job but fast-gates reports as "Fast Quality Gates" for the queue's classifier, so a gate
  // failure of a batch is only ever compared with the gates of the bare base.
  const sameCheck = Object.entries(wf.jobs)
    .filter(([, j]) => normalizeCheckName(String(j.name ?? "")) === "Fast Quality Gates")
    .map(([id]) => id);
  assert.deepEqual(sameCheck, ["fast-gates"]);
  assert.equal(normalizeCheckName(job.name), job.name, "the shadow check has no shard suffix");
  assert.notEqual(job.name, wf.jobs["fast-gates"].name);

  // Scheduled on a ready code pull request only.
  const releasePr = prContext("fix/tia");
  const docsPr = prContext("docs/tia");
  docsPr.__outputs.changes.code = "false";
  const baseCheck = pushContext(`refs/heads/${baseCheckRef("release/v3.8.54", CANDIDATE_SHA)}`);
  baseCheck.__outputs.changes = { ...baseCheck.__outputs.changes, candidateBase: CANDIDATE_SHA };
  assert.equal(scheduledJobs(wf, releasePr)["tia-shadow"], true, "a ready code PR");
  for (const [what, ctx] of [
    ["a batch candidate", pushContext(CANDIDATE_REF)],
    ["a base-check candidate", baseCheck],
    ["a docs PR", docsPr],
    ["a draft PR", prContext("fix/draft", { draft: true })],
    ["a push to main", pushContext("refs/heads/main")],
    ["a dispatch", pushContext("refs/heads/main", { eventName: "workflow_dispatch" })],
    ["a merge group", pushContext(CANDIDATE_REF, { eventName: "merge_group" })],
  ]) {
    assert.equal(scheduledJobs(wf, ctx)["tia-shadow"], false, what);
  }
  // A base check still runs the gates and, in ci.yml, the whole unit suite.
  assert.equal(scheduledJobs(wf, baseCheck)["fast-gates"], true);
  assert.equal(scheduledJobs(loadWorkflow("ci.yml"), baseCheck)["test-unit"], true);

  // continue-on-error on the step, never on the job: the job concludes success either way.
  assert.equal(job["continue-on-error"], undefined);
  const tia = job.steps.find((s) => s.name === TIA_SHADOW_STEP);
  assert.equal(tia.id, "tia");
  assert.equal(tia["continue-on-error"], true);
  // A hung subset hits the step's own limit (a failed step under continue-on-error) before the
  // job's (a red job).
  assert.equal(typeof tia["timeout-minutes"], "number");
  assert.ok(tia["timeout-minutes"] < job["timeout-minutes"], "step limit below the job limit");
  // The candidate-source output had no reader left once the base-check branch of TIA went.
  assert.equal(Object.hasOwn(wf.jobs.changes.outputs, "candidateSource"), false);
  for (const step of job.steps) {
    if (step !== tia) assert.equal(step["continue-on-error"], undefined, step.name ?? step.uses);
  }
  // Executed: a failing subset fails the step (its outcome), and the next step warns.
  const red = runStep(t, tia, { FAKE_NODE_OUT: "tests/unit/a.test.ts", FAKE_NODE_TEST_RC: "1" });
  assert.equal(red.code, 1, "the subset's failure is the step outcome");
  assert.ok(red.args.includes("--test") && red.args.includes("tests/unit/a.test.ts"));
  const green = runStep(t, tia, { FAKE_NODE_OUT: "tests/unit/a.test.ts" });
  assert.equal(green.code, 0, green.stderr);
  const warn = job.steps[job.steps.indexOf(tia) + 1];
  assert.equal(warn.if, "${{ steps.tia.outcome == 'failure' }}");
  const failedCtx = { ...releasePr, steps: { tia: { outcome: "failure" } } };
  assert.equal(condition(warn.if, failedCtx), true);
  assert.equal(condition(warn.if, { ...releasePr, steps: { tia: { outcome: "success" } } }), false);
  const warned = runStep(t, warn, {});
  assert.equal(warned.code, 0, warned.stderr);
  assert.match(warned.stdout, /^::warning title=Impacted unit tests \(TIA shadow\)::/m);
  assert.match(warned.summary, /TIA subset: FAILED \(shadow evidence, not a verdict\)/);
  const upload = job.steps.find((s) => s.name === "Upload TIA selection (shadow evidence)");
  assert.equal(upload.if, "always()");
});

test("quality.yml: TIA defers broad selections for ready release PRs", (t) => {
  const quality = loadWorkflow("quality.yml");
  const ci = loadWorkflow("ci.yml");
  const tia = quality.jobs["tia-shadow"].steps.find((s) => s.name === TIA_SHADOW_STEP);
  const unit = ci.jobs["test-unit"];
  const releasePr = prContext("fix/tia");
  const mainPr = prContext("fix/tia");
  mainPr.github.base_ref = "main";
  mainPr.github.event.pull_request.base.ref = "main";
  const shardsFor = (ctx) =>
    render(tia.env.TIA_CI_UNIT_SHARDS, {
      ...ctx,
      needs: { changes: { outputs: ctx.__outputs.changes } },
    });
  const shards = shardsFor(releasePr);
  assert.equal(shards, String(unit.strategy.matrix.shard.length));
  assert.equal(shardsFor(mainPr), "", "a PR to main keeps TIA uncapped");
  assert.equal(scheduledJobs(ci, releasePr)["test-unit"], true);
  assert.equal(policy.profiles.ci.jobs["test-unit"].disposition, "required");
  assert.deepEqual(ci.on.pull_request, quality.on.pull_request);
  assert.equal(
    unit.steps.find((s) => s.uses?.startsWith("actions/checkout@")).with?.ref,
    quality.jobs["tia-shadow"].steps[0].with?.ref,
    "both jobs use the same pull request merge candidate"
  );
  const ready = runStep(t, tia, { TIA_CI_UNIT_SHARDS: shards, FAKE_NODE_OUT: "__RUN_ALL__" });
  assert.equal(ready.code, 0, ready.stderr);
  assert.deepEqual(ready.args, [
    "scripts/quality/select-impacted-tests.mjs",
    `--ci-unit-shards=${shards}`,
  ]);
  assert.equal(ready.npmArgs, null, "the full suite remains the responsibility of CI");
  assert.equal(readFileSync(join(ready.dir, "tia-selection.txt"), "utf8"), "__RUN_ALL__\n");
  assert.match(ready.summary, /full-suite authority stays with ci\.yml test-unit/);
  // An empty selection skips.
  const empty = runStep(t, tia, { FAKE_NODE_OUT: "" });
  assert.equal(empty.code, 0, empty.stderr);
  assert.deepEqual(empty.args, ["scripts/quality/select-impacted-tests.mjs"]);
  assert.match(empty.stdout, /skipping unit tests/);
});

for (const file of Object.values(PROFILES)) {
  test(`${file}: a candidate push writes no Actions cache (fresh ref per candidate)`, () => {
    // Every candidate is a new branch; a cache saved there is readable by no other ref and only
    // evicts release/main caches from the repository quota.
    const wf = loadWorkflow(file);
    const ctx = pushContext(CANDIDATE_REF);
    const scheduled = scheduledJobs(wf, ctx);
    let checked = 0;
    for (const [id, job] of Object.entries(wf.jobs)) {
      if (!scheduled[id]) continue;
      const jobCtx = { ...ctx, needs: {} };
      for (const step of job.steps ?? []) {
        const uses = String(step.uses ?? "");
        const where = `${file}:${id}:${step.name ?? uses}`;
        if (/^actions\/cache@/.test(uses)) {
          checked++;
          assert.equal(condition(step.if, jobCtx), false, `${where} saves a cache`);
        }
        if (/^actions\/setup-node@/.test(uses)) {
          checked++;
          assert.equal(step.with?.["package-manager-cache"], false, where);
          assert.ok(!truthy(render(step.with?.cache ?? "", jobCtx)), where);
        }
        if (/^\.\/\.github\/actions\//.test(uses) && step.with && "cache" in step.with) {
          checked++;
          assert.notEqual(String(render(step.with.cache, jobCtx)), "true", where);
        }
      }
    }
    assert.ok(checked >= 5, `${file}: the check must see the cache-capable steps (${checked})`);
    // Control: the same steps do cache on a pull request.
    const pr = pushContext("refs/pull/7/merge", { eventName: "pull_request" });
    const npmCi = Object.values(wf.jobs)
      .flatMap((j) => j.steps ?? [])
      .find((s) => String(s.uses ?? "").startsWith("./.github/actions/npm-ci-retry"));
    assert.equal(String(render(npmCi.with.cache, pr)), "true");
  });
}

test("ci.yml: the candidate range is checked for AI attribution (merge-ff keeps commits)", () => {
  const wf = loadWorkflow("ci.yml");
  const lint = wf.jobs.lint;
  assert.ok([lint.needs].flat().includes("changes"), "lint receives the candidate base");
  const step = lint.steps.find(
    (s) => s.name === "AI attribution in the omni-queue candidate range (Hard Rule #16)"
  );
  assert.ok(step, "candidate-range AI attribution step");
  assert.equal(step.run, 'npm run check:ai-attribution -- --range "$CANDIDATE_BASE..$GITHUB_SHA"');
  const cand = pushContext(CANDIDATE_REF);
  cand.needs = { changes: { outputs: { candidateBase: BASE_SHA } } };
  assert.equal(condition(step.if, cand), true);
  assert.equal(render(step.env.CANDIDATE_BASE, cand), BASE_SHA);
  // Not on main pushes nor on pull requests (the PR step covers those).
  assert.equal(condition(step.if, pushContext("refs/heads/main")), false);
  assert.equal(
    condition(step.if, pushContext("refs/pull/7/merge", { eventName: "pull_request" })),
    false
  );
  // The checkout carries the full history the range needs.
  assert.equal(lint.steps[0].with["fetch-depth"], 0);
});

// ───────────────────────────── candidate profile: base-relative gates ─────────────────────────────
//
// A gate that is base-relative (or advisory) on a pull request must judge a candidate the same
// way, against the candidate base: in its absolute / strict mode, drift the base picked up
// mid-cycle reds EVERY candidate and the queue blames innocent pull requests.

const PR_BASE_SHA = "f".repeat(40);
const withChanges = (ctx) => ({ ...ctx, needs: { changes: { outputs: ctx.__outputs.changes } } });

/** The event contexts a base-relative step must tell apart. `base` = the SHA it must receive. */
function baseRelativeContexts() {
  const pr = prContext("fix/x");
  pr.github.event.pull_request.base.sha = PR_BASE_SHA;
  return [
    { name: "candidate push", ctx: pushContext(CANDIDATE_REF), base: BASE_SHA },
    { name: "pull request", ctx: pr, base: PR_BASE_SHA },
    { name: "push to main", ctx: pushContext("refs/heads/main"), base: "" },
    {
      name: "merge_group",
      ctx: pushContext("refs/heads/gh-readonly-queue/x", { eventName: "merge_group" }),
      base: "",
    },
    {
      name: "workflow_dispatch",
      ctx: pushContext("refs/heads/release/v3.8.54", { eventName: "workflow_dispatch" }),
      base: "",
    },
  ].map((c) => ({ ...c, ctx: withChanges(c.ctx) }));
}

/** `npm run <script> [-- args…]` invocations of one step, as script → args after `--`. */
function npmRuns(npmArgs) {
  const runs = new Map();
  let current = null;
  for (const arg of npmArgs ?? []) {
    if (arg === "run") current = null;
    else if (current === null) runs.set(arg, (current = []));
    else current.push(arg);
  }
  return runs;
}

/** The job receives the candidate base and has it in its clone (full history, like a PR). */
function assertBaseAvailable(job, where) {
  assert.ok([job.needs].flat().includes("changes"), `${where} receives the candidate base`);
  const checkout = job.steps.find((s) => String(s.uses ?? "").startsWith("actions/checkout@"));
  assert.equal(checkout.with["fetch-depth"], 0, `${where}: the base must be in the clone`);
}

test("ci.yml: the boundary ratchet is base-relative on a candidate, absolute on main", (t) => {
  const lint = loadWorkflow("ci.yml").jobs.lint;
  assertBaseAvailable(lint, "lint");
  const step = lint.steps.find((s) => s.name === "Boundary ratchet (open-sse → src)");
  assert.ok(step, "boundary ratchet step");
  for (const { name, ctx, base } of baseRelativeContexts()) {
    const sha = String(render(step.env.PR_BASE_SHA, ctx) ?? "");
    assert.equal(sha, base, `PR_BASE_SHA on ${name}`);
    const res = runStep(t, step, { PR_BASE_SHA: sha });
    assert.equal(res.code, 0, res.stderr);
    assert.deepEqual(
      res.npmArgs,
      base
        ? ["run", "check:boundary:ratchet", "--", "--base-ref", base]
        : ["run", "check:boundary:ratchet"],
      name
    );
  }
});

test("quality.yml: new-code and TS7 gates compare a candidate with its base", (t) => {
  const fast = loadWorkflow("quality.yml").jobs["fast-gates"];
  assertBaseAvailable(fast, "fast-gates");
  const step = fast.steps.find((s) => s.name === "Quality gates (all, non-fail-fast)");
  assert.ok(step, "quality gates step");
  for (const { name, ctx, base } of baseRelativeContexts()) {
    const sha = String(render(step.env.PR_BASE_SHA, ctx) ?? "");
    assert.equal(sha, base, `PR_BASE_SHA on ${name}`);
    const res = runStep(t, step, { PR_BASE_SHA: sha });
    assert.equal(res.code, 0, res.stderr);
    const runs = npmRuns(res.npmArgs);
    const relative = base ? ["--", "--base-ref", base] : undefined;
    // New-code mode with a base; without one the global call is ci.yml Quality Ratchet's, so the
    // loop does not repeat it (C7). The TS7 ratchet has no absolute mode either.
    for (const gate of ["complexity-ratchets", "dead-code", "ts7-diagnostics-ratchet"]) {
      assert.deepEqual(runs.get(`check:${gate}`), relative, `${gate} on ${name}`);
    }
    // C7: file-size, boundary, cycles and deps run in ci.yml Lint only (its own base-relative
    // tests: "ci.yml: the boundary ratchet is base-relative on a candidate, absolute on main").
    for (const gate of ["file-size", "boundary", "cycles", "deps"]) {
      assert.equal(runs.get(`check:${gate}`), undefined, `${gate} is not run here on ${name}`);
    }
    // Control: a gate without a base-relative mode is called the same way everywhere.
    assert.deepEqual(runs.get("check:test-runner-api"), [], name);
  }
});

test("ci.yml: i18n docs drift is advisory against the candidate base, strict on main", () => {
  const job = loadWorkflow("ci.yml").jobs["docs-sync-strict"];
  assert.ok([job.needs].flat().includes("changes"), "docs-sync-strict receives the candidate base");
  const one = (pick, what) => {
    const found = job.steps.filter(pick);
    assert.equal(found.length, 1, `exactly one ${what} step`);
    return found[0];
  };
  const baseCheckout = one((s) => s.with?.path === ".i18n-base", "base checkout");
  const advisory = one((s) => String(s.run ?? "").includes("--base-report"), "advisory drift");
  const strict = one(
    (s) => s.run === "node scripts/i18n/check-translation-drift.mjs",
    "strict drift"
  );
  assert.match(baseCheckout.uses, /^actions\/checkout@/);
  assert.equal(baseCheckout.with["persist-credentials"], false);
  // Both invocations of the advisory comparison are warn-only: it can never red the job.
  const driftCalls = advisory.run.split("\n").filter((l) => l.includes("check-translation-drift"));
  assert.equal(driftCalls.length, 2);
  for (const call of driftCalls) assert.match(call, / --warn( |$)/);
  assert.match(driftCalls[0], /--root \.i18n-base /);
  for (const { name, ctx, base } of baseRelativeContexts()) {
    const relative = base !== "";
    assert.equal(condition(baseCheckout.if, ctx), relative, `base checkout on ${name}`);
    assert.equal(condition(advisory.if, ctx), relative, `advisory drift on ${name}`);
    assert.equal(condition(strict.if, ctx), !relative, `strict drift on ${name}`);
    // The base tree of the comparison is the PR base on a PR, the candidate base on a candidate.
    if (relative) assert.equal(render(baseCheckout.with.ref, ctx), base, `base ref on ${name}`);
  }
});

test("ci.yml: the Coverage job gets a longer ceiling on a candidate, the same one elsewhere", () => {
  // Dry run on this repository (run 43614500902): "Merge + report + gate" was cancelled at the
  // 45-minute job ceiling on a candidate. A timed-out job is an infra failure for the queue: one
  // more full CI, then a paused base. Pull requests keep their ceiling (60 since #20253).
  const job = loadWorkflow("ci.yml").jobs["test-coverage"];
  const minutes = (ctx) => render(job["timeout-minutes"], ctx);
  assert.equal(minutes(pushContext(CANDIDATE_REF)), 75, "candidate push");
  assert.equal(minutes(pushContext("refs/heads/main")), 60, "push to main");
  assert.equal(minutes(prContext("fix/x")), 60, "pull request");
  assert.equal(minutes(pushContext("refs/heads/main", { eventName: "merge_group" })), 60);
});

test("quality.yml: Fast Quality Gates gets a shorter ceiling on a candidate, 150 elsewhere", () => {
  // On an omni-queue/** ref the job limit stays below the queue's checksTimeoutMinutes, so a hung
  // job ends as a red job, not as a queue timeout (tests/unit/build/quality-fast-gates-time-limits
  // pins the sizes). A base check is on the same ref prefix as a candidate.
  const job = loadWorkflow("quality.yml").jobs["fast-gates"];
  const minutes = (ctx) => render(job["timeout-minutes"], ctx);
  assert.equal(minutes(pushContext(CANDIDATE_REF)), 45, "candidate push");
  assert.equal(
    minutes(pushContext("refs/heads/omni-queue/release-v9.9.9/basecheck-0123456789ab")),
    45
  );
  assert.equal(minutes(pushContext("refs/heads/main")), 150, "push to main");
  assert.equal(minutes(prContext("fix/x")), 150, "pull request");
  assert.equal(minutes(pushContext("refs/heads/main", { eventName: "workflow_dispatch" })), 150);
});

// ───────────────────────────── one check profile: candidates and Release-Green ─────────────────────────────
//
// config/quality/release-green-static-profile.json is the one list. What Release-Green holds as a
// hard requirement runs on a candidate push. A gate marked "externalState" reads state outside the
// tested commit (an advisory database, the repository's open code-scanning alerts): on a candidate
// it is advisory, so an advisory published during a batch's CI cannot throw the batch out; on a
// pull request, on main and on every other event it keeps its verdict.

const RELEASE_GREEN = JSON.parse(readText("config/quality/release-green-static-profile.json"));
const PROFILE_ENTRIES = [...RELEASE_GREEN.gates, ...RELEASE_GREEN.exclusions];
const aliasOf = (entry) => entry.alias ?? entry.args[1];
const EXTERNAL_STATE = new Set(
  PROFILE_ENTRIES.filter((entry) => entry.externalState === true).map(aliasOf)
);
// A candidate is a push the queue made: a dispatch on such a ref is not one (gateMode.mjs agrees).
const CANDIDATE_ADVISORY =
  "${{ github.event_name == 'push' && startsWith(github.ref, 'refs/heads/omni-queue/') }}";
const QUALITY_BAG = "Quality gates (all, non-fail-fast)";
// Where the external-state gates run as their own step (the quality bag aside).
const EXTERNAL_SITES = [
  ["ci.yml", "lint", "npm run audit:deps"],
  ["ci.yml", "quality-gate", "npm run check:codeql-ratchet"],
  ["ci.yml", "quality-extended", "npm run check:vuln-ratchet -- --ratchet"],
];

const stepEnv = (step, ctx) =>
  Object.fromEntries(
    Object.entries(step.env ?? {}).map(([key, value]) => [key, String(render(value, ctx) ?? "")])
  );
const words = (line) =>
  line
    .trim()
    .split(/\s+/)
    .map((w) => w.replace(/^"|"$/g, ""));

/**
 * The words of a command line from its command on: the prefixes that change nothing about what
 * runs (`exec`, `time`, `VAR=value` assignments) dropped. Null for a line with a `#` after its
 * start (a comment there can hide the arguments, or the line is `exit 0 # npm run …`).
 */
function commandWords(line) {
  if (/\s#/.test(line) || line.trim().startsWith("#")) return null;
  const w = words(line);
  let i = 0;
  while (i < w.length && (w[i] === "exec" || w[i] === "time" || /^[A-Za-z_]\w*=/.test(w[i]))) i++;
  return w.slice(i);
}

/**
 * Whether a command line runs `gate` (by alias, or by its script command) with its arguments: the
 * command must START the line (commandWords), so a line that only mentions it (`echo "npm run
 * …"`, `: npm run …`) does not count.
 */
function invokes(line, gate) {
  const w = commandWords(line);
  if (!w) return false;
  const starts = (seq) => seq.length > 0 && seq.every((s, j) => w[j] === s);
  const head =
    starts(["npm", "run", gate.args[1]]) ||
    (typeof gate.command === "string" &&
      !gate.command.includes("&&") &&
      starts(words(gate.command)));
  return head && gate.args.slice(2).every((arg) => arg === "--" || w.includes(arg));
}

/**
 * Why a counted step cannot be judged from the workflow alone, or null: an `if:` or a
 * `continue-on-error` (the step's or its job's) that reads `env.*`, `matrix.*` or
 * `head_commit` (values the evaluator does not know on a candidate), or a shell other than none
 * or bash (step, job or workflow default).
 */
function unjudgeable(wf, job, step) {
  const conditions = [step.if, step["continue-on-error"], job.if, job["continue-on-error"]];
  for (const value of conditions) {
    const text = typeof value === "string" ? value : "";
    if (/\benv\s*\.|\bmatrix\s*\.|head_commit/i.test(text)) return `reads ${text.trim()}`;
  }
  const shell = step.shell ?? job.defaults?.run?.shell ?? wf.defaults?.run?.shell;
  if (shell !== undefined && shell !== "bash") return `runs in ${shell}`;
  return null;
}

let candidateRunsCache = null;
const bagRuns = new Map();
const loadProfileWorkflows = () =>
  Object.fromEntries(Object.values(PROFILES).map((file) => [file, loadWorkflow(file)]));
const PROFILE_OF = Object.fromEntries(Object.entries(PROFILES).map(([name, file]) => [file, name]));
/**
 * Jobs whose failure reds the workflow's Gate: in its admission-verdict `needs` AND `required` in
 * config/quality/admission-policy.json (scripts/quality/admission-verdict.mjs skips a job whose
 * `disposition` is "advisory").
 */
const adjudicated = (file, wf) => {
  const rules = policy.profiles[PROFILE_OF[file]]?.jobs ?? {};
  return new Set(
    [wf.jobs["admission-verdict"]?.needs ?? []]
      .flat()
      .filter((id) => rules[id]?.disposition === "required")
  );
};
// A command line that is the step's whole `run:`: no conditional, chain, pipe, substitution,
// background `&` (not `&&`, not a redirection) or leading `!` can keep its exit status from
// failing the step. Accepted limit: a script the line calls can still hide `|| true` inside.
const SHELL_SHAPE =
  /&&|\|\||[;|`]|\$\(|(?<![&<>])&(?![&>])|^\s*!|^\s*(if|then|else|elif|fi|for|while|until|case|do|done)\b/;

/**
 * Every command a candidate push runs where it can turn the workflow's Gate red: jobs the
 * `admission-verdict` job of that workflow reads, scheduled by the evaluator, steps whose `if:`
 * holds. Each site says whether its failure is advisory there and whether its shape is accepted
 * as blocking: the step's whole `run:` is that one command, or the command is an entry of the
 * quality bag, which is executed (fake npm) green, then with every gate red to read which
 * failures it counts. Comment lines are not sites. `workflows` (file → parsed workflow) lets a
 * test probe an in-memory mutation.
 */
function candidateRuns(t, workflows = null) {
  if (!workflows && candidateRunsCache) return candidateRunsCache;
  // Every repository variable on, then every one off (unset reads as ""): a site counts as
  // blocking only where it blocks under both.
  const on = candidateRunsWith(t, workflows, anyVar("true"));
  const off = candidateRunsWith(t, workflows, anyVar(""));
  const key = (r) => `${r.where}\0${r.line}`;
  const offBy = new Map(off.map((r) => [key(r), r]));
  const runs = on.map((r) => {
    const other = offBy.get(key(r));
    if (!other) return { ...r, accepted: false, refused: "does not run with the variables off" };
    return { ...r, advisory: r.advisory || other.advisory, accepted: r.accepted && other.accepted };
  });
  if (!workflows) candidateRunsCache = runs;
  return runs;
}

function candidateRunsWith(t, workflows, vars) {
  const runs = [];
  for (const [file, wf] of Object.entries(workflows ?? loadProfileWorkflows())) {
    const ctx = withChanges(pushContext(CANDIDATE_REF, { vars }));
    const scheduled = scheduledJobs(wf, ctx);
    const gate = adjudicated(file, wf);
    assert.ok(gate.size > 0, `${file}: admission-verdict needs`);
    for (const [id, job] of Object.entries(wf.jobs)) {
      if (!scheduled[id] || !gate.has(id)) continue;
      const jobAdvisory = truthy(render(job["continue-on-error"] ?? false, ctx));
      for (const step of job.steps ?? []) {
        const stepCtx = { ...ctx, __success: true };
        if (typeof step.run !== "string" || !condition(step.if, stepCtx)) continue;
        const where = `${file}:${id}:${step.name ?? step.run.split("\n")[0]}`;
        const advisory = jobAdvisory || truthy(render(step["continue-on-error"] ?? false, stepCtx));
        const refused = unjudgeable(wf, job, step);
        if (!step.run.includes('"check:$g"')) {
          const lines = step.run
            .split("\n")
            .map((line) => line.trim())
            .filter((line) => line && !line.startsWith("#"));
          const accepted = !refused && lines.length === 1 && !SHELL_SHAPE.test(lines[0]);
          for (const line of lines) {
            runs.push({ where, line, advisory, accepted, step, stepCtx, refused });
          }
          continue;
        }
        const env = stepEnv(step, stepCtx);
        const key = `${step.run}\0${JSON.stringify(env)}`;
        if (!bagRuns.has(key)) {
          const green = runStep(t, step, env);
          assert.equal(green.code, 0, `${where}: ${green.stderr}`);
          // Every gate red at once: the loop's closing error names each one that counted.
          const red = runStep(t, step, { ...env, FAKE_NPM_RC: "1" });
          const counted = /gate\(s\) failed: (.*)/.exec(red.stdout)?.[1].split(" ") ?? [];
          bagRuns.set(key, { npmArgs: green.npmArgs, counted });
        }
        const { npmArgs, counted } = bagRuns.get(key);
        for (const [script, args] of npmRuns(npmArgs)) {
          const blocks =
            counted.includes(script) || counted.includes(script.replace(/^check:/, ""));
          const line = ["npm", "run", script, ...args].join(" ");
          runs.push({ where, line, advisory: advisory || !blocks, accepted: !refused, refused });
        }
      }
    }
  }
  return runs;
}

// A hard gate whose only blocking site on a candidate has a shape the check does not accept
// (a multi-line script) is named here: where it runs and why that still blocks. An entry is
// refused once the gate has an accepted blocking site.
const CANDIDATE_HARD_GATE_EXCEPTIONS = new Map([
  [
    "check:boundary:ratchet",
    {
      // `if [ -n "$PR_BASE_SHA" ]; then npm run check:boundary:ratchet -- --base-ref …; else
      // npm run check:boundary:ratchet; fi`: both branches run the gate as the step's last
      // command under `bash -e`, so its exit status is the step's (base-relative on a candidate,
      // pinned by "ci.yml: the boundary ratchet is base-relative on a candidate, absolute on
      // main"). Its one site since C7: the quality bag no longer runs `check:boundary`.
      where: "ci.yml:lint:Boundary ratchet (open-sse → src)",
    },
  ],
]);

/** What keeps the profile's hard gates from making a candidate red: [] when nothing does. */
function hardGateFindings(t, runs) {
  const findings = [];
  for (const gate of RELEASE_GREEN.gates.filter((g) => g.kind === "hard")) {
    const found = runs.filter((r) => invokes(r.line, gate));
    const accepted = found.filter((r) => r.accepted);
    const exception = CANDIDATE_HARD_GATE_EXCEPTIONS.get(gate.id);
    if (exception) {
      const site = found.find((r) => r.where === exception.where && !r.advisory);
      if (accepted.some((r) => !r.advisory))
        findings.push(`${gate.id}: has an accepted blocking site, drop its exception`);
      else if (!site) findings.push(`${gate.id}: does not block at ${exception.where}`);
      else findings.push(...exceptionBehaviour(t, gate, site));
      continue;
    }
    if (!accepted.length) findings.push(`${gate.id}: never runs on a candidate push`);
    else if (!EXTERNAL_STATE.has(gate.args[1]) && !accepted.some((r) => !r.advisory))
      findings.push(`${gate.id}: never blocks a candidate push`);
  }
  return findings;
}

/**
 * What every exception entry must also pass, by behaviour: its step, run on the candidate
 * context with the fake npm, exits zero with the gate green and non-zero with the gate red.
 */
function exceptionBehaviour(t, gate, site) {
  const env = stepEnv(site.step, site.stepCtx);
  const green = runStep(t, site.step, env);
  // Only the gate's own script fails: another npm call failing must not pass for the gate's.
  const red = runStep(t, site.step, { ...env, FAKE_NPM_FAIL: gate.args[1] });
  const ran = npmRuns(red.npmArgs).has(gate.args[1]);
  return [
    ...(green.code === 0 ? [] : [`${gate.id}: its exception step fails with the gate green`]),
    ...(red.code !== 0 && ran ? [] : [`${gate.id}: its exception step passes with the gate red`]),
  ];
}

// Steps advisory before this task, for their own reasons, on every event (literal `true`).
const PRE_EXISTING_ADVISORY = new Map([
  // check:circular-deps is a drift item of the profile, never blocking.
  ["ci.yml:quality-extended:Circular deps (dpdm; advisory)", "drift gate"],
  // A failed install surfaces as INCOMPLETE in the ratchets after it (a red step), never a pass.
  ["ci.yml:quality-extended:Install advisory security scanners (gitleaks/osv/oasdiff)", "install"],
  // Prose lint, warning-first (docs-lint is advisory as a job too).
  ["ci.yml:docs-lint:Vale prose lint (Microsoft style, advisory)", "prose lint"],
  // #7336: hardening the heavy Windows prebuild check.
  [
    "ci.yml:electron-package-smoke:Prepare Electron standalone (Windows prebuild verification)",
    "#7336",
  ],
  // Third-party uploads and artifacts that may legitimately be absent: reporting only.
  ["ci.yml:test-vitest:Upload test results to Trunk (advisory)", "upload"],
  ["ci.yml:test-coverage:Upload coverage to Codecov (informational)", "upload"],
  ["ci.yml:coverage-pr-comment:Download coverage artifact", "artifact"],
  ["ci.yml:test-e2e:Upload test results to Trunk (advisory)", "upload"],
  ["ci.yml:ci-summary:Download i18n results", "artifact"],
  // gitleaks for the impacted unit tests (check-secrets.test.ts skips its cases without it).
  // TS7 shadow: the 6.x typecheck and the TS7 ratchet in the bag stay authoritative.
  ["quality.yml:fast-gates:Typecheck (core) — TS7 native shadow (advisory)", "shadow"],
  // TIA shadow (C4): pull requests only, in a job Gate / Quality does not need; the unit suite's
  // verdict is ci.yml's test-unit.
  ["quality.yml:tia-shadow:Impacted unit tests (TIA subset; shadow)", "shadow"],
]);
// Jobs advisory before this task, for their own reasons, on every event (literal `true`).
const PRE_EXISTING_ADVISORY_JOBS = new Map([
  // Prose lint, warning-first.
  ["ci.yml:docs-lint", "prose lint"],
  // i18n drift: the admission policy holds the job advisory too.
  ["ci.yml:i18n", "i18n drift"],
  // #10049: the protocol E2E suite is advisory.
  ["ci.yml:test-protocols-e2e", "#10049"],
]);
const stepKey = (file, id, step) =>
  `${file}:${id}:${step.name ?? String(step.uses ?? step.run).split("@")[0]}`;
/** The event contexts a candidate must be told apart from. */
const nonCandidateContexts = () => [
  ...baseRelativeContexts().filter((c) => c.name !== "candidate push"),
  {
    name: "workflow_dispatch of an omni-queue ref",
    ctx: withChanges(pushContext("refs/heads/omni-queue/x", { eventName: "workflow_dispatch" })),
  },
];

/**
 * Step-level continue-on-error, for both files. A literal `true` is a pre-existing advisory step
 * (named above). An expression true on ANY modelled context is a finding, unless it is exactly
 * the candidate expression on a step that runs only external-state gates.
 */
function advisoryFindings(workflows) {
  const findings = [];
  const contexts = [
    { name: "candidate push", ctx: withChanges(pushContext(CANDIDATE_REF)) },
    ...nonCandidateContexts(),
  ];
  const seen = new Set();
  for (const [file, wf] of Object.entries(workflows)) {
    for (const [id, job] of Object.entries(wf.jobs)) {
      // The same rule for a job-level continue-on-error (T13-d): a literal `true` is a named
      // pre-existing advisory job; an expression true on ANY modelled context is a finding.
      const jobCoe = job["continue-on-error"];
      const jobKey = `${file}:${id}`;
      if (PRE_EXISTING_ADVISORY_JOBS.has(jobKey)) {
        seen.add(jobKey);
        if (jobCoe !== true) findings.push(`${jobKey}: pre-existing advisory job changed`);
      } else if (jobCoe !== undefined) {
        const on = contexts.filter(({ ctx }) => truthy(render(jobCoe, ctx))).map((c) => c.name);
        if (on.length) findings.push(`${jobKey}: job advisory on ${on.join(", ")}`);
      }
      for (const step of job.steps ?? []) {
        const coe = step["continue-on-error"];
        if (coe === undefined) continue;
        const key = stepKey(file, id, step);
        if (PRE_EXISTING_ADVISORY.has(key)) {
          seen.add(key);
          if (coe !== true) findings.push(`${key}: pre-existing advisory step changed`);
          continue;
        }
        const on = contexts.filter(({ ctx }) => truthy(render(coe, ctx))).map((c) => c.name);
        if (!on.length) continue;
        if (coe !== CANDIDATE_ADVISORY) {
          findings.push(`${key}: advisory on ${on.join(", ")}`);
          continue;
        }
        const aliases = [...String(step.run ?? "").matchAll(/\bnpm run ([a-z][\w:-]*)/g)];
        if (!aliases.length) findings.push(`${key}: advisory on a candidate, runs no gate`);
        for (const [, alias] of aliases) {
          if (!EXTERNAL_STATE.has(alias)) findings.push(`${key}: ${alias} is not external state`);
        }
      }
    }
  }
  for (const key of [...PRE_EXISTING_ADVISORY.keys(), ...PRE_EXISTING_ADVISORY_JOBS.keys()]) {
    if (!seen.has(key)) findings.push(`${key}: stale pre-existing advisory entry`);
  }
  return findings;
}

/** In-memory copy of the two workflows with `mutate(ci, quality)` applied. */
function mutatedWorkflows(mutate) {
  const copy = loadProfileWorkflows();
  mutate(copy["ci.yml"], copy["quality.yml"]);
  return copy;
}
const stepRunning = (job, run) => {
  const index = job.steps.findIndex((s) => s.run === run);
  assert.ok(index >= 0, `step "${run}"`);
  return index;
};
const ROUTE_VALIDATION = "npm run check:route-validation:t06";
const TLA_ORDER = "npm run check:test-tla-order";

// Git's location variables (the ruled list plus the ones scripts/merge-queue/compose.mjs clears):
// set by git around a hook, they would aim any git call of a fixture at the caller's repository.
const GIT_LOCATION_VARS = [
  "GIT_DIR",
  "GIT_WORK_TREE",
  "GIT_INDEX_FILE",
  "GIT_OBJECT_DIRECTORY",
  "GIT_ALTERNATE_OBJECT_DIRECTORIES",
  "GIT_COMMON_DIR",
  "GIT_NAMESPACE",
  "GIT_PREFIX",
  "GIT_CEILING_DIRECTORIES",
  "GIT_QUARANTINE_PATH",
  "GIT_SHALLOW_FILE",
  "GIT_GRAFT_FILE",
  "GIT_REPLACE_REF_BASE",
];
// Configuration git reads from the environment besides its files: `-c` pairs passed down by a
// caller (GIT_CONFIG_COUNT with GIT_CONFIG_KEY_n / GIT_CONFIG_VALUE_n, GIT_CONFIG_PARAMETERS) and
// the template directory of `git init` (hooks): a hook or a signing key there would run inside a
// fixture (T13-f).
const GIT_CONFIG_ENV_RE = /^GIT_CONFIG_(COUNT|KEY_\d+|VALUE_\d+|PARAMETERS)$|^GIT_TEMPLATE_DIR$/;
/**
 * The environment of every real git call of a fixture: no inherited location, no user config, no
 * configuration or template passed down through the environment.
 */
const PROBE_GIT_ENV = () => ({
  ...Object.fromEntries(
    Object.entries(process.env).filter(
      ([key]) =>
        !key.startsWith("GITHUB_") &&
        !GIT_LOCATION_VARS.includes(key) &&
        !GIT_CONFIG_ENV_RE.test(key)
    )
  ),
  GIT_CONFIG_GLOBAL: "/dev/null",
  GIT_CONFIG_NOSYSTEM: "1",
  GIT_AUTHOR_NAME: "probe",
  GIT_AUTHOR_EMAIL: "probe@example.invalid",
  GIT_COMMITTER_NAME: "probe",
  GIT_COMMITTER_EMAIL: "probe@example.invalid",
});

/** check-test-masking.mjs in a throwaway repository whose head drops one assert of its base. */
function maskingProbe(t) {
  const dir = mkdtempSync(join(tmpdir(), "omni-queue-masking-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  // One environment for the git calls and the script: the probe's own repository, named
  // explicitly, whatever GIT_* location the caller (a git hook) left in process.env.
  const env = { ...PROBE_GIT_ENV(), GIT_DIR: join(dir, ".git"), GIT_WORK_TREE: dir };
  // No hook and no signing, whatever the caller's configuration says (T13-f).
  const git = (...args) => {
    const res = spawnSync(
      "git",
      ["-c", "core.hooksPath=/dev/null", "-c", "commit.gpgsign=false", "-C", dir, ...args],
      { cwd: dir, encoding: "utf8", env }
    );
    assert.equal(res.status, 0, res.stderr);
    return res.stdout.trim();
  };
  git("init", "-q");
  writeFileSync(join(dir, "a.test.ts"), "assert.ok(a);\nassert.ok(b);\n");
  git("add", "a.test.ts");
  git("commit", "-q", "-m", "base");
  const base = git("rev-parse", "HEAD");
  writeFileSync(join(dir, "a.test.ts"), "assert.ok(a);\n");
  git("commit", "-q", "-am", "head");
  const script = new URL("scripts/check/check-test-masking.mjs", ROOT).pathname;
  const run = (extra) =>
    spawnSync(process.execPath, [script], {
      cwd: dir,
      encoding: "utf8",
      env: { ...env, ...extra },
    });
  return { base, run };
}

test("ci.yml: check:test-masking runs on a candidate against the candidate base, not on main pushes", (t) => {
  const wf = loadWorkflow("ci.yml");
  const lint = wf.jobs.lint;
  assertBaseAvailable(lint, "lint");
  const found = lint.steps.filter((s) => s.run === "npm run check:test-masking");
  assert.equal(found.length, 1, "one test-masking step in lint");
  const [step] = found;
  assert.equal(step["continue-on-error"], undefined, "it blocks the candidate");
  for (const { name, ctx, base } of baseRelativeContexts()) {
    const candidate = name === "candidate push";
    assert.equal(condition(step.if, ctx), candidate, `lint test-masking step on ${name}`);
    if (candidate) assert.equal(render(step.env.GITHUB_BASE_SHA, ctx), base, "the candidate base");
  }
  const cand = withChanges(pushContext(CANDIDATE_REF));
  assert.equal(scheduledJobs(wf, cand).lint, true);
  const res = runStep(t, step, stepEnv(step, cand));
  assert.equal(res.code, 0, res.stderr);
  assert.deepEqual(res.npmArgs, ["run", "check:test-masking"]);
  // The script diffs against GITHUB_BASE_SHA, ahead of any GITHUB_BASE_REF: in a throwaway
  // repository whose head drops one assert, the SHA alone (next to an unresolvable ref) finds it.
  const probe = maskingProbe(t);
  const withSha = probe.run({ GITHUB_BASE_SHA: probe.base, GITHUB_BASE_REF: "no-such-branch" });
  assert.equal(withSha.status, 1, withSha.stdout + withSha.stderr);
  assert.match(withSha.stderr, /a\.test\.ts: asserts 2 → 1/);
  const noBase = probe.run({});
  assert.equal(noBase.status, 0, noBase.stdout + noBase.stderr);
  assert.match(noBase.stdout, /sem base ref/);
  // Pull requests keep their own step in PR Test Policy, untouched; it never runs on a push.
  const policy = wf.jobs["pr-test-policy"];
  const prStep = policy.steps.find((s) => s.name === "Detect test-masking (weakened assertions)");
  assert.equal(prStep.run, "npm run check:test-masking");
  assert.equal(prStep.env, undefined);
  assert.equal(scheduledJobs(wf, withChanges(prContext("fix/x")))["pr-test-policy"], true);
  assert.equal(scheduledJobs(wf, cand)["pr-test-policy"], false);
  assert.equal(
    scheduledJobs(wf, withChanges(pushContext("refs/heads/main")))["pr-test-policy"],
    false
  );
});

test("external-state gates are advisory on a candidate, blocking on a pull request and on main", (t) => {
  // The classification (evidence per gate in the task report): npm audit reads the registry's
  // advisory database, osv-scanner the OSV database, the CodeQL ratchet the repository's open
  // code-scanning alerts. check:deps, check:provider-asset-provenance and
  // check:free-catalog-evidence read only the tree and the clone's history: not external.
  assert.deepEqual([...EXTERNAL_STATE].sort(), [
    "audit:deps",
    "check:codeql-ratchet",
    "check:vuln-ratchet",
  ]);
  for (const [file, id, run] of EXTERNAL_SITES) {
    const job = loadWorkflow(file).jobs[id];
    const found = job.steps.filter((s) => s.run === run);
    assert.equal(found.length, 1, `${file}:${id}: one "${run}" step`);
    const [step] = found;
    assert.equal(job["continue-on-error"], undefined, `${file}:${id}: the job keeps its verdict`);
    assert.equal(step["continue-on-error"], CANDIDATE_ADVISORY, `${file}:${id}: ${run}`);
    for (const { name, ctx } of baseRelativeContexts()) {
      const advisory = truthy(render(step["continue-on-error"], ctx));
      assert.equal(advisory, name === "candidate push", `${file}:${id}: ${run} on ${name}`);
    }
  }
  // C7: the quality bag runs no external-state gate any more (the OSV ratchet runs once, in
  // ci.yml quality-extended, above), so it keeps no advisory list: every gate it runs blocks on
  // every event, the candidate included.
  const step = loadWorkflow("quality.yml").jobs["fast-gates"].steps.find(
    (s) => s.name === QUALITY_BAG
  );
  assert.equal(step.env.EXTERNAL_STATE_GATES, undefined);
  for (const { name, ctx } of baseRelativeContexts()) {
    const env = stepEnv(step, ctx);
    const green = runStep(t, step, env);
    for (const script of npmRuns(green.npmArgs).keys()) {
      assert.ok(
        !EXTERNAL_STATE.has(script),
        `${script} reads external state, in the bag on ${name}`
      );
    }
    const red = runStep(t, step, { ...env, FAKE_NPM_FAIL: "check:pack-policy" });
    assert.equal(red.code, 1, `check:pack-policy blocks on ${name}`);
  }
});

test("every hard gate of the Release-Green profile runs on a candidate push", (t) => {
  const runs = candidateRuns(t);
  const hard = RELEASE_GREEN.gates.filter((gate) => gate.kind === "hard");
  assert.ok(hard.length >= 50, `the real profile (${hard.length} hard gates)`);
  // Every hard gate has an accepted site in a job Gate / CI or Gate / Quality reads, and one that
  // blocks unless the gate reads external state; a named exception blocks where it says.
  assert.deepEqual(
    hardGateFindings(t, runs),
    [],
    "hard Release-Green gates a candidate cannot fail"
  );
  for (const id of CANDIDATE_HARD_GATE_EXCEPTIONS.keys()) {
    assert.ok(
      hard.some((gate) => gate.id === id),
      `exception ${id} names a hard gate`
    );
  }
  // An exception is refused once its gate has an accepted blocking site.
  const accepted = { where: "ci.yml:lint:x", advisory: false, accepted: true };
  assert.deepEqual(
    hardGateFindings(t, [...runs, { ...accepted, line: "npm run check:boundary:ratchet" }]),
    ["check:boundary:ratchet: has an accepted blocking site, drop its exception"]
  );
  // Controls: the matcher needs the profile's arguments, and an unknown gate is never found.
  const glossary = hard.find((gate) => gate.id === "i18n:check-glossary:zh-CN");
  assert.ok(runs.some((r) => invokes(r.line, glossary)));
  assert.ok(!runs.some((r) => invokes(r.line, { ...glossary, args: [...glossary.args, "--x"] })));
  assert.ok(!runs.some((r) => invokes(r.line, { args: ["run", "check:not-a-gate"] })));
  const masking = runs.filter((r) => invokes(r.line, { args: ["run", "check:test-masking"] }));
  assert.deepEqual(
    masking.map((r) => [r.where, r.advisory, r.accepted]),
    [["ci.yml:lint:Detect test-masking against the omni-queue candidate base", false, true]]
  );
});

test("every externalState gate of the profile is advisory on the candidate", (t) => {
  // The mark is a boolean that only ever says `true`; a gate without it reads only the tree.
  for (const entry of PROFILE_ENTRIES) {
    assert.ok([undefined, true].includes(entry.externalState), `${aliasOf(entry)}: externalState`);
  }
  assert.ok(EXTERNAL_STATE.size > 0, "the profile marks its external-state gates");
  const runs = candidateRuns(t);
  for (const alias of EXTERNAL_STATE) {
    const found = runs.filter((r) => invokes(r.line, { args: ["run", alias] }));
    assert.ok(found.length > 0, `${alias} runs on a candidate push`);
    for (const r of found)
      assert.equal(r.advisory, true, `${alias} blocks a candidate at ${r.where}`);
  }
  // Converse: a step advisory on a candidate is advisory on no other event, and only around
  // external-state gates (the steps advisory everywhere before this task are named apart).
  assert.deepEqual(advisoryFindings(loadProfileWorkflows()), []);
  const cand = withChanges(pushContext(CANDIDATE_REF));
  const exempted = [];
  for (const [file, wf] of Object.entries(loadProfileWorkflows())) {
    for (const [id, job] of Object.entries(wf.jobs)) {
      for (const step of job.steps ?? []) {
        if (step["continue-on-error"] === CANDIDATE_ADVISORY) exempted.push([file, id, step.run]);
      }
    }
  }
  assert.deepEqual(exempted, EXTERNAL_SITES, "the step-level exemptions");
  // The quality bag runs no external-state gate (C7), so it lists none on any event.
  const bag = loadWorkflow("quality.yml").jobs["fast-gates"].steps.find(
    (s) => s.name === QUALITY_BAG
  );
  assert.equal(bag.env.EXTERNAL_STATE_GATES, undefined);
  assert.ok(
    !runs.some((r) => r.where.startsWith("quality.yml:") && EXTERNAL_STATE.has(words(r.line)[2])),
    "no external-state gate runs in quality.yml on a candidate"
  );
  assert.ok(cand, "the candidate context");
});

test("a hard gate counts only where it can make the candidate red", (t) => {
  assert.deepEqual(hardGateFindings(t, candidateRuns(t)), [], "the real workflows");
  const at = (ci) => ci.jobs.lint.steps[stepRunning(ci.jobs.lint, ROUTE_VALIDATION)];
  const tla = (ci) => ci.jobs.lint.steps[stepRunning(ci.jobs.lint, TLA_ORDER)];
  const boundary = (ci) =>
    ci.jobs.lint.steps.find((s) => s.name === "Boundary ratchet (open-sse → src)");
  // [gate the mutation must surface, mutation of the parsed ci.yml]
  const cases = {
    // Runs on a candidate, in a job that Gate / CI does not read.
    "moved to ci-summary": [
      "check:route-validation:t06",
      (ci) => {
        const [step] = ci.jobs.lint.steps.splice(stepRunning(ci.jobs.lint, ROUTE_VALIDATION), 1);
        ci.jobs["ci-summary"].steps.unshift(step);
      },
    ],
    "behind a shell conditional": [
      "check:route-validation:t06",
      (ci) => {
        at(ci).run =
          `if [ "$GITHUB_EVENT_NAME" = pull_request ]; then\n  ${ROUTE_VALIDATION}\nfi\n`;
      },
    ],
    "a comment line": [
      "check:route-validation:t06",
      (ci) => {
        at(ci).run = `# ${ROUTE_VALIDATION}\ntrue\n`;
      },
    ],
    "pull-request only": [
      "check:route-validation:t06",
      (ci) => {
        at(ci).if = "github.event_name == 'pull_request'";
      },
    ],
    // P1b, P2b: a single command whose exit status cannot fail the step.
    "in the background": [
      "check:test-tla-order",
      (ci) => {
        tla(ci).run = `${TLA_ORDER} &`;
      },
    ],
    negated: [
      "check:test-tla-order",
      (ci) => {
        tla(ci).run = `! ${TLA_ORDER}`;
      },
    ],
    // P25: in Gate / CI's needs, but a job the admission policy holds advisory (i18n).
    "moved to a job the admission policy holds advisory": [
      "check:test-tla-order",
      (ci) => {
        const [step] = ci.jobs.lint.steps.splice(stepRunning(ci.jobs.lint, TLA_ORDER), 1);
        delete ci.jobs.i18n["continue-on-error"];
        ci.jobs.i18n.steps.unshift(step);
      },
    ],
    // P5: the named exception's step can no longer fail.
    "the boundary exception made unfailable": [
      "check:boundary:ratchet",
      (ci) => {
        boundary(ci).run = boundary(ci).run.replace(
          /(npm run check:boundary:ratchet[^\n]*)/g,
          "$1 || true"
        );
      },
    ],
    // T13-c: unfailable, followed by another npm call that fails when every npm call fails.
    "the boundary exception unfailable before another npm call": [
      "check:boundary:ratchet",
      (ci) => {
        boundary(ci).run = "npm run check:boundary:ratchet || true\nnpm run check:other\n";
      },
    ],
    // T13-a: a line that only mentions the gate.
    "only echoed": [
      "check:route-validation:t06",
      (ci) => {
        at(ci).run = `echo "${ROUTE_VALIDATION}"`;
      },
    ],
    "after exit 0, in a comment": [
      "check:route-validation:t06",
      (ci) => {
        at(ci).run = `exit 0 # ${ROUTE_VALIDATION}`;
      },
    ],
    "after the null command": [
      "check:route-validation:t06",
      (ci) => {
        at(ci).run = `: ${ROUTE_VALIDATION}`;
      },
    ],
    // T13-b: what the evaluator cannot know, and what it reads.
    "gated on an env value": [
      "check:route-validation:t06",
      (ci) => {
        at(ci).if = "env.SKIP_ROUTE_VALIDATION != 'true'";
      },
    ],
    "advisory on a matrix value": [
      "check:route-validation:t06",
      (ci) => {
        at(ci)["continue-on-error"] = "${{ matrix.experimental }}";
      },
    ],
    "gated on the head commit": [
      "check:route-validation:t06",
      (ci) => {
        at(ci).if = "!contains(github.event.head_commit.message, '[skip routes]')";
      },
    ],
    "gated on a repository variable": [
      "check:route-validation:t06",
      (ci) => {
        at(ci).if = "vars.ROUTE_VALIDATION_ENABLED == 'true'";
      },
    ],
    "in another shell": [
      "check:route-validation:t06",
      (ci) => {
        at(ci).shell = "pwsh";
      },
    ],
    "a property name in another case": [
      "check:route-validation:t06",
      (ci) => {
        at(ci).if = "github.Event_Name != 'push'";
      },
    ],
  };
  const survivors = Object.entries(cases)
    .filter(([, [gate, mutate]]) => {
      const findings = hardGateFindings(t, candidateRuns(t, mutatedWorkflows(mutate)));
      return !findings.some((f) => f.startsWith(`${gate}: `));
    })
    .map(([name]) => name);
  assert.deepEqual(survivors, [], "mutations the check does not see");
});

test("a step advisory on a candidate is advisory on no other event", () => {
  assert.deepEqual(advisoryFindings(loadProfileWorkflows()), [], "the real workflows");
  const vuln = "npm run check:vuln-ratchet -- --ratchet";
  const lintStep = (ci) => ci.jobs.lint.steps[stepRunning(ci.jobs.lint, ROUTE_VALIDATION)];
  const cases = {
    "the OSV ratchet also advisory on pull requests": (ci) => {
      const job = ci.jobs["quality-extended"];
      job.steps[stepRunning(job, vuln)]["continue-on-error"] =
        "${{ startsWith(github.ref, 'refs/heads/omni-queue/') || github.event_name == 'pull_request' }}";
    },
    "a tree-only gate advisory everywhere": (ci) => {
      lintStep(ci)["continue-on-error"] = true;
    },
    "a tree-only gate advisory on a candidate": (ci) => {
      lintStep(ci)["continue-on-error"] = CANDIDATE_ADVISORY;
    },
    // P23: an expression that is never true on a candidate is still advisory somewhere.
    "a tree-only gate advisory on main only": (ci) => {
      lintStep(ci)["continue-on-error"] = "${{ github.ref == 'refs/heads/main' }}";
    },
    // T13-d: the same rule for a job-level continue-on-error.
    "a gate job advisory on main only": (ci) => {
      ci.jobs.lint["continue-on-error"] = "${{ github.ref == 'refs/heads/main' }}";
    },
    "a gate job advisory everywhere": (ci) => {
      ci.jobs.lint["continue-on-error"] = true;
    },
  };
  const survivors = Object.entries(cases)
    .filter(([, mutate]) => advisoryFindings(mutatedWorkflows(mutate)).length === 0)
    .map(([name]) => name);
  assert.deepEqual(survivors, [], "mutations the check does not see");
});

test("a workflow_dispatch of an omni-queue ref is not a candidate", (t) => {
  // The queue only ever pushes its candidates; a dispatch on such a ref is someone's manual run.
  const ctx = withChanges(
    pushContext("refs/heads/omni-queue/x", { eventName: "workflow_dispatch" })
  );
  for (const [file, id, run] of EXTERNAL_SITES) {
    const job = loadWorkflow(file).jobs[id];
    const step = job.steps[stepRunning(job, run)];
    assert.equal(truthy(render(step["continue-on-error"], ctx)), false, `${file}:${id}: ${run}`);
  }
  const lint = loadWorkflow("ci.yml").jobs.lint;
  const masking = lint.steps[stepRunning(lint, "npm run check:test-masking")];
  assert.equal(condition(masking.if, ctx), false, "the candidate-only test-masking step");
  const bag = loadWorkflow("quality.yml").jobs["fast-gates"].steps.find(
    (s) => s.name === QUALITY_BAG
  );
  const env = stepEnv(bag, ctx);
  assert.equal(env.EXTERNAL_STATE_GATES, undefined);
  const res = runStep(t, bag, { ...env, FAKE_NPM_FAIL: "check:pack-policy" });
  assert.equal(res.code, 1, "a bag gate blocks a dispatch");
});

test("ci.yml and quality.yml install the same pinned scanners where they are used", () => {
  // A scanner release during a batch's CI must not red check:secrets / check:openapi-breaking on
  // the candidate (those gates judge the tree), nor give one tool two versions on one candidate.
  // C7: the audits run once, in ci.yml quality-extended; quality.yml keeps gitleaks only, for the
  // impacted unit tests, which run in the tia-shadow job (check-secrets.test.ts skips its gitleaks
  // cases without it).
  const TOOLS = {
    "gitleaks/gitleaks": "gitleaks",
    "google/osv-scanner": "osv-scanner",
    "oasdiff/oasdiff": "oasdiff",
  };
  const toolOf = (repo) => TOOLS[repo] ?? null;
  const installs = {};
  for (const file of Object.values(PROFILES)) {
    for (const [id, job] of Object.entries(loadWorkflow(file).jobs)) {
      for (const step of job.steps ?? []) {
        const run = String(step.run ?? "");
        const vars = Object.fromEntries(
          [...run.matchAll(/^\s*([A-Z_]+_VERSION)=(\S+)\s*$/gm)].map((m) => [m[1], m[2]])
        );
        for (const [, args] of run.matchAll(/gh release download ([^\n]*)/g)) {
          const w = words(args);
          const tool = toolOf(w[w.indexOf("--repo") + 1]);
          if (!tool) continue;
          // `gh release download --repo …` without a tag downloads the latest release.
          const tag = w[0].startsWith("--") ? "latest" : (vars[w[0].replace(/^\$/, "")] ?? w[0]);
          (installs[tool] ??= []).push([`${file}:${id}`, tag]);
        }
      }
    }
  }
  assert.deepEqual(Object.keys(installs).sort(), ["gitleaks", "oasdiff", "osv-scanner"]);
  for (const [tool, sites] of Object.entries(installs)) {
    assert.deepEqual(
      sites.map(([where]) => where),
      tool === "gitleaks"
        ? ["ci.yml:quality-extended", "quality.yml:tia-shadow"]
        : ["ci.yml:quality-extended"],
      `${tool}: installed once per job that uses it`
    );
    for (const [where, tag] of sites) {
      assert.match(tag, /^v\d+\.\d+\.\d+$/, `${tool} at ${where} is pinned, not ${tag}`);
    }
    assert.equal(new Set(sites.map(([, tag]) => tag)).size, 1, `${tool}: ${JSON.stringify(sites)}`);
  }
});

test("the test-masking probe ignores an inherited GIT_DIR / GIT_INDEX_FILE (suite run from a git hook)", (t) => {
  // A decoy repository of its own, in a temp directory, built with a clean environment.
  const decoy = mkdtempSync(join(tmpdir(), "omni-queue-masking-decoy-"));
  t.after(() => rmSync(decoy, { recursive: true, force: true }));
  const inDecoy = (...args) => {
    const res = spawnSync("git", ["-C", decoy, ...args], {
      encoding: "utf8",
      env: PROBE_GIT_ENV(),
    });
    assert.equal(res.status, 0, `git ${args.join(" ")}: ${res.stderr}`);
    return res.stdout.trim();
  };
  inDecoy("init", "-q");
  writeFileSync(join(decoy, "d.txt"), "decoy\n");
  inDecoy("add", "d.txt");
  inDecoy("commit", "-q", "-m", "decoy");
  const head = inDecoy("rev-parse", "HEAD");
  const index = join(decoy, "inherited-index");

  const saved = { GIT_DIR: process.env.GIT_DIR, GIT_INDEX_FILE: process.env.GIT_INDEX_FILE };
  const restore = () => {
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  };
  t.after(restore);
  process.env.GIT_DIR = join(decoy, ".git");
  process.env.GIT_INDEX_FILE = index;
  try {
    const probe = maskingProbe(t);
    const withSha = probe.run({ GITHUB_BASE_SHA: probe.base });
    assert.equal(withSha.status, 1, withSha.stdout + withSha.stderr);
    assert.match(withSha.stderr, /a\.test\.ts: asserts 2 → 1/);
  } finally {
    restore();
  }
  assert.equal(inDecoy("rev-parse", "HEAD"), head, "no commit landed in the decoy");
  assert.equal(inDecoy("rev-list", "--count", "HEAD"), "1");
  assert.equal(inDecoy("status", "--porcelain"), "", "the decoy's index and tree are unchanged");
  assert.equal(existsSync(index), false, "the inherited index was never written");
});

test("T13-f: the test-masking probe ignores git configuration and templates passed down through the environment", (t) => {
  // What a caller (a git hook running the suite, a CI step) can pass down: `-c` pairs through
  // GIT_CONFIG_COUNT / GIT_CONFIG_KEY_n / GIT_CONFIG_VALUE_n and GIT_CONFIG_PARAMETERS, and a
  // template directory whose hooks `git init` copies. Each would make the probe's commits fail.
  const hostile = mkdtempSync(join(tmpdir(), "omni-queue-masking-hostile-"));
  t.after(() => rmSync(hostile, { recursive: true, force: true }));
  for (const dir of ["hooks", join("template", "hooks")]) {
    spawnSync("mkdir", ["-p", join(hostile, dir)]);
    writeFake(join(hostile, dir), "pre-commit", "echo 'hostile hook ran' >&2; exit 1");
  }
  const vars = {
    GIT_CONFIG_COUNT: "2",
    GIT_CONFIG_KEY_0: "core.hooksPath",
    GIT_CONFIG_VALUE_0: join(hostile, "hooks"),
    GIT_CONFIG_KEY_1: "commit.gpgsign",
    GIT_CONFIG_VALUE_1: "true",
    GIT_CONFIG_PARAMETERS: "'user.signingkey'='no-such-key'",
    GIT_TEMPLATE_DIR: join(hostile, "template"),
  };
  const saved = Object.fromEntries(Object.keys(vars).map((key) => [key, process.env[key]]));
  const restore = () => {
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  };
  t.after(restore);
  Object.assign(process.env, vars);
  try {
    for (const key of Object.keys(vars)) {
      assert.equal(PROBE_GIT_ENV()[key], undefined, `${key} is not passed to the fixture`);
    }
    const probe = maskingProbe(t);
    const result = probe.run({ GITHUB_BASE_SHA: probe.base });
    assert.equal(result.status, 1, result.stdout + result.stderr);
    assert.match(result.stderr, /a\.test\.ts: asserts 2 → 1/);
    assert.doesNotMatch(result.stderr, /hostile hook ran/);
  } finally {
    restore();
  }
});

// ───────────────────────────── PR title/body edits and retargets ─────────────────────────────

// `pull_request` `edited` fires for a title/body edit (CodeRabbit, the Blacksmith footer, Mergify's
// queue summary: several per PR) and for a base change (a retarget, Hard Rule 21). A title/body
// edit must run nothing and cancel nothing; a retarget must validate the head on its new base
// exactly like `synchronize`, in the shared group (cancelling the stale run on the old base).
// The three workflows whose checks a consumer reads by name on a PR head follow that rule.
const EDIT_AWARE_WORKFLOWS = ["ci.yml", "quality.yml", "api-route-typecheck.yml"];
const mergifyConfig = load(readText(".mergify.yml"));
/**
 * Every check name some consumer reads by name: the branch rules and the admission policy (the
 * gates), omni-queue (PR gates, candidate checks) and Mergify's merge conditions.
 */
const CONSUMED_CHECKS = new Set([
  ...Object.values(policy.profiles).map((profile) => profile.checkName),
  ...queueConfig.prChecksRequired,
  ...queueConfig.requiredChecks,
  ...queueConfig.aggregateChecks,
  // #20616 retired the Mergify queue, leaving only commands_restrictions in .mergify.yml.
  ...(mergifyConfig.queue_rules ?? [])
    .flatMap((rule) => rule.merge_conditions)
    .filter((c) => typeof c === "string" && c.startsWith("check-success="))
    .map((c) => c.slice("check-success=".length)),
]);
const RETARGET = { ref: { from: "release/v3.8.54" }, sha: { from: "c".repeat(40) } };
const TITLE_BODY = {
  body: { body: { from: "old body" } },
  title: { title: { from: "old title" } },
  "empty previous body": { body: { from: "" } },
  "null previous body": { body: { from: null } },
  "title and body": { title: { from: "t" }, body: { from: "b" } },
};
const EDITED_PRS = {
  "a ready PR": () => prContext("fix/example"),
  "an ordinary draft": () => prContext("fix/example", { draft: true }),
  "a Mergify queue draft": () => prContext(MERGIFY_HEAD, { draft: true, user: MERGIFY_USER }),
};

/** `base` as an `edited` event explained by `changes` (run `runId`). */
function editedContext(base, changes, runId = "4243") {
  return {
    ...base,
    github: {
      ...base.github,
      action: "edited",
      run_id: runId,
      event: { ...base.github.event, action: "edited", changes },
    },
  };
}

/**
 * The check name job `id` reports when it runs under `ctx`, its dependencies as `scheduled` says
 * (a scheduledJobs result): success when scheduled, skipped otherwise.
 */
function jobName(wf, id, ctx, scheduled) {
  const needs = Object.fromEntries(
    [wf.jobs[id].needs ?? []]
      .flat()
      .map((dep) => [
        dep,
        { result: scheduled[dep] ? "success" : "skipped", outputs: ctx.__outputs?.[dep] ?? {} },
      ])
  );
  return render(wf.jobs[id].name ?? id, { ...ctx, needs });
}

/** The check name GitHub gives job `id` when it is skipped: a `name:` expression is not evaluated. */
function skippedCheckName(id, job) {
  const name = job.name ?? id;
  const whole = /^\s*\$\{\{([\s\S]*)\}\}\s*$/.exec(String(name));
  return whole ? whole[1].trim() : String(name);
}

for (const file of EDIT_AWARE_WORKFLOWS) {
  const wf = loadWorkflow(file);
  const group = (ctx) => render(wf.concurrency.group, ctx);

  test(`${file}: a PR title/body edit runs no job, in a group of its own, under no consumed name`, () => {
    assert.ok(triggers(wf).pull_request.types.includes("edited"), "retargets stay observable");
    assert.equal(wf.concurrency["cancel-in-progress"], true);
    for (const [pr, make] of Object.entries(EDITED_PRS)) {
      for (const [edit, changes] of Object.entries(TITLE_BODY)) {
        const label = `${file}, ${pr}, ${edit}`;
        // Every job is skipped, so `changes` (when there is one) exposes no outputs.
        const ctx = { ...editedContext(make(), changes), __outputs: {} };
        const scheduled = scheduledJobs(wf, ctx);
        assert.deepEqual(
          Object.keys(scheduled).filter((id) => scheduled[id]),
          [],
          `${label}: no job runs`
        );
        // Its own group: it cancels neither the real run nor another edit run.
        assert.notEqual(group(ctx), group(make()), `${label}: shares the real run's group`);
        assert.notEqual(group(ctx), group(editedContext(make(), changes, "4244")), label);
        // Each skipped job leaves a check named by its unevaluated name: never a consumed name,
        // and not one either if GitHub ever evaluated it.
        for (const [id, job] of Object.entries(wf.jobs)) {
          for (const name of [skippedCheckName(id, job), jobName(wf, id, ctx, scheduled)]) {
            assert.ok(!CONSUMED_CHECKS.has(name), `${label}: skipped ${id} is named ${name}`);
          }
        }
      }
    }
  });

  test(`${file}: a retarget runs exactly what a push does, in the shared group`, () => {
    assert.ok(triggers(wf).pull_request.types.includes("edited"), "a retarget starts a run");
    for (const [pr, make] of Object.entries(EDITED_PRS)) {
      const push = make();
      const expected = scheduledJobs(wf, push);
      const names = (ctx, scheduled) =>
        Object.keys(wf.jobs)
          .filter((id) => scheduled[id])
          .map((id) => jobName(wf, id, ctx, scheduled));
      for (const changes of [
        { base: RETARGET },
        { base: RETARGET, body: { from: "old body" } },
        { base: RETARGET, title: { from: "old title" } },
        {}, // an `edited` event with no known change: the stricter reading, run everything
      ]) {
        const label = `${file}, ${pr}, ${Object.keys(changes).join("+") || "no known change"}`;
        const ctx = editedContext(push, changes);
        const scheduled = scheduledJobs(wf, ctx);
        assert.deepEqual(scheduled, expected, label);
        assert.equal(group(ctx), group(push), `${label}: cancels the stale run on the old base`);
        assert.deepEqual(names(ctx, scheduled), names(push, expected), label);
      }
    }
    // The control: a ready PR's push does produce the consumed checks of this workflow.
    const ready = prContext("fix/example");
    const readyJobs = scheduledJobs(wf, ready);
    const produced = Object.keys(wf.jobs)
      .filter((id) => readyJobs[id])
      .map((id) => jobName(wf, id, ready, readyJobs))
      .filter((name) => CONSUMED_CHECKS.has(name));
    assert.ok(produced.length > 0, `${file} produces a consumed check on a ready PR`);
  });
}

test("every check omni-queue reads on a PR head comes from a workflow that handles `edited`", () => {
  const produced = new Set();
  for (const file of EDIT_AWARE_WORKFLOWS) {
    const wf = loadWorkflow(file);
    const ready = prContext("fix/example");
    const scheduled = scheduledJobs(wf, ready);
    for (const id of Object.keys(wf.jobs).filter((id) => scheduled[id])) {
      produced.add(jobName(wf, id, ready, scheduled));
    }
  }
  for (const name of queueConfig.prChecksRequired) {
    assert.ok(produced.has(name), `${name}: add its workflow to EDIT_AWARE_WORKFLOWS`);
  }
});

test("the contexts these tests model are the workflows' real triggers", () => {
  // Every expression above is judged on: a candidate push, a pull request, a push to main, a
  // merge group, a dispatch, a dispatch of an omni-queue ref. A new trigger (or push branch)
  // starts runs none of them models: add a context for it in baseRelativeContexts() /
  // nonCandidateContexts() before widening this list.
  const modelled = [
    ...baseRelativeContexts().map((c) => c.ctx),
    ...nonCandidateContexts().map((c) => c.ctx),
  ];
  const events = [...new Set(modelled.map((ctx) => ctx.github.event_name))].sort();
  const pushRefs = new Set(
    modelled.filter((ctx) => ctx.github.event_name === "push").map((ctx) => ctx.github.ref)
  );
  const advice =
    "add a context for it in baseRelativeContexts() / nonCandidateContexts() before widening " +
    "this list";
  const PUSH_BRANCHES = {
    "ci.yml": ["main", "omni-queue/**"],
    "quality.yml": ["main", "omni-queue/**", "!omni-queue/*/pf*"],
  };
  for (const file of Object.values(PROFILES)) {
    const on = triggers(loadWorkflow(file));
    assert.deepEqual(
      Object.keys(on).sort(),
      events,
      `${file}: triggers vs modelled events: a new trigger starts runs no test models; ${advice}`
    );
    // `push` filters by branch only: a paths, paths-ignore or tags filter would decide which
    // candidates run CI at all, and no context models that (T13-e).
    assert.deepEqual(
      Object.keys(on.push ?? {}),
      ["branches"],
      `${file}: on.push filters by branches only; a new filter needs a context: ${advice}`
    );
    assert.deepEqual(
      on.push.branches,
      PUSH_BRANCHES[file],
      `${file}: push branches: a new push branch starts runs no test models; ${advice}`
    );
    for (const branch of on.push.branches) {
      // A negative pattern starts no run. The one of quality.yml takes away the preflight refs
      // (tested apart, below) and none of the modelled pushes.
      if (branch.startsWith("!")) {
        for (const ref of pushRefs) {
          const name = ref.replace(/^refs\/heads\//, "");
          assert.ok(
            !ghGlobToRegExp(branch.slice(1)).test(name),
            `${file}: ${branch} drops ${name}`
          );
        }
        continue;
      }
      assert.ok(
        [...pushRefs].some((ref) =>
          branchFilterMatches({ branches: [branch] }, ref.replace(/^refs\/heads\//, ""))
        ),
        `${file}: push to ${branch} has a modelled context; ${advice}`
      );
    }
  }
});

// ───────────────────────────── pre-admission (preflight) refs ─────────────────────────────
//
// A preflight ref, omni-queue/<base>/pf<PR>-<sha12>, carries one PR composed on the base tip, and
// only the static jobs of ci.yml run on it. The `changes` job says the ref is a preflight (its
// `preflight` output, the PREFLIGHT= line of candidate-base.mjs that candidate-base.test.mjs
// pins), every job outside the allow-list puts PREFLIGHT_TERM in front of its condition, and
// quality.yml never starts. On every other ref and event the term is true and changes nothing.

const PREFLIGHT_BRANCH = candidateRef("release/v3.8.54", preflightIdFor(21345), CANDIDATE_SHA);
const PREFLIGHT_REPEAT_BRANCH = candidateRef(
  "release/v3.8.54",
  preflightIdFor(21345, 2),
  CANDIDATE_SHA
);
const PREFLIGHT_REF = `refs/heads/${PREFLIGHT_BRANCH}`;
const PREFLIGHT_TERM = "needs.changes.outputs.preflight != 'true'";
/** The allow-list: the ci.yml jobs that run on a preflight ref. */
const PREFLIGHT_RUNS = ["changes", "lint", "candidate-preflight"];
/** The ci.yml jobs that carry PREFLIGHT_TERM in front of their condition. */
const PREFLIGHT_SKIPS = [
  "quality-gate",
  "quality-extended",
  "docs-sync-strict",
  "docs-lint",
  "i18n-ui-coverage",
  "i18n-glossary-zhcn",
  "i18n",
  "build",
  "package-artifact",
  "electron-package-smoke",
  "test-unit",
  "test-bun-sqlite",
  "test-vitest",
  "test-e2e",
  "test-integration",
  "test-security",
  "test-ecosystem",
  "test-protocols-e2e",
  "admission-verdict",
  "ci-summary",
];
/**
 * The ci.yml jobs that never run on a preflight ref and carry no term, each with its reason:
 * `pull_request` (the job runs on that event only), or the job whose success it waits for, itself
 * off a preflight ref.
 */
const PREFLIGHT_NEVER = {
  "pr-test-policy": "pull_request",
  "coverage-pr-comment": "pull_request",
  "test-doc-pinned": "pull_request",
  "test-coverage": "test-unit",
  sonarqube: "test-coverage",
};

/** A push of a preflight ref, as the `changes` job reports it. */
function preflightContext(options) {
  const ctx = pushContext(PREFLIGHT_REF, options);
  ctx.__outputs.changes.preflight = "true";
  return ctx;
}

/** The expression of an `if:`, without its `${{ }}` wrapper. */
function bareCondition(expr) {
  const text = String(expr ?? "").trim();
  const whole = /^\$\{\{([\s\S]*)\}\}$/.exec(text);
  return (whole ? whole[1] : text).trim();
}

/** The operands of the outermost `&&` chain of a parsed expression, left to right. */
const conjuncts = (node) =>
  node.k === "and" ? [...conjuncts(node.a), ...conjuncts(node.b)] : [node];
const sameNode = (text) => {
  const wanted = JSON.stringify(parse(text));
  return (node) => JSON.stringify(node) === wanted;
};

/**
 * What is wrong with the preflight profile of a parsed ci.yml, as a list (empty for the real
 * file): a job in none of the three classes, a term that is missing, not in front of the condition
 * or on a job of another class, a reason of PREFLIGHT_NEVER that no longer holds, and, evaluated
 * with every repository variable on and then off, a job that runs on a preflight ref against its
 * class.
 */
function preflightFindings(wf) {
  const findings = [];
  const classified = [...PREFLIGHT_RUNS, ...PREFLIGHT_SKIPS, ...Object.keys(PREFLIGHT_NEVER)];
  if (new Set(classified).size !== classified.length) findings.push("a job is in two classes");
  for (const id of Object.keys(wf.jobs)) {
    if (!classified.includes(id)) findings.push(`${id}: in no class of the preflight profile`);
  }
  const isTerm = sameNode(PREFLIGHT_TERM);
  const isStatus = (node) => sameNode("always()")(node) || sameNode("!cancelled()")(node);
  for (const id of classified) {
    const job = wf.jobs[id];
    if (!job) {
      findings.push(`${id}: classified, but not a job`);
      continue;
    }
    const needs = [job.needs ?? []].flat();
    const text = bareCondition(job.if);
    const operands = text ? conjuncts(parse(text)) : [];
    const reads = JSON.stringify(job).split("needs.changes.outputs.preflight").length - 1;
    if (!PREFLIGHT_SKIPS.includes(id)) {
      if (reads) findings.push(`${id}: reads the preflight output outside the skip list`);
    } else {
      // The term reads needs.changes: without that dependency it would be true on every ref.
      if (!needs.includes("changes")) findings.push(`${id}: the term needs \`changes\``);
      // In front of the condition: first, or right after the status function. An operand of the
      // outermost && chain, so no `||` beside it can run the job on a preflight ref.
      const front = operands.length && isStatus(operands[0]) ? 1 : 0;
      if (operands.findIndex(isTerm) !== front) {
        findings.push(`${id}: the term is not in front of the condition`);
      }
      if (reads !== 1) findings.push(`${id}: reads the preflight output ${reads} times`);
    }
    const why = PREFLIGHT_NEVER[id];
    if (why === "pull_request") {
      if (!operands.some(sameNode("github.event_name == 'pull_request'"))) {
        findings.push(`${id}: no longer a pull-request-only job`);
      }
    } else if (why) {
      const waits =
        needs.includes(why) && operands.some(sameNode(`needs.${why}.result == 'success'`));
      if (!waits) findings.push(`${id}: no longer waits for the success of ${why}`);
      if (PREFLIGHT_RUNS.includes(why)) findings.push(`${id}: ${why} runs on a preflight ref`);
    }
  }
  for (const vars of [anyVar("true"), anyVar("")]) {
    const scheduled = scheduledJobs(wf, preflightContext({ vars }));
    for (const [id, runs] of Object.entries(scheduled)) {
      if (runs === PREFLIGHT_RUNS.includes(id)) continue;
      findings.push(`${id}: ${runs ? "runs" : "does not run"} on a preflight ref`);
    }
  }
  return [...new Set(findings)];
}

/** The check name of every job of `wf` under `ctx`: rendered when it runs, unevaluated when not. */
const checkNames = (wf, ctx, scheduled) =>
  Object.fromEntries(
    Object.entries(wf.jobs).map(([id, job]) => [
      id,
      scheduled[id] ? jobName(wf, id, ctx, scheduled) : skippedCheckName(id, job),
    ])
  );

test("ci.yml: the changes job reports a preflight ref in its `preflight` output", () => {
  const changes = loadWorkflow("ci.yml").jobs.changes;
  assert.equal(changes.outputs.preflight, "${{ steps.candidate.outputs.PREFLIGHT }}");
  // The step that prints PREFLIGHT= is the one that resolves the candidate base (its command is
  // pinned above): it runs on a preflight ref as on any omni-queue ref.
  const resolver = changes.steps.find((s) => s.id === "candidate");
  const withStep = (ctx, outputs) => ({ ...ctx, steps: { candidate: { outputs } } });
  const output = (ctx, outputs) => render(changes.outputs.preflight, withStep(ctx, outputs)) ?? "";
  const preflight = pushContext(PREFLIGHT_REF);
  assert.equal(condition(resolver.if, preflight), true);
  assert.equal(output(preflight, { BASE_SHA, PREFLIGHT: "true" }), "true");
  const candidate = pushContext(CANDIDATE_REF);
  assert.equal(condition(resolver.if, candidate), true);
  assert.equal(output(candidate, { BASE_SHA, PREFLIGHT: "false" }), "false");
  // Everywhere else the step is skipped and the output is empty.
  for (const ctx of [
    pushContext("refs/heads/main"),
    pushContext("refs/heads/gh-readonly-queue/x", { eventName: "merge_group" }),
    pushContext("refs/heads/release/v3.8.54", { eventName: "workflow_dispatch" }),
    prContext("fix/example"),
    prContext(PREFLIGHT_BRANCH),
  ]) {
    assert.equal(condition(resolver.if, ctx), false, ctx.github.ref);
    assert.equal(output(ctx, {}), "", ctx.github.ref);
  }
  // quality.yml never starts on a preflight ref: its changes job has no such output to give.
  assert.equal(loadWorkflow("quality.yml").jobs.changes.outputs.preflight, undefined);
});

test("every ci.yml job runs on a preflight ref only if it is on the allow-list", () => {
  const ci = loadWorkflow("ci.yml");
  assert.deepEqual(preflightFindings(ci), []);
  assert.equal(PREFLIGHT_SKIPS.length, 20);
  const ctx = preflightContext();
  const scheduled = scheduledJobs(ci, ctx);
  const running = Object.keys(ci.jobs).filter((id) => scheduled[id]);
  assert.deepEqual(
    running.map((id) => jobName(ci, id, ctx, scheduled)),
    ["Change Classification", "Lint", "Candidate Pre-flight (static)"]
  );
  for (const id of running) {
    // Hosted runners, like every omni-queue ref, and no secret but the read-only GITHUB_TOKEN:
    // a preflight runs PR code.
    for (const label of labelsOf(ci.jobs[id], ctx)) assert.match(String(label), hosted, id);
    const secrets = [...JSON.stringify(ci.jobs[id]).matchAll(/secrets\.([A-Za-z0-9_]+)/g)]
      .map((m) => m[1])
      .filter((name) => name !== "GITHUB_TOKEN");
    assert.deepEqual(secrets, [], `${id} names a secret and runs on a preflight ref`);
  }

  // Each way the profile can break is a finding.
  const findingsOf = (mutate) => {
    const wf = loadWorkflow("ci.yml");
    mutate(wf.jobs);
    return preflightFindings(wf);
  };
  const strip = (job) => {
    job.if = String(job.if).replace(`${PREFLIGHT_TERM} && `, "");
  };
  // A job added later, in no class: it would run on every preflight.
  assert.deepEqual(
    findingsOf((jobs) => {
      jobs["new-job"] = { needs: "changes", "runs-on": "ubuntu-latest", steps: [{ run: "true" }] };
    }),
    ["new-job: in no class of the preflight profile", "new-job: runs on a preflight ref"]
  );
  // The term taken off one job: that job runs, and so does the one that waits for it.
  assert.deepEqual(
    findingsOf((jobs) => strip(jobs["test-unit"])),
    [
      "test-unit: the term is not in front of the condition",
      "test-unit: reads the preflight output 0 times",
      "test-unit: runs on a preflight ref",
      "test-coverage: runs on a preflight ref",
    ]
  );
  for (const id of PREFLIGHT_SKIPS) {
    const findings = findingsOf((jobs) => strip(jobs[id]));
    assert.ok(findings.includes(`${id}: the term is not in front of the condition`), id);
    // With the term gone the job runs there, unless it waits (no status function) for a job
    // that is still skipped.
    const waits =
      !STATUS_FN.test(String(ci.jobs[id].if)) &&
      [ci.jobs[id].needs].flat().some((dep) => PREFLIGHT_SKIPS.includes(dep));
    assert.equal(findings.includes(`${id}: runs on a preflight ref`), !waits, id);
  }
  // The term beside an `||`: present, and bypassed.
  assert.deepEqual(
    findingsOf((jobs) => {
      jobs.build.if = `\${{ ${PREFLIGHT_TERM} || github.event_name != 'pull_request' }}`;
    }),
    ["build: the term is not in front of the condition", "build: runs on a preflight ref"]
  );
  // The term on a job of the allow-list.
  assert.deepEqual(
    findingsOf((jobs) => {
      jobs.lint.if = `\${{ ${PREFLIGHT_TERM} && (${bareCondition(jobs.lint.if)}) }}`;
    }),
    [
      "lint: reads the preflight output outside the skip list",
      "lint: does not run on a preflight ref",
      // Quality Ratchet reads lint's result under !cancelled(); its own term still skips it.
    ]
  );
  // `changes` out of the needs of a job with the term: the term would read nothing.
  assert.deepEqual(
    findingsOf((jobs) => {
      jobs["package-artifact"].needs = ["build"];
    }),
    ["package-artifact: the term needs `changes`"]
  );
  // A job without the term whose reason to be off no longer holds.
  assert.deepEqual(
    findingsOf((jobs) => {
      jobs["test-coverage"].if = "${{ !cancelled() }}";
    }),
    // SonarQube stays off: it also refuses every omni-queue ref by itself.
    [
      "test-coverage: no longer waits for the success of test-unit",
      "test-coverage: runs on a preflight ref",
    ]
  );
  assert.deepEqual(
    findingsOf((jobs) => {
      jobs["pr-test-policy"].if = "${{ github.event.pull_request.draft == false }}";
    }),
    ["pr-test-policy: no longer a pull-request-only job", "pr-test-policy: runs on a preflight ref"]
  );
});

/** Every event and ref that exists without a preflight ref: [name, context]. */
function contextsOffPreflight() {
  const ready = () => prContext("fix/example");
  const lane = (key, value) => {
    const ctx = ready();
    ctx.__outputs.changes[key] = value;
    return [`a ready PR, ${key} ${value}`, ctx];
  };
  const docsOnly = ready();
  Object.assign(docsOnly.__outputs.changes, { code: "false", i18n: "false" });
  const branch = (id) => `refs/heads/${candidateRef("release/v3.8.54", id, CANDIDATE_SHA)}`;
  return [
    ["a batch candidate push", pushContext(CANDIDATE_REF)],
    ["a batch candidate push, variables off", pushContext(CANDIDATE_REF, { vars: anyVar("") })],
    ["an infra retry of a batch", pushContext(branch(batchIdFor(42, 1)))],
    ["a bisection segment", pushContext(branch(batchIdFor(43)))],
    [
      "a base-check push",
      pushContext(`refs/heads/${baseCheckRef("release/v3.8.54", CANDIDATE_SHA)}`),
    ],
    [
      "an infra retry of a base check",
      pushContext(`refs/heads/${baseCheckRef("release/v3.8.54", CANDIDATE_SHA, 1)}`),
    ],
    ["a push to main", pushContext("refs/heads/main")],
    ["a push to main, variables off", pushContext("refs/heads/main", { vars: anyVar("") })],
    ["merge_group", pushContext("refs/heads/gh-readonly-queue/x", { eventName: "merge_group" })],
    [
      "workflow_dispatch",
      pushContext("refs/heads/release/v3.8.54", { eventName: "workflow_dispatch" }),
    ],
    [
      "workflow_dispatch of a batch candidate ref",
      pushContext(CANDIDATE_REF, { eventName: "workflow_dispatch" }),
    ],
    ["a ready PR", ready()],
    ["an ordinary draft", prContext("fix/example", { draft: true })],
    ["a Mergify queue draft", prContext(MERGIFY_HEAD, { draft: true, user: MERGIFY_USER })],
    ["a PR opened from a batch candidate head", prContext(CANDIDATE_BRANCH)],
    // github.ref is the PR merge ref: the head branch alone never makes a preflight.
    ["a PR opened from a preflight head", prContext(PREFLIGHT_BRANCH)],
    lane("code", "false"),
    lane("docs", "false"),
    lane("i18n", "false"),
    lane("testsOnly", "true"),
    lane("e2eSurface", "true"),
    ["a docs-only PR", docsOnly],
    ["a retarget", editedContext(ready(), { base: RETARGET })],
    // Every job is skipped, so `changes` exposes no output at all.
    ["a PR title edit", { ...editedContext(ready(), TITLE_BODY.title), __outputs: {} }],
  ];
}

test("ci.yml: off a preflight ref the term is true, and every event schedules what it does without it", () => {
  const ci = loadWorkflow("ci.yml");
  // The same workflow with the term taken off each condition: `term && (X)` becomes `(X)`.
  const without = loadWorkflow("ci.yml");
  for (const id of PREFLIGHT_SKIPS) {
    const job = without.jobs[id];
    const stripped = String(job.if).replace(`${PREFLIGHT_TERM} && `, "");
    assert.notEqual(stripped, job.if, `${id} carries the term`);
    job.if = stripped;
  }
  assert.ok(!JSON.stringify(without.jobs).includes("needs.changes.outputs.preflight"));

  const ran = new Set();
  for (const [name, base] of contextsOffPreflight()) {
    // What `changes` can report off a preflight ref: PREFLIGHT=false (a batch or a base-check
    // ref), an empty output (the step did not run), no output (`changes` skipped or failed).
    for (const preflight of ["false", "", undefined]) {
      const label = `${name}, preflight output ${JSON.stringify(preflight)}`;
      const changes = { ...base.__outputs.changes, preflight };
      if (preflight === undefined) delete changes.preflight;
      const ctx = base.__outputs.changes ? { ...base, __outputs: { changes } } : base;
      const needs = { changes: { result: "success", outputs: ctx.__outputs.changes ?? {} } };
      assert.equal(condition(PREFLIGHT_TERM, { ...ctx, needs }), true, `${label}: the term`);
      const expected = scheduledJobs(without, ctx);
      const actual = scheduledJobs(ci, ctx);
      assert.deepEqual(actual, expected, label);
      assert.deepEqual(checkNames(ci, ctx, actual), checkNames(without, ctx, expected), label);
      for (const id of Object.keys(actual)) if (actual[id]) ran.add(id);
    }
  }
  // The comparison is not vacuous: between them the contexts run every job of the workflow.
  assert.deepEqual([...ran].sort(), Object.keys(ci.jobs).sort());
  const candidate = scheduledJobs(ci, pushContext(CANDIDATE_REF));
  for (const id of PREFLIGHT_SKIPS) assert.equal(candidate[id], true, `${id} on a candidate`);
  // And it can tell: on a preflight ref the two differ, and without the term a preflight ref
  // would run the profile of a batch candidate.
  const preflight = preflightContext();
  assert.notDeepEqual(scheduledJobs(ci, preflight), scheduledJobs(without, preflight));
  assert.deepEqual(scheduledJobs(without, preflight), candidate);
});

test("every shipped preflight.checks name is a job that runs on a preflight ref", () => {
  // The names come from the shipped config, never from a copy typed here.
  const checks = queueConfig.preflight?.checks;
  assert.ok(Array.isArray(checks) && checks.length > 0, "config.json writes preflight.checks");
  const ci = loadWorkflow("ci.yml");
  const ctx = preflightContext();
  const scheduled = scheduledJobs(ci, ctx);
  const names = checkNames(ci, ctx, scheduled);
  const produced = new Set(
    Object.keys(names)
      .filter((id) => scheduled[id])
      .map((id) => names[id])
  );
  for (const name of checks) {
    assert.ok(produced.has(name), `${name} does not run on a preflight ref`);
    // Only a deterministic check can prove a PR red without a re-run.
    assert.ok(queueConfig.deterministicChecks.includes(name), `${name} is not deterministic`);
  }
  // No check a landing waits for exists on a preflight commit: both gates stay off it.
  for (const name of [...queueConfig.requiredChecks, ...queueConfig.aggregateChecks]) {
    assert.ok(!Object.values(names).includes(name), `${name} on a preflight ref`);
  }
});

test("preflight CI completions never wake the queue; batch and base-check completions still do", () => {
  const ci = loadWorkflow("ci.yml");
  const quality = loadWorkflow("quality.yml");
  const wakeup = triggers(loadWorkflow("omni-queue.yml")).workflow_run;
  assert.deepEqual(triggers(ci).push.branches, ["main", "omni-queue/**"]);
  assert.deepEqual(triggers(quality).push.branches, ["main", "omni-queue/**", "!omni-queue/*/pf*"]);
  for (const branch of [PREFLIGHT_BRANCH, PREFLIGHT_REPEAT_BRANCH]) {
    assert.equal(pushFires(ci, branch), true, branch);
    assert.equal(pushFires(quality, branch), false, branch);
    assert.deepEqual(workflowsFiredBy(branch), ["ci.yml"], branch);
  }
  // Every ref the queue pushes for a batch or a base check still starts both, also on a base
  // whose sanitized name starts with "pf": the pattern reads the segment after the base.
  for (const base of ["release/v3.8.54", "pf/next", "pf"]) {
    for (const branch of [
      candidateRef(base, batchIdFor(1), CANDIDATE_SHA),
      candidateRef(base, batchIdFor(42, 1), CANDIDATE_SHA),
      baseCheckRef(base, CANDIDATE_SHA),
      baseCheckRef(base, CANDIDATE_SHA, 1),
    ]) {
      assert.equal(pushFires(ci, branch), true, branch);
      assert.equal(pushFires(quality, branch), true, branch);
      assert.equal(branchFilterMatches(wakeup, branch), true, branch);
    }
    const preflight = candidateRef(base, preflightIdFor(7), CANDIDATE_SHA);
    assert.equal(pushFires(ci, preflight), true, preflight);
    assert.equal(pushFires(quality, preflight), false, preflight);
    assert.equal(branchFilterMatches(wakeup, preflight), false, preflight);
  }
  assert.equal(pushFires(quality, "main"), true);
  assert.equal(pushFires(quality, "release/v3.8.54"), false);
  assert.equal(pushFires(quality, "omni-queue-state"), false);
});

test("shadow preflight runs after tick in an independent, bounded concurrency group", () => {
  const phase = queue.jobs.preflight;
  assert.ok(phase, "shadow needs a separate job");
  assert.equal(queue.concurrency, undefined);
  assert.deepEqual([phase.needs].flat(), ["tick"]);
  assert.deepEqual(phase.concurrency, {
    group: "omni-queue-preflight",
    "cancel-in-progress": false,
  });
  assert.notEqual(phase.concurrency.group, queue.jobs.tick.concurrency.group);
  assert.ok(phase["timeout-minutes"] > 0 && phase["timeout-minutes"] <= 5);
});

test("the shipped off config skips the shadow phase and App token mint", (t) => {
  const phase = queue.jobs.preflight;
  assert.ok(phase, "shadow needs a separate job");
  const gate = stepNamed("preflight", "Check whether shadow preflight is enabled");
  const dir = mkdtempSync(join(tmpdir(), "omni-queue-preflight-gate-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const output = join(dir, "outputs");
  const result = spawnSync("bash", ["-e", "-o", "pipefail", "-c", gate.run], {
    cwd: ROOT,
    encoding: "utf8",
    env: { ...process.env, GITHUB_OUTPUT: output },
  });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(readFileSync(output, "utf8").trim(), "enabled=false");
  for (const step of [
    phase.steps.find((s) => s.id === "app-token"),
    stepNamed("preflight", "Run shadow preflight"),
  ]) {
    assert.ok(phase.steps.indexOf(step) > phase.steps.indexOf(gate));
    assert.equal(
      condition(step.if, { steps: { [gate.id]: { outputs: { enabled: "false" } } } }),
      false
    );
    assert.equal(
      condition(step.if, { steps: { [gate.id]: { outputs: { enabled: "true" } } } }),
      true
    );
  }
});

test("the runbook describes the shadow phase, quota, event field and rollback", () => {
  const doc = readText("docs/ops/OMNI_QUEUE.md");
  const preflight = doc.slice(
    doc.indexOf("## Preflight (\`preflight\`)"),
    doc.indexOf("## Configuration keys")
  );
  assert.match(preflight, /omni-queue-preflight/);
  assert.match(preflight, /30%/);
  assert.match(preflight, /preflightEvents/);
  assert.match(preflight, /Known limits/i);
  assert.match(doc, /\| \`preflightEvents\`\s*\| carries them along unread/);
});

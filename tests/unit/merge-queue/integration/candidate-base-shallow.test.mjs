// omni-queue: the `changes` jobs of ci.yml / quality.yml check out shallow (fetch-depth: 1).
//
// - scripts/merge-queue/candidate-base.mjs must still PROVE the base named by the candidate's
//   Omni-Queue-Base trailer. In a shallow repository it walks the candidate's first-parent chain
//   (one `fetch --depth=1` per merge commit, never a commit of a PR branch) until it meets the
//   base, and fails closed when it does not. A complete repository behaves as before: no fetch.
// - The workflow steps that compare against a base commit fetch that commit first.
//
// Real git throughout: a bare "origin" (helpers/git-sandbox.mjs) and a checkout made the way
// actions/checkout makes one for a push (init, fetch --depth=1 of the pushed SHA, checkout -B).
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";
import { load } from "js-yaml";
import { MAX_STEPS, main } from "../../../../scripts/merge-queue/candidate-base.mjs";
import {
  baseCheckRef,
  buildMergeMessage,
  candidateRef,
  preflightIdFor,
} from "../../../../scripts/merge-queue/contracts.mjs";
import { createSandbox, inheritedGitEnvCleared } from "./helpers/git-sandbox.mjs";

const BASE = "release/v1.0.0";
const ROOT = new URL("../../../../", import.meta.url);
const loadWorkflow = (name) =>
  load(readFileSync(new URL(`.github/workflows/${name}`, ROOT), "utf8"));

function sandboxFor(t) {
  const sandbox = createSandbox({ base: BASE });
  t.after(() => sandbox.cleanup());
  return sandbox;
}

// History is written with `git fast-import` (one process per stream): hundreds of commits cost
// what one `git commit` does, and the objects are ordinary commits and merges.
let clock = 1700000000;
const data = (text) => `data ${Buffer.byteLength(text)}\n${text}`;
/** One fast-import commit on `ref`: parents `from` (default: the ref's tip) and `merge`. */
function commitRecord(ref, message, { from, merge, path, content }) {
  return [
    `commit ${ref}\ncommitter Sandbox Dev <dev@example.invalid> ${++clock} +0000\n`,
    data(message),
    from ? `\nfrom ${from}` : "",
    merge ? `\nmerge ${merge}` : "",
    `\nM 100644 inline ${path}\n`,
    data(content),
    "\n",
  ].join("");
}
const fastImport = (sandbox, stream) => sandbox.work(["fast-import", "--quiet"], { input: stream });
const tipOf = (sandbox, ref) => sandbox.work(["rev-parse", "--verify", `${ref}^{commit}`]).stdout;

/**
 * Publishes a batch candidate on origin: `merges` queue merge commits (one PR each) on top of
 * `on`, every one carrying the trailers of the real composer. `trailerBase` is the SHA the
 * Omni-Queue-Base trailer names (default: `on`, as the composer writes it), or a function of the
 * PR head SHAs. Returns the candidate with `heads` (the second parents, PR 1 first) and `chain`
 * (its merge commits, top first: the first-parent line down to `on`, excluded).
 */
let candidates = 0;
function publishCandidate(
  sandbox,
  merges,
  { on = sandbox.baseSha(), trailerBase = on, batchId = "b1" } = {}
) {
  const space = `refs/heads/candidate-${++candidates}`;
  const numbers = Array.from({ length: merges }, (_, i) => i + 1);
  const file = (n) => ({ path: `pr-${n}.txt`, content: `pr ${n}\n` });
  // The PR heads first: every merge message names its PR's head SHA.
  fastImport(
    sandbox,
    numbers
      .map((n) => commitRecord(`${space}/pr-${n}`, `feat: change ${n}\n`, { from: on, ...file(n) }))
      .join("")
  );
  const refs = new Map(
    sandbox
      .work(["for-each-ref", "--format=%(refname) %(objectname)", `${space}/`])
      .stdout.split("\n")
      .map((line) => line.split(" "))
  );
  const heads = numbers.map((n) => refs.get(`${space}/pr-${n}`));
  const base = typeof trailerBase === "function" ? trailerBase(heads) : trailerBase;
  const mergeRecord = (n) => {
    const head = heads[n - 1];
    const message = buildMergeMessage({
      pr: { n, head, title: `feat: change ${n}`, author: "someone", labeledAt: "" },
      base: BASE,
      baseSha: base,
      batchId,
    });
    return commitRecord(`${space}/merged`, message, {
      from: n === 1 ? on : null,
      merge: head,
      ...file(n),
    });
  };
  fastImport(sandbox, numbers.map(mergeRecord).join(""));
  const tip = tipOf(sandbox, `${space}/merged`);
  // The shape the composer produces: one two-parent commit per PR on the first-parent line.
  const count = (...flags) =>
    sandbox.work(["rev-list", "--count", ...flags, `${on}..${tip}`]).stdout;
  assert.deepEqual([count("--first-parent"), count("--merges")], [`${merges}`, `${merges}`]);
  const chain = sandbox.work(["rev-list", "--first-parent", `${on}..${tip}`]).stdout.split("\n");
  return pushCandidate(sandbox, tip, candidateRef(BASE, batchId, tip), { base, on, heads, chain });
}

function pushCandidate(sandbox, tip, branch, extra = {}) {
  sandbox.work(["push", "--quiet", "origin", `${tip}:refs/heads/${branch}`]);
  return { ...extra, tip, branch, ref: `refs/heads/${branch}` };
}

/** What actions/checkout leaves for a push of `tip` to `branch` with fetch-depth: 1. */
function shallowCheckout(sandbox, { tip, branch }, name = "runner") {
  const dir = sandbox.newDir(name);
  const git = sandbox.scratchGit(dir);
  git.run(["init", "--quiet"]);
  git.run(["remote", "add", "origin", pathToFileURL(sandbox.originDir).href]);
  const tracking = `refs/remotes/origin/${branch}`;
  git.run(["fetch", "--no-tags", "--depth=1", "origin", `+${tip}:${tracking}`]);
  git.run(["checkout", "--quiet", "--force", "-B", branch, tracking]);
  assert.equal(git.out(["rev-parse", "--is-shallow-repository"]), "true");
  assert.equal(git.out(["rev-list", "--count", "HEAD"]), "1", "the top commit only");
  return { dir, git };
}

/** A complete clone (fetch-depth: 0), on the candidate. */
function fullCheckout(sandbox, { tip, branch }, name = "runner-full") {
  const dir = join(sandbox.root, name);
  sandbox.scratchGit(sandbox.root).run(["clone", "--quiet", sandbox.originDir, dir]);
  const git = sandbox.scratchGit(dir);
  git.run(["checkout", "--quiet", "--force", "-B", branch, tip]);
  assert.equal(git.out(["rev-parse", "--is-shallow-repository"]), "false");
  return { dir, git };
}

/**
 * main() in `cwd`, with every git command it runs recorded. main() builds its git client from
 * process.env: the inherited GIT_* keys are dropped and the sandbox isolation applied for the
 * call (no user or system git configuration). The wait between fetch attempts is recorded, not
 * slept (`sleeps`), unless `realSleep`; `onSleep(n)` / `onCommand(line)` let a test change the
 * world between two attempts.
 */
function runMain(sandbox, argv, options) {
  const { cwd, env = {}, maxSteps, realSleep = false, onSleep, onCommand } = options;
  const sleeps = [];
  const patch = { ...inheritedGitEnvCleared(), ...sandbox.isolationEnv };
  const saved = Object.keys(patch).map((key) => [key, process.env[key]]);
  const apply = (entries) => {
    for (const [key, value] of entries) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  };
  const commands = [];
  let out = "";
  let err = "";
  let code;
  apply(Object.entries(patch));
  try {
    code = main(argv, {
      cwd,
      env,
      stdout: (s) => (out += s),
      stderr: (s) => (err += s),
      log: (line) => {
        commands.push(line);
        onCommand?.(line, commands);
      },
      ...(maxSteps === undefined ? {} : { maxSteps }),
      ...(realSleep
        ? {}
        : {
            sleep: (ms) => {
              sleeps.push(ms);
              onSleep?.(sleeps.length);
            },
          }),
    });
  } finally {
    apply(saved);
  }
  const fetches = commands.filter((c) => c.startsWith("git fetch "));
  return { code, out, err, commands, fetches, sleeps };
}

const resolved = (candidate, preflight = false) =>
  `BASE_SHA=${candidate.base}\nTARGET=${BASE}\nSOURCE=trailer\nPREFLIGHT=${preflight}\n`;
const FETCH = (sha) => `git fetch --no-tags --depth=1 origin ${sha}`;
const GONE = (sandbox) => pathToFileURL(join(sandbox.root, "gone")).href;
/**
 * A commit object written byte for byte (`git hash-object`): headers in an order, or with a
 * signature block, that no sandbox command composes.
 */
const writeCommit = (sandbox, text) =>
  sandbox.work(["hash-object", "-t", "commit", "-w", "--stdin"], { input: text }).stdout;
const WHO = "Sandbox Dev <dev@example.invalid> 1700000000 +0000";
const mergeMessage = (n, head, baseSha) =>
  buildMergeMessage({
    pr: { n, head, title: `feat: change ${n}`, author: "someone", labeledAt: "" },
    base: BASE,
    baseSha,
    batchId: "b1",
  });
/** Every commit object the repository holds. */
function commitsIn(git) {
  return git
    .out(["cat-file", "--batch-all-objects", "--batch-check=%(objecttype) %(objectname)"])
    .split("\n")
    .filter((line) => line.startsWith("commit "))
    .map((line) => line.slice(7))
    .sort();
}

// ───────────────────────────── candidate-base.mjs ─────────────────────────────

test("the walk is bounded by a limit far above the largest batch", () => {
  assert.equal(MAX_STEPS, 256);
});

for (const merges of [1, 4, 40]) {
  test(`shallow checkout: a batch of ${merges} is proven along its first-parent chain`, (t) => {
    const sandbox = sandboxFor(t);
    const candidate = publishCandidate(sandbox, merges);
    const runner = shallowCheckout(sandbox, candidate);
    const res = runMain(sandbox, [], { cwd: runner.dir, env: { GITHUB_REF: candidate.ref } });
    assert.equal(res.err, "");
    assert.equal(res.code, 0);
    assert.equal(res.out, resolved(candidate));
    // One single-commit fetch per merge commit below the top one (the checkout already holds
    // the top), in chain order, then the base itself.
    const below = candidate.chain.slice(1);
    assert.equal(below.length, merges - 1);
    assert.deepEqual(res.fetches, [...below, candidate.base].map(FETCH));
    // No commit of a PR branch (the second parents) was downloaded: the repository holds the
    // chain and the base, nothing else: the history of the PR branches stays out.
    assert.deepEqual(commitsIn(runner.git), [...candidate.chain, candidate.base].sort());
    for (const head of candidate.heads) {
      const has = runner.git.run(["cat-file", "-e", `${head}^{commit}`], { allowFail: true });
      assert.notEqual(has.code, 0, `PR head ${head} must not be in the checkout`);
    }
    assert.equal(runner.git.out(["rev-parse", "--is-shallow-repository"]), "true");
    // The base tree is readable: the steps after this one use git show.
    assert.equal(runner.git.out(["show", `${candidate.base}:README.md`]), "sandbox");
  });
}

test("shallow checkout: a preflight ref is proven like a batch of one and prints PREFLIGHT=true", (t) => {
  // What the `changes` job of ci.yml runs on a push of a preflight ref: one merge commit (the PR
  // on the base tip), fetch-depth 1, GITHUB_REF.
  const sandbox = sandboxFor(t);
  const candidate = publishCandidate(sandbox, 1, { batchId: preflightIdFor(1) });
  assert.match(candidate.branch, /^omni-queue\/release-v1\.0\.0\/pf1-[0-9a-f]{12}$/);
  const runner = shallowCheckout(sandbox, candidate);
  const res = runMain(sandbox, [], { cwd: runner.dir, env: { GITHUB_REF: candidate.ref } });
  assert.equal(res.err, "");
  assert.equal(res.code, 0);
  assert.equal(res.out, resolved(candidate, true));
  assert.deepEqual(res.fetches, [FETCH(candidate.base)]);
});

test("shallow checkout: a base already in the checkout is not fetched again", (t) => {
  const sandbox = sandboxFor(t);
  const candidate = publishCandidate(sandbox, 3);
  const runner = shallowCheckout(sandbox, candidate);
  runner.git.run(["fetch", "--no-tags", "--depth=1", "origin", candidate.base]);
  // No ref either (GITHUB_REF unset): the walk needs only the commit.
  const res = runMain(sandbox, [], { cwd: runner.dir });
  assert.equal(res.code, 0, res.err);
  assert.equal(res.out, resolved(candidate));
  assert.deepEqual(res.fetches, candidate.chain.slice(1).map(FETCH));
});

test("shallow checkout: a base reachable only through a second parent is refused", (t) => {
  // The trailer names the head of PR 1: a real ancestor of the candidate (the control below),
  // but through the SECOND parent of the first merge commit. The composer never writes that:
  // the base is the commit the first merge was made on, so it is on the first-parent chain.
  // A base inside a PR's own branch would also hide that PR from every base-relative gate
  // (the comparison would start after its changes). The shallow proof therefore refuses it.
  const sandbox = sandboxFor(t);
  const candidate = publishCandidate(sandbox, 3, { trailerBase: (heads) => heads[0] });
  sandbox.work(["merge-base", "--is-ancestor", candidate.base, candidate.tip]);
  const runner = shallowCheckout(sandbox, candidate);
  const res = runMain(sandbox, [], { cwd: runner.dir, env: { GITHUB_REF: candidate.ref } });
  assert.equal(res.code, 1);
  assert.equal(res.out, "");
  // The walk went down the three merge commits and the commit they were composed on (the
  // sandbox seed, a root commit) without meeting the named base.
  assert.equal(
    res.err,
    `[candidate-base] Omni-Queue-Base ${candidate.base} is not proven on the first-parent chain of ` +
      `${candidate.tip}: the chain ends at a commit with no parent ` +
      `(walked 4 step(s), stopped at ${candidate.on})\n`
  );
  assert.deepEqual(res.fetches, [...candidate.chain.slice(1), candidate.on].map(FETCH));
});

test("shallow checkout: a base that does not exist is refused", (t) => {
  const sandbox = sandboxFor(t);
  const candidate = publishCandidate(sandbox, 2, { trailerBase: "e".repeat(40) });
  const runner = shallowCheckout(sandbox, candidate);
  const res = runMain(sandbox, [], { cwd: runner.dir, env: { GITHUB_REF: candidate.ref } });
  assert.equal(res.code, 1);
  assert.equal(res.out, "");
  assert.match(res.err, /is not proven on the first-parent chain of /);
  assert.match(res.err, /\(walked 3 step\(s\), stopped at [0-9a-f]{40}\)\n$/);
});

test("a `parent` line outside the parent block is no parent: shallow and complete both refuse", (t) => {
  // tree, author, committer and only THEN "parent <sha>": git reads the parents as the lines
  // right after `tree`, so for git this is a ROOT commit carrying an unknown extra header. A
  // reader that took any header line starting with "parent " would follow it and accept, on
  // the shallow checkout, a base that is not in the candidate's history at all.
  const sandbox = sandboxFor(t);
  const claimed = sandbox.baseSha();
  const tree = sandbox.work(["rev-parse", `${claimed}^{tree}`]).stdout;
  const forged = writeCommit(
    sandbox,
    `tree ${tree}\nauthor ${WHO}\ncommitter ${WHO}\nparent ${claimed}\n\n` +
      mergeMessage(1, claimed, claimed)
  );
  assert.equal(sandbox.work(["rev-list", "--count", forged]).stdout, "1", "a root commit for git");
  const candidate = pushCandidate(sandbox, forged, candidateRef(BASE, "b1", forged));

  const shallow = shallowCheckout(sandbox, candidate);
  const raso = runMain(sandbox, [], { cwd: shallow.dir, env: { GITHUB_REF: candidate.ref } });
  assert.equal(raso.code, 1);
  assert.equal(raso.out, "");
  assert.equal(
    raso.err,
    `[candidate-base] Omni-Queue-Base ${claimed} is not proven on the first-parent chain of ` +
      `${forged}: the chain ends at a commit with no parent ` +
      `(walked 1 step(s), stopped at ${forged})\n`
  );
  assert.deepEqual(raso.fetches, []);

  const complete = fullCheckout(sandbox, candidate);
  const full = runMain(sandbox, [], { cwd: complete.dir, env: { GITHUB_REF: candidate.ref } });
  assert.equal(full.code, 1);
  assert.equal(full.out, "");
  assert.equal(
    full.err,
    `[candidate-base] Omni-Queue-Base ${claimed} is not an ancestor of ${forged}\n`
  );
});

test("signed merge commits: the parents are read from the block before the gpgsig header", (t) => {
  const sandbox = sandboxFor(t);
  const on = sandbox.baseSha();
  // An unsigned candidate lends its PR heads and trees; each merge commit is then rewritten
  // with a multi-line gpgsig header (synthetic: nothing here verifies it). The block holds a
  // blank continuation line, as PGP armor does, and a continuation line that reads
  // " parent <sha>": neither ends the header nor adds a parent.
  const plain = publishCandidate(sandbox, 3);
  const gpgsig = [
    "gpgsig -----BEGIN PGP SIGNATURE-----",
    " ",
    " iQEzBAABCAAdFiEEc3ludGhldGljLXNpZ25hdHVyZQUCZ1AAAAAKCRBzeW50aGV0aWM=",
    ` parent ${"d".repeat(40)}`,
    " =AbCd",
    " -----END PGP SIGNATURE-----",
  ].join("\n");
  let tip = on;
  const chain = [];
  [...plain.chain].reverse().forEach((unsigned, i) => {
    const tree = sandbox.work(["rev-parse", `${unsigned}^{tree}`]).stdout;
    const head = plain.heads[i];
    tip = writeCommit(
      sandbox,
      `tree ${tree}\nparent ${tip}\nparent ${head}\nauthor ${WHO}\ncommitter ${WHO}\n` +
        `${gpgsig}\n\n${mergeMessage(i + 1, head, on)}`
    );
    chain.unshift(tip);
  });
  // git reads the same shape: three two-parent commits on the first-parent line.
  const count = (...flags) => sandbox.work(["rev-list", "--count", ...flags, `${on}..${tip}`]);
  assert.deepEqual([count("--first-parent").stdout, count("--merges").stdout], ["3", "3"]);
  const candidate = pushCandidate(sandbox, tip, candidateRef(BASE, "b1", tip), { base: on });

  const shallow = shallowCheckout(sandbox, candidate);
  const raso = runMain(sandbox, [], { cwd: shallow.dir, env: { GITHUB_REF: candidate.ref } });
  assert.equal(raso.err, "");
  assert.equal(raso.code, 0);
  assert.equal(raso.out, resolved(candidate));
  assert.deepEqual(raso.fetches, [...chain.slice(1), on].map(FETCH));
  assert.deepEqual(commitsIn(shallow.git), [...chain, on].sort());

  const complete = fullCheckout(sandbox, candidate);
  const full = runMain(sandbox, [], { cwd: complete.dir, env: { GITHUB_REF: candidate.ref } });
  assert.equal(full.code, 0, full.err);
  assert.equal(full.out, resolved(candidate));
});

test("shallow checkout: the walk stops at its limit and says where", (t) => {
  const sandbox = sandboxFor(t);
  const candidate = publishCandidate(sandbox, 5);
  const [, m4, m3, m2, m1] = candidate.chain;
  const short = shallowCheckout(sandbox, candidate, "runner-short");
  const res = runMain(sandbox, [], {
    cwd: short.dir,
    env: { GITHUB_REF: candidate.ref },
    maxSteps: 4,
  });
  // Never "the candidate is its own base", never a base without the proof.
  assert.equal(res.code, 1);
  assert.equal(res.out, "");
  assert.equal(
    res.err,
    `[candidate-base] Omni-Queue-Base ${candidate.base} is not proven on the first-parent chain of ` +
      `${candidate.tip}: not found within 4 step(s) (walked 4 step(s), stopped at ${m1})\n`
  );
  assert.deepEqual(res.fetches, [m4, m3, m2].map(FETCH), "bounded");
  // One more step is exactly what five merge commits need.
  const enough = shallowCheckout(sandbox, candidate, "runner-enough");
  const ok = runMain(sandbox, [], {
    cwd: enough.dir,
    env: { GITHUB_REF: candidate.ref },
    maxSteps: 5,
  });
  assert.equal(ok.code, 0, ok.err);
  assert.equal(ok.out, resolved(candidate));
});

test("shallow checkout: a fetch that fails three times fails closed, without a fourth try", (t) => {
  const sandbox = sandboxFor(t);
  const candidate = publishCandidate(sandbox, 3);
  const runner = shallowCheckout(sandbox, candidate);
  runner.git.run(["remote", "set-url", "origin", GONE(sandbox)]);
  const res = runMain(sandbox, [], { cwd: runner.dir, env: { GITHUB_REF: candidate.ref } });
  assert.equal(res.code, 1);
  assert.equal(res.out, "");
  const next = candidate.chain[1];
  assert.match(res.err, /is not proven on the first-parent chain of /);
  assert.match(res.err, new RegExp(`git fetch --no-tags --depth=1 origin ${next} failed`));
  assert.match(res.err, /\(after 3 attempts\)/);
  assert.match(res.err, new RegExp(`\\(walked 1 step\\(s\\), stopped at ${next}\\)\\n$`));
  assert.deepEqual(res.fetches, [FETCH(next), FETCH(next), FETCH(next)]);
  assert.deepEqual(res.sleeps, [2000, 5000], "a short, growing wait between the attempts");
});

test("shallow checkout: a fetch that fails twice and passes on the third try resolves", (t) => {
  // A transient GitHub error must not fail the job every other CI job waits for.
  const sandbox = sandboxFor(t);
  const candidate = publishCandidate(sandbox, 3);
  const runner = shallowCheckout(sandbox, candidate);
  const origin = pathToFileURL(sandbox.originDir).href;
  runner.git.run(["remote", "set-url", "origin", GONE(sandbox)]);
  const res = runMain(sandbox, [], {
    cwd: runner.dir,
    env: { GITHUB_REF: candidate.ref },
    // Origin comes back during the second wait.
    onSleep: (n) => n === 2 && runner.git.run(["remote", "set-url", "origin", origin]),
  });
  assert.equal(res.code, 0, res.err);
  assert.equal(res.out, resolved(candidate));
  const [, m2, m1] = candidate.chain;
  assert.deepEqual(res.fetches, [m2, m2, m2, m1, candidate.base].map(FETCH));
  assert.deepEqual(res.sleeps, [2000, 5000]);
  // The retries are told on stderr (stdout is the step's output file).
  assert.match(res.err, /attempt 1 of 3.*retrying in 2 s/);
  assert.match(res.err, /attempt 2 of 3.*retrying in 5 s/);
});

test("shallow checkout: without an injected sleep the wait between attempts is real", (t) => {
  const sandbox = sandboxFor(t);
  const candidate = publishCandidate(sandbox, 1);
  const runner = shallowCheckout(sandbox, candidate);
  const origin = pathToFileURL(sandbox.originDir).href;
  runner.git.run(["remote", "set-url", "origin", GONE(sandbox)]);
  const started = Date.now();
  const res = runMain(sandbox, [], {
    cwd: runner.dir,
    env: { GITHUB_REF: candidate.ref },
    realSleep: true,
    // Origin is back before the second attempt starts (the hook runs as that fetch is logged).
    onCommand: (line, all) =>
      all.filter((c) => c.startsWith("git fetch ")).length === 2 &&
      line.startsWith("git fetch ") &&
      runner.git.run(["remote", "set-url", "origin", origin]),
  });
  assert.equal(res.code, 0, res.err);
  assert.deepEqual(res.fetches, [FETCH(candidate.base), FETCH(candidate.base)]);
  assert.ok(Date.now() - started >= 1900, "the first wait is 2 s");
});

test("shallow checkout: a base that cannot be fetched after the proof fails closed", (t) => {
  const sandbox = sandboxFor(t);
  const candidate = publishCandidate(sandbox, 1);
  const runner = shallowCheckout(sandbox, candidate);
  // One merge commit: the proof needs no fetch, the base tree does.
  runner.git.run(["remote", "set-url", "origin", GONE(sandbox)]);
  const res = runMain(sandbox, [], { cwd: runner.dir, env: { GITHUB_REF: candidate.ref } });
  assert.equal(res.code, 1);
  assert.equal(res.out, "");
  assert.match(res.err, /\(after 3 attempts\)/);
  assert.match(res.err, new RegExp(`stopped at ${candidate.base}\\)\\n$`));
  assert.deepEqual(res.fetches, Array(3).fill(FETCH(candidate.base)));
});

test("shallow checkout: a batch ref without the trailer fails as before, without fetching", (t) => {
  const sandbox = sandboxFor(t);
  const tip = sandbox.publishPr(1, { "plain.txt": "plain\n" });
  const candidate = pushCandidate(sandbox, tip, candidateRef(BASE, "b2", tip));
  const runner = shallowCheckout(sandbox, candidate);
  const res = runMain(sandbox, [], { cwd: runner.dir, env: { GITHUB_REF: candidate.ref } });
  assert.equal(res.code, 1);
  assert.equal(res.out, "");
  assert.match(res.err, /no Omni-Queue-Base trailer/);
  assert.deepEqual(res.fetches, []);
});

test("shallow checkout: a base-check candidate is its own base, without fetching", (t) => {
  const sandbox = sandboxFor(t);
  const landed = publishCandidate(sandbox, 2);
  const candidate = pushCandidate(sandbox, landed.tip, baseCheckRef(BASE, landed.tip));
  const runner = shallowCheckout(sandbox, candidate);
  const res = runMain(sandbox, [], { cwd: runner.dir, env: { GITHUB_REF: candidate.ref } });
  assert.equal(res.code, 0, res.err);
  assert.equal(res.out, `BASE_SHA=${landed.tip}\nTARGET=\nSOURCE=self\nPREFLIGHT=false\n`);
  assert.deepEqual(res.fetches, []);
});

test("complete repository: same answers as before, and never a fetch", (t) => {
  const sandbox = sandboxFor(t);
  const candidate = publishCandidate(sandbox, 3);
  const runner = fullCheckout(sandbox, candidate);
  // An unreachable origin: any fetch would fail the run.
  runner.git.run(["remote", "set-url", "origin", GONE(sandbox)]);
  const ok = runMain(sandbox, [], { cwd: runner.dir, env: { GITHUB_REF: candidate.ref } });
  assert.equal(ok.err, "");
  assert.equal(ok.code, 0);
  assert.equal(ok.out, resolved(candidate));
  assert.deepEqual(ok.fetches, []);
  assert.ok(ok.commands.some((c) => c.startsWith("git merge-base --is-ancestor ")));
  assert.ok(!ok.commands.some((c) => c.startsWith("git cat-file ")), "no walk");

  const stray = sandbox.publishUnrelatedPr(99, { "stray.txt": "stray\n" });
  const forged = publishCandidate(sandbox, 2, { trailerBase: stray });
  const other = fullCheckout(sandbox, forged, "runner-forged");
  other.git.run(["remote", "set-url", "origin", GONE(sandbox)]);
  const bad = runMain(sandbox, [], { cwd: other.dir, env: { GITHUB_REF: forged.ref } });
  assert.equal(bad.code, 1);
  assert.equal(bad.out, "");
  assert.equal(
    bad.err,
    `[candidate-base] Omni-Queue-Base ${stray} is not an ancestor of ${forged.tip}\n`
  );
  assert.deepEqual(bad.fetches, []);
});

// ───────────────────────────── the workflow steps, on a shallow checkout ─────────────────────────────

const FETCH_BASE = "Fetch the comparison base commit";
const stepOf = (workflow, find) => {
  const step = loadWorkflow(workflow).jobs.changes.steps.find(find);
  assert.ok(step, `${workflow}: changes step`);
  return step;
};

/**
 * Runs a step's `run:` the way the runner does (bash -eo pipefail), real git, a no-op `node`.
 * `sleep` records its argument instead of waiting (`sleeps`), and after `originBackAfter` calls it
 * points origin at the real repository again: a fetch that fails, then works.
 */
function runStep(sandbox, step, { cwd, env, originBackAfter = 0 }) {
  const bin = join(sandbox.root, "fake-bin");
  mkdirSync(bin, { recursive: true });
  const sleepLog = join(sandbox.root, "sleep-log");
  writeFileSync(sleepLog, "");
  const fakes = {
    node: "exit 0",
    sleep: [
      'printf "%s\\n" "$1" >> "$FAKE_SLEEP_LOG"',
      'if [ "$(wc -l < "$FAKE_SLEEP_LOG")" -eq "$FAKE_ORIGIN_BACK_AFTER" ]; then',
      '  git remote set-url origin "$FAKE_ORIGIN_URL"',
      "fi",
    ].join("\n"),
  };
  for (const [name, body] of Object.entries(fakes)) {
    writeFileSync(join(bin, name), `#!/usr/bin/env bash\n${body}\n`);
    chmodSync(join(bin, name), 0o755);
  }
  const script = join(sandbox.root, "step.sh");
  writeFileSync(script, step.run);
  const output = join(sandbox.root, "github-output");
  writeFileSync(output, "");
  const inherited = Object.fromEntries(
    Object.entries(process.env).filter(
      ([key]) => !key.startsWith("GIT_") && !key.startsWith("GITHUB_")
    )
  );
  const res = spawnSync("bash", ["--noprofile", "--norc", "-eo", "pipefail", script], {
    cwd,
    encoding: "utf8",
    env: {
      ...inherited,
      ...sandbox.isolationEnv,
      PATH: `${bin}:${process.env.PATH}`,
      GITHUB_OUTPUT: output,
      FAKE_SLEEP_LOG: sleepLog,
      FAKE_ORIGIN_BACK_AFTER: String(originBackAfter),
      FAKE_ORIGIN_URL: pathToFileURL(sandbox.originDir).href,
      ...env,
    },
  });
  const sleeps = readFileSync(sleepLog, "utf8").split("\n").filter(Boolean);
  return { code: res.status, stdout: res.stdout, stderr: res.stderr, sleeps };
}

/** A pull request as the runner sees it: only its merge commit, shallow. */
function pullRequestCheckout(sandbox, name) {
  const base = sandbox.advanceBase({ "base-only.txt": "base moved\n" });
  const head = sandbox.publishPr(7, { "src/feature.ts": "export {};\n" }, { from: base });
  sandbox.work(["checkout", "--quiet", "--detach", base]);
  sandbox.work(["merge", "--quiet", "--no-ff", "-m", "Merge 7 into base", head]);
  const merge = sandbox.work(["rev-parse", "HEAD"]).stdout;
  sandbox.work(["push", "--quiet", "origin", `${merge}:refs/pull/7/merge`]);
  const dir = sandbox.newDir(name);
  const git = sandbox.scratchGit(dir);
  git.run(["init", "--quiet"]);
  git.run(["remote", "add", "origin", pathToFileURL(sandbox.originDir).href]);
  git.run(["fetch", "--no-tags", "--depth=1", "origin", `+${merge}:refs/remotes/pull/7/merge`]);
  git.run(["checkout", "--quiet", "--force", "refs/remotes/pull/7/merge"]);
  const has = (sha) =>
    git.run(["cat-file", "-e", `${sha}^{commit}`], { allowFail: true }).code === 0;
  assert.equal(has(base) || has(head), false, "neither side of the diff is in the checkout");
  return { dir, git, base, head, has };
}

for (const workflow of ["ci.yml", "quality.yml"]) {
  test(`${workflow}: the base commit is fetched only when it is a real, missing commit`, (t) => {
    const sandbox = sandboxFor(t);
    const step = stepOf(workflow, (s) => s.name === FETCH_BASE);
    const pr = pullRequestCheckout(sandbox, "pr");
    const gone = pathToFileURL(join(sandbox.root, "gone")).href;

    // Nothing to fetch: the step leaves an empty or all-zero base to the check after it
    // (origin is unreachable here: a fetch attempt would fail the step).
    pr.git.run(["remote", "set-url", "origin", gone]);
    for (const BASE_SHA of ["", "0".repeat(40), "not-a-sha", "--upload-pack=x"]) {
      const res = runStep(sandbox, step, { cwd: pr.dir, env: { BASE_SHA } });
      assert.equal(res.code, 0, `${JSON.stringify(BASE_SHA)}: ${res.stderr}`);
    }
    // A real commit that cannot be fetched fails the step (and the job), after three attempts
    // with a short, growing wait: fail closed, but not on a transient error.
    const unreachable = runStep(sandbox, step, { cwd: pr.dir, env: { BASE_SHA: pr.base } });
    assert.notEqual(unreachable.code, 0);
    assert.deepEqual(unreachable.sleeps, ["2", "5"]);
    assert.match(unreachable.stdout, /failed after 3 attempts/);
    assert.equal(pr.has(pr.base), false);

    // Two failures, then origin answers: the third attempt fetches the commit.
    const fetched = runStep(sandbox, step, {
      cwd: pr.dir,
      env: { BASE_SHA: pr.base },
      originBackAfter: 2,
    });
    assert.equal(fetched.code, 0, fetched.stderr);
    assert.deepEqual(fetched.sleeps, ["2", "5"]);
    assert.equal(pr.has(pr.base), true);
    assert.equal(pr.git.out(["show", `${pr.base}:base-only.txt`]), "base moved");

    // Already in the checkout (a candidate, after candidate-base.mjs fetched it): no fetch.
    pr.git.run(["remote", "set-url", "origin", gone]);
    const present = runStep(sandbox, step, { cwd: pr.dir, env: { BASE_SHA: pr.base } });
    assert.equal(present.code, 0, present.stderr);
  });

  test(`${workflow}: a pull request is classified from the two fetched commits`, (t) => {
    const sandbox = sandboxFor(t);
    const step = stepOf(workflow, (s) => s.id === "classify");
    const pr = pullRequestCheckout(sandbox, "pr");
    const res = runStep(sandbox, step, {
      cwd: pr.dir,
      env: { EVENT_NAME: "pull_request", BASE_SHA: pr.base, HEAD_SHA: pr.head },
    });
    assert.equal(res.code, 0, res.stderr);
    assert.deepEqual(res.sleeps, [], "no wait when the first attempt works");
    assert.equal(readFileSync(join(pr.dir, "changed-files.txt"), "utf8"), "src/feature.ts\n");
    // Every other event still enables every lane without touching git.
    pr.git.run(["remote", "set-url", "origin", pathToFileURL(join(sandbox.root, "gone")).href]);
    const push = runStep(sandbox, step, {
      cwd: pr.dir,
      env: { EVENT_NAME: "push", BASE_SHA: "", HEAD_SHA: "" },
    });
    assert.equal(push.code, 0, push.stderr);
    assert.match(readFileSync(join(sandbox.root, "github-output"), "utf8"), /^code=true$/m);
  });

  test(`${workflow}: the fetch of the two pull request commits is tried three times`, (t) => {
    const sandbox = sandboxFor(t);
    const step = stepOf(workflow, (s) => s.id === "classify");
    const env = (pr) => ({ EVENT_NAME: "pull_request", BASE_SHA: pr.base, HEAD_SHA: pr.head });
    const gone = pathToFileURL(join(sandbox.root, "gone")).href;

    const pr = pullRequestCheckout(sandbox, "pr");
    pr.git.run(["remote", "set-url", "origin", gone]);
    const failed = runStep(sandbox, step, { cwd: pr.dir, env: env(pr) });
    assert.notEqual(failed.code, 0, "no diff without the two commits");
    assert.deepEqual(failed.sleeps, ["2", "5"], "three attempts, no fourth");
    assert.match(failed.stdout, /failed after 3 attempts/);

    const back = runStep(sandbox, step, { cwd: pr.dir, env: env(pr), originBackAfter: 2 });
    assert.equal(back.code, 0, back.stderr);
    assert.deepEqual(back.sleeps, ["2", "5"]);
    assert.equal(readFileSync(join(pr.dir, "changed-files.txt"), "utf8"), "src/feature.ts\n");
  });
}

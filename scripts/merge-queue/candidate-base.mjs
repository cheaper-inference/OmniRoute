#!/usr/bin/env node
// scripts/merge-queue/candidate-base.mjs — WP5. Base SHA of an omni-queue candidate push.
//
// ci.yml / quality.yml call this on `push` to `omni-queue/**` to get the SHA every
// base-relative step must compare against (the equivalent of merge_group.base_sha):
//   node scripts/merge-queue/candidate-base.mjs [--sha <commit>] [--ref <branch>]  → prints
//     BASE_SHA=<40-hex>
//     TARGET=<base branch or empty>
//     SOURCE=trailer|self
//     PREFLIGHT=true|false
// Source "trailer": HEAD's Omni-Queue-Base trailer (contracts.parseQueueTrailers) — a batch
// candidate. Source "self": a base-check candidate (the bare base): BASE_SHA=HEAD.
//
// The ref (--ref, default $GITHUB_REF) disambiguates the two kinds: after a merge-ff landing
// the base tip IS a queue merge commit, so a base-check candidate's top commit carries the
// trailer of an older batch. A base-check ref therefore always resolves to itself, and a batch
// ref without a trailer is an error (fail closed: comparing a batch with itself would hide
// every base-relative regression). Without a ref, the trailer decides.
//
// PREFLIGHT says whether the ref is a pre-admission ref: a batch ref whose batch id is a preflight
// id (contracts.isPreflightId, "pf<PR number>"). It is held to every rule of a batch ref, and the
// line is printed only after they pass. ci.yml runs only its static jobs where it reads "true".
//
// A batch base is accepted only with a proof. In a complete repository: the base is an ancestor
// of the candidate (`merge-base --is-ancestor`, no network). The `changes` jobs check out shallow
// (fetch-depth: 1), where that question has no answer, so there the proof is the candidate's own
// shape: the base is on its first-parent chain (assertBaseOnFirstParentChain).
//
// Zero dependencies (node built-ins only), like every module under scripts/merge-queue/.

import {
  baseCheckSha12,
  isPreflightId,
  isSha,
  parseCandidateRef,
  parseQueueTrailers,
  sanitizeBase,
} from "./contracts.mjs";
import { createGit } from "./gitexec.mjs";
import { realpathSync } from "node:fs";

// Longest first-parent walk of a shallow checkout (assertBaseOnFirstParentChain): one step per
// merge commit of the candidate. A batch has 32 PRs at most today.
export const MAX_STEPS = 256;
// Waits before the second and the third attempt of a fetch (fetchCommit).
const FETCH_RETRY_WAITS_MS = [2000, 5000];

/**
 * @param {{message: string, headSha: string, ref?: string|null}} input
 *   message = full message of the candidate's top commit; headSha = that commit;
 *   ref = pushed branch (refs/heads/omni-queue/... or omni-queue/...), optional
 * @returns {{baseSha: string, target: string|null, source: "trailer"|"self"}}
 */
export function resolveCandidateBase(input) {
  const headSha = String(input?.headSha ?? "");
  if (!isSha(headSha)) throw new Error(`invalid head sha: ${JSON.stringify(input?.headSha)}`);
  const ref = input?.ref ? String(input.ref) : "";
  let parsed = null;
  if (ref) {
    parsed = parseCandidateRef(ref);
    if (!parsed) throw new Error(`not an omni-queue candidate ref: ${JSON.stringify(ref)}`);
  }

  if (parsed?.kind === "base-check") {
    // basecheck-<sha12>[-r<n>]: the ref names the commit it tests; anything else is a stray push.
    const sha12 = baseCheckSha12(parsed.id);
    if (!sha12 || !headSha.startsWith(sha12)) {
      throw new Error(`base-check ref ${ref} does not name head ${headSha}`);
    }
    return { baseSha: headSha, target: null, source: "self" };
  }

  const trailers = parseQueueTrailers(input?.message);
  if (parsed?.kind === "batch") assertBatchRefNamesHead(parsed.id, headSha, trailers.batch, ref);
  if (!trailers.base) {
    if (parsed?.kind === "batch") {
      throw new Error(`batch candidate ${ref} has no Omni-Queue-Base trailer on ${headSha}`);
    }
    return { baseSha: headSha, target: null, source: "self" };
  }
  if (trailers.base === headSha) throw new Error("Omni-Queue-Base names the candidate itself");
  const target = trailers.target ?? null;
  if (parsed && target !== null && sanitizeBase(target) !== parsed.sanitizedBase) {
    throw new Error(`candidate ref ${ref} does not belong to base ${target}`);
  }
  return { baseSha: trailers.base, target, source: "trailer" };
}

// "b42-r1" → "b42": an infra retry pushes the SAME commit (its trailer keeps the original id)
// under a fresh ref named with batchIdFor(seq, retry).
const batchRoot = (id) => String(id).replace(/-r[1-9][0-9]*$/, "");

/**
 * A batch ref is "<batchId>-<sha12>" (contracts.candidateRef): the suffix must name the pushed
 * commit, and the commit's Omni-Queue-Batch trailer (when present) the same batch sequence.
 * Anything else is a push of the right SHA into the wrong ref (or the reverse).
 */
function assertBatchRefNamesHead(id, headSha, trailerBatch, ref) {
  const m = /^(.+)-([0-9a-f]{12})$/.exec(id);
  if (!m) throw new Error(`malformed batch candidate ref ${ref} (expected <batchId>-<sha12>)`);
  const [, batchId, sha12] = m;
  if (!headSha.startsWith(sha12)) {
    throw new Error(`batch candidate ref ${ref} does not name head ${headSha}`);
  }
  if (trailerBatch !== undefined && batchRoot(trailerBatch) !== batchRoot(batchId)) {
    throw new Error(`batch candidate ref ${ref} names ${batchId}, the commit ${trailerBatch}`);
  }
}

/**
 * Whether `ref` is a pre-admission ref: a batch ref "<batchId>-<sha12>" whose batch id is a
 * preflight id. False for every other batch ref, for a base-check ref and without a ref.
 */
function isPreflightRef(ref) {
  const parsed = ref ? parseCandidateRef(ref) : null;
  return parsed?.kind === "batch" && isPreflightId(parsed.id.replace(/-[0-9a-f]{12}$/, ""));
}

/**
 * SHAs of the parents of commit `sha`, read from the commit object itself. In a shallow
 * repository `rev-list` / `log` hide the parents cut at the shallow boundary; the object keeps
 * them (and its hash covers them).
 *
 * Read as git reads them: the `parent <40 hex>` lines that follow the `tree` line without a
 * gap, and nothing after the first other line. A "parent" line further down (after `author` /
 * `committer`, or inside a gpgsig block) is an extra header git ignores: taking it would let a
 * hand-made root commit name any commit as its parent.
 * @param {import("./gitexec.mjs").Git} git
 * @param {string} sha
 * @returns {string[]}
 */
function parentsOf(git, sha) {
  const [header] = git.run(["cat-file", "-p", sha]).stdout.split("\n\n", 1);
  const [tree, ...rest] = header.split("\n");
  if (!/^tree [0-9a-f]{40}$/.test(tree ?? "")) throw new Error(`${sha} is not a commit`);
  const parents = [];
  for (const line of rest) {
    const parent = /^parent ([0-9a-f]{40})$/.exec(line);
    if (!parent) break;
    parents.push(parent[1]);
  }
  return parents;
}

const hasCommit = (git, sha) =>
  git.run(["cat-file", "-e", `${sha}^{commit}`], { allowFail: true }).code === 0;

/** Blocks for `ms` (this module is synchronous and has no dependency). */
function sleepSync(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

/**
 * One commit from origin, alone: its tree, none of its history. Tried three times, with a short,
 * growing wait in between: this runs in the job every other CI job waits for, and the queue reads
 * a failure of that job as a red batch (a spent retry, maybe a bisection), not as infrastructure.
 * A transient GitHub error must not cost that. After the third failure it throws git's own error.
 * @param {import("./gitexec.mjs").Git} git
 * @param {string} sha
 * @param {{sleep: (ms: number) => void, note: (text: string) => void}} io
 */
function fetchCommit(git, sha, { sleep, note }) {
  const attempts = FETCH_RETRY_WAITS_MS.length + 1;
  for (let attempt = 1; ; attempt++) {
    try {
      git.run(["fetch", "--no-tags", "--depth=1", "origin", sha]);
      return;
    } catch (error) {
      if (attempt === attempts) throw new Error(`${error.message} (after ${attempts} attempts)`);
      const wait = FETCH_RETRY_WAITS_MS[attempt - 1];
      note(
        `fetch of ${sha} failed (attempt ${attempt} of ${attempts}): retrying in ${wait / 1000} s`
      );
      sleep(wait);
    }
  }
}

/**
 * Shallow checkout: proves that `baseSha` is on the first-parent chain of `headSha`, or throws.
 *
 * That chain is the shape of every candidate (compose.composeCandidate): starting at the base,
 * one merge commit per PR, each with the previous commit as its FIRST parent, and the base the
 * composer started from in the Omni-Queue-Base trailer. So the walk reads the first parent of
 * each commit from the commit object and fetches that one commit (`--depth=1`) to go on, until
 * the parent IS the base: one fetch per merge commit, and never a commit of a PR branch (the
 * second parents), whose history is what makes deepening this repository cost gigabytes.
 * The commit objects are hash-linked, so the chain read is the real ancestry.
 *
 * A fetch is not always small: the server can send again objects an earlier step already
 * downloaded (in review, one 405 KB blob came in 5 consecutive fetches), so the cost grows with
 * the size of the files the top of the batch touches, not only with the number of merge
 * commits. Measured on batches of 4 and 8 PRs (1.5 MB and 2.6 MB); a chain of about 100 merge
 * commits needs measuring before anything depends on this path.
 *
 * Stricter than `merge-base --is-ancestor` on purpose: a base reachable only through a second
 * parent (a commit of a PR's own branch) is refused. The composer never writes one, and
 * base-relative gates comparing against it would not see that PR's changes.
 *
 * Fails closed: a commit without a parent, more than `maxSteps` steps, a fetch that failed three
 * times or an unreadable object all throw, saying how far the walk went. Once proven, the base
 * commit itself is fetched when missing: the steps after this one read its tree (`git show`).
 *
 * @param {import("./gitexec.mjs").Git} git
 * @param {string} baseSha @param {string} headSha
 * @param {{maxSteps: number, sleep: (ms: number) => void, note: (text: string) => void}} io
 */
function assertBaseOnFirstParentChain(git, baseSha, headSha, { maxSteps, ...io }) {
  const refusal = `Omni-Queue-Base ${baseSha} is not proven on the first-parent chain of ${headSha}`;
  let sha = headSha;
  let steps = 0;
  const stopped = (why) =>
    new Error(`${refusal}: ${why} (walked ${steps} step(s), stopped at ${sha})`);
  try {
    for (;;) {
      if (steps === maxSteps) throw stopped(`not found within ${maxSteps} step(s)`);
      if (!hasCommit(git, sha)) fetchCommit(git, sha, io);
      const [firstParent] = parentsOf(git, sha);
      steps += 1;
      if (firstParent === undefined) throw stopped("the chain ends at a commit with no parent");
      if (firstParent === baseSha) break;
      sha = firstParent;
    }
    sha = baseSha;
    if (!hasCommit(git, baseSha)) fetchCommit(git, baseSha, io);
  } catch (error) {
    throw error.message.startsWith(refusal) ? error : stopped(error.message);
  }
}

/** Complete repository: `baseSha` is an ancestor of `headSha` (no network), or throws. */
function assertBaseIsAncestor(git, baseSha, headSha) {
  const ancestor = git.run(["merge-base", "--is-ancestor", baseSha, headSha], { allowFail: true });
  if (ancestor.code !== 0) {
    throw new Error(`Omni-Queue-Base ${baseSha} is not an ancestor of ${headSha}`);
  }
}

function parseArgs(argv) {
  const out = { sha: "HEAD", ref: undefined };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const value = argv[i + 1];
    if ((arg === "--sha" || arg === "--ref") && value !== undefined && !value.startsWith("--")) {
      out[arg.slice(2)] = value;
      i++;
    } else {
      throw new Error(`usage: candidate-base.mjs [--sha <commit>] [--ref <branch>] (got ${arg})`);
    }
  }
  return out;
}

/**
 * CLI entry. @returns {number} exit code
 * @param {string[]} [argv]
 * @param {{env?: object, cwd?: string, stdout?: (s: string) => void,
 *          stderr?: (s: string) => void, log?: (line: string) => void, maxSteps?: number,
 *          sleep?: (ms: number) => void}} [io]
 *   log receives every git command the run executes (gitexec's own redacted trace); maxSteps
 *   replaces MAX_STEPS and sleep the wait between two attempts of a fetch (tests)
 */
export function main(argv = process.argv.slice(2), io = {}) {
  const env = io.env ?? process.env;
  const stdout = io.stdout ?? ((s) => process.stdout.write(s));
  const stderr = io.stderr ?? ((s) => process.stderr.write(s));
  try {
    const args = parseArgs(argv);
    const git = createGit({ cwd: io.cwd ?? process.cwd(), log: io.log });
    const headSha = git.out(["rev-parse", "--verify", `${args.sha}^{commit}`]);
    const message = git.out(["log", "-1", "--format=%B", headSha]);
    const ref = args.ref ?? env.GITHUB_REF ?? null;
    const result = resolveCandidateBase({ message, headSha, ref });
    if (result.source === "trailer") {
      if (git.out(["rev-parse", "--is-shallow-repository"]) === "true") {
        assertBaseOnFirstParentChain(git, result.baseSha, headSha, {
          maxSteps: io.maxSteps ?? MAX_STEPS,
          sleep: io.sleep ?? sleepSync,
          note: (text) => stderr(`[candidate-base] ${text}\n`),
        });
      } else {
        assertBaseIsAncestor(git, result.baseSha, headSha);
      }
    }
    stdout(
      `BASE_SHA=${result.baseSha}\nTARGET=${result.target ?? ""}\nSOURCE=${result.source}\n` +
        `PREFLIGHT=${isPreflightRef(ref)}\n`
    );
    return 0;
  } catch (error) {
    stderr(`[candidate-base] ${error.message}\n`);
    return 1;
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  process.exitCode = main();
}

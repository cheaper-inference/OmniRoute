// Validation reuse (omni-queue upgrade item M9): a batch composed again on the same base tip with
// the same pull request heads gets the same tree as a candidate the queue already saw green. When
// every proof below holds, that tested candidate is landed instead of a new one, without a new CI
// cycle. Any proof that fails or cannot be read means a normal cycle: this module only ever says
// "reuse" or "do not reuse".
//
// The proofs (all fresh at reuse time, nothing read from a cache):
//   1. tree: the new composition's tree SHA equals the stored candidate's tree, and the stored
//      candidate's commit, read from git, carries that same tree;
//   2. base and heads: same base SHA (the base-relative gates judged the same diff) and the same
//      pull requests at the same heads, in the same order (the landing re-verifies the
//      composition of exactly those heads);
//   3. profile: the runs are push runs on the candidate's own queue ref (a pull request run skips
//      jobs and never counts), the required checks are the ones configured today, the checks
//      re-read now are green, and the job list (names and conclusions) is the one recorded green;
//   4. age: the green verdict is at most config.reuse.maxAgeMinutes old.
import { latestByName } from "./checks.mjs";
import { VALIDATED_LIMIT } from "./contracts.mjs";

export { VALIDATED_LIMIT };

const byText = (a, b) => (a < b ? -1 : Number(a > b));

/**
 * The job list of a candidate's check runs: the newest run of each name with its conclusion,
 * ordered by name (then conclusion), so two reads of the same runs compare equal.
 * @param {import("./checks.mjs").CheckRun[]} runs
 * @returns {{name: string, conclusion: string|null}[]}
 */
export function jobsOf(runs) {
  return latestByName(runs ?? [])
    .map((run) => ({ name: run.name, conclusion: run.conclusion ?? null }))
    .sort((a, b) => byText(a.name, b.name) || byText(String(a.conclusion), String(b.conclusion)));
}

const sameJobs = (a, b) =>
  a.length === b.length &&
  a.every((job, i) => job.name === b[i].name && job.conclusion === b[i].conclusion);

const sameChecks = (a, b) => {
  const left = [...(a ?? [])].sort(byText);
  const right = [...(b ?? [])].sort(byText);
  return left.length === right.length && left.every((name, i) => name === right[i]);
};

const prKey = (prs) => (prs ?? []).map((pr) => `${pr.n}@${pr.head}`).join(",");

/**
 * The state.validated entry of a green candidate `f` (inFlight) whose check runs are `runs`.
 * @returns {ValidatedCandidate}
 */
export function validatedEntry(f, runs, { config, now }) {
  return {
    batchId: f.batchId,
    candidateRef: f.candidateRef,
    candidateSha: f.candidateSha,
    baseSha: f.baseSha,
    treeSha: f.treeSha,
    prs: (f.prs ?? []).map((pr) => ({ n: pr.n, head: pr.head })),
    startedAt: f.startedAt,
    greenAt: now,
    requiredChecks: [...config.requiredChecks],
    jobs: jobsOf(runs),
  };
}

/**
 * state.validated with `entry` first (an older entry of the same candidate replaced), without the
 * entries older than `maxAgeMinutes`, at most VALIDATED_LIMIT long.
 */
export function withValidated(list, entry, { now, maxAgeMinutes }) {
  const kept = (list ?? []).filter(
    (v) => v.candidateSha !== entry.candidateSha && !isTooOld(v, now, maxAgeMinutes)
  );
  return [entry, ...kept].slice(0, VALIDATED_LIMIT);
}

function ageMinutes(entry, now) {
  const at = Date.parse(String(entry?.greenAt ?? ""));
  const nowMs = Date.parse(String(now ?? ""));
  if (!Number.isFinite(at) || !Number.isFinite(nowMs)) return null;
  return (nowMs - at) / 60000;
}

function isTooOld(entry, now, maxAgeMinutes) {
  const age = ageMinutes(entry, now);
  return age === null || age < 0 || age > maxAgeMinutes;
}

/**
 * The stored green candidate a new composition could reuse, by its recorded fields only (the
 * proofs that read GitHub and git come after, in proveReuse): same base, same PR heads in the
 * same order, same tree, the required checks of today, young enough.
 * @param {ValidatedCandidate[]|undefined} list   state.validated
 * @param {{baseSha: string, treeSha: string|null, prs: {n: number, head: string}[]}} composed
 * @param {{config: object, now: string}} ctx
 * @returns {{entry: ValidatedCandidate|null, reason: string|null}}
 *   reason: why the one entry with this base and these heads does not qualify (null: none had)
 */
export function findReusable(list, composed, { config, now }) {
  const key = prKey(composed.prs);
  const same = (list ?? []).find((v) => v.baseSha === composed.baseSha && prKey(v.prs) === key);
  if (!same) return { entry: null, reason: null };
  if (!composed.treeSha || same.treeSha !== composed.treeSha) {
    return { entry: null, reason: `tree differs from ${same.batchId}` };
  }
  if (isTooOld(same, now, config.reuse.maxAgeMinutes)) {
    return {
      entry: null,
      reason: `green verdict of ${same.batchId} older than ${config.reuse.maxAgeMinutes} min`,
    };
  }
  if (!sameChecks(same.requiredChecks, config.requiredChecks)) {
    return { entry: null, reason: `required checks changed since ${same.batchId}` };
  }
  return { entry: same, reason: null };
}

/**
 * The proofs read now for `entry` (findReusable): the remote ref still names the candidate, its
 * commit carries the stored tree, and its push runs on that ref are green with the recorded jobs.
 * @param {ValidatedCandidate} entry
 * @param {{refSha: string|null, commitTree: string|null, runs: object[], verdict: object}} read
 * @returns {{ok: boolean, reason: string|null}}
 */
export function proveReuse(entry, { refSha, commitTree, runs, verdict }) {
  if (refSha !== entry.candidateSha) {
    return { ok: false, reason: `ref ${entry.candidateRef} no longer names the candidate` };
  }
  if (commitTree !== entry.treeSha) {
    return { ok: false, reason: "the candidate commit does not carry the stored tree" };
  }
  if (!runs?.length) return { ok: false, reason: "no push run of the candidate ref was read" };
  if (verdict?.verdict !== "green") {
    return { ok: false, reason: `checks re-read ${verdict?.verdict ?? "unknown"}, not green` };
  }
  if (!sameJobs(jobsOf(runs), entry.jobs ?? [])) {
    return { ok: false, reason: "the job list changed since the green verdict" };
  }
  return { ok: true, reason: null };
}

/** The candidate refs state.validated holds: kept by the housekeeping while they are stored. */
export function validatedRefs(state) {
  return (state?.validated ?? []).map((v) => v.candidateRef).filter(Boolean);
}

/**
 * Age in whole minutes of the green verdict of `entry` at `now` (for the event detail).
 */
export function greenAgeMinutes(entry, now) {
  const age = ageMinutes(entry, now);
  return age === null ? null : Math.floor(age);
}

/**
 * @typedef {object} ValidatedCandidate
 * @property {string} batchId
 * @property {string} candidateRef
 * @property {string} candidateSha
 * @property {string} baseSha
 * @property {string} treeSha
 * @property {{n: number, head: string}[]} prs
 * @property {string} startedAt
 * @property {string} greenAt
 * @property {string[]} requiredChecks
 * @property {{name: string, conclusion: string|null}[]} jobs
 */

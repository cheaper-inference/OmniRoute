// scripts/merge-queue/bisect.mjs — WP3 (pure). Plan §3.5: isolate the culprit(s) of a red batch.
//
// Model: `segments` is the ordered list of PR groups still to validate; segments[0] is under
// test. Green → land it and test the next; red with 1 PR → culprit; red with > 1 → replace it
// by its two halves (first half = ceil(n/2), order preserved). Each segment is composed on the
// base AS IT IS when tested (landed segments included). Two culprits are found naturally.
//
// After a culprit is isolated, the segments still pending are MERGED back into one segment:
// the red verdicts that split them are already explained by the culprit, so the rest gets one
// candidate run instead of one per leftover half (a second culprit turns that run red and the
// bisection simply continues). A singleton is declared culprit only after its OWN red run —
// never inferred from a sibling — so one flaky run can never dequeue an innocent PR. The one
// exception is opt-in (config.parallel.elimination, "culprit by elimination" below): a red that
// cannot be a flake and a tip that rebuilds exactly that red set.
//
// A PR withdrawn on the way by its author's hand (queue label removed, head moved, closed unmerged:
// tick.withdrawalMergesLeftover) has the same effect as a culprit when the tick finds it gone from
// the segment it is about to compose, the only one it re-reads: that PR may be what made the set
// red, so the tick merges everything still pending into one segment (tick.mergeLeftover). The same
// before the first split: the tick re-reads the whole root batch once, and when such a PR left it
// the rest starts as one segment (startBisection, split: false). A PR dropped for any other reason
// (a block label, a conflict, a retarget, a merge by another path...) only leaves its segment.
// Either way what is stored is an ordinary one-segment state: advanceBisection needs no rule of its
// own for it.
//
// Cost (candidate runs, the initial red batch included) for one culprit in a batch of n is at
// most 1 + 2·ceil(log2 n): 6 PRs → 5 to 7 runs, 8 PRs → 5 to 7 runs. Pinned by
// tests/unit/merge-queue/bisect.test.mjs. That bound holds while no PR leaves by label, close or
// push. Each such withdrawal merges the leftover of m PRs and the search starts over on it: up to
// 1 + 2·ceil(log2 m) more runs, whatever the runs before it. The tick cannot tell a culprit's
// withdrawal from an innocent's: when the culprit leaves, the merged leftover is green and saves
// runs; when an innocent PR leaves, the search repeats. 8 PRs, culprit #3, innocent #1 unlabelled
// while [1..4] runs: 8 runs instead of 6 (pinned by tick-bisect-remerge.test.mjs).

/**
 * @typedef {import("./contracts.mjs").PrRef} PrRef
 * @typedef {import("./contracts.mjs").BisectState} BisectState
 */

const VERDICTS = Object.freeze(["green", "red"]);

/** @param {PrRef[]} prs @returns {[PrRef[], PrRef[]]} */
export function splitHalves(prs) {
  if (!Array.isArray(prs) || prs.length < 2) {
    throw new Error(`splitHalves: need at least 2 PRs, got ${Array.isArray(prs) ? prs.length : 0}`);
  }
  const cut = Math.ceil(prs.length / 2);
  return [prs.slice(0, cut), prs.slice(cut)];
}

/**
 * Start bisecting a red batch of size > 1.
 * `hang`: the batch went red with a job timeout on every attempt (a suspected hanging test). The
 * tick then does not retry a segment whose job times out again: every retry would cost a full
 * timeout for a failure that already repeated. advanceBisection keeps the flag.
 * `split: false`: `batch` is what is left of a red root batch that PRs were withdrawn from before
 * its first split. One of them may be what made it red, so the rest is tested whole first, as ONE
 * segment (a single PR is enough), and split by advanceBisection only if it is red too.
 * @param {PrRef[]} batch
 * @param {string} rootBatchId
 * @param {{hang?: boolean, split?: boolean}} [options]
 * @returns {BisectState}   segments = splitHalves(batch), or [batch] with split false; steps = 0
 */
export function startBisection(batch, rootBatchId, { hang = false, split = true } = {}) {
  if (typeof rootBatchId !== "string" || !rootBatchId) {
    throw new Error("startBisection: rootBatchId is required");
  }
  if (!split && (!Array.isArray(batch) || batch.length < 1)) {
    throw new Error("startBisection: need at least 1 PR when not splitting");
  }
  return {
    rootBatchId,
    segments: split ? splitHalves(batch) : [batch],
    culprits: [],
    landed: [],
    steps: 0,
    hang: Boolean(hang),
  };
}

/**
 * Advance after segments[0] got a verdict. Never mutates its input.
 * @param {BisectState} bisect
 * @param {"green"|"red"} result
 * @param {{keepNamed?: number[]}} [options] named PRs that still run separately after a culprit
 * @returns {{bisect: BisectState|null, land: PrRef[], culprit: PrRef|null, next: PrRef[]|null}}
 *   land = segment to land now (green), culprit = isolated PR (red singleton),
 *   next = segment to compose next (null and bisect=null when finished).
 */
export function advanceBisection(bisect, result, { keepNamed = [] } = {}) {
  if (!VERDICTS.includes(result)) throw new Error(`advanceBisection: invalid result ${result}`);
  if (!bisect || !Array.isArray(bisect.segments) || bisect.segments.length === 0) {
    throw new Error("advanceBisection: no segment under test");
  }
  const [current, ...rest] = bisect.segments;
  if (!Array.isArray(current) || current.length === 0) {
    throw new Error("advanceBisection: empty segment under test");
  }
  let segments;
  let land = [];
  let culprit = null;
  let landed = bisect.landed;
  let culprits = bisect.culprits;

  if (result === "green") {
    land = current;
    landed = [...landed, ...current.map((pr) => pr.n)];
    segments = rest;
  } else if (current.length === 1) {
    culprit = current[0];
    culprits = [...culprits, culprit];
    const waiting = rest.flat();
    const named = new Set(keepNamed);
    const leftover = named.size ? waiting.filter((pr) => !named.has(pr.n)) : waiting;
    const singletons = named.size ? waiting.filter((pr) => named.has(pr.n)).map((pr) => [pr]) : [];
    if (bisect.secondRed !== undefined) {
      const next = leftoverAfterCulprit(leftover, bisect.secondRed, culprit);
      next.segments.push(...singletons);
      return finish(bisect, next, {
        land,
        culprit,
        culprits,
        landed,
      });
    }
    segments = [...(leftover.length ? [leftover] : []), ...singletons];
  } else {
    segments = [...splitHalves(current), ...rest];
  }

  if (segments.length === 0) return { bisect: null, land, culprit, next: null };
  return {
    bisect: {
      ...bisect,
      segments,
      culprits,
      landed,
      steps: bisect.steps + 1,
    },
    land,
    culprit,
    next: segments[0],
  };
}

// ─────────────── parallel prefix rounds (config.parallel.prefixes, M6) ───────────────
//
// A segment known red (on the tip it is composed on) is narrowed by ONE round of cumulative
// prefixes tested at the same time: the first c1 < c2 < … < ck PRs of the segment, each composed
// on the same tip. Never independent halves: a half tested without the other half could not land
// after it. The largest green prefix lands (its tested tree is the one that lands), the culprit is
// between it and the first red prefix, and the next round narrows that range on the landed tip.
// A culprit is still dequeued only after its OWN red run (the singleton candidate): a prefix
// verdict narrows the range, it never blames a PR (config.parallel.elimination: unless it is
// deterministic and every other PR of the prefix landed green, see "culprit by elimination").

/** Most candidates one round may hold: the job ceiling does not fit a full backfill. */
export const MAX_PARALLEL_PREFIXES = 4;

/**
 * Cut points of a round over a known-red segment of `m` PRs with at most `k` prefixes:
 * round(i·m/(k+1)) for i = 1..k, kept within [1, m-1], deduplicated, ascending.
 * m = 8, k = 3 → [2, 4, 6] (n/4, n/2, 3n/4). Empty when m < 2 or k < 1.
 * @param {number} m
 * @param {number} k
 * @returns {number[]}
 */
export function prefixCuts(m, k) {
  if (!Number.isSafeInteger(m) || !Number.isSafeInteger(k) || m < 2 || k < 1) return [];
  const parts = Math.min(k, MAX_PARALLEL_PREFIXES);
  const cuts = new Set();
  for (let i = 1; i <= parts; i++) {
    const cut = Math.round((i * m) / (parts + 1));
    cuts.add(Math.min(m - 1, Math.max(1, cut)));
  }
  return [...cuts].sort((a, b) => a - b);
}

/**
 * Decide a round from its probes' verdicts. `probes` = [{size, status}], status "testing",
 * "green" or "red"; `m` = the segment's length (the whole segment is known red).
 * Walks the probes by size: one still testing before any red → not decided. The first red one
 * decides at once (green = the largest green prefix below it, 0 when none); all green → green =
 * the largest one, red = m.
 * @returns {{decided: false} | {decided: true, green: number, red: number}}
 */
export function decideRound(probes, m) {
  const sorted = [...probes].sort((a, b) => a.size - b.size);
  let green = 0;
  for (const probe of sorted) {
    if (probe.status === "testing") return { decided: false };
    if (probe.status === "red") return { decided: true, green, red: probe.size };
    green = probe.size;
  }
  return { decided: true, green, red: m };
}

/**
 * The bisection after a decided round over `bisect.segments[0]` (= `segment`): the green prefix
 * (to land first, when any), then the range holding the culprit, known red on the tip the green
 * prefix leaves (`knownRed`), then what followed the first red prefix, then the segments that
 * were waiting. `runs` = the candidates the round spent. Never mutates its input.
 * @param {BisectState} bisect
 * @param {PrRef[]} segment
 * @param {{green: number, red: number}} decision
 * @param {number} runs
 * @returns {BisectState}
 */
export function afterRound(bisect, segment, { green, red }, runs) {
  if (!(green >= 0 && green < red && red <= segment.length)) {
    throw new Error(`afterRound: invalid decision green ${green}, red ${red} of ${segment.length}`);
  }
  const suspects = segment.slice(green, red);
  const segments = [
    ...(green > 0 ? [segment.slice(0, green)] : []),
    suspects,
    ...(red < segment.length ? [segment.slice(red)] : []),
    ...bisect.segments.slice(1),
  ];
  return {
    ...bisect,
    segments,
    steps: bisect.steps + runs,
    knownRed: suspects.map((pr) => pr.n),
  };
}

// ─────────────── second culprit signal (config.parallel.secondSignal, M6b) ───────────────
//
// A decided round reads only its first red prefix. A LARGER red prefix that failed a check the
// first red prefix ran and passed says more: something between the two prefixes breaks that check,
// a second culprit the first one does not explain. The range between them is then kept as its own
// segment (`secondRed`), and once the first culprit is out it is known red on the tip (a round
// narrows it at once) instead of being merged into the leftover and found red again by a run of
// its own. It only orders the next candidates: nothing lands untested and a PR is still blamed
// only after its own red run. Anything doubtful (a timeout, an infrastructure failure, a check
// the first red prefix had not concluded) gives no signal: the round is settled as without it.

/**
 * True when `probe` carries the check names a second signal is read from (tick processRound with
 * config.parallel.secondSignal): failed by a plain `failure`, and passed.
 */
function readableProbe(probe) {
  return (
    probe?.status === "red" &&
    Array.isArray(probe.failedChecks) &&
    probe.failedChecks.length > 0 &&
    Array.isArray(probe.passedChecks)
  );
}

/**
 * The second signal of a round decided at its first red prefix `red`: the smallest larger red
 * prefix that failed a check the first red prefix concluded with success (`checks`, its names).
 * Null when there is none, or as soon as one larger red prefix is doubtful: it carries no
 * readable checks, or it failed a check the first red prefix neither failed nor passed.
 * @param {{size: number, status: string, failedChecks?: string[], passedChecks?: string[]}[]} probes
 * @param {number} red
 * @returns {{size: number, checks: string[]} | null}
 */
export function secondSignal(probes, red) {
  const first = probes.find((p) => p.size === red);
  if (!readableProbe(first)) return null;
  const failedFirst = new Set(first.failedChecks);
  const passedFirst = new Set(first.passedChecks);
  const larger = probes
    .filter((p) => p.size > red && p.status === "red")
    .sort((a, b) => a.size - b.size);
  for (const probe of larger) {
    if (!readableProbe(probe)) return null;
    const fresh = probe.failedChecks.filter((name) => !failedFirst.has(name));
    if (fresh.some((name) => !passedFirst.has(name))) return null;
    if (fresh.length) return { size: probe.size, checks: fresh };
  }
  return null;
}

/**
 * `bisect` with `range` (consecutive PRs of its segments) marked as `secondRed`: the segment
 * holding the range's last PR is cut right after it, so the range ends a segment.
 * @param {BisectState} bisect
 * @param {PrRef[]} range
 * @returns {BisectState}
 */
export function markSecondRed(bisect, range) {
  if (!Array.isArray(range) || range.length === 0) {
    throw new Error("markSecondRed: empty range");
  }
  const last = range.at(-1).n;
  const segments = bisect.segments.flatMap((segment) => {
    const i = segment.findIndex((pr) => pr.n === last);
    return i < 0 || i === segment.length - 1
      ? [segment]
      : [segment.slice(0, i + 1), segment.slice(i + 1)];
  });
  return { ...bisect, segments, secondRed: range.map((pr) => pr.n) };
}

/** `bisect` without its secondRed mark (unchanged when it has none). */
export function withoutSecondRed(bisect) {
  if (!bisect || bisect.secondRed === undefined) return bisect;
  const copy = { ...bisect };
  delete copy.secondRed;
  return copy;
}

/**
 * The segments after a culprit when a second signal is pending (`secondRed`): what is left up to
 * the range's last PR is known red (it holds the whole range, on a tip that holds everything
 * before it but the culprit), the rest is one more segment. When the leftover lost a PR of the
 * range, or the culprit is one of them, the signal no longer holds: one segment, as without it.
 * @param {PrRef[]} leftover
 * @param {number[]} secondRed
 * @param {PrRef} culprit
 * @returns {{segments: PrRef[][], knownRed?: number[]}}
 */
function leftoverAfterCulprit(leftover, secondRed, culprit) {
  const whole = { segments: leftover.length ? [leftover] : [] };
  if (!Array.isArray(secondRed) || !secondRed.length || secondRed.includes(culprit.n)) return whole;
  const end = leftover.findIndex((pr) => pr.n === secondRed.at(-1));
  if (end < 0) return whole;
  const head = leftover.slice(0, end + 1);
  if (!secondRed.every((n) => head.some((pr) => pr.n === n))) return whole;
  const tail = leftover.slice(end + 1);
  return {
    segments: tail.length ? [head, tail] : [head],
    knownRed: head.map((pr) => pr.n),
  };
}

/** advanceBisection's result for `next` (segments and an optional knownRed), secondRed spent. */
function finish(bisect, next, { land, culprit, culprits, landed }) {
  if (next.segments.length === 0) return { bisect: null, land, culprit, next: null };
  const advanced = {
    ...withoutSecondRed(bisect),
    segments: next.segments,
    culprits,
    landed,
    steps: bisect.steps + 1,
  };
  if (next.knownRed) advanced.knownRed = next.knownRed;
  else delete advanced.knownRed;
  return { bisect: advanced, land, culprit, next: next.segments[0] };
}

// ─────────────── culprit by elimination (config.parallel.elimination, M6c) ───────────────
//
// M6 kept one rule: a PR is blamed only after its OWN red run, so a range narrowed down to one PR
// still costs a run (b137 of 2026-11-30: #21696 alone, ~12 min). Elimination skips that run.
// The proof is sound only where every check that can prove a red judges the candidate's tree
// alone. In ci.yml, the shipped config.deterministicChecks include Lint and Candidate Pre-flight
// (static), which run check:boundary:ratchet against the candidate base. Lint also uses that base
// for check:ai-attribution (commit range) and check:test-masking. In PR mode, Lint's
// check:agent-skills-sync and check:generated-artifacts use the diff against the resolved base
// to choose what to check. i18n UI Coverage checks changed UI and CLI catalogs against the
// merge base when it resolves. With the shipped checks, elimination can dequeue a PR whose
// own run would be green.
// On a base with 770 open-sse -> src edges and a ceiling of 774, A adds one edge and passes,
// then B lowers the ceiling to 770 and [A, B] fails with 771 > max(770, 770). After A lands, B
// alone has the same tree with 771 edges and passes against max(770, 771).
//
// The engine accepts a red and follows its landings under these conditions:
//  - A check of config.deterministicChecks failed in a step of its own. A rerun with the
//    same inputs cannot change its verdict. Both runs of an M11 retry share a runner, so a
//    fault on that runner can fail them both. The bisection normally runs each PR on a new
//    runner. config.confirmedRetryProof (off by default) accepts the M11 verdict as proof
//    along with that risk (tick confirmedRetryProofOn). A flaky, timed-out or infrastructure
//    red is never a proof.
//  - every other PR of that red set landed green afterwards, each landing composed on the tip
//    the one before it left, starting from the tip the red set was composed on. The landed PRs
//    in landing order, followed by the PR left alone, must match the original composition order.
//    merge-ff keeps the landed heads in the ancestry. Elimination requires merge-ff.
// The bisection's proof (`redProof`) follows green landings on that chain. A landing outside
// the set breaks the chain, and a later red or culprit replaces or clears the proof.
// On the live path, immediately before the label removal, the tick makes one GraphQL read of
// the base tip and the pull request's head, state and base ref. If the base ref changed,
// the PR keeps its label and leaves the segment through the same advance as a head move.
// The proof is dropped and the log names the base change. A rate limit on the GraphQL read
// activates the client's shared pause and takes the ordinary bisection path without the proof.
// Other read failures and missing or moved tips also drop the proof before ordinary composition.
// The same drop happens when the earlier tip read already sees another base.
// A head that moved keeps the label. A closed pull request is dequeued as any other culprit.
// Its culprit-found event names the red candidate and the green landings. What the one read
// leaves uncovered is the instant between the answer
// and the label removal: GitHub does not document the query as a transaction over the ref and
// the pull request. Under voice "owner", a label removal refused for the owner is retried as
// the App without another read.

/**
 * The proof a deterministic red candidate gives (`checks`, the deterministic check names; none =
 * no proof): its PRs were red when composed on `baseSha`.
 * @param {{prs: PrRef[], batchId: string, candidateSha: string, baseSha: string}} red
 * @param {string[]} checks
 * @returns {object|null}
 */
export function redProofOf(red, checks) {
  if (!Array.isArray(checks) || checks.length === 0) return null;
  if (!red?.baseSha || !red?.candidateSha || !Array.isArray(red.prs) || !red.prs.length) {
    return null;
  }
  return {
    prs: red.prs.map((pr) => pr.n),
    batchId: red.batchId,
    sha: red.candidateSha,
    baseSha: red.baseSha,
    checks: [...checks],
    tip: red.baseSha,
    greens: [],
  };
}

/**
 * `proof` after green candidate `green` ({batchId, prs, baseSha}) landed and left the tip at
 * `tipAfter`: still a proof when the landed PRs all belong to the red set and the candidate was
 * composed on the tip the proof expects; null otherwise (the chain is broken).
 */
export function proofAfterGreen(proof, green, tipAfter) {
  if (!proof || !tipAfter || green?.baseSha !== proof.tip) return null;
  const prs = (green.prs ?? []).map((pr) => pr.n);
  if (!prs.length || !prs.every((n) => proof.prs.includes(n))) return null;
  return {
    ...proof,
    tip: tipAfter,
    greens: [...proof.greens, { batchId: green.batchId, prs }],
  };
}

/** True when all other PRs of the red set landed green on the chain that left `tip`. */
export function eliminationChainHolds(proof, pr, tip) {
  if (!proof || !Array.isArray(proof.checks) || !proof.checks.length || !tip) return false;
  if (tip !== proof.tip || !proof.prs.includes(pr.n)) return false;
  const landed = new Set(proof.greens.flatMap((g) => g.prs));
  if (landed.has(pr.n)) return false;
  return proof.prs.every((n) => n === pr.n || landed.has(n));
}

/**
 * True when `proof` blames `pr` without a run. Every other PR landed green through the proof's
 * chain up to `tip`. Those PRs in landing order, followed by `pr`, match the red set's composition
 * order element by element.
 */
export function eliminates(proof, pr, tip) {
  if (!eliminationChainHolds(proof, pr, tip)) return false;
  const rebuilt = [...proof.greens.flatMap((g) => g.prs), pr.n];
  return rebuilt.length === proof.prs.length && rebuilt.every((n, i) => n === proof.prs[i]);
}

/** `bisect` without its redProof (unchanged when it has none). */
export function withoutRedProof(bisect) {
  if (!bisect || bisect.redProof === undefined) return bisect;
  const copy = { ...bisect };
  delete copy.redProof;
  return copy;
}

/**
 * The segments of a known-red range of 2 or 3 PRs (`bisect.segments[0]`) tested rest first:
 * the PRs other than `suspect` as one segment, then the suspect alone, then the rest of the
 * bisection (config.parallel.suspectFirst, M6c). The range is no longer known red as a whole.
 * @param {BisectState} bisect
 * @param {PrRef} suspect
 * @returns {BisectState}
 */
export function suspectLast(bisect, suspect) {
  const [range, ...waiting] = bisect.segments;
  const rest = range.filter((pr) => pr.n !== suspect.n);
  if (!rest.length || rest.length === range.length) {
    throw new Error("suspectLast: the suspect must be one PR of the range");
  }
  const copy = { ...bisect, segments: [rest, [suspect], ...waiting] };
  delete copy.knownRed;
  return copy;
}

/**
 * The PRs of a red root batch that the failed deterministic checks' annotations name.
 * @param {{annotations: {check: string, path?: string}[], checks: string[],
 *          prs: {n: number, files: string[]}[]}} input
 * @returns {{named: number[], paths: string[]}}
 */
export function rootHint({ annotations, checks, prs }) {
  const deterministic = new Set(checks);
  const paths = new Set(
    annotations
      .filter(({ check, path }) => deterministic.has(check) && typeof path === "string" && path)
      .map(({ path }) => path)
  );
  const owners = prs.filter(({ files }) => files.some((path) => paths.has(path)));
  if (!owners.length || owners.length > 3) return { named: [], paths: [] };
  const owned = new Set(owners.flatMap(({ files }) => files));
  return { named: owners.map(({ n }) => n), paths: [...paths].filter((path) => owned.has(path)) };
}

/**
 * Test the first segment's unnamed PRs together, then its named PRs alone in batch order.
 * @param {BisectState} bisect
 * @param {number[]} named
 * @returns {BisectState}
 */
export function namedLast(bisect, named) {
  const [range, ...waiting] = bisect.segments;
  const namedSet = new Set(named);
  const rest = range.filter((pr) => !namedSet.has(pr.n));
  const singletons = range.filter((pr) => namedSet.has(pr.n)).map((pr) => [pr]);
  const copy = { ...bisect, segments: [...(rest.length ? [rest] : []), ...singletons, ...waiting] };
  delete copy.knownRed;
  return copy;
}

/** True when `prs` is exactly the set `knownRed` names (same PRs, same order). */
export function isKnownRed(knownRed, prs) {
  return (
    Array.isArray(knownRed) &&
    knownRed.length === prs.length &&
    knownRed.every((n, i) => prs[i]?.n === n)
  );
}

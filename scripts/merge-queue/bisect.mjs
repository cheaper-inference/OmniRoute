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
// never inferred from a sibling — so one flaky run can never dequeue an innocent PR.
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
 * @returns {{bisect: BisectState|null, land: PrRef[], culprit: PrRef|null, next: PrRef[]|null}}
 *   land = segment to land now (green), culprit = isolated PR (red singleton),
 *   next = segment to compose next (null and bisect=null when finished).
 */
export function advanceBisection(bisect, result) {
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
    const leftover = rest.flat();
    segments = leftover.length ? [leftover] : [];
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
// verdict narrows the range, it never blames a PR.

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

/** True when `prs` is exactly the set `knownRed` names (same PRs, same order). */
export function isKnownRed(knownRed, prs) {
  return (
    Array.isArray(knownRed) &&
    knownRed.length === prs.length &&
    knownRed.every((n, i) => prs[i]?.n === n)
  );
}

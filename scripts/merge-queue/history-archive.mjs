// scripts/merge-queue/history-archive.mjs — the queue history beyond the last HISTORY_LIMIT
// events of the state document, and what a reader derives from it. Read-only: nothing here writes.
//
// Where the history comes from. Every save of state/<base>.json is one commit of the WHOLE
// document on contracts.STATE_BRANCH (state.mjs, Contents API), and an event leaves the document
// only after HISTORY_LIMIT newer ones. No save adds that many events, so every event ever stored
// is in at least one commit of that file: the full history is the union of the "history" of those
// snapshots. There is no second file and no second write that could disagree with the state; the
// price is that the state branch must never be rewritten (docs/ops/OMNI_QUEUE.md, "History beyond
// the last 200 events").
//
// Cost: one listing request per 100 commits of the file, then one Contents request per snapshot
// (a document over 1 MB costs a second one, github.getFileContent). The live queue saved 22 to 65
// times a day in its first ten days (about 82 KB each): some 25 to 70 requests per day of
// history, one at a time. The CLI runs with the caller's token, usually the owner's, and the
// tokens of one account share its 5,000 requests an hour, which the live queue's landings need
// too: a range that needs more than ARCHIVE_MAX_SNAPSHOTS reads is refused unless the caller
// raises the budget. The client retries a rate-limited request only when the wait GitHub asks
// for is at most 120 s; a longer one throws and the command fails.

import { HISTORY_LIMIT, STATE_BRANCH, isPreflightEvent, stateFilePath } from "./contracts.mjs";

/**
 * Snapshots listed BEFORE the first instant of --since. An event's "at" is the runner's clock when
 * the tick emitted it, and the commit that first stores it is dated by GitHub when the tick
 * saves: later, unless the runner's clock runs ahead of GitHub's. The lead only has to cover that
 * skew (seconds in practice); an hour costs two or three snapshots.
 */
export const ARCHIVE_LEAD_MINUTES = 60;

/**
 * Snapshots listed AFTER the last instant of --until. A tick stores an event when it saves, at the
 * end of its run, and the tick job runs for at most 30 minutes (timeout-minutes of the tick job
 * in .github/workflows/omni-queue.yml); a tick whose save loses the compare-and-swap is redone
 * and emits its events again with a new "at". So an event of the last day is first stored at most
 * 30 minutes after it, plus the same clock skew: two hours leave room for a longer job timeout.
 * Later snapshots still hold it (for 200 more events) but are not needed.
 */
export const ARCHIVE_TAIL_MINUTES = 120;

/**
 * Snapshot reads (one API request each) a range may ask for unless the caller allows more: about
 * two weeks of the live queue, and an eighth of an account's hourly budget.
 */
export const ARCHIVE_MAX_SNAPSHOTS = 600;

/**
 * A snapshot of the state file could not be read or is not a state document of the base. `why` is
 * the reason alone (the message adds where, and that no history with a hole is printed).
 */
export class ArchiveError extends Error {
  constructor(message, why = message) {
    super(message);
    this.name = "ArchiveError";
    this.why = why;
  }
}

/** The range needs more snapshot reads than the budget allows. */
export class ArchiveBudgetError extends Error {
  constructor(message) {
    super(message);
    this.name = "ArchiveBudgetError";
  }
}

/** --since / --until are not UTC days in order (a usage error for the CLI). */
export class ArchiveRangeError extends Error {
  constructor(message) {
    super(message);
    this.name = "ArchiveRangeError";
  }
}

const isRecord = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

/** Code-unit order, the same under every locale: the order a bare `sort()` gives strings. */
function byCodeUnit(a, b) {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}

/** JSON with the keys of every object sorted: equal values give equal text, whatever the order. */
export function canonicalJson(value) {
  if (Array.isArray(value)) return "[" + value.map((item) => canonicalJson(item)).join(",") + "]";
  if (!isRecord(value)) return JSON.stringify(value) ?? "null";
  const entries = Object.keys(value)
    .filter((key) => value[key] !== undefined)
    .sort(byCodeUnit)
    .map((key) => JSON.stringify(key) + ":" + canonicalJson(value[key]));
  return "{" + entries.join(",") + "}";
}

const DAY_MS = 24 * 60 * 60_000;

/** First instant (ms) of UTC day "YYYY-MM-DD"; throws ArchiveRangeError on anything else. */
function dayStart(day, flag) {
  const text = String(day ?? "");
  const ms = /^\d{4}-\d{2}-\d{2}$/.test(text) ? Date.parse(text + "T00:00:00.000Z") : Number.NaN;
  if (Number.isNaN(ms) || new Date(ms).toISOString().slice(0, 10) !== text) {
    throw new ArchiveRangeError(
      flag + " must be a UTC day as YYYY-MM-DD, got " + JSON.stringify(text)
    );
  }
  return ms;
}

/**
 * The events asked for and the snapshots that can hold them. Events: "at" in [from, to), whole
 * UTC days, --until included (no --until: no upper bound). Snapshots: commits dated from
 * ARCHIVE_LEAD_MINUTES before "from" to ARCHIVE_TAIL_MINUTES after "to".
 * @param {{since: string, until?: string}} input   UTC days "YYYY-MM-DD"
 * @returns {{from: string, to: string|null, listSince: string, listUntil: string|null}}
 */
export function archiveRange({ since, until } = {}) {
  const from = dayStart(since, "--since");
  const iso = (ms) => new Date(ms).toISOString();
  const listSince = iso(from - ARCHIVE_LEAD_MINUTES * 60_000);
  if (until === undefined || until === null) {
    return { from: iso(from), to: null, listSince, listUntil: null };
  }
  const last = dayStart(until, "--until");
  if (last < from) {
    throw new ArchiveRangeError("--until " + until + " is before --since " + since);
  }
  const to = last + DAY_MS;
  return {
    from: iso(from),
    to: iso(to),
    listSince,
    listUntil: iso(to + ARCHIVE_TAIL_MINUTES * 60_000),
  };
}

/**
 * Union of history snapshots fed oldest first. An event is its canonical JSON: the same event
 * seen in any number of snapshots is one event. Events that are really identical (same instant,
 * same fields) carry no counter or index to tell them apart: they count as many times as the
 * single snapshot that shows them most, so two of them stored side by side stay two, and one
 * seen in two hundred snapshots stays one.
 *
 * A gap is reported when a snapshot whose queue window is full (limit events) does not hold the
 * last queue event of the snapshot before it. Separate preflight observations can be returned,
 * while the overlap anchor and the window size come from queue history alone.
 *
 * A snapshot that cannot be read is handed to skip() with its error. It is passed over only when
 * the readable snapshots around it overlap, the same proof: the next one holds the last event of
 * the one before, so it holds everything stored between them, whatever the unreadable commit
 * held. Without that proof (no readable snapshot before it, none after it, or no overlap) the
 * error is thrown: by add() for the snapshot that fails to prove it, or by result().
 * @param {{keep?: (event: object) => boolean, limit?: number}} [options]
 *   keep: the events to return (default all); the gap check reads every event either way
 */
export function createArchiveMerger({ keep = () => true, limit = HISTORY_LIMIT } = {}) {
  const counted = new Map();
  const events = [];
  const gaps = [];
  const skipped = [];
  let pending = [];
  let previous = null;
  return {
    skip(id, error) {
      pending.push({ id, error });
    },
    add(id, history, preflightEvents = []) {
      const seen = new Map();
      for (const event of [...history, ...preflightEvents]) {
        const key = canonicalJson(event);
        const times = (seen.get(key) ?? 0) + 1;
        seen.set(key, times);
        if (times <= (counted.get(key) ?? 0) || !keep(event)) continue;
        counted.set(key, times);
        events.push(event);
      }
      const overlaps = previous?.last !== undefined && seen.has(previous.last);
      if (pending.length) {
        if (!overlaps) throw pending[0].error;
        skipped.push(...pending);
        pending = [];
      } else if (previous?.last && history.length >= limit && !overlaps) {
        gaps.push({ after: previous.id, before: id });
      }
      previous = { id, last: history.length ? canonicalJson(history.at(-1)) : previous?.last };
    },
    result() {
      if (pending.length) throw pending[0].error;
      // Stable: events of one instant keep the order they were stored in.
      const ordered = [...events].sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
      return { events: ordered, gaps: [...gaps], skipped: [...skipped] };
    },
  };
}

/**
 * @param {{id: string, history: object[]}[]} snapshots   oldest first
 * @param {{keep?: (event: object) => boolean, limit?: number}} [options]
 * @returns {{events: object[], gaps: {after: string, before: string}[],
 *            skipped: {id: string, error: Error}[]}}
 */
export function mergeSnapshots(snapshots, options) {
  const merger = createArchiveMerger(options);
  for (const { id, history } of snapshots) merger.add(id, history);
  return merger.result();
}

/** The "history" of the state file at one commit; ArchiveError when it cannot be trusted. */
async function readSnapshot(gh, { path, sha, base, branch }) {
  const where = branch + ":" + path + " at commit " + sha.slice(0, 12);
  const refuse = (why) => {
    throw new ArchiveError(where + " " + why + "; refusing to print a history with a hole", why);
  };
  const file = await gh.getFileContent(path, sha);
  if (!file) refuse("cannot be read (was " + branch + " rewritten?)");
  let doc;
  try {
    doc = JSON.parse(file.content);
  } catch (error) {
    refuse("is not valid JSON (" + error.message + ")");
  }
  if (!isRecord(doc) || !Array.isArray(doc.history)) refuse("has no history list");
  if (doc.base !== base) refuse("is the state of " + JSON.stringify(doc.base ?? null));
  const bad = doc.history.findIndex(
    (e) => !isRecord(e) || typeof e.type !== "string" || Number.isNaN(Date.parse(e.at))
  );
  if (bad >= 0) refuse("has a history entry without a type and a time (history[" + bad + "])");
  return {
    history: doc.history.filter((event) => !isPreflightEvent(event)),
    preflightEvents: [
      ...doc.history.filter(isPreflightEvent),
      ...(Array.isArray(doc.preflightEvents)
        ? doc.preflightEvents.filter(
            (event) => isPreflightEvent(event) && Number.isFinite(Date.parse(event.at))
          )
        : []),
    ],
  };
}

/**
 * The stored events of base with "at" inside the days asked for, oldest first: the union of the
 * history of every snapshot of its state file that can hold one (archiveRange). Only reads
 * (gh.listPathCommits, gh.getFileContent).
 *  - Budget: a range with more than maxSnapshots commits to read throws ArchiveBudgetError after
 *    the listing and before any snapshot is read.
 *  - A listed commit that cannot be read, or is not a state document of the base, is skipped
 *    with a warning when the snapshots around it overlap (createArchiveMerger); otherwise
 *    ArchiveError is thrown rather than return a history with a hole.
 * @param {{gh: object, base: string, since: string, until?: string, branch?: string,
 *          maxSnapshots?: number}} input
 * @returns {Promise<{events: object[], snapshots: number, warnings: string[]}>}
 *   snapshots: how many commits were listed and read; warnings: commits skipped, and pairs of
 *   snapshots that do not overlap
 */
export async function readArchive({
  gh,
  base,
  since,
  until,
  branch = STATE_BRANCH,
  maxSnapshots = ARCHIVE_MAX_SNAPSHOTS,
}) {
  const range = archiveRange({ since, until });
  const path = stateFilePath(base);
  const commits = await gh.listPathCommits(path, {
    ref: branch,
    since: range.listSince,
    ...(range.listUntil ? { until: range.listUntil } : {}),
  });
  if (commits.length > maxSnapshots) {
    throw new ArchiveBudgetError(
      path +
        " has " +
        commits.length +
        " snapshots in this range: reading them takes " +
        commits.length +
        " API requests with your token, over the limit of " +
        maxSnapshots +
        ". Ask for fewer days, or allow it with --max-snapshots " +
        commits.length
    );
  }
  const from = Date.parse(range.from);
  const to = range.to === null ? Infinity : Date.parse(range.to);
  const merger = createArchiveMerger({
    keep: (event) => Date.parse(event.at) >= from && Date.parse(event.at) < to,
  });
  // Oldest first, one at a time: each snapshot is merged and dropped before the next is read.
  for (const { sha } of [...commits].reverse()) {
    let snapshot;
    try {
      snapshot = await readSnapshot(gh, { path, sha, base, branch });
    } catch (error) {
      if (!(error instanceof ArchiveError)) throw error;
      merger.skip(sha, error);
      continue;
    }
    merger.add(sha, snapshot.history, snapshot.preflightEvents);
  }
  const { events, gaps, skipped } = merger.result();
  const continuityKind = events.some(isPreflightEvent) ? "queue event" : "event";
  const warnings = [
    ...skipped.map(
      ({ id, error }) =>
        "skipped commit " +
        id.slice(0, 12) +
        " of " +
        path +
        ": it " +
        error.why +
        `; the snapshots before and after it overlap, so no ${continuityKind} is missing`
    ),
    ...gaps.map(
      ({ after, before }) =>
        "the snapshots at commits " +
        after.slice(0, 12) +
        " and " +
        before.slice(0, 12) +
        " of " +
        path +
        " do not overlap: events between them may be missing"
    ),
  ];
  return { events, snapshots: commits.length, warnings };
}

// ───────────────────────────── bisections ─────────────────────────────

/** "b12-r1" (an infra retry of b12) → "b12": the candidate a batch id belongs to. */
const candidateOf = (batchId) => String(batchId ?? "").replace(/-r[1-9][0-9]*$/, "");

/**
 * Events after which a segment's candidate is no longer in flight. Anything else about it (a red
 * or green verdict, a re-run, an infra retry, its base check, an error) leaves it in flight, and
 * so does a "land-rejected" that does not say held: false (a green segment held by a release
 * freeze, or an event written before the field existed).
 */
const SEGMENT_CLOSERS = new Set([
  "culprit-found",
  "landed",
  "would-land",
  "bisect-split",
  "land-rejected",
  "pr-parked",
  "composition-mismatch",
  "base-red-paused",
  "infra-paused",
]);

/** Closers after which the queue left the bisection, and why (unless a segment follows). */
const ABANDON_REASONS = Object.freeze({
  "base-red-paused": "base-red",
  "infra-paused": "infra",
  "pr-parked": "parked",
  "composition-mismatch": "composition-mismatch",
});

/** Events that take one PR out of what is being composed. */
const WITHDRAWALS = new Set(["pr-dequeued", "would-dequeue", "pr-skipped-conflict"]);

const addOnce = (list, numbers) => {
  for (const n of numbers ?? []) if (!list.includes(n)) list.push(n);
};

/**
 * The bisections found in events (any order; sorted by "at" here), oldest first. The queue has no
 * event that ends a bisection, so each is rebuilt from what its candidates left:
 *  - it starts at the "bisect-split" of a batch that is no segment: that batch is the root, and
 *    the event's prs are the PRs under bisection;
 *  - its candidates are the "batch-started" events with kind "segment" and root = that batch id
 *    (steps; those with recomposed are also counted as recompositions, those with mergedAfter as
 *    merges: the leftover composed as one candidate after a withdrawal). Their outcome events
 *    carry the segment's own batch id, with "-r<n>" after an infra retry, which is enough to tie
 *    them to the root through the segment's batch-started;
 *  - culprits are the PRs of the "culprit-found" events of its candidates, landed those of their
 *    "landed" / "would-land" events;
 *  - withdrawn are the PRs that left it on the way: a "pr-dequeued", "would-dequeue" or
 *    "pr-skipped-conflict" that names the root batch (withdrawn before a segment was composed)
 *    or one of its candidates (left out while that segment was composed), the PRs of a
 *    candidate that are not in the candidate recomposed from it, and the PRs a candidate names
 *    in mergedAfter;
 *  - it has ended when its newest candidate is no longer in flight (SEGMENT_CLOSERS) and no other
 *    followed: the queue composes the next segment in the tick that settles the one before, so a
 *    stored history never shows the gap between two segments. A bisection that never started a
 *    candidate (every PR withdrawn before its first segment was composed) has ended at its
 *    split. One left with a candidate in flight ends when the next root batch starts: the queue
 *    has one candidate in flight at a time.
 * outcome (null while it runs):
 *  - "completed": it ended and every PR of the root reached an outcome of its own: landed,
 *    blamed, or withdrawn. Only a completed bisection with no culprit and no withdrawn PR is a red
 *    batch that none of its PRs reproduced alone (a PR that left may be what made it red);
 *  - "abandoned": the queue left it. abandonReason says why: "base-red", "infra", "parked" or
 *    "composition-mismatch" (the event that dropped its candidate, with no segment after it),
 *    "superseded" (a new root batch started while its candidate was in flight), or "unresolved"
 *    (it ended with PRs that reached no outcome: segments never composed, or a PR left out
 *    without an event). unresolved lists those PRs.
 * partial: the events do not hold the whole bisection in structured form: the batch-started of
 * its root batch (kind "root") or its root split is not among them (it began before the first
 * event, or was written before kind/root existed: then a segment's own split even reads as a
 * root), or a batch-started without kind falls inside it. Its numbers are a lower bound at
 * best. A red batch of one PR is dequeued without a bisection and is not listed.
 * @param {object[]} events   history events (contracts HistoryEvent)
 * @returns {{root: string, prs: number[]|null, startedAt: string|null, endedAt: string|null,
 *            ended: boolean, partial: boolean, culprits: number[], landed: number[],
 *            withdrawn: number[], unresolved: number[], outcome: "completed"|"abandoned"|null,
 *            abandonReason: string|null, steps: number, recompositions: number,
 *            merges: number, durationMs: number|null}[]}
 */
export function summarizeBisections(events) {
  const ordered = [...events].sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  const records = [];
  const byRoot = new Map();
  const rootOfCandidate = new Map();
  const rootBatches = new Set();
  /** candidate → the PRs left out while it was being composed (its batch-started comes after). */
  const leftOut = new Map();
  /** candidate → its own split: a segment that went red outside its bisection is a root too. */
  const splits = new Map();
  const open = (root, fields) => {
    const record = {
      root,
      prs: null,
      startedAt: null,
      lastAt: null,
      inFlight: null,
      inFlightPrs: [],
      abandon: null,
      settled: false,
      partial: true,
      culprits: [],
      landed: [],
      withdrawn: [],
      steps: 0,
      recompositions: 0,
      merges: 0,
      ...fields,
    };
    records.push(record);
    byRoot.set(root, record);
    return record;
  };
  /** The queue moved on to something else: every record but "keep" is over. */
  const settleOthers = (keep) => {
    for (const record of records) {
      if (record === keep || record.settled) continue;
      if (record.inFlight !== null) record.abandon ??= "superseded";
      Object.assign(record, { settled: true, inFlight: null });
    }
  };
  const segmentOf = (event) => {
    const root = rootOfCandidate.get(candidateOf(event.batchId));
    const record = root === undefined ? null : byRoot.get(root);
    return record && !record.settled ? record : null;
  };
  const startSegment = (event) => {
    const split = splits.get(candidateOf(event.root));
    const record =
      byRoot.get(event.root) ??
      open(
        event.root,
        split ? { prs: [...(split.prs ?? [])], startedAt: split.at, partial: false } : {}
      );
    if (record.settled) return;
    settleOthers(record);
    const candidate = candidateOf(event.batchId);
    record.steps += 1;
    if (event.recomposed === true) {
      record.recompositions += 1;
      // What the replaced candidate held and this one does not left the bisection.
      addOnce(
        record.withdrawn,
        record.inFlightPrs.filter((n) => !(event.prs ?? []).includes(n))
      );
    }
    if (Array.isArray(event.mergedAfter)) {
      record.merges += 1;
      // The PRs whose withdrawal merged the leftover left the bisection, whatever else says so.
      addOnce(record.withdrawn, event.mergedAfter);
    }
    addOnce(record.withdrawn, leftOut.get(candidate));
    Object.assign(record, {
      inFlight: candidate,
      inFlightPrs: [...(event.prs ?? [])],
      abandon: null,
      lastAt: event.at,
    });
    rootOfCandidate.set(candidate, record.root);
  };
  const withdraw = (event) => {
    const named = byRoot.get(String(event.batchId)) ?? segmentOf(event);
    if (named && !named.settled) return addOnce(named.withdrawn, event.prs);
    const candidate = candidateOf(event.batchId);
    if (candidate)
      leftOut.set(candidate, [...(leftOut.get(candidate) ?? []), ...(event.prs ?? [])]);
  };
  const closes = (event) =>
    SEGMENT_CLOSERS.has(event.type) && (event.type !== "land-rejected" || event.held === false);

  for (const event of ordered) {
    if (event.type === "batch-started") {
      if (event.kind === "segment" && typeof event.root === "string") startSegment(event);
      else if (event.kind === "root") {
        settleOthers(null);
        rootBatches.add(candidateOf(event.batchId));
      }
      // Written before the fields existed: it may be a segment of a bisection still open.
      else for (const record of records) if (!record.settled) record.partial = true;
      continue;
    }
    if (WITHDRAWALS.has(event.type)) {
      withdraw(event);
      continue;
    }
    const record = segmentOf(event);
    if (!record) {
      if (event.type !== "bisect-split") continue;
      settleOthers(null);
      open(String(event.batchId), {
        prs: [...(event.prs ?? [])],
        startedAt: event.at,
        lastAt: event.at,
        partial: !rootBatches.has(candidateOf(event.batchId)),
      });
      continue;
    }
    const candidate = candidateOf(event.batchId);
    if (event.type === "culprit-found") addOnce(record.culprits, event.prs);
    if (event.type === "landed" || event.type === "would-land") addOnce(record.landed, event.prs);
    if (event.type === "bisect-split") splits.set(candidate, event);
    if (closes(event) && record.inFlight === candidate) {
      record.inFlight = null;
      record.abandon = ABANDON_REASONS[event.type] ?? null;
    }
    record.lastAt = event.at;
  }

  return records.map((record) => {
    const ended = record.inFlight === null;
    const endedAt = ended ? record.lastAt : null;
    const settledPrs = new Set([...record.culprits, ...record.landed]);
    const withdrawn = record.withdrawn.filter(
      (n) => !settledPrs.has(n) && (record.prs === null || record.prs.includes(n))
    );
    for (const n of withdrawn) settledPrs.add(n);
    const unresolved = ended ? (record.prs ?? []).filter((n) => !settledPrs.has(n)) : [];
    const abandoned = record.abandon !== null || unresolved.length > 0;
    return {
      root: record.root,
      prs: record.prs,
      startedAt: record.startedAt,
      endedAt,
      ended,
      partial: record.partial,
      culprits: record.culprits,
      landed: record.landed,
      withdrawn,
      unresolved,
      outcome: !ended ? null : abandoned ? "abandoned" : "completed",
      abandonReason: ended && abandoned ? (record.abandon ?? "unresolved") : null,
      steps: record.steps,
      recompositions: record.recompositions,
      merges: record.merges,
      durationMs:
        ended && record.startedAt !== null
          ? Date.parse(endedAt) - Date.parse(record.startedAt)
          : null,
    };
  });
}

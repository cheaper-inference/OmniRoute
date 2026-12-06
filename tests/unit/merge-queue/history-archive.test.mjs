// The queue history beyond the last 200 events (scripts/merge-queue/history-archive.mjs). Nothing
// is written for it: every save of state/<base>.json is a commit of the whole document on
// omni-queue-state, so the history is the union of the "history" of those snapshots.
import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import {
  HISTORY_LIMIT,
  STATE_BRANCH,
  appendEvent,
  stateFilePath,
} from "../../../scripts/merge-queue/contracts.mjs";
import { parseArgs, runCli, USAGE } from "../../../scripts/merge-queue/cli.mjs";
import { createGitHubClient } from "../../../scripts/merge-queue/github.mjs";
import {
  ARCHIVE_LEAD_MINUTES,
  ARCHIVE_MAX_SNAPSHOTS,
  ARCHIVE_TAIL_MINUTES,
  ArchiveBudgetError,
  ArchiveError,
  ArchiveRangeError,
  archiveRange,
  canonicalJson,
  mergeSnapshots,
  readArchive,
} from "../../../scripts/merge-queue/history-archive.mjs";
import { createStateStore, serializeState } from "../../../scripts/merge-queue/state.mjs";
import { startFakeGitHub } from "./helpers/fake-github.mjs";

const BASE = "release/v3.8.54";
const PATH = stateFilePath(BASE);
const config = loadConfig();

/** A fake GitHub whose clock (the date of every commit) the test moves, and the real client. */
async function setup(t, { maxPerPage = 100 } = {}) {
  const clock = { now: "2026-11-20T10:00:00.000Z" };
  const fake = await startFakeGitHub({ token: "t", maxPerPage, now: () => clock.now });
  t.after(() => fake.close());
  const gh = createGitHubClient({ token: "t", repository: fake.repository, apiUrl: fake.url });
  const store = createStateStore({ gh, now: () => clock.now });
  /** One save, as a tick does: load, append events (their own "at"), save at commitAt. */
  const save = async (events, commitAt) => {
    clock.now = commitAt;
    const { state, version } = await store.load(BASE);
    const next = events.reduce((s, e) => appendEvent(s, e), state);
    const result = await store.save(BASE, next, version, "omni-queue: tick " + BASE);
    assert.equal(result.ok, true);
    return result.state;
  };
  return { clock, fake, gh, store, save };
}

const event = (at, type = "landed", extra = {}) => ({ at, type, batchId: "b1", ...extra });
const minutes = (iso, n) => new Date(Date.parse(iso) + n * 60_000).toISOString();
const writes = (fake) => fake.requests.filter((r) => r.method !== "GET");

// ───────────────────────────── pure parts ─────────────────────────────

test("canonicalJson sorts keys at every depth, so key order never makes two events differ", () => {
  const a = { at: "x", type: "checks-red", failedChecks: [{ name: "n", conclusion: "c" }] };
  const b = { failedChecks: [{ conclusion: "c", name: "n" }], type: "checks-red", at: "x" };
  assert.equal(canonicalJson(a), canonicalJson(b));
  assert.equal(
    canonicalJson({ b: [2, { d: 1, c: 2 }], a: null }),
    '{"a":null,"b":[2,{"c":2,"d":1}]}'
  );
  assert.notEqual(
    canonicalJson({ prs: [1, 2] }),
    canonicalJson({ prs: [2, 1] }),
    "arrays keep order"
  );
});

test("archiveRange: whole UTC days, a lead before --since and a tail after --until", () => {
  const range = archiveRange({ since: "2026-11-20", until: "2026-11-21" });
  assert.equal(range.from, "2026-11-20T00:00:00.000Z");
  assert.equal(range.to, "2026-11-22T00:00:00.000Z", "--until is the last day, whole");
  assert.equal(range.listSince, minutes(range.from, -ARCHIVE_LEAD_MINUTES));
  assert.equal(range.listUntil, minutes(range.to, ARCHIVE_TAIL_MINUTES));
  // The tail covers a tick that emitted an event before midnight and saved after it: the tick job
  // runs for at most 30 minutes (.github/workflows/omni-queue.yml).
  assert.ok(ARCHIVE_TAIL_MINUTES >= 30 + ARCHIVE_LEAD_MINUTES);
  const open = archiveRange({ since: "2026-11-20" });
  assert.equal(open.to, null);
  assert.equal(open.listUntil, null, "no --until: every snapshot up to the newest");
});

test("archiveRange refuses anything but real UTC days in order", () => {
  for (const since of [undefined, "", "2026-11", "20-11-2026", "2026-02-30", "2026-13-01", "x"]) {
    assert.throws(() => archiveRange({ since }), ArchiveRangeError, String(since));
  }
  assert.throws(() => archiveRange({ since: "2026-11-20", until: "nope" }), ArchiveRangeError);
  assert.throws(
    () => archiveRange({ since: "2026-11-20", until: "2026-11-19" }),
    /--until .* is before --since/
  );
  assert.doesNotThrow(() => archiveRange({ since: "2026-11-20", until: "2026-11-20" }));
});

test("mergeSnapshots: the union in order of at, each event once, however many snapshots hold it", () => {
  const e1 = event("2026-11-20T10:00:00.000Z");
  const e2 = event("2026-11-20T10:05:00.000Z", "checks-green");
  const e3 = event("2026-11-20T10:09:00.000Z");
  const { events, gaps } = mergeSnapshots([
    { id: "c1", history: [e1] },
    { id: "c2", history: [e1, e2] },
    { id: "c3", history: [e1, e2] }, // a heartbeat save: nothing new
    { id: "c4", history: [e2, e3] }, // e1 left the window
  ]);
  assert.deepEqual(events, [e1, e2, e3]);
  assert.deepEqual(gaps, []);
});

test("mergeSnapshots: the same event with its keys in another order is one event", () => {
  const stored = { at: "2026-11-20T10:00:00.000Z", type: "landed", batchId: "b1", prs: [7] };
  const reordered = { type: "landed", prs: [7], batchId: "b1", at: "2026-11-20T10:00:00.000Z" };
  const { events } = mergeSnapshots([
    { id: "c1", history: [stored] },
    { id: "c2", history: [reordered] },
  ]);
  assert.deepEqual(events, [stored]);
});

test("mergeSnapshots: two events that are really identical are kept as two (one snapshot holds both)", () => {
  // No counter or index tells them apart: the snapshot that holds both is the evidence. They
  // count as many times as the snapshot that shows them most.
  const twin = { at: "2026-11-20T10:00:00.000Z", type: "error", detail: "same text" };
  const later = event("2026-11-20T10:01:00.000Z");
  const { events } = mergeSnapshots([
    { id: "c1", history: [twin, twin] },
    { id: "c2", history: [twin, twin, later] },
    { id: "c3", history: [twin, later] }, // one twin left the window: still two
  ]);
  assert.deepEqual(events, [twin, twin, later]);
});

test("mergeSnapshots: events saved out of order come out in order of at, ties in the order saved", () => {
  const a = event("2026-11-20T10:00:00.000Z", "checks-green");
  const b = event("2026-11-20T10:00:00.000Z", "land-blessed");
  const c = event("2026-11-20T09:59:00.000Z", "batch-started");
  const { events } = mergeSnapshots([{ id: "c1", history: [a, b, c] }]);
  assert.deepEqual(events, [c, a, b]);
});

test("mergeSnapshots reports a full snapshot that does not hold the last event of the one before", () => {
  const first = Array.from({ length: 3 }, (_, i) => event(minutes("2026-11-20T10:00:00.000Z", i)));
  const full = Array.from({ length: HISTORY_LIMIT }, (_, i) =>
    event(minutes("2026-11-21T10:00:00.000Z", i))
  );
  const { events, gaps } = mergeSnapshots([
    { id: "c1", history: first },
    { id: "c2", history: full },
  ]);
  assert.equal(events.length, 3 + HISTORY_LIMIT);
  assert.deepEqual(gaps, [{ after: "c1", before: "c2" }]);
  // Shorter than the window: nothing was trimmed between the two, so nothing can be missing
  // (a document reset or edited by hand).
  assert.deepEqual(
    mergeSnapshots([
      { id: "c1", history: first },
      { id: "c2", history: full.slice(0, 5) },
    ]).gaps,
    []
  );
});

// ───────────────────────────── github.listPathCommits ─────────────────────────────

test("listPathCommits: the commits that changed one path, newest first, inside the dates, every page", async (t) => {
  const { clock, fake, gh } = await setup(t, { maxPerPage: 2 });
  const shas = [];
  for (let i = 0; i < 5; i++) {
    clock.now = minutes("2026-11-20T10:00:00.000Z", i * 10);
    shas.push(fake.commitFiles({ branch: STATE_BRANCH, files: { [PATH]: "v" + i } }));
    // A commit of another file (another base's state) is not a commit of this path.
    fake.commitFiles({ branch: STATE_BRANCH, files: { "state/other.json": "o" + i } });
  }
  const all = await gh.listPathCommits(PATH, { ref: STATE_BRANCH });
  assert.deepEqual(
    all.map((c) => c.sha),
    [...shas].reverse()
  );
  assert.equal(all[0].date, "2026-11-20T10:40:00.000Z");
  const some = await gh.listPathCommits(PATH, {
    ref: STATE_BRANCH,
    since: "2026-11-20T10:05:00.000Z",
    until: "2026-11-20T10:30:00.000Z",
  });
  assert.deepEqual(
    some.map((c) => c.sha),
    [shas[3], shas[2], shas[1]]
  );
  assert.deepEqual(await gh.listPathCommits(PATH, { ref: "no-such-branch" }), []);
  assert.deepEqual(writes(fake), []);
});

test("listPathCommits throws instead of returning a truncated list", async (t) => {
  const { fake, gh } = await setup(t, { maxPerPage: 1 });
  for (let i = 0; i < 4; i++) {
    fake.commitFiles({ branch: STATE_BRANCH, files: { [PATH]: "v" + i } });
  }
  await assert.rejects(
    gh.listPathCommits(PATH, { ref: STATE_BRANCH, maxPages: 3 }),
    /more than 3 page\(s\) of commits.*narrow the range/
  );
  assert.equal((await gh.listPathCommits(PATH, { ref: STATE_BRANCH, maxPages: 4 })).length, 4);
});

// ───────────────────────────── readArchive ─────────────────────────────

test("a save that records N events adds exactly those N objects, in order", async (t) => {
  const { gh, save } = await setup(t);
  const first = [
    event("2026-11-20T10:00:01.000Z", "batch-started", { prs: [1, 2], kind: "root", window: 6 }),
    event("2026-11-20T10:00:02.000Z", "pr-skipped-conflict", { prs: [3] }),
  ];
  const second = [
    event("2026-11-20T11:10:00.000Z", "checks-red", {
      failedChecks: [{ name: "Gate / CI", conclusion: "failure" }],
      rerun: "requested",
    }),
    event("2026-11-20T11:10:01.000Z", "flaky-rerun"),
    event("2026-11-20T11:10:02.000Z", "error", { detail: "x" }),
  ];
  await save(first, "2026-11-20T10:00:05.000Z");
  const state = await save(second, "2026-11-20T11:10:05.000Z");
  const archive = await readArchive({ gh, base: BASE, since: "2026-11-20" });
  assert.deepEqual(archive.events, [...first, ...second]);
  assert.deepEqual(archive.events, state.history, "the very objects of state.history");
  assert.equal(archive.snapshots, 2);
  assert.deepEqual(archive.warnings, []);
});

test("a save that records no event (heartbeat) adds nothing", async (t) => {
  const { gh, save } = await setup(t);
  const e = event("2026-11-20T10:00:01.000Z");
  await save([e], "2026-11-20T10:00:05.000Z");
  await save([], "2026-11-20T11:00:05.000Z");
  await save([], "2026-11-20T12:00:05.000Z");
  const archive = await readArchive({ gh, base: BASE, since: "2026-11-20" });
  assert.deepEqual(archive.events, [e]);
  assert.equal(archive.snapshots, 3);
});

test("more events than the state keeps: the state trims, the archive has every one", async (t) => {
  const { gh, save } = await setup(t);
  const all = [];
  let state;
  for (let tick = 0; tick < 25; tick++) {
    const at = minutes("2026-11-20T00:10:00.000Z", tick * 30);
    const batch = Array.from({ length: 20 }, (_, i) =>
      event(new Date(Date.parse(at) + i).toISOString(), "landed", {
        batchId: "b" + tick,
        prs: [i + 1],
      })
    );
    all.push(...batch);
    state = await save(batch, minutes(at, 1));
  }
  assert.equal(all.length, 500);
  assert.equal(state.history.length, HISTORY_LIMIT, "the state document keeps the newest 200");
  const archive = await readArchive({ gh, base: BASE, since: "2026-11-20" });
  assert.deepEqual(archive.events, all);
  assert.deepEqual(archive.warnings, []);
});

test("a save that loses the compare-and-swap and is redone: no event twice, none lost", async (t) => {
  const { clock, gh, store, save } = await setup(t);
  await save([event("2026-11-20T10:00:00.000Z", "batch-started")], "2026-11-20T10:00:05.000Z");
  // Tick A loads; a concurrent writer saves; A's save loses the race and A redoes its work.
  const stale = await store.load(BASE);
  const theirs = event("2026-11-20T10:10:00.000Z", "paused", { detail: "manual" });
  await save([theirs], "2026-11-20T10:10:05.000Z");
  clock.now = "2026-11-20T10:11:00.000Z";
  const lost = event("2026-11-20T10:10:30.000Z", "checks-green");
  const refused = await store.save(BASE, appendEvent(stale.state, lost), stale.version, "tick");
  assert.deepEqual(refused, { ok: false, conflict: true });
  const redone = event("2026-11-20T10:11:30.000Z", "checks-green");
  await save([redone], "2026-11-20T10:11:35.000Z");
  const archive = await readArchive({ gh, base: BASE, since: "2026-11-20" });
  assert.deepEqual(
    archive.events.map((e) => [e.at, e.type]),
    [
      ["2026-11-20T10:00:00.000Z", "batch-started"],
      [theirs.at, "paused"],
      [redone.at, "checks-green"],
    ],
    "the event of the save that lost the race was never stored, the redone one is there once"
  );
});

test("the UTC day turns: 23:59:59 and 00:00:01 belong to different days", async (t) => {
  const { gh, save } = await setup(t);
  const before = event("2026-11-20T23:59:59.000Z", "checks-green");
  const after = event("2026-11-21T00:00:01.000Z", "landed");
  await save([before, after], "2026-11-21T00:00:03.000Z");
  const day = async (since, until) => (await readArchive({ gh, base: BASE, since, until })).events;
  assert.deepEqual(await day("2026-11-20", "2026-11-20"), [before]);
  assert.deepEqual(await day("2026-11-21", "2026-11-21"), [after]);
  assert.deepEqual(await day("2026-11-20", "2026-11-21"), [before, after]);
  assert.deepEqual(await day("2026-11-21"), [after]);
  assert.deepEqual(await day("2026-11-22"), []);
});

test("an event of the last day first saved after midnight is not lost (the tail)", async (t) => {
  const { fake, gh, save } = await setup(t);
  await save([event("2026-11-20T12:00:00.000Z", "batch-started")], "2026-11-20T12:00:05.000Z");
  // The tick emitted it at 23:59:59 and saved 29 minutes later (a tick job runs for at most 30).
  const late = event("2026-11-20T23:59:59.000Z", "checks-green");
  const nextDay = event("2026-11-21T00:28:00.000Z", "landed");
  await save([late, nextDay], "2026-11-21T00:28:59.000Z");
  // A later snapshot, outside the tail: not needed, and not read.
  await save([event("2026-11-21T09:00:00.000Z")], "2026-11-21T09:00:05.000Z");
  fake.requests.length = 0;
  const archive = await readArchive({ gh, base: BASE, since: "2026-11-20", until: "2026-11-20" });
  assert.deepEqual(
    archive.events.map((e) => e.at),
    ["2026-11-20T12:00:00.000Z", late.at]
  );
  assert.equal(archive.snapshots, 2, "the snapshot of 09:00 is past the tail");
  const listing = fake.requests.find((r) => r.path === "/commits");
  assert.equal(listing.query.sha, STATE_BRANCH);
  assert.equal(listing.query.path, PATH);
  assert.equal(listing.query.since, minutes("2026-11-20T00:00:00.000Z", -ARCHIVE_LEAD_MINUTES));
  assert.equal(listing.query.until, minutes("2026-11-21T00:00:00.000Z", ARCHIVE_TAIL_MINUTES));
});

test("an event of the first day in a commit GitHub dated just before it is not lost (the lead)", async (t) => {
  const { gh, save } = await setup(t);
  // The runner's clock (the event's at) is 11 seconds ahead of GitHub's (the commit's date).
  const first = event("2026-11-20T00:00:01.000Z", "batch-started");
  await save([event("2026-11-19T22:00:00.000Z"), first], "2026-11-19T23:59:50.000Z");
  // By the next save both left the window: only that first snapshot ever held them.
  const filler = Array.from({ length: HISTORY_LIMIT }, (_, i) =>
    event(new Date(Date.parse("2026-11-20T08:00:00.000Z") + i * 1000).toISOString(), "error")
  );
  await save(filler.slice(0, 150), "2026-11-20T08:10:00.000Z");
  await save(filler.slice(150), "2026-11-20T08:20:00.000Z");
  const archive = await readArchive({ gh, base: BASE, since: "2026-11-20", until: "2026-11-20" });
  assert.deepEqual(archive.events[0], first);
  assert.equal(archive.events.length, 1 + HISTORY_LIMIT, "the event of the 19th stays out");
  assert.deepEqual(archive.warnings, []);
});

test("more snapshots than one page of the commit listing are all read", async (t) => {
  const { gh, save } = await setup(t, { maxPerPage: 2 });
  const all = [];
  for (let i = 0; i < 7; i++) {
    const e = event(minutes("2026-11-20T10:00:00.000Z", i * 10), "landed", { prs: [i + 1] });
    all.push(e);
    await save([e], minutes(e.at, 1));
  }
  const archive = await readArchive({ gh, base: BASE, since: "2026-11-20" });
  assert.deepEqual(archive.events, all);
  assert.equal(archive.snapshots, 7);
});

test("a listed commit whose file cannot be read fails the command instead of leaving a hole", async (t) => {
  const { fake, gh, save } = await setup(t);
  await save([event("2026-11-20T10:00:00.000Z")], "2026-11-20T10:00:05.000Z");
  await save([event("2026-11-20T11:00:00.000Z")], "2026-11-20T11:00:05.000Z");
  const [, oldest] = await gh.listPathCommits(PATH, { ref: STATE_BRANCH });
  fake.inject({
    method: "GET",
    path: "/contents/" + PATH,
    status: 404,
    body: { message: "No commit found for the ref " + oldest.sha },
  });
  await assert.rejects(readArchive({ gh, base: BASE, since: "2026-11-20" }), (error) => {
    assert.ok(error instanceof ArchiveError);
    assert.match(error.message, new RegExp(oldest.sha.slice(0, 12)));
    assert.match(error.message, /cannot be read/);
    assert.match(error.message, /rewritten/);
    return true;
  });
});

test("a snapshot that is not a state document of the base fails the command", async (t) => {
  const cases = [
    [() => "{ not json", /is not valid JSON/],
    [(good) => serializeState({ ...good, history: "none" }), /has no history list/],
    [
      (good) => serializeState({ ...good, base: "release/v0.0.1" }),
      /is the state of "release\/v0.0.1"/,
    ],
    [
      (good) => serializeState({ ...good, history: [{ type: "landed" }] }),
      /without a type and a time/,
    ],
    [
      (good) => serializeState({ ...good, history: [{ at: "2026-11-20T10:00:00Z" }] }),
      /history\[0\]/,
    ],
  ];
  for (const [content, message] of cases) {
    const { clock, fake, gh, save } = await setup(t);
    const good = await save([event("2026-11-20T10:00:00.000Z")], "2026-11-20T10:00:05.000Z");
    clock.now = "2026-11-20T10:10:00.000Z";
    fake.commitFiles({ branch: STATE_BRANCH, files: { [PATH]: content(good) } });
    await assert.rejects(readArchive({ gh, base: BASE, since: "2026-11-20" }), (error) => {
      assert.ok(error instanceof ArchiveError, String(error));
      assert.match(error.message, message);
      return true;
    });
  }
});

/** A commit of the state file made by hand (not through the store): any content, any date. */
function handCommit({ clock, fake }, content, at) {
  clock.now = at;
  return fake.commitFiles({ branch: STATE_BRANCH, files: { [PATH]: content } });
}

test("an unreadable commit between two snapshots that overlap is skipped with a warning", async (t) => {
  const ctx = await setup(t);
  const { gh, save } = ctx;
  const e1 = event("2026-11-20T10:00:00.000Z", "batch-started");
  const good = await save([e1], "2026-11-20T10:00:05.000Z");
  // Somebody broke the file by hand, then put the document back; the queue went on after that.
  const broken = handCommit(ctx, "{ not json", "2026-11-20T10:30:00.000Z");
  handCommit(ctx, serializeState(good), "2026-11-20T10:40:00.000Z");
  const e2 = event("2026-11-20T11:00:00.000Z", "checks-green");
  await save([e2], "2026-11-20T11:00:05.000Z");
  const archive = await readArchive({ gh, base: BASE, since: "2026-11-20" });
  assert.deepEqual(archive.events, [e1, e2], "nothing is missing: the snapshots around it overlap");
  assert.equal(archive.snapshots, 4);
  assert.equal(archive.warnings.length, 1);
  assert.match(archive.warnings[0], new RegExp("skipped commit " + broken.slice(0, 12)));
  assert.match(archive.warnings[0], /is not valid JSON/);
  assert.match(archive.warnings[0], /overlap, so no event is missing/);
});

test("several unreadable commits in a row between overlapping snapshots are all skipped", async (t) => {
  const ctx = await setup(t);
  const e1 = event("2026-11-20T10:00:00.000Z");
  await ctx.save([e1], "2026-11-20T10:00:05.000Z");
  handCommit(ctx, "{ not json", "2026-11-20T10:10:00.000Z");
  handCommit(ctx, "[]", "2026-11-20T10:20:00.000Z");
  // The stored document is unreadable for the store now: the next one is written by hand.
  const e2 = event("2026-11-20T11:00:00.000Z", "checks-green");
  const doc = {
    version: 1,
    base: BASE,
    paused: null,
    inFlight: null,
    baseChecks: [],
    shadow: { processed: {} },
    counters: {},
    history: [e1, e2],
    updatedAt: "2026-11-20T11:00:05.000Z",
  };
  handCommit(ctx, serializeState(doc), "2026-11-20T11:00:05.000Z");
  const archive = await readArchive({ gh: ctx.gh, base: BASE, since: "2026-11-20" });
  assert.deepEqual(archive.events, [e1, e2]);
  assert.equal(archive.warnings.length, 2);
});

test("an unreadable commit between two snapshots that do NOT overlap fails as before", async (t) => {
  const ctx = await setup(t);
  const good = await ctx.save([event("2026-11-20T10:00:00.000Z")], "2026-11-20T10:00:05.000Z");
  const broken = handCommit(ctx, "{ not json", "2026-11-20T10:30:00.000Z");
  // The next readable document does not hold the last event of the one before the broken commit:
  // what the broken commit held, and what came between, may be in no snapshot.
  const other = Array.from({ length: 3 }, (_, i) =>
    event(new Date(Date.parse("2026-11-20T12:00:00.000Z") + i * 1000).toISOString(), "error")
  );
  handCommit(ctx, serializeState({ ...good, history: other }), "2026-11-20T12:10:00.000Z");
  await assert.rejects(readArchive({ gh: ctx.gh, base: BASE, since: "2026-11-20" }), (error) => {
    assert.ok(error instanceof ArchiveError);
    assert.match(error.message, new RegExp(broken.slice(0, 12)));
    assert.match(error.message, /is not valid JSON/);
    assert.match(error.message, /refusing to print a history with a hole/);
    return true;
  });
});

test("an unreadable commit with no readable snapshot before it, or none after it, fails", async (t) => {
  const first = await setup(t);
  handCommit(first, "{ not json", "2026-11-20T09:00:00.000Z");
  const seeded = {
    version: 1,
    base: BASE,
    paused: null,
    inFlight: null,
    baseChecks: [],
    shadow: { processed: {} },
    counters: {},
    history: [event("2026-11-20T10:00:00.000Z")],
    updatedAt: "2026-11-20T10:00:05.000Z",
  };
  handCommit(first, serializeState(seeded), "2026-11-20T10:00:05.000Z");
  await assert.rejects(
    readArchive({ gh: first.gh, base: BASE, since: "2026-11-20" }),
    /is not valid JSON/,
    "nothing before it proves that the next snapshot holds what it held"
  );

  const last = await setup(t);
  await last.save([event("2026-11-20T10:00:00.000Z")], "2026-11-20T10:00:05.000Z");
  handCommit(last, "{ not json", "2026-11-20T10:30:00.000Z");
  await assert.rejects(
    readArchive({ gh: last.gh, base: BASE, since: "2026-11-20" }),
    /is not valid JSON/,
    "the newest events may be only in it"
  );
});

test("a range that needs more snapshot reads than the budget is refused before any is read", async (t) => {
  assert.equal(ARCHIVE_MAX_SNAPSHOTS, 600);
  const { fake, gh, save } = await setup(t);
  const all = [];
  for (let i = 0; i < 5; i++) {
    const e = event(minutes("2026-11-20T10:00:00.000Z", i * 10), "landed", { prs: [i + 1] });
    all.push(e);
    await save([e], minutes(e.at, 1));
  }
  fake.requests.length = 0;
  await assert.rejects(
    readArchive({ gh, base: BASE, since: "2026-11-20", maxSnapshots: 4 }),
    (error) => {
      assert.ok(error instanceof ArchiveBudgetError);
      assert.match(error.message, /5 snapshots/);
      assert.match(error.message, /5 API requests/);
      assert.match(error.message, /limit of 4/);
      assert.match(error.message, /--max-snapshots 5/);
      return true;
    }
  );
  assert.deepEqual(
    fake.requests.map((r) => r.path),
    ["/commits"],
    "only the listing was asked: no snapshot was read"
  );
  const archive = await readArchive({ gh, base: BASE, since: "2026-11-20", maxSnapshots: 5 });
  assert.deepEqual(archive.events, all);
});

test("a base without a state file, or a missing state branch, has an empty archive", async (t) => {
  const { gh, save } = await setup(t);
  assert.deepEqual((await readArchive({ gh, base: BASE, since: "2026-11-20" })).events, []);
  await save([event("2026-11-20T10:00:00.000Z")], "2026-11-20T10:00:05.000Z");
  const other = await readArchive({ gh, base: "release/v3.8.55", since: "2026-11-20" });
  assert.deepEqual(other, { events: [], snapshots: 0, warnings: [] });
});

test("readArchive only reads: every request is a GET", async (t) => {
  const { fake, gh, save } = await setup(t);
  await save([event("2026-11-20T10:00:00.000Z")], "2026-11-20T10:00:05.000Z");
  await save([event("2026-11-20T11:00:00.000Z")], "2026-11-20T11:00:05.000Z");
  fake.requests.length = 0;
  await readArchive({ gh, base: BASE, since: "2026-11-20" });
  assert.deepEqual(
    fake.requests.map((r) => [r.method, r.path]),
    [
      ["GET", "/commits"],
      ["GET", "/contents/" + PATH],
      ["GET", "/contents/" + PATH],
    ],
    "one listing page, then one read per snapshot"
  );
});

// ───────────────────────────── CLI ─────────────────────────────

function cli(gh) {
  const lines = { out: [], err: [] };
  const run = (argv) =>
    runCli(argv, {
      gh,
      config,
      now: () => "2026-11-22T12:00:00.000Z",
      out: (l) => lines.out.push(l),
      err: (l) => lines.err.push(l),
    });
  return { lines, run };
}

test("parseArgs: --archive takes no value", () => {
  assert.deepEqual(
    parseArgs(["history", "--archive", "--since", "2026-11-20", "--until=2026-11-21"]),
    {
      command: "history",
      positionals: [],
      flags: { archive: true, since: "2026-11-20", until: "2026-11-21" },
    }
  );
  assert.throws(() => parseArgs(["history", "--archive=yes"]), /--archive takes no value/);
  assert.match(USAGE, /history --archive --since <YYYY-MM-DD>/);
});

test("history --archive prints the archived events as JSON lines and writes nothing", async (t) => {
  const { fake, gh, save } = await setup(t);
  const day1 = [
    event("2026-11-20T10:00:00.000Z", "batch-started", { prs: [1], kind: "root", window: 6 }),
    event("2026-11-20T11:00:00.000Z", "checks-green", { prs: [1] }),
  ];
  const day2 = [event("2026-11-21T09:00:00.000Z", "landed", { prs: [1] })];
  await save(day1, "2026-11-20T11:00:05.000Z");
  await save(day2, "2026-11-21T09:00:05.000Z");
  fake.requests.length = 0;
  const { lines, run } = cli(gh);
  assert.equal(await run(["history", "--archive", "--since", "2026-11-20", "--base", BASE]), 0);
  assert.deepEqual(
    lines.out.map((line) => JSON.parse(line)),
    [...day1, ...day2]
  );
  assert.deepEqual(
    lines.out,
    [...day1, ...day2].map((e) => JSON.stringify(e)),
    "one event a line"
  );
  assert.deepEqual(lines.err, []);
  assert.deepEqual(writes(fake), [], "no write of any kind");
  assert.ok(fake.requests.length > 0);

  lines.out.length = 0;
  const argv = ["history", "--archive", "--since=2026-11-21", "--until=2026-11-21"];
  assert.equal(await run(argv), 0, "without --base: the one base that has a state");
  assert.deepEqual(
    lines.out.map((line) => JSON.parse(line)),
    day2
  );
  assert.deepEqual(writes(fake), []);
});

test("history --archive refuses a wrong call before any request", async (t) => {
  const { fake, gh } = await setup(t);
  const { lines, run } = cli(gh);
  const wrong = [
    [["history", "--archive", "--base", BASE], /--archive needs --since/],
    [["history", "--since", "2026-11-20", "--base", BASE], /--since needs --archive/],
    [["history", "--until", "2026-11-20", "--base", BASE], /--until needs --archive/],
    [["history", "--archive", "--since", "yesterday", "--base", BASE], /--since must be a UTC day/],
    [
      ["history", "--archive", "--since", "2026-11-20", "--until", "2026-11-19", "--base", BASE],
      /is before --since/,
    ],
    [
      ["history", "--archive", "--since", "2026-11-20", "--limit", "5", "--base", BASE],
      /--limit does not apply to --archive/,
    ],
    [["status", "--archive"], /status does not accept --archive/],
  ];
  for (const [argv, message] of wrong) {
    lines.err.length = 0;
    assert.equal(await run(argv), 2, argv.join(" "));
    assert.match(lines.err[0], message, argv.join(" "));
  }
  assert.deepEqual(fake.requests, [], "nothing was asked of GitHub");
});

test("history --archive without --base and several bases with a state asks for --base", async (t) => {
  const { clock, fake, gh, save } = await setup(t);
  await save([event("2026-11-20T10:00:00.000Z")], "2026-11-20T10:00:05.000Z");
  const other = "release/v3.8.55";
  clock.now = "2026-11-20T10:01:00.000Z";
  const second = createStateStore({ gh, now: () => clock.now });
  const loaded = await second.load(other);
  await second.save(other, loaded.state, loaded.version, "seed");
  fake.requests.length = 0;
  const { lines, run } = cli(gh);
  assert.equal(await run(["history", "--archive", "--since", "2026-11-20"]), 2);
  assert.match(lines.err[0], /pass --base \(release\/v3\.8\.54, release\/v3\.8\.55\)/);
  assert.deepEqual(lines.out, []);
  assert.deepEqual(writes(fake), []);
});

test("history --archive fails with exit 1 and no output when a snapshot cannot be read", async (t) => {
  const { fake, gh, save } = await setup(t);
  await save([event("2026-11-20T10:00:00.000Z")], "2026-11-20T10:00:05.000Z");
  fake.inject({ method: "GET", path: "/contents/" + PATH, status: 404, body: { message: "gone" } });
  const { lines, run } = cli(gh);
  assert.equal(await run(["history", "--archive", "--since", "2026-11-20", "--base", BASE]), 1);
  assert.deepEqual(lines.out, [], "no partial history on stdout");
  assert.match(lines.err[0], /^error: .*cannot be read.*rewritten/);
});

test("history --archive warns on stderr when two snapshots do not overlap; stdout stays JSON lines", async (t) => {
  const { fake, gh, save, clock } = await setup(t);
  const kept = await save([event("2026-11-20T10:00:00.000Z")], "2026-11-20T10:00:05.000Z");
  // A document whose whole window is newer than the snapshot before it (more than 200 events
  // between two saves, which a tick never does): written by hand here.
  const full = Array.from({ length: HISTORY_LIMIT }, (_, i) =>
    event(new Date(Date.parse("2026-11-20T12:00:00.000Z") + i * 1000).toISOString(), "error")
  );
  clock.now = "2026-11-20T13:00:00.000Z";
  fake.commitFiles({
    branch: STATE_BRANCH,
    files: { [PATH]: serializeState({ ...kept, history: full }) },
  });
  const { lines, run } = cli(gh);
  assert.equal(await run(["history", "--archive", "--since", "2026-11-20", "--base", BASE]), 0);
  assert.equal(lines.out.length, 1 + HISTORY_LIMIT);
  for (const line of lines.out) assert.doesNotThrow(() => JSON.parse(line));
  assert.equal(lines.err.length, 1);
  assert.match(lines.err[0], /^warning: .*events between them may be missing/);
});

test("history --archive refuses a range over the snapshot budget unless --max-snapshots allows it", async (t) => {
  const { fake, gh, save } = await setup(t);
  for (let i = 0; i < 3; i++) {
    const e = event(minutes("2026-11-20T10:00:00.000Z", i * 10), "landed", { prs: [i + 1] });
    await save([e], minutes(e.at, 1));
  }
  const { lines, run } = cli(gh);
  const argv = ["history", "--archive", "--since", "2026-11-20", "--base", BASE];
  assert.equal(await run([...argv, "--max-snapshots", "2"]), 1);
  assert.deepEqual(lines.out, []);
  assert.match(lines.err[0], /^error: .*3 snapshots.*limit of 2.*--max-snapshots 3/);
  lines.err.length = 0;
  assert.equal(await run([...argv, "--max-snapshots", "3"]), 0);
  assert.equal(lines.out.length, 3);
  assert.deepEqual(lines.err, []);
  assert.equal(await run(argv), 0, "three snapshots are far under the default budget");

  fake.requests.length = 0;
  for (const [extra, message] of [
    [["--max-snapshots", "0"], /--max-snapshots must be a whole number from 1/],
    [["--max-snapshots", "many"], /--max-snapshots must be a whole number from 1/],
  ]) {
    lines.err.length = 0;
    assert.equal(await run([...argv, ...extra]), 2);
    assert.match(lines.err[0], message);
  }
  lines.err.length = 0;
  assert.equal(await run(["history", "--max-snapshots", "5", "--base", BASE]), 2);
  assert.match(lines.err[0], /--max-snapshots needs --archive/);
  assert.deepEqual(fake.requests, []);
  assert.match(USAGE, /--max-snapshots <n>/);
});

test("history --archive goes on past an unreadable commit its neighbours cover, with a warning on stderr", async (t) => {
  const ctx = await setup(t);
  const e1 = event("2026-11-20T10:00:00.000Z", "batch-started");
  const good = await ctx.save([e1], "2026-11-20T10:00:05.000Z");
  handCommit(ctx, "{ not json", "2026-11-20T10:30:00.000Z");
  handCommit(ctx, serializeState(good), "2026-11-20T10:40:00.000Z");
  const { lines, run } = cli(ctx.gh);
  assert.equal(await run(["history", "--archive", "--since", "2026-11-20", "--base", BASE]), 0);
  assert.deepEqual(
    lines.out.map((line) => JSON.parse(line)),
    [e1]
  );
  assert.equal(lines.err.length, 1);
  assert.match(lines.err[0], /^warning: skipped commit [0-9a-f]{12} /);
});

test("archive includes preflightEvents without adding them to the queue window", async (t) => {
  const ctx = await setup(t);
  const queue = event("2026-11-20T10:00:00.000Z", "batch-started");
  const observation = event("2026-11-20T10:01:00.000Z", "preflight-infra", { batchId: "pf1" });
  const state = await ctx.save([queue], "2026-11-20T10:00:05.000Z");
  const content = serializeState({ ...state, preflightEvents: [observation] });
  handCommit(ctx, content, "2026-11-20T10:02:00.000Z");
  handCommit(ctx, content, "2026-11-20T10:03:00.000Z");
  const archive = await readArchive({ gh: ctx.gh, base: BASE, since: "2026-11-20" });
  assert.deepEqual(archive.events, [queue, observation]);
  assert.deepEqual(archive.warnings, []);
});

test("a legacy preflight event cannot prove continuity across unreadable queue history", async (t) => {
  const ctx = await setup(t);
  const ordinary = event("2026-11-20T10:00:00.000Z");
  const observation = event("2026-11-20T10:01:00.000Z", "preflight-infra", { batchId: "pf1" });
  const state = await ctx.save([ordinary, observation], "2026-11-20T10:02:00.000Z");
  handCommit(ctx, "{ not json", "2026-11-20T10:03:00.000Z");
  const latest = Array.from({ length: HISTORY_LIMIT }, (_, i) =>
    event(minutes("2026-11-20T10:04:00.000Z", i))
  );
  handCommit(
    ctx,
    serializeState({ ...state, history: [observation, ...latest] }),
    "2026-11-20T15:00:00.000Z"
  );
  await assert.rejects(
    readArchive({ gh: ctx.gh, base: BASE, since: "2026-11-20" }),
    /is not valid JSON/
  );
});

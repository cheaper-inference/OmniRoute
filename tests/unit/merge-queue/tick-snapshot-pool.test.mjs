// omni-queue tick: the labeled PRs read side by side (config.snapshotConcurrency, pool.mjs) give
// the same tick as reading them one at a time: same decisions, same saved state, same writes in
// the same order, same log, whatever order the reads finish in and whatever errors they meet.
// No timer decides anything here: the first read of each PR is held until the pool is full (or
// every PR has started), then the held reads finish last-started first.
import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig, validateConfig } from "../../../scripts/merge-queue/config.mjs";
import { GitHubError } from "../../../scripts/merge-queue/github.mjs";
import {
  SNAPSHOT_CONCURRENCY_DEFAULT,
  SNAPSHOT_CONCURRENCY_MAX,
  settleWithLimit,
} from "../../../scripts/merge-queue/pool.mjs";
import { createHarness } from "./helpers/tick-fakes.mjs";

const PRS = 14;
const rateLimited = (error) => Object.assign(error, { rateLimited: true });

/**
 * Hold the first getPull of each PR until `width()` of them wait (or every PR has started), then
 * let them finish in reverse order. Returns the widest number of first reads in progress, before
 * and after `h.hits` (rate-limited answers) first became non-zero.
 */
function gate(h, width) {
  const original = h.gh.getPull.bind(h.gh);
  const started = new Set();
  let held = [];
  let running = 0;
  const widest = { before: 0, after: 0 };
  const release = () => {
    const out = held.reverse();
    held = [];
    for (const resolve of out) resolve();
  };
  h.gh.getPull = async (n, ...rest) => {
    if (started.has(n)) return original(n, ...rest);
    started.add(n);
    running += 1;
    const phase = h.hits ? "after" : "before";
    widest[phase] = Math.max(widest[phase], running);
    const wait = new Promise((resolve) => held.push(resolve));
    if (held.length >= width() || started.size === PRS) release();
    await wait;
    running -= 1;
    return original(n, ...rest);
  };
  return widest;
}

/**
 * One tick over PRS labeled PRs read `concurrency` at once (undefined = the default), with the
 * errors the real client throws in the middle: a 502 and a 404 on #3 and #8, a secondary rate
 * limit (403, rateLimited) on #5's timeline, a failed page of #11's statuses, and the workflow-run
 * listing of #6 failing with a 503 inside gateSuites (#6 and #9 have an ambiguous PR gate), which
 * logs its own line. #4 carries a block label; every fourth PR gets an eligibility comment and #10
 * loses its label. `refuseWrite`: GitHub refuses #10's label removal (the tick fails).
 */
async function tickWith(concurrency, { refuseWrite = false } = {}) {
  const h = createHarness();
  if (concurrency !== undefined) h.config.snapshotConcurrency = concurrency;
  h.config.prChecksRequired = ["Gate"];
  for (let n = 1; n <= PRS; n++) {
    h.addPr(n);
    h.prGateRun(n, "Gate", "success");
  }
  for (const n of [6, 9]) {
    h.prGateRun(n, "Gate", "failure", { workflow: "A" });
    h.prGateRun(n, "Gate", "success", { workflow: "A" });
  }
  h.gh.pulls.get(4).labels.push(h.config.blockLabels[0]);
  h.world.eligibilityActions = (pr) => {
    if (pr.number === 10) return [{ type: "removeLabel", pr: 10, label: h.config.label }];
    if (pr.number % 4 === 0) {
      return [{ type: "comment", pr: pr.number, key: "note", body: `note for #${pr.number}` }];
    }
    return [];
  };
  if (refuseWrite) {
    h.gh.writeError = (method, args) =>
      method === "removeLabel" && args[0] === 10
        ? new GitHubError(403, "DELETE", "/issues/10/labels/omni-queue", "Resource not accessible")
        : null;
  }
  const numberOf = (arg) =>
    typeof arg === "number"
      ? arg
      : [...h.gh.pulls.values()].find((p) => p.headSha === arg || p.headSha === arg?.headSha)
          ?.number;
  const fault = (name, errorFor) => {
    const original = h.gh[name].bind(h.gh);
    h.gh[name] = async (arg, ...rest) => {
      const error = errorFor(numberOf(arg));
      if (error) throw error;
      return original(arg, ...rest);
    };
  };
  fault("getPull", (n) => {
    if (n === 3) return new GitHubError(502, "GET", "/pulls/3", "Bad Gateway");
    if (n === 8) return new GitHubError(404, "GET", "/pulls/8", "Not Found");
    return null;
  });
  fault("listIssueTimeline", (n) =>
    n === 5
      ? rateLimited(
          new GitHubError(403, "GET", "/issues/5/timeline", "retry after 900 s (over the cap)")
        )
      : null
  );
  fault("listCommitStatuses", (n) =>
    n === 11 ? new GitHubError(500, "GET", "/commits/x/statuses?page=2", "page 2 failed") : null
  );
  fault("listWorkflowRuns", (n) =>
    n === 6 ? new GitHubError(503, "GET", "/actions/runs", "Service Unavailable") : null
  );
  const width = Math.min(concurrency ?? SNAPSHOT_CONCURRENCY_DEFAULT, PRS);
  const widest = gate(h, () => width);
  let error = null;
  let result = null;
  try {
    result = await h.tick();
  } catch (e) {
    error = e.message;
  }
  return {
    widest: widest.before,
    error,
    decisions: result?.decisions ?? null,
    state: await h.state(),
    writes: h.gh.writes.map(({ method, args }) => ({ method, args })),
    logs: [...h.logs],
  };
}

test("reading the labeled PRs side by side gives the tick of reading them one at a time", async () => {
  const serial = await tickWith(1);
  const pooled = await tickWith(8);
  assert.equal(serial.error, null);
  assert.equal(serial.widest, 1, "concurrency 1 reads one PR at a time");
  assert.equal(pooled.widest, 8, "concurrency 8 has 8 PRs in progress at once");
  for (const key of ["decisions", "state", "writes", "logs"]) {
    assert.deepEqual(pooled[key], serial[key], key);
  }
  // The scenario did what it says: the errors, gateSuites' own line, a comment, a label removal.
  const decisions = serial.decisions.join("\n");
  for (const n of [3, 5, 8, 11]) assert.match(decisions, new RegExp(`#${n}: snapshot failed`));
  assert.match(decisions, /#6: workflow runs of head \w+ not listed \(GET \/actions\/runs → 503/);
  assert.ok(serial.writes.some((w) => w.method === "removeLabel"));
  assert.ok(serial.writes.some((w) => w.method === "commentOnce"));
  assert.ok(serial.state.inFlight, "a batch was composed");
});

test("a write GitHub refuses mid-loop fails the pooled tick as it fails the serial one", async () => {
  const serial = await tickWith(1, { refuseWrite: true });
  const pooled = await tickWith(8, { refuseWrite: true });
  assert.match(serial.error, /Resource not accessible/);
  // The pooled tick read every PR before the loop; what it wrote and saved is the same.
  for (const key of ["error", "state", "writes", "logs"]) {
    assert.deepEqual(pooled[key], serial[key], key);
  }
});

test("without config.snapshotConcurrency the tick reads SNAPSHOT_CONCURRENCY_DEFAULT at once", async () => {
  assert.equal(SNAPSHOT_CONCURRENCY_DEFAULT, 4);
  const run = await tickWith(undefined);
  assert.equal(run.widest, SNAPSHOT_CONCURRENCY_DEFAULT);
  assert.deepEqual(run.decisions, (await tickWith(1)).decisions);
});

test("after a rate-limited answer the tick reads the rest one PR at a time", async () => {
  const h = createHarness();
  h.config.snapshotConcurrency = 8;
  for (let n = 1; n <= PRS; n++) h.addPr(n);
  h.hits = 0;
  // The App's client counts its rate-limited answers (github.rateLimitHits).
  h.gh.rateLimitHits = () => h.hits;
  const original = h.gh.listIssueTimeline.bind(h.gh);
  h.gh.listIssueTimeline = async (n, ...rest) => {
    if (n === 2) h.hits += 1; // #2's read met a secondary limit and waited it out
    return original(n, ...rest);
  };
  const widest = gate(h, () => (h.hits ? 1 : 8));
  const result = await h.tick();
  assert.equal(widest.before, 8);
  assert.equal(widest.after, 1, "no two PRs read at once after the hit");
  assert.ok(
    result.decisions.some((line) => line.includes("pushed")),
    "the tick goes on"
  );
});

test("config.snapshotConcurrency is an integer from 1 to SNAPSHOT_CONCURRENCY_MAX", () => {
  const shipped = { ...loadConfig() };
  assert.equal(SNAPSHOT_CONCURRENCY_MAX, 10);
  for (const ok of [1, 4, 10]) {
    assert.equal(validateConfig({ ...shipped, snapshotConcurrency: ok }).ok, true, String(ok));
  }
  for (const bad of [0, 11, 2.5, "8", null]) {
    const result = validateConfig({ ...shipped, snapshotConcurrency: bad });
    assert.equal(result.ok, false, String(bad));
    assert.ok(result.errors.some((e) => e.startsWith("snapshotConcurrency:")));
  }
});

/** A promise and its resolver, to finish items in the order a test chooses. */
function deferred() {
  let resolve;
  const promise = new Promise((r) => {
    resolve = r;
  });
  return { promise, resolve };
}

test("settleWithLimit keeps the input order, bounds the width and settles every item", async () => {
  const gates = Array.from({ length: 6 }, () => deferred());
  let running = 0;
  let widest = 0;
  const done = settleWithLimit([0, 1, 2, 3, 4, 5], 3, async (n) => {
    running += 1;
    widest = Math.max(widest, running);
    await gates[n].promise;
    running -= 1;
    if (n === 2) throw new Error("third");
    return n * 10;
  });
  for (const n of [5, 4, 3, 2, 1, 0]) {
    gates[n].resolve();
    await Promise.resolve();
  }
  // Items taken later are released already: let the workers drain.
  for (const g of gates) g.resolve();
  const results = await done;
  assert.equal(widest, 3);
  assert.deepEqual(
    results.map((r) => (r.ok ? r.value : r.error.message)),
    [0, 10, "third", 30, 40, 50]
  );
  assert.deepEqual(await settleWithLimit([], 8, async () => 1), []);
});

test("settleWithLimit with a limit that drops: the workers above it stop after their item", async () => {
  let limit = 4;
  let running = 0;
  const widths = [];
  const results = await settleWithLimit(
    Array.from({ length: 10 }, (_, i) => i),
    () => limit,
    async (n) => {
      running += 1;
      widths.push(running);
      await Promise.resolve();
      if (n === 1) limit = 1;
      running -= 1;
      return n;
    }
  );
  assert.deepEqual(
    results.map((r) => r.value),
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
  );
  assert.equal(Math.max(...widths.slice(0, 4)), 4, "four at once before the drop");
  assert.ok(
    widths.slice(4).every((w) => w === 1),
    `one at a time after: ${widths.join(",")}`
  );
});

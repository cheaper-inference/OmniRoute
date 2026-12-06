// Fakes for the tick tests of the omni-queue pre-admission (config.preflight), on top of the tick
// harness (tick-fakes.mjs): a queue with the block set, stored entries, and the CI of a preflight
// ref as GitHub Actions reports it.
import assert from "node:assert/strict";
import {
  candidateRef,
  commentMarker,
  preflightIdFor,
} from "../../../../scripts/merge-queue/contracts.mjs";
import { runShadowPreflights } from "../../../../scripts/merge-queue/tick.mjs";
import { BASE, REPOSITORY, createHarness, fakeSha } from "./tick-fakes.mjs";

export const STATIC = "Candidate Pre-flight (static)";
export const CHECKS = ["Lint", STATIC];
export const BASE0 = fakeSha("base-0");
export const GREEN = { Lint: "success", [STATIC]: "success" };
export const LINT_RED = { Lint: "failure", [STATIC]: "success" };
export const short = (sha) => sha.slice(0, 12);

/** A queue with config.preflight `enabled` (false, "shadow", true; "absent" = no block at all). */
export function harness(enabled, { mode = "live", ...preflight } = {}) {
  const h = createHarness({ mode });
  // The harness starts from the shipped config, which carries the block (off).
  delete h.config.preflight;
  if (enabled !== "absent") {
    h.config.preflight = {
      enabled,
      checks: [...CHECKS],
      maxAgeMinutes: 60,
      maxPendingMinutes: 30,
      concurrency: 4,
      ...preflight,
    };
  }
  h.gh.coreRateLimit = async () => ({ remaining: 1000, limit: 1000 });
  h.ordinaryTick = h.tick;
  h.observe = async (options = { base: BASE }) => (await runShadowPreflights(h.deps, options))[0];
  h.tick = async (options = {}) => {
    const result = await h.ordinaryTick(options);
    if (h.config.preflight?.enabled !== "shadow" || (options.action && options.action !== "tick"))
      return result;
    const phase = await h.observe({ base: options.base ?? BASE });
    return phase ? { ...phase, decisions: [...result.decisions, ...phase.decisions] } : result;
  };
  return h;
}

export async function seed(h, change) {
  const { state, version } = await h.store.load(BASE);
  change(state);
  assert.equal((await h.store.save(BASE, state, version, "seed")).ok, true);
}

/** The base tip `sha` has a green verdict (the landed candidate that made it). */
export const greenBase = (h, sha = h.gh.branches.get(BASE)) =>
  seed(h, (state) => {
    state.baseChecks = [
      {
        baseSha: sha,
        ref: candidateRef(BASE, "b0", sha),
        status: "green",
        startedAt: "2026-11-13T10:30:00.000Z",
        signatures: [],
      },
    ];
  });

/** When h.addPr(n) applied the queue label. */
export const labeledAt = (n) =>
  new Date(Date.parse("2026-11-13T11:00:00.000Z") + n * 60_000).toISOString();

/** The fields of a run of PR #n's preflight on `baseSha`, as the tick stores them. */
export function runFields(
  h,
  n,
  { attempt = 1, baseSha = h.gh.branches.get(BASE), since = h.clock.now() } = {}
) {
  const batchId = preflightIdFor(n, attempt);
  const candidateSha = fakeSha(`preflight|${n}|${attempt}|${baseSha}`);
  return {
    head: h.gh.pulls.get(n).headSha,
    since,
    attempt,
    labeledAt: labeledAt(n),
    batchId,
    candidateRef: candidateRef(BASE, batchId, candidateSha),
    candidateSha,
    baseSha,
    startedAt: since,
  };
}
/** A `testing` entry of PR #n whose ref is on the fake origin. */
export function testing(h, n, options) {
  const entry = { ...runFields(h, n, options), status: "testing" };
  h.gh.branches.set(entry.candidateRef, entry.candidateSha);
  return entry;
}
/** A decided entry (green, red, infra) of PR #n: its ref is gone. */
export const decided = (h, n, status, extra = {}) => ({
  ...runFields(h, n, extra),
  status,
  decidedAt: h.clock.now(),
  ...extra.fields,
});
export const store = (h, entries) =>
  seed(h, (state) => {
    state.preflight = { ...(state.preflight ?? {}), ...entries };
  });

/**
 * The CI of preflight run `entry` reports: one check run per name of `results` (name →
 * conclusion, null = still running) in the suite of a push run of its ref, completed unless
 * `concluded` is false. Returns {ids: name → check run id, run: the workflow run}.
 */
export function report(h, entry, results = GREEN, { concluded = true } = {}) {
  const failed = Object.values(results).some((c) => c !== null && c !== "success");
  const checkSuiteId = h.workflowRun(entry.candidateSha, {
    headBranch: entry.candidateRef,
    status: concluded ? "completed" : "in_progress",
    conclusion: concluded ? (failed ? "failure" : "success") : null,
  });
  const run = h.gh.workflowRuns.at(-1);
  const at = h.clock.now();
  const ids = {};
  const list = h.gh.checkRuns.get(entry.candidateSha) ?? [];
  for (const [name, conclusion] of Object.entries(results)) {
    const id = h.world.runSeq++;
    ids[name] = id;
    list.push({
      id,
      name,
      status: conclusion === null ? "in_progress" : "completed",
      conclusion,
      startedAt: at,
      completedAt: conclusion === null ? null : at,
      htmlUrl: `https://github.com/${REPOSITORY}/actions/runs/${run.id}/job/${id}`,
      appSlug: "github-actions",
      output: { title: null, summary: null, text: null },
      checkSuiteId,
    });
  }
  h.gh.checkRuns.set(entry.candidateSha, list);
  return { ids, run };
}

export const entryOf = async (h, n) => (await h.state()).preflight?.[String(n)];
export const eventsOf = async (h, type) => {
  const state = await h.state();
  const events = type.startsWith("preflight-") ? (state.preflightEvents ?? []) : state.history;
  return events.filter((e) => e.type === type);
};
export const statsOf = async (h) => (await h.state()).preflightStats ?? {};
export const inFlightPrs = async (h) => ((await h.state()).inFlight?.prs ?? []).map((pr) => pr.n);
export const queueLabelRemovals = (h, n) =>
  h.gh.writes.filter(
    (w) => w.method === "removeLabel" && w.args[0] === n && w.args[1] === h.config.label
  );
export const commentsOf = (h, n, key) =>
  (h.gh.comments.get(n) ?? []).filter((c) => c.body.includes(commentMarker(key)));
export const preflightRefs = (h) =>
  [...h.gh.branches.keys()].filter((name) => /\/pf\d+(-r\d)?-[0-9a-f]{12}$/.test(name));
export const said = (result, pattern) => result.decisions.some((line) => pattern.test(line));

/** PR #n's stored `testing` entry, or one seeded for it when the tick started none. */
export async function testingEntry(h, n) {
  const stored = await entryOf(h, n);
  if (stored?.status === "testing") return stored;
  const entry = testing(h, n);
  await store(h, { [n]: entry });
  return entry;
}

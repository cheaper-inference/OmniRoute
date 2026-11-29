// The evidence the owner reads before the Coverage job decides on the per-shard merge: the
// comparison artifacts of recent pull-request runs, counted. Only GitHub reads, under a call cap.
import assert from "node:assert/strict";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { strToU8, zipSync } from "fflate";
import {
  collectComparisons,
  createGhReader,
  parseEvidenceArgs,
  renderEvidence,
  summarizeEvidence,
} from "../../../scripts/quality/coverage-shadow-evidence.mjs";

const REPO = "cheaper-inference/OmniRoute";

function report({ equivalent = true, covered = 1360, total = 1359, points = 0.07 } = {}) {
  return {
    schemaVersion: 1,
    policy: "v8-coverage-shadow-compare-v1",
    acceptable: false,
    equivalent,
    reasons: equivalent
      ? ["branches differ by more than the known order noise (1360 > 142)"]
      : ["execution counts differ in 2 functions of 1 script"],
    totals: { branches: { deltaCovered: covered, deltaTotal: total, deltaPoints: points } },
    offsets: { functions: { compared: 87079, differentCounts: equivalent ? 0 : 2 } },
  };
}
const record = (runId, createdAt, comparison) => ({
  runId,
  runAttempt: 1,
  artifactId: runId * 10,
  createdAt,
  headBranch: "fix/run-" + runId,
  report: comparison,
});

test("the summary counts equivalent runs, the longest streak and the branch delta", () => {
  const summary = summarizeEvidence([
    // Out of order on purpose: the streak follows the time each comparison was made.
    record(3, "2026-11-29T12:00:00Z", report({ covered: 1300, total: 1301, points: 0.06 })),
    record(1, "2026-11-29T10:00:00Z", report()),
    record(4, "2026-11-29T13:00:00Z", report({ equivalent: false })),
    record(2, "2026-11-29T11:00:00Z", report({ covered: 1400, total: 1398, points: 0.08 })),
    record(5, "2026-11-29T14:00:00Z", null),
    record(6, "2026-11-29T15:00:00Z", report()),
  ]);
  assert.equal(summary.runs, 6);
  assert.equal(summary.equivalent, 4);
  assert.equal(summary.notEquivalent, 1);
  assert.equal(summary.withoutComparison, 1);
  assert.equal(summary.longestStreak, 3, "runs 1, 2 and 3");
  assert.equal(summary.currentStreak, 1, "run 6 only: run 5 has no comparison");
  assert.deepEqual(summary.branches.deltaPoints, { min: 0.06, median: 0.07, max: 0.08 });
  assert.deepEqual(summary.branches.deltaCovered, { min: 1300, median: 1360, max: 1400 });
  assert.deepEqual(summary.branches.deltaTotal, { min: 1301, median: 1359, max: 1398 });
  assert.deepEqual(
    summary.failures.map((failure) => [failure.runId, failure.reason]),
    [
      [4, "execution counts differ in 2 functions of 1 script"],
      [5, "the artifact holds no coverage-shadow-compare.json"],
    ]
  );
  const text = renderEvidence(summary);
  assert.match(text, /^equivalent: 4 of 6 runs/m);
  assert.match(text, /^longest streak of equivalent runs: 3$/m);
  assert.match(text, /^branch delta \(points\): min 0\.06, median 0\.07, max 0\.08$/m);
  assert.match(text, /run 4 .*execution counts differ/);
});

test("an empty evidence set says so instead of inventing numbers", () => {
  const summary = summarizeEvidence([]);
  assert.equal(summary.runs, 0);
  assert.equal(summary.longestStreak, 0);
  assert.equal(summary.branches.deltaPoints, null);
  assert.match(renderEvidence(summary), /^no comparison artifact found$/m);
});

test("the arguments are bounded and validated", () => {
  assert.deepEqual(parseEvidenceArgs(["--out", "x"]), {
    repo: REPO,
    out: "x",
    maxCalls: 200,
    maxArtifacts: 60,
    since: null,
    json: null,
  });
  const parsed = parseEvidenceArgs([
    "--repo",
    "a/b",
    "--out",
    "y",
    "--max-calls",
    "20",
    "--max-artifacts",
    "5",
    "--since",
    "2026-11-29T14:41:43Z",
    "--json",
    "y/summary.json",
  ]);
  assert.equal(parsed.maxCalls, 20);
  assert.equal(parsed.since, "2026-11-29T14:41:43.000Z");
  assert.throws(() => parseEvidenceArgs([]), /--out/);
  assert.throws(() => parseEvidenceArgs(["--out", "x", "--max-calls", "0"]), /--max-calls/);
  assert.throws(() => parseEvidenceArgs(["--out", "x", "--since", "yesterday"]), /--since/);
  assert.throws(() => parseEvidenceArgs(["--out", "x", "--repo", "../x"]), /--repo/);
});

// A stand-in for `gh api`: the routes the collector may read, and nothing else.
function fakeGh({ artifacts, runs, zips }) {
  const calls = [];
  const run = async (args) => {
    assert.equal(args[0], "api");
    const route = args.at(-1);
    calls.push(route);
    const url = new URL(route, "https://api.github.com");
    if (url.pathname === "/repos/" + REPO + "/actions/artifacts") {
      assert.equal(url.searchParams.get("name"), "coverage-shadow-compare");
      const page = Number(url.searchParams.get("page"));
      const size = Number(url.searchParams.get("per_page"));
      const body = {
        total_count: artifacts.length,
        artifacts: artifacts.slice((page - 1) * size, page * size),
      };
      return Buffer.from(JSON.stringify(body));
    }
    const runMatch = /^\/repos\/[^/]{1,100}\/[^/]{1,100}\/actions\/runs\/(\d{1,20})$/.exec(
      url.pathname
    );
    if (runMatch) return Buffer.from(JSON.stringify(runs[runMatch[1]]));
    const zipMatch = /\/actions\/artifacts\/(\d{1,20})\/zip$/.exec(url.pathname);
    if (zipMatch) return Buffer.from(zips[zipMatch[1]]);
    throw new Error("unexpected route " + route);
  };
  return { calls, run };
}
const artifact = (id, runId, createdAt, expired = false) => ({
  id,
  name: "coverage-shadow-compare",
  expired,
  created_at: createdAt,
  workflow_run: { id: runId, head_branch: "fix/" + runId },
});
const ciRun = (id, event = "pull_request") => ({
  id,
  run_attempt: 1,
  event,
  path: ".github/workflows/ci.yml",
  head_branch: "fix/" + id,
  html_url: "https://github.com/" + REPO + "/actions/runs/" + id,
});
const zipOf = (files) =>
  zipSync(Object.fromEntries(Object.entries(files).map(([name, text]) => [name, strToU8(text)])));

test("the collector reads pull-request comparisons once, caches them and keeps to the call cap", async (t) => {
  const out = await mkdtemp(join(tmpdir(), "coverage-shadow-evidence-"));
  t.after(() => rm(out, { recursive: true, force: true }));
  const gh = fakeGh({
    artifacts: [
      artifact(11, 1, "2026-11-29T15:00:00Z"),
      artifact(12, 2, "2026-11-29T14:00:00Z"),
      artifact(13, 3, "2026-11-29T13:00:00Z"),
      artifact(14, 4, "2026-11-29T12:00:00Z", true),
      artifact(15, 5, "2026-11-28T12:00:00Z"),
    ],
    runs: { 1: ciRun(1), 2: ciRun(2, "push"), 3: ciRun(3) },
    zips: {
      11: zipOf({ "coverage-shadow-compare.json": JSON.stringify(report()) }),
      13: zipOf({ "coverage-combination.json": "" }),
    },
  });
  const options = { repo: REPO, out, maxArtifacts: 60, since: "2026-11-29T00:00:00.000Z" };
  const reader = createGhReader({ maxCalls: 10, run: gh.run });
  const records = await collectComparisons(options, reader);
  // Run 2 is a push, run 4's artifact expired, run 5 predates --since.
  assert.deepEqual(
    records.map((item) => [item.runId, item.report?.equivalent ?? null]),
    [
      [1, true],
      [3, null],
    ]
  );
  assert.equal(gh.calls.length, 6, "one listing page, three runs, two downloads");
  assert.deepEqual(
    (await readdir(out)).sort((a, b) => a.localeCompare(b)),
    ["1-11", "2-12", "3-13"]
  );
  assert.deepEqual(
    JSON.parse(await readFile(join(out, "1-11", "coverage-shadow-compare.json"), "utf8")),
    report()
  );
  // A second pass reads only the listing: every run and artifact is already on disk.
  const again = await collectComparisons(options, createGhReader({ maxCalls: 10, run: gh.run }));
  assert.deepEqual(again, records);
  assert.equal(gh.calls.length, 7);
  // The cap stops the collection with a message, not a partial count presented as complete.
  await rm(join(out, "3-13"), { recursive: true });
  await assert.rejects(
    collectComparisons(options, createGhReader({ maxCalls: 2, run: gh.run })),
    /call cap of 2 reached/
  );
});

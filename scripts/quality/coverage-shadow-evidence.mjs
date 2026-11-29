#!/usr/bin/env node
// scripts/quality/coverage-shadow-evidence.mjs
// The record of the coverage shadow: how the per-shard merge ("merge-shard" + "combine") compared
// with the reference fold ("prepare") on recent pull-request runs of ci.yml. Each such run of the
// Coverage job uploaded the artifact `coverage-shadow-compare` (scripts/ci/compare-v8-coverage-
// shadow.mjs); this script downloads them and counts them. It is what the owner reads to decide
// the switch (docs/architecture/QUALITY_GATES.md, "Unit coverage: merged per shard").
//
// It only reads: `gh api` GET requests, at most --max-calls of them. Downloads are kept under
// --out (one directory per run and artifact) and never fetched twice.
//
//   node scripts/quality/coverage-shadow-evidence.mjs --out _artifacts/coverage-shadow-evidence
//   ... --since 2026-11-29T14:41:43Z --max-artifacts 100 --max-calls 300 --json summary.json
import { execFile } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { strFromU8, unzipSync } from "fflate";

const ARTIFACT = "coverage-shadow-compare";
const REPORT = "coverage-shadow-compare.json";
const WORKFLOW = ".github/workflows/ci.yml";
const PAGE_SIZE = 100;
const DEFAULTS = { repo: "cheaper-inference/OmniRoute", maxCalls: 200, maxArtifacts: 60 };
const runFile = promisify(execFile);

function positive(value, flag) {
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < 1 || number > 10_000)
    throw new Error(flag + " takes a whole number from 1 to 10000");
  return number;
}

export function parseEvidenceArgs(argv) {
  const options = { ...DEFAULTS, out: null, since: null, json: null };
  for (let index = 0; index < argv.length; index += 2) {
    const [flag, value] = [argv[index], argv[index + 1]];
    if (value === undefined) throw new Error(flag + " needs a value");
    if (flag === "--repo") options.repo = value;
    else if (flag === "--out") options.out = value;
    else if (flag === "--json") options.json = value;
    else if (flag === "--max-calls") options.maxCalls = positive(value, flag);
    else if (flag === "--max-artifacts") options.maxArtifacts = positive(value, flag);
    else if (flag === "--since") {
      const time = Date.parse(value);
      if (!/^\d{4}-\d{2}-\d{2}/.test(value) || !Number.isFinite(time))
        throw new Error("--since takes an ISO date, such as 2026-11-29T14:41:43Z");
      options.since = new Date(time).toISOString();
    } else throw new Error("unknown argument " + flag);
  }
  if (!options.out) throw new Error("--out <directory> is required (downloads are kept there)");
  if (!/^[\w.-]{1,100}\/[\w.-]{1,100}$/.test(options.repo) || options.repo.includes(".."))
    throw new Error("--repo takes owner/name");
  return options;
}

/** `gh api` GET requests, counted: past the cap every call throws. */
export function createGhReader({ maxCalls, run = defaultRun }) {
  let calls = 0;
  const call = async (route) => {
    if (calls >= maxCalls) throw new Error("call cap of " + maxCalls + " reached");
    calls++;
    return run(["api", "-H", "Accept: application/vnd.github+json", route]);
  };
  return {
    json: async (route) => JSON.parse((await call(route)).toString("utf8")),
    bytes: call,
    get calls() {
      return calls;
    },
  };
}

async function defaultRun(args) {
  const { stdout } = await runFile("gh", args, { encoding: "buffer", maxBuffer: 64 * 1024 * 1024 });
  return stdout;
}

async function readJson(path) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return undefined;
    throw error;
  }
}

/** The comparison artifacts of pull-request runs of ci.yml, newest first, with their reports. */
export async function collectComparisons({ repo, out, maxArtifacts, since }, reader) {
  const listed = [];
  for (let page = 1; listed.length < maxArtifacts; page++) {
    const body = await reader.json(
      "/repos/" +
        repo +
        "/actions/artifacts?name=" +
        ARTIFACT +
        "&per_page=" +
        PAGE_SIZE +
        "&page=" +
        page
    );
    const artifacts = Array.isArray(body?.artifacts) ? body.artifacts : [];
    listed.push(...artifacts.filter((item) => item.name === ARTIFACT));
    if (artifacts.length < PAGE_SIZE || page * PAGE_SIZE >= body.total_count) break;
  }
  const wanted = listed
    .filter((item) => !item.expired && (!since || Date.parse(item.created_at) >= Date.parse(since)))
    .slice(0, maxArtifacts);
  const records = [];
  for (const item of wanted) {
    const runId = item.workflow_run?.id;
    const directory = join(out, runId + "-" + item.id);
    await mkdir(directory, { recursive: true });
    const runPath = join(directory, "run.json");
    let run = await readJson(runPath);
    if (!run) {
      run = await reader.json("/repos/" + repo + "/actions/runs/" + runId);
      await writeFile(runPath, JSON.stringify(run, null, 2) + "\n");
    }
    if (run.event !== "pull_request" || run.path !== WORKFLOW) continue;
    const reportPath = join(directory, REPORT);
    const marker = join(directory, "downloaded.json");
    if (!(await readJson(marker))) {
      const files = unzipSync(
        new Uint8Array(
          await reader.bytes("/repos/" + repo + "/actions/artifacts/" + item.id + "/zip")
        )
      );
      for (const [name, bytes] of Object.entries(files))
        if (/^[\w.-]{1,100}$/.test(name)) await writeFile(join(directory, name), strFromU8(bytes));
      await writeFile(
        marker,
        JSON.stringify({ artifactId: item.id, files: Object.keys(files) }) + "\n"
      );
    }
    records.push({
      runId,
      runAttempt: run.run_attempt,
      artifactId: item.id,
      createdAt: item.created_at,
      headBranch: run.head_branch,
      url: run.html_url,
      report: (await readJson(reportPath)) ?? null,
    });
  }
  return records;
}

function spread(values) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  const median =
    sorted.length % 2
      ? sorted[middle]
      : Math.round(((sorted[middle - 1] + sorted[middle]) / 2) * 100) / 100;
  return { min: sorted[0], median, max: sorted.at(-1) };
}

/** Counts over the records, oldest comparison first. A run without a comparison breaks a streak. */
export function summarizeEvidence(records) {
  const ordered = [...records].sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
  let longestStreak = 0;
  let currentStreak = 0;
  const failures = [];
  const branches = { deltaPoints: [], deltaCovered: [], deltaTotal: [] };
  for (const item of ordered) {
    const equivalent = item.report?.equivalent === true;
    currentStreak = equivalent ? currentStreak + 1 : 0;
    longestStreak = Math.max(longestStreak, currentStreak);
    if (!item.report) failures.push({ ...pick(item), reason: "the artifact holds no " + REPORT });
    else if (!equivalent)
      failures.push({
        ...pick(item),
        reason: (item.report.reasons ?? []).join("; ") || "no reason given",
      });
    const delta = item.report?.totals?.branches;
    if (delta) for (const key of Object.keys(branches)) branches[key].push(delta[key]);
  }
  return {
    runs: ordered.length,
    equivalent: ordered.filter((item) => item.report?.equivalent === true).length,
    notEquivalent: ordered.filter((item) => item.report && item.report.equivalent !== true).length,
    withoutComparison: ordered.filter((item) => !item.report).length,
    longestStreak,
    currentStreak,
    branches: Object.fromEntries(
      Object.entries(branches).map(([key, list]) => [key, spread(list)])
    ),
    failures,
    first: ordered[0]?.createdAt ?? null,
    last: ordered.at(-1)?.createdAt ?? null,
  };
}

const pick = ({ runId, runAttempt, createdAt, headBranch }) => ({
  runId,
  runAttempt,
  createdAt,
  headBranch,
});
const range = (value) =>
  value ? "min " + value.min + ", median " + value.median + ", max " + value.max : "none";

export function renderEvidence(summary) {
  if (!summary.runs) return "no comparison artifact found\n";
  const lines = [
    "comparisons from " + summary.first + " to " + summary.last,
    "equivalent: " +
      summary.equivalent +
      " of " +
      summary.runs +
      " runs (" +
      summary.notEquivalent +
      " not equivalent, " +
      summary.withoutComparison +
      " without a comparison)",
    "longest streak of equivalent runs: " + summary.longestStreak,
    "current streak (ending at the newest run): " + summary.currentStreak,
    "branch delta (points): " + range(summary.branches.deltaPoints),
    "branch delta (covered): " + range(summary.branches.deltaCovered),
    "branch delta (total): " + range(summary.branches.deltaTotal),
  ];
  for (const failure of summary.failures)
    lines.push(
      "run " +
        failure.runId +
        " (attempt " +
        failure.runAttempt +
        ", " +
        failure.headBranch +
        ", " +
        failure.createdAt +
        "): " +
        failure.reason
    );
  return lines.join("\n") + "\n";
}

async function main(argv) {
  const options = parseEvidenceArgs(argv);
  const out = resolve(options.out);
  const reader = createGhReader({ maxCalls: options.maxCalls });
  const records = await collectComparisons({ ...options, out }, reader);
  const summary = summarizeEvidence(records);
  process.stdout.write(renderEvidence(summary));
  console.log("GitHub API calls: " + reader.calls + " of " + options.maxCalls);
  if (options.json)
    await writeFile(
      options.json,
      JSON.stringify({ summary, records: records.map(pick) }, null, 2) + "\n"
    );
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main(process.argv.slice(2)).catch((error) => {
    console.error("[coverage-shadow-evidence] " + error.message);
    process.exitCode = 1;
  });
}

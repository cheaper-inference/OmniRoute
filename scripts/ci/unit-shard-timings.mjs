#!/usr/bin/env node
// Writes config/quality/unit-timings.json, the per-file times the duration-balanced unit
// shards deal by (scripts/ci/unit-shard-balance.mjs), from the logs of real CI runs.
//
//   node scripts/ci/unit-shard-timings.mjs --run <run id> [--run <run id> ...] [--cache <dir>]
//
// node:test's spec reporter does not name files, but it prints each file's results together
// and in the order the shard runs its files, and every top-level test or suite with its
// duration. So for each "Unit Tests (i/N)" job the script rebuilds the shard's file list at the
// run's commit (Node's round-robin deal, or the duration plan when that commit's ci.yml turns it
// on), walks the top-level results in order and charges each one to the file that declares
// its title, or to the file before it when no file further on does. A file also costs the time
// to start its process and load its modules, which the spec reporter does not show: one
// per-file overhead, fitted so that each shard's charged time over its 4 parallel workers
// matches the segment's measured duration_ms. A file's time is its median over the runs.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, posix } from "node:path";
import { pathToFileURL } from "node:url";
import {
  UNIT_TIMINGS_PATH,
  byCodeUnit,
  parseTimings,
  planShards,
  roundRobinShards,
} from "./unit-shard-balance.mjs";

const REPO = "cheaper-inference/OmniRoute";
const SCRIPT = "test:unit:ci:shard";
const CONCURRENCY = 4;
const RESULT_MARKS = ["\u2714 ", "\u2716 ", "\uFE63 "];
const DECLARERS = ["test", "it", "describe", "suite"];
const MODIFIERS = ["", ".skip", ".only", ".todo"];
// How many files ahead a title is looked for before it is charged to the current file.
const LOOKAHEAD = 60;

/** Splits a package.json script into its "&&" segments and each segment into words. */
export function scriptSegments(script) {
  return script.split("&&").map((segment) => {
    const words = [];
    let word = "";
    let quoted = false;
    for (const char of segment.trim()) {
      if (char === '"') quoted = !quoted;
      else if (char === " " && !quoted) {
        if (word) words.push(word);
        word = "";
      } else word += char;
    }
    if (word) words.push(word);
    return words;
  });
}

/** The trailing words of a node --test segment that are not options: its file patterns. */
export function segmentPatterns(words) {
  let end = words.length;
  while (end > 0 && !words[end - 1].startsWith("-")) end--;
  return words.slice(end);
}

/** The log line without the timestamp GitHub puts in front of it. */
function body(line) {
  const space = line.indexOf(" ");
  return space > 0 && line[space - 1] === "Z" && /^\d{4}-/.test(line)
    ? line.slice(space + 1)
    : line;
}

/**
 * The top-level results of each node --test run in a job log, split where a run prints its
 * "ℹ duration_ms" summary line. A test that runs node --test itself prints such a line too,
 * so a caller keeps only the last summaries (see foldSegments).
 */
export function parseSpecLog(text) {
  const segments = [];
  let results = [];
  for (const raw of text.split("\n")) {
    const line = body(raw.trimEnd());
    if (line.startsWith("\u2139 duration_ms ")) {
      segments.push({ results, durationMs: Number(line.slice("\u2139 duration_ms ".length)) });
      results = [];
      continue;
    }
    if (!RESULT_MARKS.some((mark) => line.startsWith(mark))) continue;
    let rest = line.slice(2);
    const hash = rest.lastIndexOf(" # ");
    if (hash !== -1 && !rest.endsWith("ms)")) rest = rest.slice(0, hash);
    const open = rest.lastIndexOf(" (");
    if (open === -1 || !rest.endsWith("ms)")) continue;
    const ms = Number(rest.slice(open + 2, -3));
    if (Number.isFinite(ms)) results.push({ title: rest.slice(0, open), ms });
  }
  return segments;
}

/**
 * Folds the chunks of parseSpecLog into the `count` runs the job made: the last `count`
 * summaries are theirs, and every earlier chunk (a nested run's output) belongs to the first.
 */
export function foldSegments(chunks, count) {
  if (chunks.length < count) return null;
  const head = chunks.slice(0, chunks.length - count + 1);
  const first = {
    results: head.flatMap((chunk) => chunk.results),
    durationMs: head[head.length - 1].durationMs,
  };
  return [first, ...chunks.slice(chunks.length - count + 1)];
}

/** Reads the string literal that starts at text[at]; a template stops at its first ${. */
function literal(text, at) {
  const quote = text[at];
  if (quote !== '"' && quote !== "'" && quote !== "`") return null;
  let value = "";
  for (let i = at + 1; i < text.length; i++) {
    const char = text[i];
    if (char === "\\") {
      value += text[i + 1] ?? "";
      i++;
    } else if (char === quote) return { value, prefix: false };
    else if (quote === "`" && char === "$" && text[i + 1] === "{") return { value, prefix: true };
    else value += char;
  }
  return null;
}

/** The titles of the tests and suites a file declares at its top level (no indentation). */
export function topLevelTitles(source) {
  const titles = [];
  for (const line of source.split("\n")) {
    const start = line.startsWith("await ") ? "await ".length : 0;
    for (const name of DECLARERS) {
      for (const modifier of MODIFIERS) {
        const call = name + modifier + "(";
        if (!line.startsWith(call, start)) continue;
        let at = start + call.length;
        while (line[at] === " ") at++;
        const found = literal(line, at);
        if (found) titles.push(found);
      }
    }
  }
  return titles;
}

function declares(titles, title) {
  return titles.some((t) => (t.prefix ? title.startsWith(t.value) : t.value === title));
}

/**
 * Charges each result to a file of the shard, in order: to the next file (within LOOKAHEAD)
 * that declares its title, else to the file the previous result went to.
 */
export function chargeResults(files, titlesOf, results) {
  const charged = new Map(files.map((file) => [file, 0]));
  let current = 0;
  let matched = 0;
  for (const { title, ms } of results) {
    const last = Math.min(files.length, current + LOOKAHEAD);
    for (let k = current; k < last; k++) {
      if (declares(titlesOf(files[k]), title)) {
        current = k;
        matched++;
        break;
      }
    }
    if (files.length) charged.set(files[current], charged.get(files[current]) + ms);
  }
  return { charged, matched };
}

/**
 * The per-file overhead, in ms, that best fits charged + n * overhead = CONCURRENCY * measured
 * over the shards (least squares through the origin), never below 0.
 */
export function fitOverhead(samples) {
  let num = 0;
  let den = 0;
  for (const { files, chargedMs, durationMs } of samples) {
    num += files * (CONCURRENCY * durationMs - chargedMs);
    den += files * files;
  }
  return den ? Math.max(0, num / den) : 0;
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

const git = (args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 1 << 28 });
const gh = (args) => execFileSync("gh", args, { encoding: "utf8", maxBuffer: 1 << 28 });

function filesAt(sha, patterns) {
  const tracked = git(["ls-tree", "-r", "--name-only", sha, "--", "tests/unit"]).split("\n");
  return tracked
    .filter((file) => file && patterns.some((pattern) => posix.matchesGlob(file, pattern)))
    .sort(byCodeUnit);
}

function shardFiles(sha, files, total) {
  const ci = git(["show", `${sha}:.github/workflows/ci.yml`]);
  if (!ci.includes("OMNI_UNIT_SHARD_BALANCE")) return roundRobinShards(files, { files: {} }, total);
  const timings = parseTimings(git(["show", `${sha}:${UNIT_TIMINGS_PATH}`]));
  return planShards(files, timings, total);
}

function jobLogs(run, cache) {
  const dir = join(cache, String(run));
  mkdirSync(dir, { recursive: true });
  const metaPath = join(dir, "meta.json");
  if (!existsSync(metaPath)) {
    const sha = gh(["api", `repos/${REPO}/actions/runs/${run}`, "--jq", ".head_sha"]).trim();
    const jobs = gh([
      "api",
      "--paginate",
      `repos/${REPO}/actions/runs/${run}/jobs?per_page=100`,
      "--jq",
      '.jobs[] | select(.name | startswith("Unit Tests (")) | select(.conclusion == "success") | [.id, .name] | @tsv',
    ])
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((line) => {
        const [id, name] = line.split("\t");
        const [, index, total] = /\((\d+)\/(\d+)\)/.exec(name);
        return { id, index: Number(index), total: Number(total) };
      });
    for (const job of jobs) {
      writeFileSync(
        join(dir, `${job.index}.log`),
        gh(["api", `repos/${REPO}/actions/jobs/${job.id}/logs`])
      );
    }
    writeFileSync(metaPath, JSON.stringify({ sha, jobs }, null, 2));
  }
  const meta = JSON.parse(readFileSync(metaPath, "utf8"));
  return meta.jobs.map((job) => ({
    ...job,
    sha: meta.sha,
    log: readFileSync(join(dir, `${job.index}.log`), "utf8"),
  }));
}

/** Measures one run: { perFile: Map, overheadMs, samples }. */
export function measureRun(jobs, cwd = process.cwd()) {
  const titleCache = new Map();
  const titlesOf = (file) => {
    if (!titleCache.has(file)) {
      const path = join(cwd, file);
      titleCache.set(file, existsSync(path) ? topLevelTitles(readFileSync(path, "utf8")) : []);
    }
    return titleCache.get(file);
  };
  const shas = new Set(jobs.map((job) => job.sha));
  const [sha] = shas;
  const segments = scriptSegments(JSON.parse(git(["show", `${sha}:package.json`])).scripts[SCRIPT]);
  const samples = [];
  const listed = segments.map((words) => filesAt(sha, segmentPatterns(words)));
  const plans = new Map();
  const planOf = (s, total) => {
    const id = `${s}/${total}`;
    if (!plans.has(id)) plans.set(id, shardFiles(sha, listed[s], total));
    return plans.get(id);
  };
  const balanced = git(["show", `${sha}:.github/workflows/ci.yml`]).includes(
    "OMNI_UNIT_SHARD_BALANCE"
  );
  for (const job of jobs) {
    const shardLists = segments.map((_, s) => planOf(s, job.total)[job.index - 1].files);
    // Node's own deal prints a summary for an empty shard; the duration plan skips the run.
    const ran = shardLists.map((files) => !balanced || files.length > 0);
    const folded = foldSegments(parseSpecLog(job.log), ran.filter(Boolean).length);
    if (!folded) continue;
    let next = 0;
    segments.forEach((_, s) => {
      const files = shardLists[s];
      const run = ran[s] ? folded[next++] : null;
      if (!run || !files.length) return;
      const { charged, matched } = chargeResults(files, titlesOf, run.results);
      const chargedMs = [...charged.values()].reduce((a, b) => a + b, 0);
      samples.push({
        shard: job.index,
        segment: s,
        files: files.length,
        chargedMs,
        durationMs: run.durationMs,
        results: run.results.length,
        matched,
        charged,
      });
    });
  }
  const overheadMs = fitOverhead(samples.filter((sample) => sample.segment === 0));
  const perFile = new Map();
  for (const sample of samples) {
    for (const [file, ms] of sample.charged) perFile.set(file, ms + overheadMs);
  }
  return { perFile, overheadMs, samples };
}

function main(argv) {
  const runs = [];
  let cache = join(process.cwd(), "_artifacts", "unit-shard-timings");
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--run") runs.push(argv[++i]);
    else if (argv[i] === "--cache") cache = argv[++i];
    else throw new Error(`unknown argument ${argv[i]}`);
  }
  if (!runs.length) throw new Error("give at least one --run <id>");
  const byFile = new Map();
  const sources = [];
  for (const run of runs) {
    const jobs = jobLogs(run, cache);
    const { perFile, overheadMs, samples } = measureRun(jobs);
    const results = samples.reduce((a, s) => a + s.results, 0);
    const matched = samples.reduce((a, s) => a + s.matched, 0);
    sources.push({
      run: Number(run),
      sha: jobs[0]?.sha,
      shards: jobs.length,
      overheadMs: Math.round(overheadMs),
      matchedResults: `${matched}/${results}`,
    });
    for (const [file, ms] of perFile) byFile.set(file, [...(byFile.get(file) ?? []), ms]);
  }
  const files = Object.fromEntries(
    [...byFile.keys()]
      .sort(byCodeUnit)
      .map((file) => [file, Math.max(1, Math.round(median(byFile.get(file))))])
  );
  const doc = { version: 1, generatedBy: "scripts/ci/unit-shard-timings.mjs", sources, files };
  writeFileSync(UNIT_TIMINGS_PATH, JSON.stringify(doc, null, 2) + "\n");
  console.log(
    `wrote ${UNIT_TIMINGS_PATH}: ${Object.keys(files).length} files from ${runs.length} run(s)`
  );
  for (const source of sources) console.log(JSON.stringify(source));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2));
}

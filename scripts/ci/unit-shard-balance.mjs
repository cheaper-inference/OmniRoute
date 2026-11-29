// Duration-balanced unit test shards (C9). Node's --test-shard deals the sorted file list
// round-robin (index % total), so a shard's length depends on which heavy files land on it:
// on 2026-11-29 the eight shards' test steps ran 16 to 28 min. This module deals the same files
// by measured duration instead: longest first, each to the least loaded shard (LPT). The plan
// is a pure function of the file list, the timings file and the shard count, so every shard of
// a run computes the same plan and the shards stay disjoint and complete.
//
// The timings live in config/quality/unit-timings.json (written by unit-shard-timings.mjs). A
// file with no measured time weighs the median of the measured ones.
import { globSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const UNIT_TIMINGS_PATH = "config/quality/unit-timings.json";
// node --test reads its file arguments as glob patterns and has no escape for these.
const GLOB_CHARACTER = /[*?[\]{}]/;

/** Code-unit order, the same under every locale: the order a bare `sort()` gives strings. */
export function byCodeUnit(a, b) {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}

/** Parses "i/N" (1 <= i <= N). Throws on anything else. */
export function parseShard(value) {
  const match = /^(\d{1,3})\/(\d{1,3})$/.exec(String(value ?? ""));
  const index = match ? Number(match[1]) : 0;
  const total = match ? Number(match[2]) : 0;
  if (!match || index < 1 || index > total) {
    throw new RangeError(`a shard is "i/N" with 1 <= i <= N, not ${JSON.stringify(value)}`);
  }
  return { index, total };
}

/**
 * The files `node --test <patterns>` runs, in the order it runs them: the runner globs every
 * pattern from the working directory, leaves node_modules out, and sorts the set.
 */
export function listTestFiles(patterns, cwd = process.cwd()) {
  const files = new Set();
  for (const pattern of patterns) {
    for (const file of globSync(pattern, { cwd })) {
      const path = file.split("\\").join("/");
      if (!path.split("/").includes("node_modules")) files.add(path);
    }
  }
  return [...files].sort(byCodeUnit);
}

/** Reads and checks a timings document. Throws when it is not one. */
export function parseTimings(text) {
  const doc = JSON.parse(text);
  if (doc?.version !== 1 || typeof doc.files !== "object" || doc.files === null) {
    throw new TypeError("a unit timings document has version 1 and a files object");
  }
  for (const [file, ms] of Object.entries(doc.files)) {
    if (!Number.isFinite(ms) || ms <= 0) {
      throw new TypeError(`the time of ${file} must be a positive number of ms, not ${ms}`);
    }
  }
  return doc;
}

export function readTimings(cwd = process.cwd()) {
  return parseTimings(readFileSync(join(cwd, UNIT_TIMINGS_PATH), "utf8"));
}

/** The median measured time, the weight of a file the timings do not know. */
export function defaultWeight(timings) {
  const values = Object.values(timings.files).sort((a, b) => a - b);
  if (!values.length) return 1;
  const middle = Math.floor(values.length / 2);
  return values.length % 2 ? values[middle] : (values[middle - 1] + values[middle]) / 2;
}

/**
 * Deals files to `total` shards, longest first, each to the least loaded shard; equal weights
 * go by path and equal loads to the lowest shard, so the plan is the same on every machine.
 * Returns one sorted file list per shard and the load of each.
 */
export function planShards(files, timings, total) {
  const fallback = defaultWeight(timings);
  const weighted = files.map((file) => ({ file, ms: timings.files[file] ?? fallback }));
  weighted.sort((a, b) => b.ms - a.ms || byCodeUnit(a.file, b.file));
  const shards = Array.from({ length: total }, () => ({ files: [], ms: 0 }));
  for (const { file, ms } of weighted) {
    let target = shards[0];
    for (const shard of shards) if (shard.ms < target.ms) target = shard;
    target.files.push(file);
    target.ms += ms;
  }
  for (const shard of shards) shard.files.sort(byCodeUnit);
  return shards;
}

/** Node's own deal: the sorted list, file i to shard (i % total) + 1. */
export function roundRobinShards(files, timings, total) {
  const fallback = defaultWeight(timings);
  const shards = Array.from({ length: total }, () => ({ files: [], ms: 0 }));
  files.forEach((file, index) => {
    const shard = shards[index % total];
    shard.files.push(file);
    shard.ms += timings.files[file] ?? fallback;
  });
  return shards;
}

/**
 * Rewrites one `... node --test --test-shard=i/N <patterns>` command so it runs the files the
 * duration plan gives shard i, named one by one. Returns { argv, files } (files empty: the shard
 * has nothing in this segment), or null when the command has no --test-shard=i/N to replace.
 * Throws when a file name would be read as a glob.
 */
export function balanceShardCommand(argv, timings, cwd = process.cwd()) {
  const shardAt = argv.findIndex((arg) => arg.startsWith("--test-shard="));
  if (shardAt === -1 || !argv.includes("--test")) return null;
  const { index, total } = parseShard(argv[shardAt].slice("--test-shard=".length));
  let end = argv.length;
  while (end > 0 && !argv[end - 1].startsWith("-")) end--;
  const patterns = argv.slice(end);
  if (!patterns.length || end <= shardAt) return null;
  const files = planShards(listTestFiles(patterns, cwd), timings, total)[index - 1].files;
  const literal = files.find((file) => GLOB_CHARACTER.test(file));
  if (literal) throw new Error(`${literal} would be read as a glob by node --test`);
  const command = argv.slice(0, end).filter((_, at) => at !== shardAt);
  return { argv: [...command, ...files], files };
}

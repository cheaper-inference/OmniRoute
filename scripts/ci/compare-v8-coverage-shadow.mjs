// Shadow comparison of the two ways to merge the V8 coverage of a run: the reference
// ("prepare", every raw input of every shard folded in one pass) and the per-shard merge
// ("merge-shard" in each shard, "combine" on the consumer). Nothing reads this report to
// decide a job: it was the evidence for switching the Coverage job to the per-shard merge,
// which ci.yml no longer runs next to the full fold. It stays for local comparisons.
//
// The two folds cannot agree in every byte. The merge library joins adjacent ranges of equal
// count at every step, so the nesting of ranges depends on the order in which samples meet,
// and c8 counts one branch per range. What the folds must agree on is the execution count at
// every offset of every function; statements, lines and functions follow from it. The branch
// total follows the nesting, and is compared against the noise that reordering the inputs of
// the reference alone was measured to cause.
import { realpathSync } from "node:fs";
import { appendFile, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";

const POLICY = "v8-coverage-shadow-compare-v1";
const METRICS = ["statements", "lines", "functions", "branches"];
// Reordering the same 159 raw inputs moved the branch count of the reference by up to 5 in
// 10,838 (measured 2026-11-28, docs/architecture/QUALITY_GATES.md). Rounded up.
const KNOWN_ORDER_NOISE_SHARE = 0.0005;
function byCodeUnit(a, b) {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}
const round2 = (value) => Math.round(value * 100) / 100;
const plural = (count, word) => String(count) + " " + word + (count === 1 ? "" : "s");
const signed = (value) => (value > 0 ? "+" + value : String(value));

/**
 * The execution count at every offset of one function, as the list of offsets where it
 * changes. Two range lists with the same profile count every character the same number of
 * times, however their ranges are nested. Ranges are in pre-order, as V8 and the merge emit.
 */
export function countProfile(ranges) {
  const points = [];
  const open = [];
  const at = (offset, count) => {
    const last = points.at(-1);
    if (last && last[0] === offset) last[1] = count;
    else points.push([offset, count]);
  };
  const close = () => {
    const closed = open.pop();
    at(closed.endOffset, open.length ? open.at(-1).count : null);
  };
  for (const range of ranges) {
    while (open.length && open.at(-1).endOffset <= range.startOffset) close();
    open.push(range);
    at(range.startOffset, range.count);
  }
  while (open.length) close();
  return points.filter((point, index) => index === 0 || points[index - 1][1] !== point[1]);
}

const rootKey = (fn) => fn.ranges[0].startOffset + ";" + fn.ranges[0].endOffset;

function relativeTo(sourceRoot, value) {
  const prefix = sourceRoot.endsWith("/") ? sourceRoot : sourceRoot + "/";
  let path = value;
  if (path.startsWith("file:")) {
    try {
      path = fileURLToPath(path);
    } catch {
      return value;
    }
  }
  return path.startsWith(prefix) ? path.slice(prefix.length) : path;
}

function compareTotals(reference, shadow) {
  const totals = {};
  for (const name of METRICS) {
    const share = ({ covered, total }) => (total ? (covered / total) * 100 : 100);
    const side = (summary) => {
      const { covered, total } = summary.total[name];
      return { covered, total, pct: round2(share({ covered, total })) };
    };
    const [first, second] = [side(reference), side(shadow)];
    totals[name] = {
      reference: first,
      shadow: second,
      deltaCovered: second.covered - first.covered,
      deltaTotal: second.total - first.total,
      // From the exact shares: two rounded percentages can be a hundredth further apart.
      deltaPoints: round2(share(second) - share(first)),
      identical: first.covered === second.covered && first.total === second.total,
    };
  }
  const branches = totals.branches;
  const counts = Math.ceil(branches.reference.total * KNOWN_ORDER_NOISE_SHARE);
  branches.knownOrderNoise = { share: KNOWN_ORDER_NOISE_SHARE, counts };
  branches.withinKnownOrderNoise =
    Math.max(Math.abs(branches.deltaCovered), Math.abs(branches.deltaTotal)) <= counts;
  return totals;
}

function compareFiles(reference, shadow, sourceRoot, limit) {
  const names = (summary) => Object.keys(summary).filter((name) => name !== "total");
  const mine = new Set(names(reference));
  const theirs = new Set(names(shadow));
  const differing = [];
  for (const name of [...mine].filter((entry) => theirs.has(entry)).sort(byCodeUnit)) {
    const entry = { file: relativeTo(sourceRoot, name) };
    for (const metric of METRICS) {
      const [a, b] = [reference[name][metric], shadow[name][metric]];
      if (a.covered !== b.covered || a.total !== b.total)
        entry[metric] = { reference: [a.covered, a.total], shadow: [b.covered, b.total] };
    }
    if (Object.keys(entry).length > 1) differing.push(entry);
  }
  return {
    compared: [...mine].filter((name) => theirs.has(name)).length,
    onlyInReference: [...mine].filter((name) => !theirs.has(name)).length,
    onlyInShadow: [...theirs].filter((name) => !mine.has(name)).length,
    differing: differing.length,
    listed: differing.slice(0, limit),
  };
}

function compareOffsets(reference, shadow, sourceRoot) {
  const byUrl = (aggregate) => new Map(aggregate.result.map((script) => [script.url, script]));
  const mine = byUrl(reference);
  const theirs = byUrl(shadow);
  const only = (from, other) =>
    [...from.keys()]
      .filter((url) => !other.has(url))
      .sort(byCodeUnit)
      .map((url) => relativeTo(sourceRoot, url));
  const functions = {
    compared: 0,
    identical: 0,
    sameCountsDifferentRanges: 0,
    differentGranularity: 0,
    differentCounts: 0,
    onlyInReference: 0,
    onlyInShadow: 0,
  };
  const divergent = [];
  const sourceMapsDifferent = [];
  let compared = 0;
  for (const url of [...mine.keys()].filter((entry) => theirs.has(entry)).sort(byCodeUnit)) {
    compared++;
    const maps = [reference, shadow].map((aggregate) => aggregate["source-map-cache"]?.[url]);
    if (!isDeepStrictEqual(maps[0], maps[1])) sourceMapsDifferent.push(relativeTo(sourceRoot, url));
    const other = new Map(theirs.get(url).functions.map((fn) => [rootKey(fn), fn]));
    const seen = new Set();
    const different = [];
    for (const fn of mine.get(url).functions) {
      const twin = other.get(rootKey(fn));
      if (!twin) {
        functions.onlyInReference++;
        continue;
      }
      seen.add(rootKey(fn));
      functions.compared++;
      if (!isDeepStrictEqual(countProfile(fn.ranges), countProfile(twin.ranges))) {
        functions.differentCounts++;
        different.push(fn);
      } else if (fn.isBlockCoverage !== twin.isBlockCoverage) functions.differentGranularity++;
      else if (isDeepStrictEqual(fn.ranges, twin.ranges)) functions.identical++;
      else functions.sameCountsDifferentRanges++;
    }
    functions.onlyInShadow += other.size - seen.size;
    if (different.length) {
      const [{ functionName, ranges }] = different;
      const { startOffset, endOffset } = ranges[0];
      divergent.push({
        script: relativeTo(sourceRoot, url),
        functions: different.length,
        first: { functionName, startOffset, endOffset },
      });
    }
  }
  return {
    scripts: {
      compared,
      onlyInReference: only(mine, theirs),
      onlyInShadow: only(theirs, mine),
      sourceMapsDifferent,
    },
    functions,
    divergent,
  };
}

/** Compares the two aggregates, their c8 summaries and their receipts. Pure. */
export function compareCoverageShadow({ reference, shadow, sourceRoot, limit = 50 }) {
  const totals = compareTotals(reference.summary, shadow.summary);
  const files = compareFiles(reference.summary, shadow.summary, sourceRoot, limit);
  const { scripts, functions, divergent } = compareOffsets(
    reference.aggregate,
    shadow.aggregate,
    sourceRoot
  );
  const provenance = {
    sameCandidate: reference.receipt.candidateSha === shadow.receipt.candidateSha,
    sameRun:
      reference.receipt.runId === shadow.receipt.runId &&
      reference.receipt.runAttempt === shadow.receipt.runAttempt,
    // Every partial names the sealed raw artifact it was folded from.
    sameInputs:
      Array.isArray(reference.receipt.manifestHashes) &&
      reference.receipt.manifestHashes.length > 0 &&
      isDeepStrictEqual(reference.receipt.manifestHashes, shadow.receipt.packManifestHashes),
    referenceAggregateSha256: reference.receipt.aggregateSha256,
    shadowAggregateSha256: shadow.receipt.aggregateSha256,
  };
  const reasons = [];
  if (!provenance.sameCandidate || !provenance.sameRun)
    reasons.push("the two aggregates are not of the same candidate and run");
  else if (!provenance.sameInputs)
    reasons.push("the partials were not merged from the artifacts the reference read");
  for (const name of ["statements", "lines", "functions"]) {
    const { reference: a, shadow: b, identical } = totals[name];
    if (!identical)
      reasons.push(
        name +
          " differ (" +
          a.covered +
          "/" +
          a.total +
          " against " +
          b.covered +
          "/" +
          b.total +
          ")"
      );
  }
  if (scripts.onlyInReference.length || scripts.onlyInShadow.length)
    reasons.push(
      plural(scripts.onlyInReference.length, "script") +
        " only in the reference, " +
        scripts.onlyInShadow.length +
        " only in the shadow"
    );
  if (functions.onlyInReference || functions.onlyInShadow)
    reasons.push(
      plural(functions.onlyInReference, "function") +
        " only in the reference, " +
        functions.onlyInShadow +
        " only in the shadow"
    );
  if (functions.differentCounts)
    reasons.push(
      "execution counts differ in " +
        plural(functions.differentCounts, "function") +
        " of " +
        plural(divergent.length, "script")
    );
  if (scripts.sourceMapsDifferent.length)
    reasons.push(
      "the source map of " + plural(scripts.sourceMapsDifferent.length, "script") + " differs"
    );
  const equivalent = reasons.length === 0;
  const branches = totals.branches;
  if (!branches.withinKnownOrderNoise)
    reasons.push(
      "branches differ by more than the known order noise (" +
        Math.max(Math.abs(branches.deltaCovered), Math.abs(branches.deltaTotal)) +
        " > " +
        branches.knownOrderNoise.counts +
        ")"
    );
  for (const key of ["onlyInReference", "onlyInShadow", "sourceMapsDifferent"])
    scripts[key] = scripts[key].slice(0, limit);
  return {
    schemaVersion: 1,
    policy: POLICY,
    acceptable: reasons.length === 0,
    equivalent,
    reasons,
    totals,
    files,
    offsets: { scripts, functions, divergent: divergent.slice(0, limit) },
    provenance,
  };
}

/** The comparison as the Markdown of a job summary. */
export function renderShadowComparison(report) {
  const { totals, files, offsets } = report;
  const side = ({ covered, total, pct }) => covered + "/" + total + " (" + pct + "%)";
  const lines = [
    "### Coverage shadow: per-shard merge against the reference",
    "",
    "Runs on pull requests only. No check reads this comparison: the report and the ratchet " +
      "above decide.",
    "",
    report.acceptable
      ? "**Acceptable**: the execution count is the same at every offset of every function, " +
        "statements, lines and functions are identical, and branches are within the known order noise."
      : "**Not acceptable**: " + report.reasons.join("; ") + ".",
    "",
    "| metric | reference | per shard | Δ covered / total | Δ points |",
    "| --- | --- | --- | --- | --- |",
    ...METRICS.map(
      (name) =>
        "| " +
        [
          name,
          side(totals[name].reference),
          side(totals[name].shadow),
          signed(totals[name].deltaCovered) + " / " + signed(totals[name].deltaTotal),
          signed(totals[name].deltaPoints),
        ].join(" | ") +
        " |"
    ),
    "",
    "Functions compared: " +
      offsets.functions.compared +
      " in " +
      plural(offsets.scripts.compared, "script") +
      ". " +
      offsets.functions.identical +
      " identical, " +
      plural(offsets.functions.sameCountsDifferentRanges, "function") +
      " with the same counts and another nesting, " +
      offsets.functions.differentGranularity +
      " with another granularity, " +
      offsets.functions.differentCounts +
      " with different counts.",
    "Known order noise of the branch count: " +
      totals.branches.knownOrderNoise.counts +
      " (" +
      totals.branches.knownOrderNoise.share * 100 +
      "% of the reference total).",
  ];
  if (offsets.divergent.length) {
    lines.push("", "Scripts with different execution counts:");
    for (const item of offsets.divergent)
      lines.push("- " + item.script + ": " + plural(item.functions, "function"));
  }
  if (files.listed.length) {
    lines.push("", "Files whose report counters differ (" + files.differing + "):");
    for (const { file, ...metrics } of files.listed)
      lines.push(
        "- " +
          file +
          ": " +
          Object.entries(metrics)
            .map(
              ([name, value]) =>
                name + " " + value.reference.join("/") + " → " + value.shadow.join("/")
            )
            .join(", ")
      );
  }
  return lines.join("\n") + "\n";
}

const command = (text) =>
  text.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");

async function main(argv) {
  if (argv.length < 7)
    throw new Error(
      "Usage: <reference aggregate> <shadow aggregate> <reference summary> <shadow summary> " +
        "<reference receipt> <shadow receipt> <output> [source root]"
    );
  const json = async (path) => JSON.parse(await readFile(path, "utf8"));
  const [referenceAggregate, shadowAggregate, referenceSummary, shadowSummary] = argv;
  const report = compareCoverageShadow({
    reference: {
      aggregate: await json(referenceAggregate),
      summary: await json(referenceSummary),
      receipt: await json(argv[4]),
    },
    shadow: {
      aggregate: await json(shadowAggregate),
      summary: await json(shadowSummary),
      receipt: await json(argv[5]),
    },
    sourceRoot: resolve(argv[7] || process.cwd()),
  });
  await writeFile(argv[6], JSON.stringify(report, null, 2) + "\n");
  if (process.env.GITHUB_STEP_SUMMARY)
    await appendFile(process.env.GITHUB_STEP_SUMMARY, renderShadowComparison(report));
  const branches = report.totals.branches;
  console.log(
    report.acceptable
      ? "::notice title=Coverage shadow::acceptable: same execution counts, branches " +
          signed(branches.deltaCovered) +
          " / " +
          signed(branches.deltaTotal)
      : "::warning title=Coverage shadow::not acceptable: " + command(report.reasons.join("; "))
  );
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  main(process.argv.slice(2)).catch((error) => {
    console.error("[coverage-shadow] " + error.message);
    process.exitCode = 1;
  });
}

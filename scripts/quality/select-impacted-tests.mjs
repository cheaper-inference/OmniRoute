import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { realpathSync } from "node:fs";
import { defaultTestImpactMapPath, readTestImpactMap } from "./build-test-impact-map.mjs";
import { loadTreeReaders, treeReaderTestsFor } from "./lib/treeReaderEdges.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const HUB_RE =
  /(setupPolyfill|tsconfig|package\.json|package-lock\.json|\.env|vitest\.config|stryker\.conf)/;
// A changed file counts as a "run-it" test ONLY if it is a node:test unit file the TIA
// step can actually run via `node --test` — i.e. it mirrors the `npm run test:unit` glob.
// This EXCLUDES vitest files (`.test.tsx`, `tests/unit/autoCombo/**`), e2e and integration
// tests, and `src/**/__tests__`/`open-sse/**/__tests__`, which can't run under node:test.
// Keep in sync with package.json test:unit* braces + serial + dashboard + *.test.mjs.
const UNIT_SUBDIRS =
  "api|auth|authz|build|chatcore|cli|cli-helper|combo|compression|correctness|cors|dashboard|db|db-adapters|docs|gamification|guardrails|lib|mcp|memory|runtime|security|services|settings|shared|translator|ui|usage|serial";
// .ts: top-level + UNIT_SUBDIRS (mirrors package.json brace globs).
// .mjs: package.json uses tests/unit/**/*.test.mjs (any depth under tests/unit).
const TEST_RE = new RegExp(
  `^tests/unit/([^/]+\\.test\\.(ts|mjs)$|(${UNIT_SUBDIRS})/.*\\.test\\.(ts|mjs)$|.*\\.test\\.mjs$)`
);

export function selectImpacted({
  changed,
  map,
  ciUnitShards = 0,
  onCiDeferral = undefined,
  treeReaders = [],
}) {
  const out = new Set();
  for (const f of changed) {
    if (HUB_RE.test(f)) return ["__RUN_ALL__"];
    // Declared tree readers are ADDITIVE, including for new files and non-source paths.
    treeReaderTestsFor(f, treeReaders).forEach((t) => out.add(t));
    if (TEST_RE.test(f)) {
      out.add(f);
      continue;
    }
    // #16068: path-literal edges (workflows/configs/docs read as files) are ADDITIVE — they
    // never escalate to __RUN_ALL__.
    map.artifacts?.[f]?.forEach((t) => out.add(t));
    // Impact map only indexes imports under src/ + open-sse/. electron/ and bin/
    // are not unit-mapped; treating them as unmapped used to force __RUN_ALL__ and
    // a full unit suite for pure CLI/desktop PRs. Package/smoke jobs cover those.
    const isSource = f.startsWith("src/") || f.startsWith("open-sse/");
    if (!isSource) continue;
    const hits = map.sources[f];
    if (!hits) return ["__RUN_ALL__"];
    hits.forEach((t) => out.add(t));
  }
  // Only a caller with a required full CI matrix opts in. An older map without the
  // test file count keeps the uncapped subset.
  if (
    Number.isSafeInteger(ciUnitShards) &&
    ciUnitShards > 0 &&
    Number.isSafeInteger(map.testFileCount) &&
    map.testFileCount > 0
  ) {
    const limit = Math.ceil(map.testFileCount / ciUnitShards);
    if (out.size > limit) {
      onCiDeferral?.(out.size, limit);
      return ["__RUN_ALL__"];
    }
  }
  return [...out].sort();
}

// `--stdin`: read the changed-file list from stdin (one path per line) instead of
// diffing git. Used by scripts/quality/test-scoped.sh so `--staged` selects from the
// index — the git-diff path here only knows about commits, never the working tree.
export function changedFilesFromStdin(text) {
  return String(text || "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function changedFiles() {
  if (process.argv.includes("--stdin")) return changedFilesFromStdin(fs.readFileSync(0, "utf8"));
  const baseRef = process.env.GITHUB_BASE_REF;
  const baseTarget = process.env.GITHUB_BASE_SHA || (baseRef ? `origin/${baseRef}` : "HEAD~1");
  const stdout = execFileSync(
    "git",
    ["diff", "--name-only", "--diff-filter=ACMR", `${baseTarget}...HEAD`],
    { cwd: ROOT, encoding: "utf8" }
  );
  return stdout
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  const treeReaders = loadTreeReaders(ROOT);
  const mapPath = defaultTestImpactMapPath(ROOT);
  let map;
  try {
    map = readTestImpactMap(mapPath);
  } catch {
    console.log("__RUN_ALL__");
    process.exit(0);
  }
  const shardArg = process.argv.slice(2).find((arg) => arg.startsWith("--ci-unit-shards="));
  const sel = selectImpacted({
    changed: changedFiles(),
    map,
    treeReaders,
    ciUnitShards: Number(shardArg?.slice("--ci-unit-shards=".length)),
    onCiDeferral: (selected, limit) =>
      console.error(
        `TIA selected ${selected} unit files (one CI shard averages ${limit}); deferring to the full CI matrix.`
      ),
  });
  process.stdout.write(sel.join("\n") + "\n");
}

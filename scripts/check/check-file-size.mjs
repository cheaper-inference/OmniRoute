#!/usr/bin/env node
// scripts/check/check-file-size.mjs
// File size ratchet (prevents god components). Modeled on
// check-t11-any-budget.mjs: one frozen baseline per file (file-size-baseline.json).
//  - frozen file: may only SHRINK (never grow);
//  - NEW file (not in the baseline): must not exceed the CAP.
// This makes another 12,760-line file impossible, and the frozen ones can only improve.
// --update ratchets the baseline down: it records shrinks and removes every entry that
// already fits the cap, even if it did NOT shrink in this run (loc === frozen[file]).
// Removal used to happen only in the shrink branch, so an entry equal to its
// own ceiling stayed in the baseline forever. See #8584.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

import { isMainModule } from "../lib/is-main-module.mjs";

const ROOT = process.cwd();
function getArg(name, fallback) {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}
const BASELINE_PATH = path.resolve(
  getArg("--baseline", path.join(ROOT, "config/quality/file-size-baseline.json"))
);
const UPDATE = process.argv.includes("--update");
const BASE_REF = getArg("--base-ref"); // SHA for PR base-relative mode (#8522)
const SCAN_DIRS = ["src", "open-sse", "electron", "bin"];
// Test files live under tests/ plus co-located *.test.ts(x) inside the source dirs.
const TEST_SCAN_DIRS = ["tests", ...SCAN_DIRS];
// Directories to skip when walking — build artifacts and installed packages.
const SKIP_DIRS = new Set(["node_modules", "dist-electron", ".next", ".build", "dist", "coverage"]);

/**
 * Evaluates current LOC against the frozen baseline.
 *
 * `redundant` (#8584): an entry that is no longer needed because the file is
 * exactly at its frozen value AND already fits the new-file cap. Baseline
 * removal used to happen only in the `improvements` branch (loc < frozen),
 * so an entry equal to its own ceiling never left the list, no matter how
 * far below the cap it was (3 real cases in v3.8.49).
 *
 * When `baseLocByFile` is provided (PR mode), violations are measured against
 * the GREATER of the frozen value and the base value, so an innocent PR
 * (head === base for the file) is not penalized for inherited drift (#8522).
 *
 * @param {Object} currentLocByFile — current LOC (head)
 * @param {Object} frozen — frozen baseline
 * @param {number} cap — ceiling for new files
 * @param {Object} [baseLocByFile] — LOC on the base branch (optional, PR mode)
 * @returns {{violations: string[], improvements: [string, number][], redundant: string[]}}
 */
export function evaluateFileSizes(currentLocByFile, frozen, cap, baseLocByFile) {
  const violations = [];
  const improvements = [];
  const redundant = [];
  for (const [file, loc] of Object.entries(currentLocByFile)) {
    if (file in frozen) {
      const threshold = baseLocByFile
        ? Math.max(frozen[file], baseLocByFile[file] ?? frozen[file])
        : frozen[file];
      if (loc > threshold)
        violations.push(`${file}: ${loc} > frozen ${frozen[file]} (must not grow)`);
      else if (loc < frozen[file]) improvements.push([file, loc]);
      else if (loc <= cap) redundant.push(file);
    } else if (loc > cap) {
      if (!baseLocByFile) {
        violations.push(`${file}: ${loc} > cap ${cap} (new file over the limit)`);
      } else {
        // PR mode: only a violation if it grew beyond what the base already had
        const baseLoc = baseLocByFile[file] ?? 0;
        const prThreshold = Math.max(cap, baseLoc);
        if (loc > prThreshold)
          violations.push(`${file}: ${loc} > cap ${cap} (new file over the limit)`);
      }
    }
  }
  return { violations, improvements, redundant };
}

function countLines(file) {
  return fs.readFileSync(file, "utf8").split("\n").length;
}

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) walk(p, acc);
    } else if (
      /\.(ts|tsx)$/.test(e.name) &&
      !/\.test\.tsx?$/.test(e.name) &&
      !/\.d\.ts$/.test(e.name)
    ) {
      acc.push(p);
    }
  }
  return acc;
}

function collectLoc() {
  const out = {};
  for (const d of SCAN_DIRS)
    for (const f of walk(path.join(ROOT, d)))
      out[path.relative(ROOT, f).replace(/\\/g, "/")] = countLines(f);
  return out;
}

// Walk for TEST files: collects *.test.ts / *.test.tsx (the inverse of walk(),
// which deliberately excludes them). Skips .d.ts and the same SKIP_DIRS.
function walkTests(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) walkTests(p, acc);
    } else if (/\.test\.tsx?$/.test(e.name) && !/\.d\.ts$/.test(e.name)) {
      acc.push(p);
    }
  }
  return acc;
}

function collectTestLoc() {
  const out = {};
  for (const d of TEST_SCAN_DIRS)
    for (const f of walkTests(path.join(ROOT, d)))
      out[path.relative(ROOT, f).replace(/\\/g, "/")] = countLines(f);
  return out;
}

/**
 * Computes LOC per file from a git ref (branch, SHA, tag).
 * Used by --base-ref mode to get the line counts on the PR base (#8522).
 * @param {string} ref — git ref (e.g. the base branch SHA)
 * @param {string[]} files — list of paths relative to ROOT
 * @returns {Object} map of file → line count
 */
function getBaseLoc(ref, files) {
  const out = {};
  for (const file of files) {
    try {
      const buf = execFileSync("git", ["show", `${ref}:${file}`], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
        timeout: 5000,
      });
      out[file] = buf.split("\n").length;
    } catch {
      // File does not exist on the base (new in the PR): treated as 0
    }
  }
  return out;
}

function main() {
  if (!fs.existsSync(BASELINE_PATH)) {
    console.error(`[file-size] FAIL — ${path.basename(BASELINE_PATH)} missing.`);
    process.exit(2);
  }
  const baseline = JSON.parse(fs.readFileSync(BASELINE_PATH, "utf8"));
  const cap = baseline.cap;
  const frozen = baseline.frozen || {};
  const current = collectLoc();

  // PR mode: compute LOC on the base branch for the relative comparison (#8522)
  const baseLoc = BASE_REF ? getBaseLoc(BASE_REF, Object.keys(current)) : undefined;
  if (BASE_REF) {
    const baseKeys = Object.keys(baseLoc).length;
    console.log(
      `[file-size] PR mode (--base-ref ${BASE_REF.slice(0, 12)}): ${baseKeys} base file(s) measured`
    );
  }

  const { violations, improvements, redundant } = evaluateFileSizes(current, frozen, cap, baseLoc);

  // Test-file gate (Layer 1 anti-reinflation): same shrink-only + new-≤cap semantics,
  // reusing evaluateFileSizes against the testFrozen baseline + testCap.
  const testCap = baseline.testCap;
  const testFrozen = baseline.testFrozen || {};
  const currentTests = collectTestLoc();
  // PR mode (#8522): base LOC comes from the test collector's files, so a test file that
  // already drifted on the base is judged against its base size, like a source file.
  const testBaseLoc =
    BASE_REF && typeof testCap === "number"
      ? getBaseLoc(BASE_REF, Object.keys(currentTests))
      : undefined;
  const {
    violations: testViolations,
    improvements: testImprovements,
    redundant: testRedundant,
  } = typeof testCap === "number"
    ? evaluateFileSizes(currentTests, testFrozen, testCap, testBaseLoc)
    : { violations: [], improvements: [], redundant: [] };

  if (UPDATE) {
    let changed = false;
    if (violations.length === 0 && (improvements.length || redundant.length)) {
      for (const [file, loc] of improvements) {
        if (loc <= cap)
          delete frozen[file]; // dropped to within the cap → leaves the baseline
        else frozen[file] = loc; // still large but shrank → lock in the new value
      }
      // #8584: entries that already fit the cap without shrinking in this run
      // (loc === frozen[file]) also leave. They used to be stuck forever.
      for (const file of redundant) delete frozen[file];
      baseline.frozen = Object.fromEntries(Object.entries(frozen).sort());
      changed = true;
      console.log(
        `[file-size] baseline ratcheted: ${improvements.length} file(s) shrank` +
          (redundant.length ? `, ${redundant.length} redundant entry(ies) removed` : "")
      );
    }
    if (
      typeof testCap === "number" &&
      testViolations.length === 0 &&
      (testImprovements.length || testRedundant.length)
    ) {
      for (const [file, loc] of testImprovements) {
        if (loc <= testCap)
          delete testFrozen[file]; // dropped to within testCap → leaves the baseline
        else testFrozen[file] = loc; // still large but shrank → lock in the new value
      }
      for (const file of testRedundant) delete testFrozen[file];
      baseline.testFrozen = Object.fromEntries(Object.entries(testFrozen).sort());
      changed = true;
      console.log(
        `[test-file-size] baseline ratcheted: ${testImprovements.length} test file(s) shrank` +
          (testRedundant.length ? `, ${testRedundant.length} redundant entry(ies) removed` : "")
      );
    }
    if (changed) fs.writeFileSync(BASELINE_PATH, JSON.stringify(baseline, null, 2) + "\n");
  }

  let failed = false;
  if (violations.length) {
    console.error(
      `[file-size] ${violations.length} violation(s):\n` +
        violations.map((v) => "  ✗ " + v).join("\n") +
        `\n  → modularize/extract (DRY) to shrink it, or (last resort) adjust file-size-baseline.json with justification.`
    );
    failed = true;
  } else {
    console.log(
      `[file-size] OK — ${Object.keys(frozen).length} frozen files, cap ${cap} for new ones (${Object.keys(current).length} files checked)`
    );
  }

  if (typeof testCap === "number") {
    if (testViolations.length) {
      console.error(
        `[test-file-size] ${testViolations.length} test file violation(s) (testCap ${testCap}):\n` +
          testViolations.map((v) => "  ✗ " + v).join("\n") +
          `\n  → split the test file (extract helpers/sub-suites) to shrink it, or (last resort) adjust testFrozen in file-size-baseline.json with justification.`
      );
      failed = true;
    } else {
      console.log(
        `[test-file-size] OK — ${Object.keys(testFrozen).length} frozen test files, testCap ${testCap} for new ones (${Object.keys(currentTests).length} test files checked)`
      );
    }
  }

  if (failed) process.exit(1);
}

if (isMainModule(import.meta.url)) main();

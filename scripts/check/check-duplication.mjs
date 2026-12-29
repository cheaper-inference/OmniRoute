#!/usr/bin/env node
// scripts/check/check-duplication.mjs
// Code duplication ratchet. Run jscpd@4 on src and open-sse. Version 4 is pinned
// because the v5 Rust rewrite has an incompatible CLI and JSON format.
// Compare the duplication percentage with the frozen baseline in duplication-baseline.json.
// Fail on regression. Use --update to lower the baseline when duplication drops.
// The goal is to catch copy-paste duplication (GitClear reported a 4–8x increase
// in 2026). In this codebase, 48 of 50 executors override execute() in full.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

import { isMainModule } from "../lib/is-main-module.mjs";

const ROOT = process.cwd();
const BASELINE_PATH = path.resolve(
  process.argv.includes("--baseline")
    ? process.argv[process.argv.indexOf("--baseline") + 1]
    : path.join(ROOT, "config/quality/duplication-baseline.json")
);
const UPDATE = process.argv.includes("--update");
const EPS = 0.05; // Allow for floating-point rounding even though jscpd is deterministic.
// Use local binary (pinned in package.json devDependencies — no registry download at CI time)
const JSCPD_BIN = path.join(ROOT, "node_modules", ".bin", "jscpd");
const JSCPD_FIXED_ARGS = [
  "src",
  "open-sse",
  "--reporters",
  "json",
  "--silent",
  "--min-tokens",
  "50",
  "--ignore",
  "**/*.test.ts,**/*.test.tsx,**/__tests__/**",
];

/** Compare the current duplication percentage with the baseline. */
export function evaluateDuplication(current, baseline, eps = EPS) {
  return {
    regressed: current > baseline + eps,
    improved: current < baseline - eps,
  };
}

function measureDuplicationPct() {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "jscpd-"));
  execFileSync(JSCPD_BIN, [...JSCPD_FIXED_ARGS, "--output", out], { stdio: "ignore" });
  const report = JSON.parse(fs.readFileSync(path.join(out, "jscpd-report.json"), "utf8"));
  return report.statistics.total.percentage;
}

function main() {
  if (!fs.existsSync(BASELINE_PATH)) {
    console.error(`[duplication] FAIL — ${path.basename(BASELINE_PATH)} ausente.`);
    process.exit(2);
  }
  const baseline = JSON.parse(fs.readFileSync(BASELINE_PATH, "utf8"));
  const current = measureDuplicationPct();
  const { regressed, improved } = evaluateDuplication(current, baseline.percentage, EPS);

  if (UPDATE && improved) {
    baseline.percentage = current;
    fs.writeFileSync(BASELINE_PATH, JSON.stringify(baseline, null, 2) + "\n");
    console.log(`[duplication] baseline ratcheado: ${current}% (era ${baseline.percentage}%)`);
  }
  if (regressed) {
    console.error(
      `[duplication] REGRESSÃO — ${current}% > baseline ${baseline.percentage}% (+${EPS} tolerância)\n` +
        `  → extraia o trecho duplicado (helper compartilhado) ou ajuste duplication-baseline.json com justificativa.`
    );
    process.exit(1);
  }
  console.log(`[duplication] OK — ${current}% (baseline ${baseline.percentage}%)`);
}

if (isMainModule(import.meta.url)) main();

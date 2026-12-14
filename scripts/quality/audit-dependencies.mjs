#!/usr/bin/env node
import { existsSync, readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";

import {
  applyExceptionsToNpmAudit,
  loadDependencyExceptions,
  npmLatestDependencyRange,
  resolveApplicableExceptions,
} from "../lib/dependency-audit-exceptions.mjs";

export const AUDIT_SCOPES = [
  ".",
  "electron",
  "@omniroute/opencode-plugin",
  "@omniroute/opencode-plugin-v2",
  "@omniroute/opencode-provider",
];
const SEVERITIES = ["info", "low", "moderate", "high", "critical"];

/**
 * Reads one npm audit run. `applicable` exceptions (see scripts/lib/dependency-audit-exceptions.mjs)
 * remove the records they fully cover before the high/critical verdict; the raw counts are kept.
 */
export function evaluateAuditResult(result, { applicable = [] } = {}) {
  let report;
  try {
    report = JSON.parse(result.stdout);
  } catch {
    return { state: "INCOMPLETE", reason: "invalid-json" };
  }
  const counts = report?.metadata?.vulnerabilities;
  if (
    result.error ||
    result.signal ||
    ![0, 1].includes(result.status) ||
    report?.error ||
    report?.auditReportVersion !== 2 ||
    !counts ||
    [...SEVERITIES, "total"].some((key) => !Number.isSafeInteger(counts[key]) || counts[key] < 0) ||
    SEVERITIES.reduce((sum, key) => sum + counts[key], 0) !== counts.total ||
    (result.status === 0) !== (counts.critical === 0 && counts.high === 0)
  ) {
    return { state: "INCOMPLETE", reason: "invalid-or-failed-audit" };
  }
  if (!applicable.length)
    return { state: counts.critical || counts.high ? "FAIL" : "PASS", counts, report };
  const { counts: effectiveCounts, excepted } = applyExceptionsToNpmAudit(report, applicable);
  return {
    state: effectiveCounts.critical || effectiveCounts.high ? "FAIL" : "PASS",
    counts,
    effectiveCounts,
    excepted,
    report,
  };
}

function readLockPackages(lock) {
  try {
    return JSON.parse(readFileSync(lock, "utf8"))?.packages ?? {};
  } catch {
    return {};
  }
}

export function auditDependencies({
  root = process.cwd(),
  run = spawnSync,
  scopes = AUDIT_SCOPES,
  outputDir,
  exceptions = [],
  exceptionErrors = [],
  exceptionOptions = {},
} = {}) {
  const results = scopes.map((scope) => {
    const cwd = resolve(root, scope);
    const lock = join(cwd, "package-lock.json");
    if (!existsSync(lock)) return { scope, state: "INCOMPLETE", reason: "lockfile-absent" };
    const startedAt = new Date().toISOString();
    let lockSha256;
    let result;
    try {
      lockSha256 = createHash("sha256").update(readFileSync(lock)).digest("hex");
      result = run(
        process.platform === "win32" ? "npm.cmd" : "npm",
        ["audit", "--json", "--audit-level=high"],
        {
          cwd,
          encoding: "utf8",
          timeout: 120000,
          maxBuffer: 32 * 1024 * 1024,
        }
      );
    } catch (error) {
      return {
        scope,
        ...(lockSha256 ? { lockSha256 } : {}),
        startedAt,
        finishedAt: new Date().toISOString(),
        state: "INCOMPLETE",
        reason: "audit-invocation-failed",
        errorCode: typeof error?.code === "string" ? error.code : "UNKNOWN",
      };
    }
    const { applicable, notes } = resolveApplicableExceptions(
      exceptions,
      readLockPackages(lock),
      exceptionOptions
    );
    const evaluated = evaluateAuditResult(result, { applicable });
    let reportPath;
    if (outputDir && evaluated.report) {
      mkdirSync(outputDir, { recursive: true });
      reportPath = join(
        outputDir,
        `${scope === "." ? "root" : scope.replaceAll(/[^a-z0-9-]/gi, "-")}.json`
      );
      writeFileSync(reportPath, JSON.stringify(evaluated.report, null, 2) + "\n");
    }
    const { report, ...summary } = evaluated;
    return {
      scope,
      lockSha256,
      startedAt,
      finishedAt: new Date().toISOString(),
      exitCode: result.status,
      ...summary,
      ...(notes.length ? { exceptions: notes } : {}),
      ...(reportPath ? { reportPath } : {}),
    };
  });
  const complete =
    exceptionErrors.length === 0 && results.every((result) => result.state !== "INCOMPLETE");
  return {
    schemaVersion: 1,
    policy: { blockingSeverity: "high", high: "blocking" },
    ...(exceptionErrors.length ? { exceptionErrors } : {}),
    complete,
    ok: complete && results.every((result) => result.state === "PASS"),
    results,
  };
}

/** True when `path` is the package.json or package-lock.json of one of the audited roots. */
export function isDependencyManifest(path, scopes = AUDIT_SCOPES) {
  return scopes.some((scope) => {
    const prefix = scope === "." ? "" : `${scope}/`;
    return path === `${prefix}package.json` || path === `${prefix}package-lock.json`;
  });
}

/**
 * Whether high/critical findings block this run (owner decision, 2026-12-01). A pull request
 * that does not touch a dependency manifest only gets a warning: advisories published against
 * the existing tree are the release branch's to fix (the nightly Release-Green still blocks
 * and opens base-red). Any other event, and a pull request whose changed files cannot be
 * listed, stays blocking.
 */
export function resolveAuditBlocking({ env = process.env, changedFiles, scopes = AUDIT_SCOPES }) {
  if (env.GITHUB_EVENT_NAME !== "pull_request")
    return { blocking: true, reason: "not-a-pull-request" };
  if (!Array.isArray(changedFiles)) return { blocking: true, reason: "changed-files-unknown" };
  const manifests = changedFiles.filter((path) => isDependencyManifest(path, scopes));
  return manifests.length > 0
    ? { blocking: true, reason: "dependency-manifest-changed", manifests }
    : { blocking: false, reason: "no-dependency-manifest-change" };
}

const DEPENDENCY_SECTIONS = [
  "dependencies",
  "devDependencies",
  "peerDependencies",
  "optionalDependencies",
  "overrides",
  "resolutions",
  "engines",
  "packageManager",
];

/** The dependency-bearing part of a package.json: the only part the policy looks at. */
export function dependencySectionsOf(pkgJson) {
  return Object.fromEntries(DEPENDENCY_SECTIONS.map((key) => [key, pkgJson?.[key] ?? null]));
}

/**
 * A package.json edit that only touches `scripts`, `files`, or other non-dependency fields is
 * not a dependency-manifest change: the advisories are the same tree the base already had.
 */
function packageJsonDependenciesChanged(path, base, run, root) {
  const before = run("git", ["show", `origin/${base}:${path}`], { cwd: root, encoding: "utf8" });
  if (before.error || before.status !== 0 || typeof before.stdout !== "string") return true;
  try {
    const current = JSON.parse(readFileSync(join(root, path), "utf8"));
    return (
      JSON.stringify(dependencySectionsOf(JSON.parse(before.stdout))) !==
      JSON.stringify(dependencySectionsOf(current))
    );
  } catch {
    return true;
  }
}

/** Files the pull request changes against its base, or null when git cannot tell. */
export function listPullRequestChangedFiles({
  env = process.env,
  run = spawnSync,
  root = process.cwd(),
} = {}) {
  const base = env.GITHUB_BASE_REF;
  if (!base || !/^[\w./-]+$/.test(base)) return null;
  const result = run("git", ["diff", "--name-only", `origin/${base}...HEAD`], {
    cwd: root,
    encoding: "utf8",
  });
  if (result.error || result.status !== 0 || typeof result.stdout !== "string") return null;
  const files = result.stdout.split("\n").filter(Boolean);
  return files.filter(
    (path) =>
      !path.endsWith("package.json") || packageJsonDependenciesChanged(path, base, run, root)
  );
}

/** Process exit code: 2 incomplete, 1 blocking findings, 0 otherwise (warnings included). */
export function auditExitCode(report, { blocking }) {
  if (!report.complete) return 2;
  if (report.ok) return 0;
  return blocking ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const outputDir = resolve("_artifacts/dependency-audit");
  const decision = resolveAuditBlocking({
    changedFiles:
      process.env.GITHUB_EVENT_NAME === "pull_request" ? listPullRequestChangedFiles() : undefined,
  });
  const { exceptions, errors: exceptionErrors } = loadDependencyExceptions();
  const latest = new Map();
  const report = auditDependencies({
    outputDir,
    exceptions,
    exceptionErrors,
    exceptionOptions: {
      now: new Date(),
      latestDependencyRange: (pkg, dependency) => {
        const key = `${pkg}>${dependency}`;
        if (!latest.has(key)) latest.set(key, npmLatestDependencyRange(pkg, dependency));
        return latest.get(key);
      },
    },
  });
  report.policy = { ...report.policy, blocking: decision.blocking, reason: decision.reason };
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "summary.json"), JSON.stringify(report, null, 2) + "\n");
  const level = decision.blocking ? "error" : "warning";
  const mode = decision.blocking ? "blocking" : `warning only: ${decision.reason}`;
  for (const error of report.exceptionErrors ?? [])
    console.log(`::error::config/quality/dependency-audit-exceptions.json: ${error}`);
  for (const result of report.results) {
    const counts = result.effectiveCounts ?? result.counts;
    console.log(
      `[audit:deps] ${result.scope}: ${result.state} ${counts ? JSON.stringify(counts) : result.reason}`
    );
    for (const note of result.exceptions ?? []) {
      if (note.state === "applied")
        console.log(
          `[audit:deps] ${result.scope}: exception ${note.id} applied (${result.excepted?.length ?? 0} records: ${(result.excepted ?? []).join(", ")}); tracked in ${note.issue}`
        );
      else
        console.log(
          `::${level}::${result.scope}: exception ${note.id} not applied (${note.state}: ${note.reason}); see ${note.issue}`
        );
    }
    if (counts?.critical || counts?.high)
      console.log(
        `::${level}::${result.scope}: ${counts.critical} critical, ${counts.high} high-severity advisory records (policy: ${mode})`
      );
  }
  console.log(`dependencyAudit=${report.complete ? (report.ok ? "PASS" : "FAIL") : "INCOMPLETE"}`);
  process.exitCode = auditExitCode(report, decision);
}

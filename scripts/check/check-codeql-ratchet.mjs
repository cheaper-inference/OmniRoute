#!/usr/bin/env node
// scripts/check/check-codeql-ratchet.mjs
// CodeQL alert ratchet (Task 7.3 — Phase 7).
//
// Uses the GitHub API through the `gh` CLI to fetch open, non-dismissed
// code-scanning alerts (follows Hard Rule #14: dismissed alerts don't count).
//
// Output (stdout):
//   codeqlAlerts=N        — count of open, non-dismissed CodeQL alerts
//   codeqlAlerts=SKIP reason=binary-absent   — `gh` is not in the PATH
//   codeqlAlerts=SKIP reason=no-auth         — `gh` is present but not authenticated
//   codeqlAlerts=SKIP reason=api-error:<code>  — GitHub API error
//
// BLOCKING RATCHET (default): reads metrics.codeqlAlerts.value from
// config/quality/quality-baseline.json and EXITS 1 IF — AND ONLY IF — the MEASURED
// count is HIGHER than the baseline (a real regression, more open CodeQL alerts).
// Any MEASUREMENT failure (gh missing / no auth / no repo / API error) is a
// graceful SKIP that EXITS 0 — it never blocks the build over missing infrastructure.
// Direction: down (the count may only DROP). Supports --update to ratchet.
//
// Usage:
//   node scripts/check/check-codeql-ratchet.mjs
//   node scripts/check/check-codeql-ratchet.mjs --json    # prints the alert array
//   node scripts/check/check-codeql-ratchet.mjs --quiet   # suppresses diagnostic logs
//   node scripts/check/check-codeql-ratchet.mjs --update  # ratchets the baseline (drop)
//   node scripts/check/check-codeql-ratchet.mjs --advisory  # never fails (collector mode)
//   node scripts/check/check-codeql-ratchet.mjs --scope pr --pr N --head SHA --base REF
//
// Scope (--scope or CODEQL_RATCHET_SCOPE; default "release" = the behavior above, unchanged):
//   release — counts the open alerts of the default branch against the ceiling. Used on pushes
//             to main, on omni-queue candidates (where the CI step is continue-on-error), in
//             local runs and in Release-Green (a DRIFT item there unless --codeql-hard). Nothing
//             else blocks on the release count before main: see the ::warning below.
//   pr      — judges only what the pull request INTRODUCES: the open CodeQL alerts of the PR's
//             own analysis (refs/pull/N/head, at the head commit) whose alert number is not open
//             on the base branch (GitHub's fingerprint already gives the same number to the same
//             finding on every ref). It fails when the PR introduces at least one alert AND the
//             base count plus the introduced ones passes the ceiling, so a release already over
//             the ceiling no longer reds every PR, and the PR that fixes an alert can land.
//   auto    — "pr" on a pull_request event (PR number, head and base read from
//             GITHUB_EVENT_PATH), "release" on every other event.
// When the PR scope cannot be measured (no CodeQL analysis of the head commit after waiting
// --wait / CODEQL_RATCHET_WAIT_SECONDS, or an API error that a retry did not clear), the gate
// says so and falls back to the release scope: a PR-scope pass always comes from a measured,
// clean PR; it is never a free pass. When the base is already over the ceiling, the PR scope
// prints a ::warning annotation (the PR itself is not failed for it).

import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import { isMainModule } from "../lib/is-main-module.mjs";

const QUIET = process.argv.includes("--quiet");
const PRINT_JSON = process.argv.includes("--json");
const UPDATE = process.argv.includes("--update");
// --advisory: never fails on the count (legacy collector mode). Without this flag the
// gate is BLOCKING: it exits 1 on a real regression (measured > baseline).
const ADVISORY = process.argv.includes("--advisory");

const ROOT = process.cwd();
const BASELINE_PATH = path.resolve(
  process.argv.includes("--baseline")
    ? process.argv[process.argv.indexOf("--baseline") + 1]
    : path.join(ROOT, "config/quality/quality-baseline.json")
);

// ---------------------------------------------------------------------------
// Pure parsing function (exported for tests)
// ---------------------------------------------------------------------------

/**
 * Counts open, non-dismissed CodeQL alerts from the GitHub API JSON.
 *
 * The GitHub API /code-scanning/alerts returns an array of:
 * {
 *   number: number,
 *   state: "open" | "dismissed" | "fixed",
 *   dismissed_reason: string | null,
 *   dismissed_at: string | null,
 *   tool: { name: string, ... },
 *   rule: { id: string, severity: string, security_severity_level?: string, ... },
 *   ...
 * }
 *
 * Hard Rule #14: alerts with `state="dismissed"` do NOT count, whatever the reason.
 * We filter by state="open" AND tool.name containing "CodeQL" (case-insensitive).
 * Alerts from other tools (e.g. Semgrep) are ignored.
 *
 * @param {Array|null} alerts - Alert array from the GitHub API
 * @returns {{ alertCount: number, bySeverity: Record<string, number>, byRule: Record<string, number> }}
 */
export function parseCodeQLAlerts(alerts) {
  if (!Array.isArray(alerts)) {
    return { alertCount: 0, bySeverity: {}, byRule: {} };
  }

  let alertCount = 0;
  const bySeverity = {};
  const byRule = {};

  for (const alert of alerts) {
    // Ignore non-CodeQL alerts (other code scanning tools)
    const toolName = alert?.tool?.name ?? "";
    if (!toolName.toLowerCase().includes("codeql")) continue;

    // Hard Rule #14: dismissed alerts don't count
    if (alert.state === "dismissed") continue;

    // Open alerts only
    if (alert.state !== "open") continue;

    alertCount++;

    // Collect by severity (the rule's security_severity_level or severity)
    const severity = (
      alert?.rule?.security_severity_level ??
      alert?.rule?.severity ??
      "unknown"
    ).toLowerCase();
    bySeverity[severity] = (bySeverity[severity] ?? 0) + 1;

    // Collect by rule ID
    const ruleId = alert?.rule?.id ?? "unknown";
    byRule[ruleId] = (byRule[ruleId] ?? 0) + 1;
  }

  return { alertCount, bySeverity, byRule };
}

/**
 * Evaluates the MEASURED CodeQL alert count against the baseline.
 * Direction: down (the count may only DROP — more alerts = regression).
 *
 * Exported for unit testing — mirrors evaluateDeadCode in check-dead-code.mjs.
 *
 * @param {number} current  - Alert count measured now.
 * @param {number} baseline - Count frozen in quality-baseline.json.
 * @returns {{ regressed: boolean, improved: boolean }}
 */
export function evaluateCodeqlRatchet(current, baseline) {
  return {
    regressed: current > baseline,
    improved: current < baseline,
  };
}

// ---------------------------------------------------------------------------
// Repository detection
// ---------------------------------------------------------------------------

/**
 * Detects the current repository's owner/repo using `gh repo view`.
 * Returns null if `gh` is unavailable or not authenticated.
 *
 * @param {string} ghBin - Path to the gh binary
 * @returns {string|null} "owner/repo" or null
 */
export function detectRepo(ghBin) {
  try {
    const stdout = execFileSync(
      ghBin,
      ["repo", "view", "--json", "nameWithOwner", "-q", ".nameWithOwner"],
      {
        encoding: "utf8",
        timeout: 15_000,
      }
    );
    return stdout.trim() || null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Binary detection
// ---------------------------------------------------------------------------

/**
 * Detects whether the `gh` binary is available in the PATH.
 * Uses `which` (Unix) without shell interpolation — Hard Rule #13.
 *
 * @returns {string|null} Path from `which`, the bare name "gh" from the fallback, or null if missing.
 */
export function findGhCli() {
  try {
    const result = spawnSync("which", ["gh"], {
      encoding: "utf8",
      timeout: 5_000,
    });
    if (result.status === 0) {
      return result.stdout.trim();
    }
  } catch {
    // which is not available
  }

  // Fallback: try to run it directly to check for ENOENT
  try {
    const result = spawnSync("gh", ["--version"], {
      encoding: "utf8",
      timeout: 5_000,
    });
    if (result.error?.code === "ENOENT") return null;
    if (result.status !== null) return "gh"; // found in PATH
  } catch {
    // noop
  }

  return null;
}

// ---------------------------------------------------------------------------
// API caller
// ---------------------------------------------------------------------------

/**
 * Builds the `gh api` caller: endpoint → parsed JSON, or {error, message} on a failure (the
 * same error classification the gate always used).
 *
 * @param {string} ghBin - Path to the gh binary
 * @returns {(endpoint: string) => unknown}
 */
export function makeGhApi(ghBin) {
  return (endpoint) => {
    let stdout;
    try {
      stdout = execFileSync(ghBin, ["api", endpoint], {
        encoding: "utf8",
        timeout: 30_000,
        maxBuffer: 16 * 1024 * 1024,
      });
    } catch (err) {
      const errMsg = String(err.stderr ?? err.message ?? "");

      // Not authenticated
      if (
        errMsg.includes("authentication") ||
        errMsg.includes("401") ||
        errMsg.includes("not logged")
      ) {
        return { error: "no-auth", message: errMsg };
      }

      // Rate limit or another HTTP error
      const codeMatch = /HTTP (\d{3})/.exec(errMsg);
      const code = codeMatch ? codeMatch[1] : "unknown";
      return { error: `api-error:${code}`, message: errMsg };
    }

    try {
      return JSON.parse(stdout);
    } catch (parseErr) {
      // A malformed (but HTTP-200) API response is a MEASUREMENT failure, not a
      // regression. A blocking gate must never red on it — return the same
      // {error,message} shape the caller already maps to a graceful SKIP (exit 0).
      return { error: "parse-error", message: String(parseErr.message ?? parseErr) };
    }
  };
}

/** True for the {error, message} shape the API caller returns on a failure. */
function isApiError(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value) && "error" in value;
}

/**
 * Fetches open CodeQL alerts through `gh api`.
 * Paginates automatically (GitHub returns at most 100 per page).
 *
 * @param {(endpoint: string) => unknown} api - API caller (makeGhApi)
 * @param {string} repo  - "owner/repo"
 * @param {string} [ref] - Git ref to read the alerts of (default: the default branch)
 * @returns {Array|{error: string, message: string}} Alert array, or the API error
 */
export function fetchCodeQLAlerts(api, repo, ref) {
  const allAlerts = [];
  let page = 1;
  const perPage = 100;
  const refQuery = ref ? `&ref=${encodeURIComponent(ref)}` : "";

  while (true) {
    const endpoint = `/repos/${repo}/code-scanning/alerts?state=open&tool_name=CodeQL${refQuery}&per_page=${perPage}&page=${page}`;

    if (!QUIET) {
      process.stderr.write(`[codeql-ratchet] Fetching alerts: page ${page} ...\n`);
    }

    const page_alerts = api(endpoint);
    if (isApiError(page_alerts)) return page_alerts;

    // The API returns null when there are no more pages (or an empty array)
    if (!Array.isArray(page_alerts) || page_alerts.length === 0) break;

    allAlerts.push(...page_alerts);

    // Fewer than perPage means this was the last page
    if (page_alerts.length < perPage) break;

    page++;
  }

  return allAlerts;
}

// ---------------------------------------------------------------------------
// Baseline
// ---------------------------------------------------------------------------

/**
 * Reads metrics.codeqlAlerts.value from quality-baseline.json.
 * Returns null if the file or the metric is missing (pure collector mode:
 * without a baseline there is no ratchet, the count is only printed).
 *
 * @returns {number|null}
 */
function readBaselineCodeqlValue() {
  if (!fs.existsSync(BASELINE_PATH)) return null;
  let baselineJson;
  try {
    baselineJson = JSON.parse(fs.readFileSync(BASELINE_PATH, "utf8"));
  } catch {
    return null;
  }
  const metric = baselineJson?.metrics?.codeqlAlerts;
  if (!metric || typeof metric.value !== "number") return null;
  return metric.value;
}

/**
 * Applies the ratchet (direction:down) to the measured count vs the baseline.
 * Sets process.exitCode = 1 on a real regression (measured > baseline) unless
 * --advisory is set. Ratchets the baseline with --update when the count drops.
 *
 * Exported for unit testing (drives the effect on process.exitCode).
 *
 * @param {number} alertCount - MEASURED count (successful measurement).
 */
export function applyRatchet(alertCount) {
  const baselineValue = readBaselineCodeqlValue();

  // No baseline → pure collector mode (prints the count, does not fail).
  if (baselineValue === null) {
    if (!QUIET) {
      process.stderr.write(
        "[codeql-ratchet] baseline missing (metrics.codeqlAlerts) — collector mode, no ratchet.\n"
      );
    }
    process.exitCode = 0;
    return;
  }

  const { regressed, improved } = evaluateCodeqlRatchet(alertCount, baselineValue);

  if (UPDATE && improved) {
    const baselineJson = JSON.parse(fs.readFileSync(BASELINE_PATH, "utf8"));
    baselineJson.metrics.codeqlAlerts.value = alertCount;
    fs.writeFileSync(BASELINE_PATH, JSON.stringify(baselineJson, null, 2) + "\n");
    console.log(`[codeql-ratchet] baseline ratcheted: ${alertCount} (was ${baselineValue})`);
  }

  if (regressed && !ADVISORY) {
    process.stderr.write(
      `[codeql-ratchet] REGRESSION — ${alertCount} open CodeQL alerts > baseline ${baselineValue}\n` +
        "  → Fix the new alerts in Security → Code scanning, or run\n" +
        "    'node scripts/check/check-codeql-ratchet.mjs --update' if the count legitimately dropped.\n"
    );
    process.exitCode = 1;
    return;
  }

  if (!QUIET) {
    const verdict = regressed ? "ADVISORY — regression ignored (--advisory)" : "OK — no regression";
    process.stderr.write(
      `[codeql-ratchet] ${verdict} — ${alertCount} alerts (baseline ${baselineValue})\n`
    );
  }
  process.exitCode = 0;
}

// ---------------------------------------------------------------------------
// PR scope: judge what the pull request introduces
// ---------------------------------------------------------------------------

const SCOPES = new Set(["release", "pr", "auto"]);
const PR_EVENTS = new Set(["pull_request", "pull_request_target"]);
const DEFAULT_POLL_MS = 60_000;
const RETRY_MS = 5_000;

/** A 5xx from GitHub: worth one retry before the PR scope gives up. */
function isTransient(value) {
  return isApiError(value) && /^api-error:5\d\d$/.test(value.error);
}

/** Calls once more after RETRY_MS when the first answer is a 5xx. */
async function retryTransient(call, sleep) {
  const first = call();
  if (!isTransient(first)) return first;
  await sleep(RETRY_MS);
  return call();
}

/**
 * The PR-scope wait budget in ms: --wait wins over CODEQL_RATCHET_WAIT_SECONDS (as --scope wins
 * over CODEQL_RATCHET_SCOPE); anything that is not a positive number of seconds is 0.
 *
 * @param {string|undefined} flag - Value of --wait (seconds)
 * @param {Record<string, string|undefined>} env
 * @returns {number}
 */
export function resolveWaitMs(flag, env) {
  const seconds = Number(flag ?? env.CODEQL_RATCHET_WAIT_SECONDS ?? 0);
  return Number.isFinite(seconds) && seconds > 0 ? seconds * 1000 : 0;
}

/**
 * The ::warning annotation for a base already over the ceiling, or null. The PR scope does not
 * fail the PR for the base's count; this keeps that count visible on every PR check.
 *
 * @param {number} baseOpen
 * @param {number|null} ceiling
 * @param {string} baseRef
 * @returns {string|null}
 */
export function ceilingWarning(baseOpen, ceiling, baseRef) {
  if (ceiling === null || baseOpen <= ceiling) return null;
  return (
    `::warning title=CodeQL ceiling::release over the CodeQL ceiling: ${baseOpen} > ${ceiling} ` +
    `on ${baseRef}. Pull requests are judged on the alerts they introduce, so this count blocks ` +
    "no merge into the release; fix or triage the open alerts (Hard Rule #14)."
  );
}

/**
 * The scope the gate runs in: the --scope flag, else CODEQL_RATCHET_SCOPE, else "release" (the
 * historical behavior). "auto" is "pr" on a pull_request event and "release" on any other.
 *
 * @param {string|undefined} flag - Value of --scope
 * @param {Record<string, string|undefined>} env
 * @returns {"release"|"pr"}
 */
export function resolveScope(flag, env) {
  const raw = String(flag ?? env.CODEQL_RATCHET_SCOPE ?? "release")
    .trim()
    .toLowerCase();
  const scope = SCOPES.has(raw) ? raw : "release";
  if (scope !== "auto") return scope;
  return PR_EVENTS.has(env.GITHUB_EVENT_NAME ?? "") ? "pr" : "release";
}

/**
 * The pull request under test: explicit flags first, then the GitHub event payload.
 *
 * @param {{pr?: string, head?: string, base?: string}} flags
 * @param {Record<string, string|undefined>} env
 * @param {(path: string) => string} readFile
 * @returns {{number: number, headSha: string, baseRef: string, defaultBranch?: string}|null}
 */
export function readPrContext(flags, env, readFile) {
  let event = null;
  if (env.GITHUB_EVENT_PATH) {
    try {
      event = JSON.parse(readFile(env.GITHUB_EVENT_PATH));
    } catch {
      event = null;
    }
  }
  const pr = event?.pull_request;
  const number = Number(flags.pr ?? pr?.number);
  const headSha = String(flags.head ?? pr?.head?.sha ?? "");
  const baseRef = String(flags.base ?? pr?.base?.ref ?? env.GITHUB_BASE_REF ?? "").replace(
    /^refs\/heads\//,
    ""
  );
  if (!Number.isInteger(number) || number <= 0 || !/^[0-9a-f]{40}$/i.test(headSha) || !baseRef) {
    return null;
  }
  const defaultBranch = event?.repository?.default_branch;
  return { number, headSha, baseRef, ...(defaultBranch && { defaultBranch }) };
}

/** Open CodeQL alerts of a list, as parseCodeQLAlerts counts them (Hard Rule #14). */
function openCodeqlAlerts(alerts) {
  if (!Array.isArray(alerts)) return [];
  return alerts.filter(
    (alert) =>
      alert?.state === "open" &&
      String(alert?.tool?.name ?? "")
        .toLowerCase()
        .includes("codeql")
  );
}

/**
 * The alerts a pull request introduces: open CodeQL alerts of the PR's analysis whose alert
 * number is not open on the base. GitHub gives one alert number to one finding across refs (its
 * fingerprint), so a pre-existing alert the PR's analysis reports again keeps the base's number.
 * An alert the base fixed meanwhile but the PR still reports counts as introduced (the merge
 * would bring it back as far as the analysis can tell).
 *
 * @param {Array} prAlerts   - Alerts of refs/pull/N/head
 * @param {Array} baseAlerts - Open alerts of the base branch
 * @returns {Array} The introduced alerts, ordered by alert number
 */
export function introducedAlerts(prAlerts, baseAlerts) {
  const onBase = new Set(openCodeqlAlerts(baseAlerts).map((alert) => alert.number));
  return openCodeqlAlerts(prAlerts)
    .filter((alert) => !onBase.has(alert.number))
    .sort((a, b) => Number(a.number) - Number(b.number));
}

/**
 * PR-scope verdict. The base count stays the release's business (its own ratchet, on push and
 * nightly); here it only tells whether what the PR adds fits the ceiling.
 *
 * @param {{introduced: number, baseOpen: number, ceiling: number|null}} input
 * @returns {{regressed: boolean, projected: number}}
 */
export function evaluatePrScope({ introduced, baseOpen, ceiling }) {
  const projected = baseOpen + introduced;
  if (introduced <= 0) return { regressed: false, projected };
  if (ceiling === null) return { regressed: false, projected };
  return { regressed: projected > ceiling, projected };
}

/**
 * CodeQL categories the base is analyzed in that the head commit has no analysis for yet.
 *
 * @param {Array} baseAnalyses - Analyses of the base branch
 * @param {Array} prAnalyses   - Analyses of refs/pull/N/head
 * @param {string} headSha
 * @returns {string[]} Missing categories (empty = the head is fully analyzed)
 */
export function missingCategories(baseAnalyses, prAnalyses, headSha) {
  const codeql = (list) =>
    (Array.isArray(list) ? list : []).filter((a) =>
      String(a?.tool?.name ?? "")
        .toLowerCase()
        .includes("codeql")
    );
  const required = new Set(codeql(baseAnalyses).map((a) => a.category ?? ""));
  const done = new Set(
    codeql(prAnalyses)
      .filter((a) => String(a.commit_sha ?? "").toLowerCase() === headSha.toLowerCase())
      .map((a) => a.category ?? "")
  );
  return [...required].filter((category) => !done.has(category)).sort((a, b) => a.localeCompare(b));
}

/** A 404 from the analyses/alerts endpoints means "nothing analyzed on that ref yet". */
function emptyOn404(value) {
  if (isApiError(value) && value.error === "api-error:404") return [];
  return value;
}

function analysesEndpoint(repo, ref) {
  return `/repos/${repo}/code-scanning/analyses?tool_name=CodeQL&ref=${encodeURIComponent(ref)}&per_page=100`;
}

/**
 * Measures what the pull request introduces. Waits (up to waitMs) for the CodeQL analysis of the
 * head commit in every category the base is analyzed in: the default-setup PR analysis lands
 * 10–15 min after the push, often after this step starts.
 *
 * @param {{
 *   api: (endpoint: string) => unknown,
 *   repo: string,
 *   pr: {number: number, headSha: string, baseRef: string, defaultBranch?: string},
 *   waitMs?: number,
 *   pollMs?: number,
 *   sleep?: (ms: number) => Promise<void>,
 *   now?: () => number,
 *   log?: (line: string) => void,
 * }} input
 * @returns {Promise<
 *   | {status: "measured", introduced: Array, baseOpen: number, prOpen: number}
 *   | {status: "unavailable", reason: string}
 * >}
 */
export async function measurePrScope({
  api,
  repo,
  pr,
  waitMs = 0,
  pollMs = DEFAULT_POLL_MS,
  sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  now = Date.now,
  log,
}) {
  const baseRef = `refs/heads/${pr.baseRef}`;
  const prRef = `refs/pull/${pr.number}/head`;

  const baseAnalyses = emptyOn404(
    await retryTransient(() => api(analysesEndpoint(repo, baseRef)), sleep)
  );
  if (isApiError(baseAnalyses)) {
    return { status: "unavailable", reason: `base analyses: ${baseAnalyses.error}` };
  }
  if (!Array.isArray(baseAnalyses) || baseAnalyses.length === 0) {
    return { status: "unavailable", reason: `no CodeQL analysis on ${baseRef}` };
  }

  // CodeQL analyzes pull requests into the default branch. The release PR into main never gets an
  // analysis of its head, so waiting for one only delays the fallback.
  const analyzed = !pr.defaultBranch || pr.baseRef === pr.defaultBranch;
  const deadline = now() + (analyzed ? Math.max(0, waitMs) : 0);
  let missing;
  while (true) {
    const prAnalyses = emptyOn404(
      await retryTransient(() => api(analysesEndpoint(repo, prRef)), sleep)
    );
    if (isApiError(prAnalyses)) {
      return { status: "unavailable", reason: `PR analyses: ${prAnalyses.error}` };
    }
    missing = missingCategories(baseAnalyses, prAnalyses, pr.headSha);
    if (missing.length === 0) break;
    if (now() >= deadline) {
      return {
        status: "unavailable",
        reason: `no CodeQL analysis of ${pr.headSha.slice(0, 12)} for ${missing.join(", ")}`,
      };
    }
    log?.(`waiting for the CodeQL analysis of ${pr.headSha.slice(0, 12)} (${missing.join(", ")})`);
    await sleep(Math.min(pollMs, Math.max(0, deadline - now())));
  }

  const prAlerts = await retryTransient(() => fetchCodeQLAlerts(api, repo, prRef), sleep);
  if (isApiError(prAlerts))
    return { status: "unavailable", reason: `PR alerts: ${prAlerts.error}` };
  const baseAlerts = await retryTransient(() => fetchCodeQLAlerts(api, repo, baseRef), sleep);
  if (isApiError(baseAlerts)) {
    return { status: "unavailable", reason: `base alerts: ${baseAlerts.error}` };
  }
  return {
    status: "measured",
    introduced: introducedAlerts(prAlerts, baseAlerts),
    baseOpen: openCodeqlAlerts(baseAlerts).length,
    prOpen: openCodeqlAlerts(prAlerts).length,
  };
}

/**
 * The PR-scope gate. "fallback" hands the decision to the release scope (today's gate), so a
 * PR-scope pass only ever comes from a measured PR that introduces nothing over the ceiling.
 *
 * @returns {Promise<{verdict: "pass"|"fail"|"fallback", reason?: string, introduced?: Array,
 *   baseOpen?: number, projected?: number}>}
 */
export async function runPrScopeGate({ ceiling, ...input }) {
  const measured = await measurePrScope(input);
  if (measured.status !== "measured") return { verdict: "fallback", reason: measured.reason };
  const { regressed, projected } = evaluatePrScope({
    introduced: measured.introduced.length,
    baseOpen: measured.baseOpen,
    ceiling,
  });
  return {
    verdict: regressed ? "fail" : "pass",
    introduced: measured.introduced,
    baseOpen: measured.baseOpen,
    projected,
  };
}

function describeAlert(alert) {
  const loc = alert?.most_recent_instance?.location;
  const where = loc?.path ? ` ${loc.path}:${loc.start_line ?? "?"}` : "";
  return `#${alert.number} ${alert?.rule?.id ?? "unknown"}${where} ${alert.html_url ?? ""}`.trim();
}

function flagValue(name) {
  const index = process.argv.indexOf(name);
  return index === -1 ? undefined : process.argv[index + 1];
}

/**
 * Runs the PR scope; returns true when it reached a verdict (exit code set), false when the
 * caller must fall back to the release scope.
 */
async function runPrScopeMain(api, repo) {
  const pr = readPrContext(
    { pr: flagValue("--pr"), head: flagValue("--head"), base: flagValue("--base") },
    process.env,
    (p) => fs.readFileSync(p, "utf8")
  );
  if (!pr) {
    process.stderr.write(
      "[codeql-ratchet] PR scope: no pull request context (event payload or --pr/--head/--base) — release scope.\n"
    );
    return false;
  }
  const result = await runPrScopeGate({
    api,
    repo,
    pr,
    ceiling: readBaselineCodeqlValue(),
    waitMs: resolveWaitMs(flagValue("--wait"), process.env),
    log: (line) => {
      if (!QUIET) process.stderr.write(`[codeql-ratchet] ${line}\n`);
    },
  });

  if (result.verdict === "fallback") {
    process.stderr.write(
      `[codeql-ratchet] PR scope unavailable (${result.reason}) — falling back to the release scope (open alerts of the default branch vs the ceiling).\n`
    );
    return false;
  }

  const ceiling = readBaselineCodeqlValue();
  console.log(`codeqlAlerts=${result.baseOpen}`);
  console.log(`codeqlIntroducedByPr=${result.introduced.length}`);
  for (const alert of result.introduced) {
    process.stderr.write(`[codeql-ratchet]   introduced: ${describeAlert(alert)}\n`);
  }
  const warning = ceilingWarning(result.baseOpen, ceiling, pr.baseRef);
  if (warning) console.log(warning);
  if (result.verdict === "fail" && !ADVISORY) {
    process.stderr.write(
      `[codeql-ratchet] REGRESSION — PR #${pr.number} introduces ${result.introduced.length} CodeQL alert(s); ` +
        `${pr.baseRef} has ${result.baseOpen} open, ${result.projected} > baseline ${ceiling}.\n` +
        "  → Fix the alerts above (or, per Hard Rule #14, have them triaged with a written justification).\n"
    );
    process.exitCode = 1;
    return true;
  }
  const verdict =
    result.verdict === "fail"
      ? "ADVISORY — regression ignored (--advisory) (PR scope)"
      : "OK (PR scope)";
  process.stderr.write(
    `[codeql-ratchet] ${verdict} — PR #${pr.number} introduces ${result.introduced.length} alert(s); ` +
      `${pr.baseRef} has ${result.baseOpen} open, ${result.projected} after it (baseline ${ceiling}).\n`
  );
  process.exitCode = 0;
  return true;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  const ghBin = findGhCli();

  if (!ghBin) {
    console.log("codeqlAlerts=SKIP reason=binary-absent");
    if (!QUIET) {
      process.stderr.write(
        "[codeql-ratchet] SKIP — `gh` CLI not found in the PATH.\n" +
          "[codeql-ratchet] Install it from: https://cli.github.com/\n" +
          "[codeql-ratchet] ADVISORY — this gate exits 0 (a failed measurement never blocks).\n"
      );
    }
    process.exitCode = 0;
    return;
  }

  // Detect the repository
  const repo = detectRepo(ghBin);
  if (!repo) {
    console.log("codeqlAlerts=SKIP reason=no-repo");
    if (!QUIET) {
      process.stderr.write(
        "[codeql-ratchet] SKIP — could not detect the GitHub repository.\n" +
          "[codeql-ratchet] Run it inside a GitHub repository with `gh` authenticated.\n"
      );
    }
    process.exitCode = 0;
    return;
  }

  if (!QUIET) {
    process.stderr.write(`[codeql-ratchet] Repository detected: ${repo}\n`);
  }

  const api = makeGhApi(ghBin);

  if (resolveScope(flagValue("--scope"), process.env) === "pr" && !PRINT_JSON && !UPDATE) {
    if (await runPrScopeMain(api, repo)) return;
  }

  // Fetch the alerts
  const result = fetchCodeQLAlerts(api, repo);

  // Turn API errors into a graceful skip
  if (!Array.isArray(result)) {
    const { error, message } = result;
    console.log(`codeqlAlerts=SKIP reason=${error}`);
    if (!QUIET) {
      process.stderr.write(
        `[codeql-ratchet] SKIP — error querying the GitHub API: ${message.slice(0, 200)}\n`
      );
    }
    process.exitCode = 0;
    return;
  }

  if (PRINT_JSON) {
    process.stdout.write(JSON.stringify(result, null, 2) + "\n");
    return;
  }

  const { alertCount, bySeverity, byRule } = parseCodeQLAlerts(result);

  // Print KEY=VALUE lines for the metrics collector (collect-metrics.mjs)
  console.log(`codeqlAlerts=${alertCount}`);

  if (!QUIET) {
    const severitySummary =
      Object.entries(bySeverity)
        .map(([k, v]) => `${k}=${v}`)
        .join(", ") || "none";
    const topRules =
      Object.entries(byRule)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
        .map(([r, n]) => `${r}(${n})`)
        .join(", ") || "none";

    process.stderr.write(`[codeql-ratchet] Open CodeQL alerts (non-dismissed): ${alertCount}\n`);
    if (alertCount > 0) {
      process.stderr.write(`[codeql-ratchet]   By severity: ${severitySummary}\n`);
      process.stderr.write(`[codeql-ratchet]   Top rules: ${topRules}\n`);
    }
  }

  // Successful measurement → apply the ratchet (blocking unless --advisory).
  // Any MEASUREMENT failure above has already returned with exit 0 (graceful skip).
  applyRatchet(alertCount);
}

if (isMainModule(import.meta.url)) await main();

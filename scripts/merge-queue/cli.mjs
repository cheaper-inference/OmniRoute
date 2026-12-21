#!/usr/bin/env node
// scripts/merge-queue/cli.mjs — WP4. Plan §3.10: local CLI for the owner and the skills.
//
//   npm run queue -- status [--base <branch>]
//   npm run queue -- add <PR...>        apply the queue label (approval is recorded by the workflow)
//   npm run queue -- remove <PR...>     remove the queue label
//   npm run queue -- pause <base> [--reason <text>]   workflow_dispatch action=pause
//   npm run queue -- resume <base>                    workflow_dispatch action=resume
//   npm run queue -- bless <base> --sha <sha> --reason <text>   workflow_dispatch action=bless:
//                                       the App writes omni-queue/land on that commit (emergency
//                                       exit for a hotfix, sync-back or base repair); you land it
//   npm run queue -- why <PR>           eligibility verdict + reasons, computed locally
//   npm run queue -- preflight --base <branch>
//                                       the pre-admission (config.preflight) of one base, from
//                                       its state alone: the counters, the entries by status, why
//                                       PRs were admitted without a verdict, and each red of the
//                                       stored history with what became of it
//   npm run queue -- history [--base <branch>] [--limit <n>]
//   npm run queue -- history --archive --since <YYYY-MM-DD> [--until <YYYY-MM-DD>]
//                            [--base <branch>] [--bisections]
//                                       every stored event of those UTC days as JSON lines, read
//                                       from the commits of the state file (history-archive.mjs);
//                                       --bisections prints one line per bisection instead;
//                                       --max-snapshots <n> allows more than 600 snapshot reads
//   npm run queue -- ready [--base <branch>] [--out <dir>] [--external] [--plans <dir>]
//                                       the open PRs ready for the label, pinned to their head
//                                       SHAs (JSON + numbered markdown); changes nothing
//   npm run queue -- approve --list <file.json> [--only 1,3,5] [--dry-run]
//                            [--class]
//                            [--include-agent-surface]
//                                       label the items of a ready list whose head is still the
//                                       listed SHA and that are still ready (ready.mjs)
//   npm run queue -- approval-shadow --since <YYYY-MM-DD> [--until <YYYY-MM-DD>] [--base <branch>]
//                            [--summary] [--max-snapshots <n>]
//                                       plan A.1: one JSON line per entry of the queue label in
//                                       those days, with its shadow approval tier (L0 to L3), the
//                                       owner's and the queue's decision (approval-shadow.mjs);
//                                       --summary prints the distribution, the agreement and the
//                                       culprit-rate SPRT instead; writes nothing
//   global: --repo <owner/repo>  (default: `gh repo view`)
//
// Token: `gh auth token` (execFile, never a shell). Reads state from contracts.STATE_BRANCH via
// the Contents API; never writes state (the workflow is the single writer). pause/resume/bless
// wait until the state shows the action applied: a dispatched run waits in the tick's concurrency
// group, where a newer tick can replace (cancel) it, so a cancelled run is dispatched again and
// the command fails after a timeout instead of claiming success. Config: config/merge-queue/
// config.json, or the file in OMNI_QUEUE_CONFIG (sandbox/tests, like tick.mjs). Without --base,
// status/history cover every managed base with labeled PRs OR a state document (a paused base
// with nothing labeled is exactly when the owner needs to see it).
//
// Exit codes: 0 success · 1 runtime/API error (or a partial failure of add/remove) · 2 usage.

import { execFile } from "node:child_process";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { DEFAULT_CONFIG_PATH, PREFLIGHT_DEFAULTS, isManagedBase, loadConfig } from "./config.mjs";
import {
  FREEZE_LABEL,
  PREFLIGHT_STATUSES,
  RESUME_EXPECT_PREFIX,
  RESUME_REFUSED_PREFIX,
  STATE_BRANCH,
  hasQueueWork,
  isSha,
  resumeRefusal,
  sanitizeTitle,
  stateFilePath,
  validateState,
} from "./contracts.mjs";
import { realpathSync } from "node:fs";
import { parallelView, preflightLine, preflightMode, roundDecisionText } from "./dashboard.mjs";
import { createGit } from "./gitexec.mjs";
import { createGitHubClient, readLandingFiles } from "./github.mjs";
import {
  ArchiveRangeError,
  archiveRange,
  readArchive,
  summarizeBisections,
} from "./history-archive.mjs";
import { NO_VERDICT_CAUSES, noVerdictCause, preflightStanding } from "./preflight.mjs";
import {
  cmdApproveList,
  cmdReady,
  createChainChecker,
  createRequestCounter,
  graphqlVia,
  loadHolds,
  defaultReadyDir,
  readPrGates,
  remoteReviewPlans,
} from "./ready.mjs";
import { buildEntries, collectPulls, summarize } from "./approval-shadow.mjs";

export const QUEUE_WORKFLOW = "omni-queue.yml";

/**
 * `status` flags a state older than this as STALE on a base with work (a candidate in flight, a
 * pause, a stored land-status withdrawal, or labeled PRs, drafts included:
 * contracts.hasQueueWork): ticks visit such a base every
 * few minutes and save its state at least once per STATE_HEARTBEAT_MINUTES (tick.mjs, 60), so an
 * older save means no
 * tick has completed for it since. A base without work is not visited, and its age means nothing.
 * 90, not 75: an idle healthy base saves about every 60 to 65 minutes, and scheduled runs are
 * often late.
 */
export const STATUS_STALE_MINUTES = 90;

/** pause/resume/bless confirmation: a dispatch may wait behind a running tick (≤ 30 min). */
const CONFIRM_TIMEOUT_MS = 20 * 60_000;
const CONFIRM_INTERVAL_MS = 10_000;
const defaultSleep = (ms) => new Promise((done) => setTimeout(done, ms));

export const USAGE = [
  "usage: npm run queue -- <command> [options]",
  "",
  "commands:",
  "  status [--base <branch>]                 queue state, in-flight candidate, labeled PRs",
  "  add <PR...>                              apply the queue label",
  "  remove <PR...>                           remove the queue label",
  "  pause <base> [--reason <text>]           pause the queue of a base (workflow_dispatch)",
  "  resume <base>                            resume the queue of a base (workflow_dispatch)",
  "  bless <base> --sha <sha> --reason <text>",
  "                                           write omni-queue/land on one commit (approvers",
  "                                           only, workflow_dispatch); then land it yourself",
  "  why <PR>                                 why a PR is (not) eligible",
  "  preflight --base <branch>                the pre-admission report: its counters, the entries",
  "                                           by status, why PRs had no verdict, and each red with",
  "                                           what became of it (reads the state, writes nothing)",
  "  history [--base <branch>] [--limit <n>]  recent queue events (default limit 20)",
  "  history --archive --since <YYYY-MM-DD> [--until <YYYY-MM-DD>] [--base <branch>]",
  "                                           every stored event of those UTC days, one JSON",
  "                                           object per line, oldest first (read from the",
  "                                           commits of the state file; writes nothing)",
  "          [--bisections]                   one JSON line per bisection of those events instead",
  "          [--max-snapshots <n>]            allow a range that reads more than 600 snapshots",
  "                                           (one API request each, with your token)",
  "  ready [--base <branch>] [--out <dir>]    open PRs ready for the label and not labeled yet,",
  "                                           pinned to their head SHAs: writes a JSON list and a",
  "                                           numbered markdown (default dir _artifacts/omni-queue/",
  "                                           ready); changes nothing on GitHub",
  "        [--external]                       only external PRs (fork, author not an approver)",
  "                                           whose review plan says merge-ready and was not",
  "                                           written for an older head (a plan that records no",
  "                                           head keeps the PR in, marked 'head not recorded');",
  "                                           default: our own PRs",
  "        [--plans <dir>]                    read review plans from this directory on disk",
  "                                           (default: fetch _tasks origin main and read",
  "                                           pipeline/prs/1-analyzed/ from origin/main)",
  '        [--holds <file>]                   held PRs, one "#N reason" per line (default:',
  "                                           holds.txt next to the lists); also for approve",
  "  approve --list <file.json>               label the listed PRs whose head is still the listed",
  "                                           SHA and that are still ready; protected-approved",
  "                                           first when needed; stops at the first problem",
  "        [--only 1,3,5]                     only those items of the list",
  "        [--dry-run]                        preview writes nothing to GitHub and no audit line",
  "                                           may fetch git objects locally, as ready does",
  "        [--class]                          approve eligible L0/L1 PRs by class (off by default)",
  "        [--include-agent-surface]          allow items that touch an agent surface (owner OK",
  "                                           by name, with --only)",
  "        [--allow-codeql-red]               allow items whose CodeQL failed or reports a new",
  "                                           high/critical alert (the owner's decision)",
  "  approval-shadow --since <YYYY-MM-DD> [--until <YYYY-MM-DD>] [--base <branch>] [--summary]",
  "                                           one JSON line per queue-label entry of those UTC",
  "                                           days: shadow approval tier L0 to L3 and what the",
  "                                           owner and the queue decided (writes nothing);",
  "                                           --summary: distribution, agreement and SPRT",
  "",
  "options:",
  "  --repo <owner/repo>                      repository (default: gh repo view)",
  "  -h, --help                               show this help",
].join("\n");

const COMMANDS = [
  "status",
  "add",
  "remove",
  "pause",
  "resume",
  "bless",
  "why",
  "preflight",
  "history",
  "ready",
  "approve",
  "approval-shadow",
];
const VALUE_FLAGS = [
  "--base",
  "--limit",
  "--holds",
  "--list",
  "--max-snapshots",
  "--only",
  "--out",
  "--plans",
  "--reason",
  "--repo",
  "--sha",
  "--since",
  "--until",
];
const BOOLEAN_FLAGS = [
  "--archive",
  "--bisections",
  "--allow-codeql-red",
  "--class",
  "--dry-run",
  "--external",
  "--include-agent-surface",
  "--summary",
];
const ALLOWED_FLAGS = {
  status: ["--base"],
  add: [],
  remove: [],
  pause: ["--reason"],
  resume: [],
  bless: ["--sha", "--reason"],
  why: [],
  preflight: ["--base"],
  history: [
    "--base",
    "--limit",
    "--archive",
    "--since",
    "--until",
    "--bisections",
    "--max-snapshots",
  ],
  ready: ["--base", "--out", "--external", "--plans", "--holds"],
  approve: [
    "--list",
    "--only",
    "--class",
    "--dry-run",
    "--include-agent-surface",
    "--allow-codeql-red",
    "--holds",
  ],
  "approval-shadow": ["--base", "--since", "--until", "--summary", "--max-snapshots"],
};

class UsageError extends Error {}

/** Split argv into {command, positionals, flags}; throws UsageError on malformed input. */
export function parseArgs(argv) {
  const positionals = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      flags.help = true;
    } else if (arg.startsWith("--")) {
      const [name, inline] = arg.includes("=") ? arg.split(/=(.*)/s) : [arg, undefined];
      if (BOOLEAN_FLAGS.includes(name)) {
        if (inline !== undefined) throw new UsageError(`${name} takes no value`);
        flags[name.slice(2)] = true;
        continue;
      }
      if (!VALUE_FLAGS.includes(name)) throw new UsageError(`unknown option ${name}`);
      const value = inline ?? argv[++i];
      if (value === undefined || value === "") throw new UsageError(`${name} needs a value`);
      flags[name.slice(2)] = value;
    } else {
      positionals.push(arg);
    }
  }
  const [command, ...rest] = positionals;
  return { command, positionals: rest, flags };
}

function parsePrNumbers(values) {
  if (!values.length) throw new UsageError("expected at least one PR number");
  return values.map((v) => {
    const s = String(v).replace(/^#/, "");
    if (!/^[1-9][0-9]{0,9}$/.test(s)) throw new UsageError(`invalid PR number: ${v}`);
    return Number(s);
  });
}

const fmtTime = (iso) => {
  const t = Date.parse(iso ?? "");
  return Number.isNaN(t) ? "-" : `${new Date(t).toISOString().slice(0, 16).replace("T", " ")}Z`;
};
const short = (sha) => String(sha ?? "").slice(0, 12) || "-";

const prNums = (prs) => (prs ?? []).map((pr) => "#" + pr.n).join(" ") || "-";

/**
 * `status` lines of parallel round view `r` (dashboard.parallelView): the round, its red batch
 * of origin, each prefix (batch, size, status, candidate, PRs), the decision and the bisection.
 */
function printRound(out, r) {
  out(
    `in flight: parallel round of ${r.rootBatchId} · ${r.probes.length} prefix(es) ` +
      `of ${r.segment.length} PRs · started ${fmtTime(r.startedAt)}`
  );
  const root = r.root;
  if (root.candidateSha) {
    const size = root.prs ? ` · ${root.prs.length} PRs` : "";
    const redAt = root.redAt ? ` · red ${fmtTime(root.redAt)}` : "";
    const failed = root.failed.length
      ? ` · failed ${root.failed.map((name) => sanitizeTitle(name)).join(", ")}`
      : "";
    out(
      `  red batch ${root.batchId}${size} · candidate ${short(root.candidateSha)}${redAt}${failed}`
    );
  }
  for (const p of r.probes) {
    out(
      `  ${p.batchId} prefix ${p.size} · ${p.status} · candidate ${short(p.candidateSha)} · ` +
        `${p.size} of ${p.of} · ${prNums(p.prs)}`
    );
  }
  out(`  decision: ${roundDecisionText(r)}`);
  const b = r.bisect;
  if (b) {
    const culprits = (b.culprits ?? []).map((pr) => "#" + pr.n).join(" ") || "-";
    out(
      `  bisecting ${b.rootBatchId}: ${(b.segments ?? []).length} segment(s) pending, ` +
        `${Number(b.steps) || 0} step(s), culprits ${culprits}`
    );
  }
}

/** Whole minutes → "45 min", "2 h", "1 h 16 min". */
const fmtAge = (minutes) => {
  const m = Math.max(0, Math.floor(minutes));
  if (m < 60) return `${m} min`;
  return m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m / 60} h`;
};

/** "state saved <age> ago", with STALE when the base has work and the save is too old. */
function savedLine(state, labeled, now) {
  const age = (Date.parse(now) - Date.parse(state.updatedAt)) / 60_000;
  if (Number.isNaN(age)) return `state saved at an unreadable time (${state.updatedAt})`;
  // Drafts included: ticks visit a base with a labeled draft too (discoverBases, the watchdog).
  const work = hasQueueWork(state, labeled.length > 0);
  // Whole minutes, as printed (and as the watchdog judges); assessHealth compares fractions.
  const stale =
    work && Math.floor(age) > STATUS_STALE_MINUTES
      ? ` · STALE: no tick has saved it for more than ${STATUS_STALE_MINUTES} min while the base ` +
        "has work"
      : "";
  return `state saved ${fmtAge(age)} ago${stale}`;
}

async function defaultExec(cmd, args) {
  const { stdout } = await promisify(execFile)(cmd, args, { encoding: "utf8", timeout: 30_000 });
  return { stdout };
}

/** Build the API client from `gh` (token + repository). Never prints the token. */
async function buildClient(flags, deps) {
  const exec = deps.exec ?? defaultExec;
  let repository = flags.repo;
  if (!repository) {
    const res = await exec("gh", [
      "repo",
      "view",
      "--json",
      "nameWithOwner",
      "-q",
      ".nameWithOwner",
    ]);
    repository = String(res.stdout ?? "").trim();
  }
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository)) {
    throw new UsageError(
      `invalid repository: ${JSON.stringify(repository)} (use --repo owner/repo)`
    );
  }
  const token = String((await exec("gh", ["auth", "token"])).stdout ?? "").trim();
  if (!token) throw new Error("`gh auth token` returned no token (run `gh auth login`)");
  // Every request the client sends is counted (ready/approve print what they spent).
  const counter = deps.counter ?? createRequestCounter();
  const client = createGitHubClient({
    token,
    repository,
    apiUrl: deps.apiUrl,
    fetchImpl: counter.wrap(globalThis.fetch),
  });
  client.requestCounter = counter;
  return client;
}

/** Directory of the per-base state files on STATE_BRANCH ("state"). */
const STATE_DIR = stateFilePath("probe").replace(/\/[^/]+$/, "");

/**
 * @param {Map<string, string>} [cache]  base → raw state JSON already read by discoverBases
 */
async function loadState(gh, base, cache) {
  let content = cache?.get(base);
  if (content === undefined) {
    const file = await gh.getFileContent(stateFilePath(base), STATE_BRANCH);
    if (!file) return null;
    content = file.content;
  }
  const state = JSON.parse(content);
  const errors = validateState(state);
  if (errors.length) throw new Error(`state of ${base} is invalid: ${errors.join(", ")}`);
  return state;
}

/** Managed bases that have open PRs carrying the queue label (sorted). */
async function labeledPullsByBase(gh, config) {
  const pulls = await gh.listOpenPulls();
  const byBase = new Map();
  for (const pull of pulls) {
    if (!pull.labels.includes(config.label) || !isManagedBase(config, pull.baseRef)) continue;
    if (!byBase.has(pull.baseRef)) byBase.set(pull.baseRef, []);
    byBase.get(pull.baseRef).push(pull);
  }
  for (const list of byBase.values()) list.sort((a, b) => a.number - b.number);
  return byBase;
}

/**
 * Managed bases that have a state document on STATE_BRANCH — a paused queue or a candidate in
 * flight shows up even when no open PR carries the label any more. Returns base → raw JSON.
 * Unreadable files are reported on `err` and skipped (status --base still shows the error).
 */
async function basesWithState(gh, config, err) {
  const found = new Map();
  for (const entry of await gh.listDirectory(STATE_DIR, STATE_BRANCH)) {
    if (entry.type !== "file" || !entry.name.endsWith(".json")) continue;
    const file = await gh.getFileContent(entry.path, STATE_BRANCH);
    if (!file) continue;
    let base;
    try {
      base = JSON.parse(file.content)?.base;
    } catch {
      err(`warning: ${entry.path} on ${STATE_BRANCH} is not valid JSON; skipped`);
      continue;
    }
    // The file must be the one this base maps to: a stray file cannot impersonate another base.
    if (typeof base !== "string" || !isManagedBase(config, base)) continue;
    if (stateFilePath(base) !== entry.path) continue;
    found.set(base, file.content);
  }
  return found;
}

/** Bases to show without --base: those with labeled PRs ∪ those with a state document. */
async function discoverBases(ctx) {
  const { gh, config, err } = ctx;
  const byBase = await labeledPullsByBase(gh, config);
  const cache = await basesWithState(gh, config, err);
  const bases = [...new Set([...byBase.keys(), ...cache.keys()])].sort();
  return { byBase, cache, bases };
}

const NO_BASE =
  "no managed base has queue state or PRs with the queue label (use --base <branch> to inspect one)";

function requireManagedBase(config, base) {
  if (!base) throw new UsageError("expected a base branch");
  if (!isManagedBase(config, base)) {
    throw new UsageError(`${base} is not a queue-managed base (config.bases ${config.bases})`);
  }
  return base;
}

// ───────────────────────────── commands ─────────────────────────────

function printPause(out, paused) {
  out(
    paused
      ? `paused: ${paused.reason} since ${fmtTime(paused.since)} — ${sanitizeTitle(paused.detail)}`
      : "paused: no"
  );
  if (paused?.auto) {
    out(`auto-resumes: ${paused.auto.probe}; next check ${fmtTime(paused.auto.nextProbeAt)}`);
  }
}

async function cmdStatus(ctx) {
  const { gh, config, flags, out, now } = ctx;
  let byBase;
  let cache;
  let bases;
  if (flags.base) {
    bases = [requireManagedBase(config, flags.base)];
    byBase = await labeledPullsByBase(gh, config);
  } else {
    ({ byBase, cache, bases } = await discoverBases(ctx));
  }
  out(`repository ${gh.owner}/${gh.repo} · mode ${config.mode} · label ${config.label}`);
  if (!bases.length) {
    out(NO_BASE);
    return 0;
  }
  for (const base of bases) {
    const state = await loadState(gh, base, cache);
    out("");
    out(`== ${base}`);
    if (!state) out("state: none yet (the queue has not run on this base)");
    else {
      printPause(out, state.paused);
      const main = state.landWithdrawals?.length ?? 0;
      const overflow = state.landWithdrawalsOverflow?.length ?? 0;
      if (main || overflow) {
        out(
          `stored withdrawals: ${main} in landWithdrawals, ${overflow} in landWithdrawalsOverflow`
        );
      }
      const f = state.inFlight;
      const view = parallelView(state);
      if (!f && view.round) printRound(out, view.round);
      else if (!f) out("in flight: nothing");
      else {
        out(
          `in flight: ${f.kind} ${f.batchId} · stage ${f.stage} · candidate ${short(f.candidateSha)} ` +
            `· base ${short(f.baseSha)} · started ${fmtTime(f.startedAt)} · retries ${f.attempts}`
        );
        out(`  ref ${f.candidateRef}`);
        for (const pr of f.prs) out(`  #${pr.n} ${sanitizeTitle(pr.title)} (${pr.author})`);
        if (f.bisect) {
          out(
            `  bisecting ${f.bisect.rootBatchId}: ${f.bisect.segments.length} segment(s) pending, ` +
              `${f.bisect.steps} step(s), culprits ${f.bisect.culprits.map((c) => `#${c.n}`).join(" ") || "-"}`
          );
        }
      }
      for (const link of view.stack) {
        const lane = link.lane ? ` · lane ${link.lane}` : "";
        out(
          `  stacked ${link.batchId} · ${link.status} · on ${short(link.baseSha)} · ` +
            `${prNums(link.prs)} · link ${link.position} · candidate ${short(link.candidateSha)}` +
            `${lane} · started ${fmtTime(link.startedAt)}`
        );
      }
      for (const gone of view.abandoned) {
        out(
          `  abandoned ${gone.batchId} · candidate ${short(gone.candidateSha)} · ` +
            `${sanitizeTitle(gone.why)} · runs cancelled by a later tick`
        );
      }
      const preflight = preflightLine(state, config);
      if (preflight) out(preflight);
      const c = state.counters;
      out(
        `counters: landed ${c.landedPrs} PRs / ${c.landedBatches} batches · CI runs ${c.ciRuns} · ` +
          `red batches ${c.redBatches} · bisections ${c.bisections} · culprits ${c.culprits}`
      );
      out(savedLine(state, byBase.get(base) ?? [], now()));
    }
    const labeled = byBase.get(base) ?? [];
    out(`labeled PRs (${labeled.length}):`);
    for (const pull of labeled) {
      out(
        `  #${pull.number} ${sanitizeTitle(pull.title)} (${pull.author})${pull.draft ? " [draft]" : ""}`
      );
    }
  }
  return 0;
}

/**
 * The days of `history --archive` and its snapshot budget (--max-snapshots, when given), checked
 * before any request (a usage error otherwise).
 */
function archiveDays(flags) {
  if (flags.limit !== undefined) {
    throw new UsageError("--limit does not apply to --archive (use --since and --until)");
  }
  if (flags.since === undefined) throw new UsageError("--archive needs --since <YYYY-MM-DD>");
  try {
    archiveRange({ since: flags.since, until: flags.until });
  } catch (error) {
    if (error instanceof ArchiveRangeError) throw new UsageError(error.message);
    throw error;
  }
  const days = { since: flags.since, until: flags.until };
  if (flags["max-snapshots"] === undefined) return days;
  if (!/^[1-9][0-9]{0,5}$/.test(flags["max-snapshots"])) {
    throw new UsageError("--max-snapshots must be a whole number from 1 to 999999");
  }
  return { ...days, maxSnapshots: Number(flags["max-snapshots"]) };
}

/**
 * `history --archive`: the stored events of one base inside the days asked for, as JSON lines on
 * stdout (nothing else goes there), oldest first; with --bisections, one line per bisection found
 * in them instead (history-archive.summarizeBisections). Without --base it takes the one managed
 * base that has a state or labeled PRs, and asks for --base when there are several. Reads only,
 * and refuses a range that needs more snapshot reads than the budget (history-archive.readArchive).
 */
async function cmdHistoryArchive(ctx) {
  const { gh, config, flags, out, err } = ctx;
  const days = archiveDays(flags);
  let base;
  if (flags.base) base = requireManagedBase(config, flags.base);
  else {
    const { bases } = await discoverBases(ctx);
    if (!bases.length) {
      err(NO_BASE);
      return 0;
    }
    if (bases.length > 1) {
      throw new UsageError(`history --archive prints one base: pass --base (${bases.join(", ")})`);
    }
    [base] = bases;
  }
  const archive = await readArchive({ gh, base, ...days });
  for (const warning of archive.warnings) err(`warning: ${warning}`);
  const lines = flags.bisections ? summarizeBisections(archive.events) : archive.events;
  for (const line of lines) out(JSON.stringify(line));
  return 0;
}

async function cmdHistory(ctx) {
  const { gh, config, flags, out } = ctx;
  if (flags.archive) return cmdHistoryArchive(ctx);
  for (const flag of ["since", "until", "bisections", "max-snapshots"]) {
    if (flags[flag] !== undefined) throw new UsageError(`--${flag} needs --archive`);
  }
  let limit = 20;
  if (flags.limit !== undefined) {
    if (!/^[1-9][0-9]{0,3}$/.test(flags.limit)) throw new UsageError("--limit must be 1..9999");
    limit = Number(flags.limit);
  }
  let cache;
  let bases;
  if (flags.base) bases = [requireManagedBase(config, flags.base)];
  else ({ cache, bases } = await discoverBases(ctx));
  if (!bases.length) {
    out(NO_BASE);
    return 0;
  }
  for (const base of bases) {
    const state = await loadState(gh, base, cache);
    out(`== ${base}`);
    const events = (state?.history ?? []).slice(-limit).reverse();
    if (!events.length) out("no events");
    for (const e of events) {
      const prs = (e.prs ?? []).map((n) => `#${n}`).join(",");
      out(
        [
          fmtTime(e.at),
          e.type,
          e.batchId ?? "",
          prs,
          e.sha ? short(e.sha) : "",
          sanitizeTitle(e.detail ?? ""),
        ]
          .filter(Boolean)
          .join("  ")
      );
    }
  }
  return 0;
}

async function cmdLabel(ctx, add) {
  const { gh, config, positionals, out, err } = ctx;
  const numbers = parsePrNumbers(positionals);
  let failed = 0;
  for (const n of numbers) {
    try {
      if (add) await gh.addLabels(n, [config.label]);
      else await gh.removeLabel(n, config.label);
      out(`#${n}: label ${config.label} ${add ? "added" : "removed"}`);
    } catch (error) {
      failed += 1;
      err(`#${n}: ${error.message}`);
    }
  }
  if (add && failed < numbers.length) {
    out("approval is recorded by the omni-queue workflow when the labeler is an approver");
  }
  return failed ? 1 : 0;
}

/** Newest time (ms) of a history event of `type` in `state`; -Infinity when there is none. */
function lastEventAt(state, type) {
  let last = -Infinity;
  for (const e of state?.history ?? [])
    if (e.type === type) last = Math.max(last, Date.parse(e.at));
  return last;
}

/** An `error` event of a tick that refused a `resume` (contracts.RESUME_REFUSED_PREFIX). */
const isResumeRefusal = (e) =>
  e.type === "error" && String(e.detail ?? "").startsWith(RESUME_REFUSED_PREFIX);

/** Newest time (ms) of a resume refusal in `state`; -Infinity when there is none. */
function lastRefusalAt(state) {
  let last = -Infinity;
  for (const e of state?.history ?? [])
    if (isResumeRefusal(e)) last = Math.max(last, Date.parse(e.at));
  return last;
}

/** Newest time (ms) of a `manual-bless` event for `sha`; -Infinity when there is none. */
function lastBlessAt(state, sha) {
  let last = -Infinity;
  for (const e of state?.history ?? []) {
    if (e.type === "manual-bless" && e.sha === sha) last = Math.max(last, Date.parse(e.at));
  }
  return last;
}

async function cmdDispatch(ctx, action) {
  const { gh, config, positionals, flags, out, err } = ctx;
  if (positionals.length !== 1) throw new UsageError(`${action} expects exactly one base`);
  const base = requireManagedBase(config, positionals[0]);
  if (action === "bless") {
    if (!flags.sha) throw new UsageError("bless requires --sha <40-hex commit SHA>");
    if (!isSha(flags.sha)) throw new UsageError(`invalid --sha ${flags.sha} (40 hex, lower case)`);
    if (!String(flags.reason ?? "").trim()) throw new UsageError("bless requires --reason <text>");
  }
  const repo = (await gh.request("GET", `/repos/${gh.owner}/${gh.repo}`)).data;
  const ref = repo?.default_branch;
  if (!ref) throw new Error("could not read the default branch of the repository");
  const listRuns = () =>
    gh.listWorkflowFileRuns(QUEUE_WORKFLOW, { branch: ref, event: "workflow_dispatch" });
  // Watermarks taken BEFORE the dispatch, from GitHub's own data (no local clock): the state,
  // and the dispatch runs that already exist (none of them is ours).
  const before = await loadState(gh, base);
  if (action === "resume" && !before?.paused) {
    // Nothing is sent: a resume left pending in the tick's concurrency group would clear a
    // pause recorded later, such as a safety pause.
    out(`${base} is not paused: nothing to resume`);
    return 0;
  }
  // The tick refuses a resume while the overflow holds entries (contracts.resumeRefusal): say so
  // now instead of dispatching a request the tick will refuse.
  const refusal = action === "resume" ? resumeRefusal(before) : null;
  if (refusal) {
    err(`${base}: ${refusal}`);
    return 1;
  }
  const refusedBefore = lastRefusalAt(before);
  const pausedBefore = lastEventAt(before, "paused");
  const blessedBefore = lastBlessAt(before, flags.sha);
  // A resume names the pause it saw, and the tick clears only that one. This also makes a
  // second dispatch of the same request harmless.
  const target = action === "resume" ? before.paused.since : null;
  const reason =
    action === "pause"
      ? (flags.reason ?? "paused from the CLI")
      : action === "bless"
        ? flags.reason
        : `${RESUME_EXPECT_PREFIX}${target}`;
  const inputs =
    action === "bless" ? { base, action, sha: flags.sha, reason } : { base, action, reason };
  const known = new Set((await listRuns()).map((run) => run.id));
  const applied = (state) => {
    if (action === "pause") {
      return Boolean(state?.paused) && lastEventAt(state, "paused") > pausedBefore;
    }
    if (action === "bless") return lastBlessAt(state, flags.sha) > blessedBefore;
    return !state?.paused || state.paused.since !== target;
  };
  await gh.dispatchWorkflow(QUEUE_WORKFLOW, ref, inputs);
  out(
    `${action} requested for ${base} (workflow ${QUEUE_WORKFLOW} on ${ref}); waiting for a tick to apply it`
  );
  const polls = Math.max(1, Math.ceil(ctx.confirmTimeoutMs / ctx.confirmIntervalMs));
  for (let i = 0; i < polls; i++) {
    await ctx.sleep(ctx.confirmIntervalMs);
    // Runs first, then the state: a run already seen completed has saved whatever it saved.
    const runs = (await listRuns()).filter((run) => !known.has(run.id));
    const state = await loadState(gh, base);
    if (action === "resume" && lastRefusalAt(state) > refusedBefore) {
      // The tick refused it (the overflow filled after this command read the state).
      const refused = (state.history ?? []).findLast((e) => isResumeRefusal(e));
      // Whole (a tick wrote it, at most 500 characters), control characters flattened.
      // eslint-disable-next-line no-control-regex
      err(`${base}: ${String(refused.detail).replace(/[\u0000-\u001f\u007f]+/g, " ")}`);
      return 1;
    }
    if (applied(state)) {
      if (action === "resume" && state?.paused) {
        out(
          `the pause this resume targeted is gone, but ${base} was paused again ` +
            `(${state.paused.reason}, since ${state.paused.since}) and stays paused`
        );
      } else if (action === "bless") {
        out(
          `bless of ${short(flags.sha)} applied on ${base}: it carries ` +
            `${config.landing.statusContext}; push or merge that commit yourself`
        );
      } else {
        out(`${action} applied to ${base}`);
      }
      return 0;
    }
    const ours = runs.sort((a, b) => b.id - a.id)[0];
    if (ours?.status !== "completed") continue;
    for (const run of runs) known.add(run.id);
    if (ours.conclusion === "cancelled") {
      // Replaced while pending in the omni-queue-tick group by a newer (argument-less) tick.
      err(
        `warning: run ${ours.id} of ${QUEUE_WORKFLOW} was cancelled before applying the ` +
          `${action} (a newer tick replaced it); dispatching again`
      );
      await gh.dispatchWorkflow(QUEUE_WORKFLOW, ref, inputs);
    } else if (ours.conclusion !== "success") {
      err(
        `error: run ${ours.id} of ${QUEUE_WORKFLOW} ended ${ours.conclusion} without applying ` +
          `the ${action} (${ours.htmlUrl}); check the run (is OMNI_QUEUE_ENABLED true?), then retry`
      );
      return 1;
    }
  }
  err(
    `error: ${action} of ${base} not confirmed within ${Math.round(ctx.confirmTimeoutMs / 1000)}s; ` +
      `it may still be pending behind a running tick: check \`npm run queue -- status --base ` +
      `${base}\` and the ${QUEUE_WORKFLOW} runs in the Actions tab before retrying`
  );
  return 1;
}

function prGreenState(checkRuns, name) {
  const runs = checkRuns.filter((r) => r.name === name).sort((a, b) => b.id - a.id);
  const latest = runs[0];
  if (!latest) return null;
  if (latest.status !== "completed") return "pending";
  if (latest.conclusion === "success") return "success";
  if (["neutral", "skipped"].includes(latest.conclusion)) return null;
  return "failure";
}

async function cmdWhy(ctx) {
  const { gh, config, positionals, out, now } = ctx;
  const [n] = parsePrNumbers(positionals);
  if (positionals.length !== 1) throw new UsageError("why expects exactly one PR number");
  // The real rules, with what a test injects on top (an injected evaluateEligibility, say).
  const eligibility = { ...(await import("./eligibility.mjs")), ...(ctx.eligibility ?? {}) };
  const pull = await gh.getPull(n);
  const [files, timeline, headStatuses, checkRuns, freezeIssues] = await Promise.all([
    gh.listPullFiles(n),
    gh.listIssueTimeline(n),
    gh.listCommitStatuses(pull.headSha),
    gh.listCheckRuns(pull.headSha),
    gh.listIssues({ labels: [FREEZE_LABEL], state: "open" }),
  ]);
  const state = isManagedBase(config, pull.baseRef) ? await loadState(gh, pull.baseRef) : null;
  // As Tick.snapshotPull: the landing files only with protectedSurfaceFromBase. No scratch
  // repository here: a diff GitHub cut short is completed from the PR's own list only.
  const landing = config.protectedSurfaceFromBase
    ? await readLandingFiles(
        gh,
        await gh.getBranchSha(pull.baseRef),
        pull.headSha,
        pull.baseSha ? { pull } : null
      )
    : null;
  const snapshot = {
    number: pull.number,
    state: pull.state,
    draft: pull.draft,
    merged: pull.merged,
    baseRef: pull.baseRef,
    headSha: pull.headSha,
    title: pull.title,
    author: pull.author,
    labels: pull.labels,
    mergeable: pull.mergeable,
    mergeableState: pull.mergeableState,
    files,
    ...(landing?.files ? { landingFiles: landing.files } : {}),
    timeline,
    headStatuses,
    prGreenCheck: prGreenState(checkRuns, config.prGreenCheck),
    // The PR gates as a tick reads them (Tick.snapshotPull): each of config.prChecksRequired.
    prChecks: await readPrGates(gh, eligibility, config, pull, checkRuns),
  };
  const judge = {
    config,
    freezeIssues: freezeIssues.map((i) => ({ number: i.number, title: i.title, body: i.body })),
    state,
    baseSha:
      state?.parked?.[String(n)]?.head === pull.headSha
        ? await gh.getBranchSha(pull.baseRef)
        : null,
    now: now(),
  };
  // The PR's lane decides whether the PR gates apply, as in the tick (Tick.snapshotQueue).
  const lane = eligibility.laneOf(snapshot, judge);
  const verdict = eligibility.evaluateEligibility(snapshot, lane ? { ...judge, lane } : judge);
  out(
    `#${n} ${sanitizeTitle(pull.title)} (${pull.author}) → ${pull.baseRef} @ ${short(pull.headSha)}`
  );
  out(`verdict: ${verdict.eligible ? "ELIGIBLE" : "NOT eligible"}`);
  if (state?.paused?.auto) printPause(out, state.paused);
  for (const r of verdict.reasons ?? []) out(`  - ${r.code}: ${sanitizeTitle(r.detail)}`);
  const a = verdict.approval ?? {};
  out(
    `approval: ${a.valid ? "valid" : "invalid"}${a.actor ? ` by ${a.actor}` : ""}` +
      `${a.labeledAt ? ` at ${fmtTime(a.labeledAt)}` : ""}${a.reason ? ` (${a.reason})` : ""}`
  );
  out(`protected surface: ${verdict.protectedSurface ? "yes" : "no"}`);
  if (landing?.files) {
    out(`  judged on the diff from the tip of ${pull.baseRef} (${landing.files.length} file(s))`);
  } else if (landing) {
    out(`  diff from the tip of ${pull.baseRef} incomplete (${landing.why}): treated as protected`);
  }
  out(`${config.prGreenCheck} on head: ${snapshot.prGreenCheck ?? "none"}`);
  const gates = Object.entries(snapshot.prChecks);
  out(
    `PR gates (prChecksRequired): ${
      gates.map(([name, st]) => `${name} ${st ?? "missing"}`).join("; ") || "none required"
    }`
  );
  out(`lane: ${lane ?? "none"}`);
  out(preflightWhyLine({ config, state, pull, lane, labeledAt: a.labeledAt, now: now() }));
  for (const action of verdict.actions ?? []) {
    out(
      action.type === "removeLabel"
        ? `next tick would remove label ${action.label}`
        : `next tick would comment (${action.key})`
    );
  }
  return 0;
}

// ───────────────────────────── the pre-admission (config.preflight) ─────────────────────────────

/**
 * The `preflight:` line of `why`: how the pre-admission stands for the PR's current head, from
 * the stored entry (state.preflight) and the local config. Nothing is read from GitHub for it.
 * "off" without the block or with `enabled: false`. In shadow every value starts with "shadow,
 * changes nothing: ". For a PR in a lane the `queued` and `testing` values end with "; lane
 * <lane>: not held" (eligibility.preflightReason never holds a lane PR).
 */
function preflightWhyLine({ config, state, pull, lane, labeledAt, now }) {
  const mode = preflightMode(config);
  if (mode === null) return "preflight: off";
  const entry = state?.preflight?.[String(pull.number)];
  const standing = preflightStanding(entry, pull.headSha, labeledAt);
  const notHeld = lane ? `; lane ${lane}: not held` : "";
  const red = () => {
    const names = (entry.failedChecks ?? []).map((check) => sanitizeTitle(check?.name));
    return `red on ${short(entry.baseSha)}: ${names.filter(Boolean).join(", ") || "?"}`;
  };
  let value;
  if (standing === "none") value = "no entry for this head yet";
  else if (standing === "queued") value = `queued since ${fmtTime(entry.since)}${notHeld}`;
  else if (standing === "testing") {
    value =
      `testing on ${short(entry.baseSha)} since ${fmtTime(entry.startedAt ?? entry.since)} ` +
      `(${sanitizeTitle(entry.batchId ?? "?")}, attempt ${Number(entry.attempt)})${notHeld}`;
  } else if (standing === "green") {
    const started = Date.parse(entry.startedAt ?? "");
    const age = Math.floor((Date.parse(now) - started) / 60_000);
    const maxAge = config.preflight.maxAgeMinutes ?? PREFLIGHT_DEFAULTS.maxAgeMinutes;
    const until = Number.isNaN(started) ? null : new Date(started + maxAge * 60_000).toISOString();
    value =
      `green on ${short(entry.baseSha)}, ${Number.isNaN(age) ? "?" : age} min old ` +
      `(holds until ${fmtTime(until)} if the tip moves)`;
  } else if (standing === "red") value = red();
  else if (standing === "relabeled") {
    value = `${red()}; labeled again at ${fmtTime(labeledAt)}: waits for a new run`;
  } else if (standing === "infra") {
    value = `no verdict (${sanitizeTitle(entry.why ?? "no reason recorded")}): admitted without it`;
  } else if (PREFLIGHT_STATUSES.includes(entry.status)) {
    // preflightStanding "unknown" for a status this version writes: a red that proves nothing.
    value = `${sanitizeTitle(entry.status)} without its base or its commit: it holds nothing`;
  } else {
    value = `status ${sanitizeTitle(entry.status)}, which this version does not read: it holds nothing`;
  }
  return `preflight: ${mode === "shadow" ? "shadow, changes nothing: " : ""}${value}`;
}

/**
 * What the report calls each cause of a PR admitted without a verdict (preflight.NO_VERDICT_CAUSES).
 * The cause of a reason (PreflightEntry.why, the detail of a preflight-infra event) is
 * preflight.noVerdictCause, the table the tick builds those reasons with: nothing here knows how
 * a reason is worded.
 */
const NO_VERDICT_LABELS = Object.freeze({
  "could-not-start": "could not start",
  "not-composable": "not composable on the tip",
  "in-time": "no verdict in time",
  "base-not-green": "red on a base without a green verdict",
  "run-outcome": "run ended without a verdict",
});
/** A composition that leaves the PR out: the one cause that writes no event and counts nothing. */
const NOT_COMPOSABLE = NO_VERDICT_LABELS["not-composable"];

/** `reasons` counted by cause: label → count, every cause present, in the order of the causes. */
function noVerdictCauses(reasons) {
  const counts = new Map(NO_VERDICT_CAUSES.map((cause) => [NO_VERDICT_LABELS[cause] ?? cause, 0]));
  for (const reason of reasons) {
    const cause = noVerdictCause(reason);
    const label = NO_VERDICT_LABELS[cause] ?? cause;
    counts.set(label, counts.get(label) + 1);
  }
  return counts;
}

/** The first line of the report: the mode and the keys of config.preflight, as the config has them. */
function preflightConfigLine(config) {
  const block = config.preflight;
  if (!block) return "preflight: off (no preflight block in the config)";
  const mode = { true: "on", shadow: "shadow" }[String(block.enabled)] ?? "off";
  const key = (name) => block[name] ?? PREFLIGHT_DEFAULTS[name];
  return (
    `preflight: ${mode} · checks ${key("checks").join(", ")} · concurrency ${key("concurrency")} · ` +
    `maxAgeMinutes ${key("maxAgeMinutes")} · maxPendingMinutes ${key("maxPendingMinutes")}`
  );
}

/** The counter lines of the report (state.preflightStats), or one line when nothing was counted. */
function preflightCounterLines(stats) {
  if (!stats) return ["counters: none (no preflight was counted on this base)"];
  const n = (key) => Number(stats[key]) || 0;
  return [
    `counters since ${fmtTime(stats.since)}:`,
    `  started ${n("started")} · abandoned ${n("abandoned")} (dropped before a verdict: runs, and ` +
      "waits whose PR went into a candidate)",
    `  verdicts: green ${n("green")} · red ${n("red")} · with a verdict ${n("green") + n("red")}`,
    `  admitted without a verdict, with a preflight-infra event: ${n("infra")}`,
    `  greens re-run on a moved tip after maxAgeMinutes (expired): ${n("expired")}`,
    `  against the queue: false red ${n("falseRed")} · caught ${n("caught")} · missed ${n("missed")}`,
  ];
}

/** The entry lines of the report (state.preflight): how many per status, and why the infra ones. */
function preflightEntryLines(stored) {
  const entries = Object.values(stored ?? {});
  if (!entries.length) return ["entries now: none"];
  const of = (status) => entries.filter((entry) => entry?.status === status);
  const infra = of("infra");
  const lines = [
    `entries now: ${of("testing").length} testing · ${of("queued").length} queued · ` +
      `${of("green").length} green · ${of("red").length} red · ${infra.length} without a verdict`,
  ];
  if (infra.length) {
    const causes = [...noVerdictCauses(infra.map((entry) => entry.why))].map(
      ([cause, count]) =>
        `${cause} ${count}${cause === NOT_COMPOSABLE ? " (no event, not counted)" : ""}`
    );
    lines.push(`  without a verdict, by cause: ${causes.join(" · ")}`);
  }
  return lines;
}

/** The two events that say what the queue itself did with a PR, and the word the report prints. */
const RED_OUTCOMES = Object.freeze({ landed: "landed", "culprit-found": "culprit" });

/**
 * What became of the PR of preflight-red event `history[at]`: "landed in <batch>", "culprit in
 * <batch>" or "open". When the tick had already landed or blamed that head before it read the red
 * (the event's `outcome`), it is the event of that type that names the PR BEFORE the red;
 * otherwise the first `landed` or `culprit-found` event that names the PR after it.
 */
function redOutcome(history, at) {
  const event = history[at];
  const [n] = event.prs ?? [];
  const names = (e, type) => e.type === type && (e.prs ?? []).includes(n);
  const found = Object.hasOwn(RED_OUTCOMES, event.outcome)
    ? (history.slice(0, at).findLast((e) => names(e, event.outcome)) ?? { type: event.outcome })
    : history.slice(at + 1).find((e) => Object.keys(RED_OUTCOMES).some((t) => names(e, t)));
  return found ? `${RED_OUTCOMES[found.type]} in ${found.batchId ?? "?"}` : "open";
}

/**
 * One line per preflight-red event of `history` (oldest first), all of it from the event, so the
 * line is whole after the entry is gone: the PR, the preflight id, the head the run tested, the
 * preflight commit (its checks page shows the failed step), the base, the failed checks, and
 * what became of the PR (redOutcome). An event written without `head` gets it from the stored
 * entry (`stored`: state.preflight) while that entry is still the red of the same run; the first
 * error is printed from that entry too, and only then.
 */
function preflightRedLines(history, stored) {
  const lines = [];
  history.forEach((event, at) => {
    if (event.type !== "preflight-red") return;
    const [n] = event.prs ?? [];
    const entry = stored?.[String(n)];
    const sameRun = entry?.status === "red" && isSha(event.sha) && entry.candidateSha === event.sha;
    const head = isSha(event.head) ? event.head : sameRun ? entry.head : null;
    const checks = (event.failedChecks ?? []).map((check) => sanitizeTitle(check?.name));
    const base = /\bbase ([0-9a-f]{7,40})\b/.exec(String(event.detail ?? ""))?.[1] ?? "?";
    lines.push(
      `  ${fmtTime(event.at)}  #${n} ${event.batchId ?? "?"}  ` +
        `${head ? `head ${short(head)}  ` : ""}` +
        `${isSha(event.sha) ? `commit ${short(event.sha)}  ` : ""}base ${base}  ` +
        `${checks.filter(Boolean).join(", ") || "?"}  →  ${redOutcome(history, at)}`
    );
    if (sameRun && entry.error) lines.push(`      first error: ${sanitizeTitle(entry.error)}`);
  });
  return lines;
}

/**
 * `preflight --base <branch>`: the report of the pre-admission of one base, from its state
 * document alone (the counters of state.preflightStats, the entries of state.preflight, the
 * preflight-infra and preflight-red events of the stored history). It reads nothing else and
 * writes nothing. The counters are printed whatever the mode: they outlive a turn-off.
 */
async function cmdPreflight(ctx) {
  const { gh, config, flags, positionals, out } = ctx;
  if (positionals.length) throw new UsageError("preflight takes no positional arguments");
  if (!flags.base) throw new UsageError("preflight needs --base <branch>");
  const base = requireManagedBase(config, flags.base);
  const state = await loadState(gh, base);
  for (const line of preflightReport({ base, state, config })) out(line);
  return 0;
}

/**
 * The lines `preflight --base <branch>` prints for `state` (the state document of `base`, or
 * null when the base has none) under `config`. Pure: it reads its arguments and nothing else.
 * @param {{base: string, state: object|null, config: object}} input
 * @returns {string[]}
 */
export function preflightReport({ base, state, config }) {
  const lines = [`== ${base}`, preflightConfigLine(config)];
  if (!state) return [...lines, "state: none yet (the queue has not run on this base)"];
  lines.push(...preflightCounterLines(state.preflightStats));
  lines.push(...preflightEntryLines(state.preflight));
  const history = state.history ?? [];
  const infra = history.filter((event) => event.type === "preflight-infra");
  lines.push(`preflight-infra events in the stored history: ${infra.length}`);
  if (infra.length) {
    const causes = [...noVerdictCauses(infra.map((event) => event.detail))]
      .filter(([cause]) => cause !== NOT_COMPOSABLE)
      .map(([cause, count]) => `${cause} ${count}`);
    lines.push(`  by cause: ${causes.join(" · ")}`);
  }
  const reds = history.filter((event) => event.type === "preflight-red").length;
  lines.push(`preflight-red events in the stored history: ${reds}`);
  if (!reds) return lines;
  lines.push(
    ...preflightRedLines(history, state.preflight),
    "  what became of a red: the event of the stored history that names its PR after the red, or " +
      "before it in the same tick (landed, culprit-found); a landing at the head of the red is " +
      "what false red counts",
    "the stored history holds the last 200 events; older ones: npm run queue -- history --archive " +
      `--since <YYYY-MM-DD> --base ${base}`
  );
  return lines;
}

/** The git common dir of the checkout the CLI runs in (null outside a repository). */
async function gitCommonDir(exec) {
  try {
    const res = await exec("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
    return String(res.stdout ?? "").trim() || null;
  } catch {
    return null;
  }
}

/**
 * `ready` and `approve` (ready.mjs) with the CLI's context plus: the chain checker (git in the
 * current checkout; deps.chain replaces it, null skips the chain), the Sonar fetch (deps.fetch),
 * the review plan source and output directories (next to the main checkout unless --plans / --out).
 */
async function runReadyCommand(command, ctx, deps) {
  if (ctx.positionals.length) throw new UsageError(`${command} takes no positional arguments`);
  const eligibility = { ...(await import("./eligibility.mjs")), ...(ctx.eligibility ?? {}) };
  const common = await gitCommonDir(deps.exec ?? defaultExec);
  const home = common ? join(common, "..") : process.cwd();
  // The central keeps the holds in the default directory of the lists, whatever --out says.
  const readyDir = deps.readyDir ?? defaultReadyDir(home);
  const outDir = deps.outDir ?? readyDir;
  const holdsPath = ctx.flags.holds ? resolve(ctx.flags.holds) : join(readyDir, "holds.txt");
  const reloadHolds = () => loadHolds(holdsPath, { required: Boolean(ctx.flags.holds) });
  const readyCtx = {
    ...ctx,
    eligibility,
    chain:
      deps.chain === undefined
        ? createChainChecker({ createGit, cwd: deps.cwd ?? process.cwd() })
        : deps.chain,
    graphql: deps.graphql ?? graphqlVia(ctx.gh),
    counter: deps.counter ?? ctx.gh.requestCounter ?? null,
    fetchFn: deps.fetch ?? globalThis.fetch,
    loadPlans: () =>
      ctx.flags.plans ? resolve(ctx.flags.plans) : remoteReviewPlans(common, ctx.err),
    holds: reloadHolds(),
    reloadHolds,
    readyDir,
    defaultOutDir: outDir,
    loadState: (base) => loadState(ctx.gh, base),
    usage: (message) => new UsageError(message),
  };
  return command === "ready" ? cmdReady(readyCtx) : cmdApproveList(readyCtx);
}

/** GitHub's compare API returns at most this many files: a longer list is incomplete. */
const COMPARE_MAX_FILES = 300;

/**
 * The files of base...sha (the PR's own change at that head), or null when GitHub cannot say:
 * the entry then keeps the final files and is marked filesAt "final-head" (approximate). A head
 * already in the base (landed since, status "behind" or "identical") has an empty three-dot diff
 * that says nothing about the change, so it counts as unknown too.
 */
async function compareFiles(gh, baseRef, sha) {
  let res;
  try {
    res = await gh.request("GET", `/repos/${gh.owner}/${gh.repo}/compare/${baseRef}...${sha}`);
  } catch {
    return null; // a vanished commit or a refused compare: approximate, never fatal
  }
  if (["behind", "identical"].includes(res.data?.status)) return null;
  const files = (res.data?.files ?? []).map((f) => ({
    path: f.filename,
    additions: f.additions ?? 0,
    deletions: f.deletions ?? 0,
    changeType: String(f.status ?? "modified").toUpperCase(),
  }));
  if (!files.length) return null;
  return { files, complete: files.length < COMPARE_MAX_FILES };
}

/**
 * `approval-shadow` (plan A.1): every entry of the queue label on one base in the days asked
 * for, classified in shadow (approval-shadow.mjs), as JSON lines on stdout; --summary prints one
 * JSON object instead. Reads the pull requests through GraphQL and the queue's history from the
 * state file's commits (the same budget as `history --archive`). Writes nothing.
 */
async function cmdApprovalShadow(ctx) {
  const { gh, config, flags, positionals, out, err, now } = ctx;
  if (positionals.length) throw new UsageError("approval-shadow takes no positional arguments");
  const days = archiveDays({ ...flags, limit: undefined });
  let base;
  if (flags.base) base = requireManagedBase(config, flags.base);
  else {
    const { bases } = await discoverBases(ctx);
    if (bases.length !== 1) {
      throw new UsageError(`approval-shadow reads one base: pass --base (${bases.join(", ")})`);
    }
    [base] = bases;
  }
  const range = archiveRange(days);
  const archive = await readArchive({ gh, base, ...days });
  for (const warning of archive.warnings) err(`warning: ${warning}`);
  const graphql = async (query, variables) => {
    const res = await gh.request("POST", "/graphql", { body: { query, variables } });
    if (res.data?.errors?.length) {
      throw new Error(`GraphQL: ${res.data.errors.map((e) => e.message).join("; ")}`);
    }
    return res.data?.data ?? {};
  };
  const pulls = await collectPulls(graphql, {
    owner: gh.owner,
    repo: gh.repo,
    base,
    since: range.from,
    until: range.to,
    label: config.label,
    today: now().slice(0, 10),
    compare: (baseRef, sha) => compareFiles(gh, baseRef, sha),
  });
  const partial = pulls.filter((p) => !p.timelineComplete).map((p) => `#${p.number}`);
  if (partial.length) err(`warning: timeline cut at 250 events for ${partial.join(", ")}`);
  const entries = buildEntries(pulls, archive.events, {
    config,
    since: range.from,
    until: range.to,
  });
  if (flags.summary) out(JSON.stringify(summarize(entries), null, 2));
  else for (const entry of entries) out(JSON.stringify(entry));
  return 0;
}

// ───────────────────────────── entry ─────────────────────────────

/**
 * @param {string[]} argv   arguments after `cli.mjs`
 * @param {{gh?: object, out?: (line: string) => void, err?: (line: string) => void,
 *          config?: object, now?: () => string, exec?: (cmd: string, args: string[])
 *          => Promise<{stdout: string}>, apiUrl?: string, eligibility?: object,
 *          env?: Record<string, string|undefined>, sleep?: (ms: number) => Promise<void>,
 *          confirmTimeoutMs?: number, confirmIntervalMs?: number}} [deps]
 *   injected in tests: gh (API client), exec (replaces `gh` the binary), apiUrl (client base),
 *   eligibility (replaces ./eligibility.mjs), env (replaces process.env), sleep and the
 *   confirmation timeout/interval of pause/resume; for ready/approve: chain (chain checker, null
 *   = no chain check), fetch (SonarCloud), cwd (git checkout), outDir (default --out)
 * @returns {Promise<number>} exit code
 */
export async function runCli(argv, deps = {}) {
  const out = deps.out ?? ((line) => process.stdout.write(`${line}\n`));
  const err = deps.err ?? ((line) => process.stderr.write(`${line}\n`));
  const now = deps.now ?? (() => new Date().toISOString());
  const env = deps.env ?? process.env;
  let parsed;
  try {
    parsed = parseArgs(argv);
  } catch (error) {
    err(`error: ${error.message}`);
    err(USAGE);
    return 2;
  }
  const { command, positionals, flags } = parsed;
  if (flags.help || command === "help") {
    out(USAGE);
    return 0;
  }
  if (!command || !COMMANDS.includes(command)) {
    err(command ? `error: unknown command ${command}` : "error: missing command");
    err(USAGE);
    return 2;
  }
  const extra = Object.keys(flags).filter(
    (f) => f !== "repo" && !ALLOWED_FLAGS[command].includes(`--${f}`)
  );
  if (extra.length) {
    err(`error: ${command} does not accept --${extra[0]}`);
    err(USAGE);
    return 2;
  }
  try {
    const config =
      deps.config ??
      loadConfig(env.OMNI_QUEUE_CONFIG ? resolve(env.OMNI_QUEUE_CONFIG) : DEFAULT_CONFIG_PATH);
    const gh = deps.gh ?? (await buildClient(flags, deps));
    const ctx = {
      gh,
      config,
      flags,
      positionals,
      out,
      err,
      now,
      eligibility: deps.eligibility,
      sleep: deps.sleep ?? defaultSleep,
      confirmTimeoutMs: deps.confirmTimeoutMs ?? CONFIRM_TIMEOUT_MS,
      confirmIntervalMs: deps.confirmIntervalMs ?? CONFIRM_INTERVAL_MS,
    };
    switch (command) {
      case "status":
        if (positionals.length) throw new UsageError("status takes no positional arguments");
        return await cmdStatus(ctx);
      case "history":
        if (positionals.length) throw new UsageError("history takes no positional arguments");
        return await cmdHistory(ctx);
      case "add":
        return await cmdLabel(ctx, true);
      case "remove":
        return await cmdLabel(ctx, false);
      case "pause":
      case "resume":
      case "bless":
        return await cmdDispatch(ctx, command);
      case "why":
        return await cmdWhy(ctx);
      case "preflight":
        return await cmdPreflight(ctx);
      case "ready":
      case "approve":
        return await runReadyCommand(command, ctx, deps);
      case "approval-shadow":
        return await cmdApprovalShadow(ctx);
    }
  } catch (error) {
    if (error instanceof UsageError) {
      err(`error: ${error.message}`);
      err(USAGE);
      return 2;
    }
    err(`error: ${error.message}`);
    return 1;
  }
  return 1;
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  runCli(process.argv.slice(2)).then((code) => {
    process.exitCode = code;
  });
}

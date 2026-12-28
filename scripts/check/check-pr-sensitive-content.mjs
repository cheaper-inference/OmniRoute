#!/usr/bin/env node
// Read every commit of a pull request for content that runs at install, build or test time, or
// that hides what it does, and turn the PR red until someone has read it.
//
// WHY: a PR is reviewed as one net diff, but CI and every reviewer's machine run each commit's
// files. A commit can add an install hook, an extensionless executable or a loader in a build
// config and a later commit can take most of it out again, so the net diff looks harmless. This
// gate reads the commits one by one and the net diff once.
//
// Rules (each finding names the commit, the file and the line):
//   lifecycle-script   an npm lifecycle script (preinstall, install, postinstall, prepare, ...) or
//                      a "bin" entry added or changed in any package.json, or a package turned on
//                      in "allowScripts". A literal copy of a lifecycle script that a package.json
//                      of the base branch has, or once had, is accepted; a bin or allowScripts
//                      entry is accepted only when a package.json of the base has it today.
//   extensionless-file a new file with no extension (outside the usual LICENSE, Dockerfile, ...),
//                      or a new executable file with a #! line outside scripts/, bin/ and .husky/.
//   obfuscated-line    a base64 or hex run of 200+ characters (URLs and data: URIs aside), 32+ \x / \u
//                      escapes in one line, or a 1,000+ character JavaScript or TypeScript line
//                      with almost no spaces.
//   config-code        eval, new Function, createRequire, child_process, spawn/exec, fetch or a
//                      raw socket in a build, lint or test config file.
//   fetch-and-run      curl or wget piped to a shell, irm piped to iex and, outside tests, reads
//                      of SSH keys or of the user's npm credentials file and the whole
//                      process.env serialized (security tests carry these as fixtures). Markdown,
//                      docs/ and the UI catalogs are skipped by this rule; Markdown and docs/ by
//                      obfuscated-line too.
//   copied-commit      a commit whose subject is the subject of another author's commit on the
//                      base branch, or that copies a base commit's subject and author date, and
//                      whose patch differs from that commit's (an identical rebase is not a copy).
//                      Advisory: a warning, never a failure. The content rules above already read
//                      the copied commit itself; a rebased stack whose patch changed lands here too.
//
// The workflow runs the copy of this file from the base branch, so a pull request cannot change
// the check that judges it. The script imports nothing from the repository for that reason.
//
// Waiver: the owner's protected-approved label waives the findings only on the head the merge
// queue approved, by the rule the queue applies before it lands a protected PR (approvalFor in
// scripts/merge-queue/eligibility.mjs): the latest "labeled" event of the label is by an approver,
// and the head carries the queue's omni-queue/protected-approval status, written for that label.
// The approvers come from config/merge-queue/config.json on the base branch. A push after the
// label leaves the new head without that status, so the label has to be applied again. When the
// API does not answer, nothing is waived. Labels, timeline and statuses are read live, so a re-run
// after the label sees them.
//
// Release pull request: a release/vX.Y.Z branch of this repository into main lists the findings as
// warnings, in the log and in the summary, and does not fail on them. Its diff is the whole cycle,
// reviewed pull request by pull request on the way into the release branch, and the waiver above
// cannot serve it: the queue records approvals only on pull requests into a release branch. The
// repositories and the two branch names come from the event payload of the run. A fork branch with
// the same name, any other head or base, and a range git cannot read keep failing.
//
// Usage (CI, in a pull_request job with full history and the base branch fetched):
//   PR_HEAD_SHA=<sha> PR_NUMBER=<n> GITHUB_REPOSITORY=<owner/repo> GH_TOKEN=<token> \
//     node check-pr-sensitive-content.mjs --base=origin/<base> --summary-file=<path>
//   node check-pr-sensitive-content.mjs --base=<ref> --head=<ref> [--no-waiver] [--json]
// Exit: 1 when a finding is not waived (or git cannot read the range), 0 otherwise.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { realpathSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const TAG = "[pr-sensitive-content]";
const MAX_COMMITS = 250;
const MAX_REPORTED = 40;
const WAIVER_LABEL = "protected-approved";
/**
 * The commit status the merge queue writes on the head when an approver applies the
 * protected-approved label: APPROVAL_CONTEXTS.protected in scripts/merge-queue/contracts.mjs,
 * copied because this file imports nothing from the repository (a unit test keeps them equal).
 */
export const PROTECTED_APPROVAL_CONTEXT = "omni-queue/protected-approval";
/** Clock tolerance between the label event and its status, as in approvalFor. */
const STATUS_BEFORE_LABEL_TOLERANCE_MS = 60 * 1000;
const MAX_API_PAGES = 10;
const QUEUE_CONFIG_PATH = "config/merge-queue/config.json";
const RELEASE_BRANCH = /^release\/v\d+\.\d+\.\d+$/;
/** Rules reported as warnings: they point at something to read but never fail the job. */
const ADVISORY_RULES = new Set(["copied-commit"]);

export const LIFECYCLE_KEYS = Object.freeze([
  "preinstall",
  "install",
  "postinstall",
  "preuninstall",
  "uninstall",
  "postuninstall",
  "prepublish",
  "preprepare",
  "prepare",
  "postprepare",
  "prepublishOnly",
  "prepack",
  "postpack",
  "dependencies",
]);

const EXTENSIONLESS_OK = new Set([
  "LICENSE",
  "LICENCE",
  "COPYING",
  "NOTICE",
  "AUTHORS",
  "CODEOWNERS",
  "README",
  "CHANGELOG",
  "VERSION",
  "Dockerfile",
  "Makefile",
  "Procfile",
  "Caddyfile",
  "Jenkinsfile",
  "Vagrantfile",
  "Gemfile",
  "Brewfile",
]);
const EXECUTABLE_DIRS = ["scripts/", "bin/", ".husky/"];
const NO_SCAN_FILES =
  /(^|\/)(package-lock\.json|npm-shrinkwrap\.json|yarn\.lock|pnpm-lock\.yaml|bun\.lockb?)$|\.(svg|snap|map|png|jpe?g|gif|webp|ico|woff2?|ttf|pdf)$/i;
const DOC_FILES = /\.(md|mdx)$|^docs\//i;
const CATALOG_FILES = /^src\/i18n\//;
const TEST_FILES = /^tests\/|\.test\.[cm]?[jt]sx?$/;
const DATA_URI_RE = /data:[\w/+.-]+;base64,[A-Za-z0-9+/=]+/g;
const JS_FILES = /\.(m?js|cjs|jsx|m?ts|cts|tsx)$/i;
const CONFIG_FILE =
  /^(postcss|next|vite|vitest|playwright|tailwind|tsup|eslint|prettier|babel|webpack|rollup|jest|svelte|astro|nuxt|stylelint|commitlint)(\.[\w-]+)*\.config\.[cm]?[jt]s$|^\.(babelrc|eslintrc|prettierrc|stylelintrc|lintstagedrc)\.[cm]?js$|^lint-staged\.config\.[cm]?js$/;

const BLOB_RE = /[A-Za-z0-9+/=_-]{200,}/;
const ESCAPE_RE = /\\x[0-9a-fA-F]{2}|\\u[0-9a-fA-F]{4}/g;
const CONFIG_CODE_RE =
  /\beval\s*\(|\bnew\s+Function\s*\(|\bcreateRequire\b|\bchild_process\b|\b(?:execSync|execFileSync|spawnSync|execFile|spawn|fork|exec)\s*\(|\bfetch\s*\(|\bhttps?\.(?:get|request)\s*\(|\bnet\.(?:connect|createConnection)\s*\(|\bdgram\b/;
// The first two apply everywhere; the rest are skipped in tests, whose guards use them as fixtures.
const FETCH_AND_RUN = [
  [
    /\b(?:curl|wget)\b[^\n|]*\|\s*(?:sudo\s+)?(?:ba|z|da)?sh\b/,
    "downloads a script and pipes it to a shell",
  ],
  [
    /\b(?:irm|iwr|Invoke-RestMethod|Invoke-WebRequest)\b[^\n|]*\|\s*(?:iex|Invoke-Expression)\b/i,
    "downloads a script and pipes it to Invoke-Expression",
  ],
  [
    /\.ssh\/(?:id_|authorized_keys|known_hosts)|["'\x60]~\/\.ssh\b/,
    "reads SSH keys or SSH configuration",
  ],
  [
    /~\/\.npmrc\b|\b(?:readFileSync|readFile|createReadStream)\s*\([^)\n]*\.npmrc/,
    "reads an npm credentials file",
  ],
  [/JSON\.stringify\(\s*process\.env\s*\)/, "serializes the whole process environment"],
];
const PIPE_RULES = 2;
const URL_RE = /\bhttps?:\/\/[^\s"'\x60<>)]+/g;

function git(args, cwd) {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    maxBuffer: 512 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
}

function tryGit(args, cwd) {
  try {
    return git(args, cwd);
  } catch {
    return null;
  }
}

function readJsonAt(rev, file, cwd) {
  const text = tryGit(["show", `${rev}:${file}`], cwd);
  if (text === null) return null;
  try {
    const value = JSON.parse(text);
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

/**
 * What the package.json files of the base tree already carry: lifecycle scripts, bin values and
 * allowScripts entries, plus a lookup of the base history for entries an older version had.
 */
export function baseManifestEntries(base, cwd) {
  const scripts = new Set();
  const bins = new Set();
  const allow = new Set();
  const files = git(["ls-tree", "-r", "--name-only", base], cwd)
    .split("\n")
    .filter((f) => f && path.posix.basename(f) === "package.json" && !f.includes("node_modules/"));
  for (const file of files) {
    const pkg = readJsonAt(base, file, cwd);
    if (!pkg) continue;
    const pkgScripts = pkg.scripts && typeof pkg.scripts === "object" ? pkg.scripts : {};
    for (const key of LIFECYCLE_KEYS) {
      if (typeof pkgScripts[key] === "string") scripts.add(`${key}\0${pkgScripts[key]}`);
    }
    if (pkg.bin !== undefined) bins.add(JSON.stringify(pkg.bin));
    const pkgAllow =
      pkg.allowScripts && typeof pkg.allowScripts === "object" ? pkg.allowScripts : {};
    for (const [name, value] of Object.entries(pkgAllow))
      allow.add(`${name}\0${JSON.stringify(value)}`);
  }
  const seen = new Map();
  /** True when the base history once added this exact lifecycle script to a package.json. */
  const inHistory = (key, value) => {
    const needle = `${JSON.stringify(key)}: ${JSON.stringify(value)}`;
    if (!seen.has(needle)) {
      const hit = tryGit(
        ["log", "-1", "--format=%h", "-S", needle, base, "--", ":(glob)**/package.json"],
        cwd
      );
      seen.set(needle, Boolean(hit && hit.trim()));
    }
    return seen.get(needle);
  };
  return { scripts, bins, allow, inHistory };
}

/** Subject → author date, author email and sha of every non-merge commit on the base branch. */
export function baseSubjects(base, cwd) {
  const map = new Map();
  const log = git(["log", "--no-merges", "--format=%s%x1f%aI%x1f%ae%x1f%h", base], cwd);
  for (const line of log.split("\n")) {
    const [subject, date, email, sha] = line.split("\x1f");
    if (!subject || subject.length < 25 || /^(Merge|Revert)\b/.test(subject)) continue;
    if (!map.has(subject)) map.set(subject, { date, email, sha });
  }
  return map;
}

/** Files changed between two revisions: [{status, oldMode, newMode, file}]. */
function changedFiles(from, to, cwd) {
  const raw = git(["diff", "--raw", "-z", "--no-renames", from, to], cwd);
  const parts = raw.split("\0");
  const files = [];
  for (let i = 0; i + 1 < parts.length; i += 2) {
    const meta = parts[i].trim();
    if (!meta.startsWith(":")) continue;
    const [oldMode, newMode, , , status] = meta.slice(1).split(/\s+/);
    files.push({ status: status[0], oldMode, newMode, file: parts[i + 1] });
  }
  return files;
}

/** Added lines between two revisions: Map file → [{line, text}]. */
function addedLines(from, to, cwd) {
  const patch = git(
    ["diff", "--unified=0", "--no-color", "--no-ext-diff", "--no-renames", from, to],
    cwd
  );
  const out = new Map();
  let file = null;
  let lineNo = 0;
  for (const line of patch.split("\n")) {
    if (line.startsWith("+++ ")) {
      file = line.startsWith("+++ b/") ? line.slice(6) : null;
      if (file && !out.has(file)) out.set(file, []);
      continue;
    }
    const hunk = /^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(line);
    if (hunk) {
      lineNo = Number(hunk[1]);
      continue;
    }
    if (file && line.startsWith("+")) {
      out.get(file).push({ line: lineNo, text: line.slice(1) });
      lineNo++;
    }
  }
  return out;
}

function packageFindings(from, to, file, known, cwd) {
  const findings = [];
  const before = readJsonAt(from, file, cwd) ?? {};
  const after = readJsonAt(to, file, cwd);
  if (!after) return findings;
  const oldScripts = before.scripts && typeof before.scripts === "object" ? before.scripts : {};
  const newScripts = after.scripts && typeof after.scripts === "object" ? after.scripts : {};
  for (const key of LIFECYCLE_KEYS) {
    const value = newScripts[key];
    if (typeof value !== "string" || value === oldScripts[key]) continue;
    if (known.scripts.has(`${key}\0${value}`) || known.inHistory(key, value)) continue;
    findings.push({
      rule: "lifecycle-script",
      file,
      detail: `scripts.${key} = ${JSON.stringify(value).slice(0, 160)}`,
    });
  }
  if (
    after.bin !== undefined &&
    JSON.stringify(after.bin) !== JSON.stringify(before.bin) &&
    !known.bins.has(JSON.stringify(after.bin))
  ) {
    findings.push({
      rule: "lifecycle-script",
      file,
      detail: `bin = ${JSON.stringify(after.bin).slice(0, 160)}`,
    });
  }
  const oldAllow =
    before.allowScripts && typeof before.allowScripts === "object" ? before.allowScripts : {};
  const newAllow =
    after.allowScripts && typeof after.allowScripts === "object" ? after.allowScripts : {};
  for (const [name, value] of Object.entries(newAllow)) {
    // Only today's entries count: an install script the base turned off stays off.
    const copied = known.allow.has(`${name}\0${JSON.stringify(value)}`);
    if (value && !oldAllow[name] && !copied) {
      findings.push({ rule: "lifecycle-script", file, detail: `allowScripts turns on ${name}` });
    }
  }
  return findings;
}

function lineFindings(file, lines) {
  const findings = [];
  if (NO_SCAN_FILES.test(file)) return findings;
  const base = path.posix.basename(file);
  const isConfig = CONFIG_FILE.test(base);
  const isDoc = DOC_FILES.test(file);
  const isCatalog = CATALOG_FILES.test(file);
  const isTest = TEST_FILES.test(file);
  const isJs = JS_FILES.test(file);
  for (const { line, text } of lines) {
    if (isDoc) {
      // Markdown is not executed; long encoded runs there are badges and data URIs.
    } else if (BLOB_RE.test(text.replace(DATA_URI_RE, "").replace(URL_RE, ""))) {
      findings.push({
        rule: "obfuscated-line",
        file,
        line,
        detail: "a base64 or hex run of 200+ characters",
      });
    } else if ((text.match(ESCAPE_RE) || []).length >= 32) {
      findings.push({
        rule: "obfuscated-line",
        file,
        line,
        detail: "32+ \\x or \\u escapes in one line",
      });
    } else if (isJs && text.length >= 1000 && (text.match(/\s/g) || []).length < text.length / 50) {
      findings.push({
        rule: "obfuscated-line",
        file,
        line,
        detail: `a ${text.length}-character line`,
      });
    }
    if (isConfig && CONFIG_CODE_RE.test(text)) {
      findings.push({ rule: "config-code", file, line, detail: text.trim().slice(0, 160) });
    }
    if (!isDoc && !isCatalog) {
      const rules = isTest ? FETCH_AND_RUN.slice(0, PIPE_RULES) : FETCH_AND_RUN;
      for (const [re, what] of rules) {
        if (re.test(text)) findings.push({ rule: "fetch-and-run", file, line, detail: what });
      }
    }
  }
  return findings;
}

function fileFindings(entry, to, cwd) {
  const { status, newMode, file } = entry;
  if (status !== "A") return [];
  const base = path.posix.basename(file);
  const findings = [];
  if (!base.startsWith(".") && !base.includes(".") && !EXTENSIONLESS_OK.has(base)) {
    findings.push({ rule: "extensionless-file", file, detail: "new file with no extension" });
  } else if (
    newMode === "100755" &&
    !EXECUTABLE_DIRS.some((dir) => file.startsWith(dir)) &&
    (tryGit(["show", `${to}:${file}`], cwd) ?? "").startsWith("#!")
  ) {
    findings.push({
      rule: "extensionless-file",
      file,
      detail: "new executable script outside scripts/, bin/ and .husky/",
    });
  }
  return findings;
}

/** Findings for the change from one revision to another. */
export function analyzeChange(from, to, { cwd, known }) {
  const findings = [];
  for (const entry of changedFiles(from, to, cwd)) {
    findings.push(...fileFindings(entry, to, cwd));
    if (entry.status !== "D" && path.posix.basename(entry.file) === "package.json") {
      findings.push(...packageFindings(from, to, entry.file, known, cwd));
    }
  }
  for (const [file, lines] of addedLines(from, to, cwd))
    findings.push(...lineFindings(file, lines));
  return findings;
}

/** Every finding of a pull request: each non-merge commit, then the net diff. */
export function analyzePullRequest({ base, head, cwd = process.cwd(), subjects, manifests }) {
  const mergeBase = git(["merge-base", base, head], cwd).trim();
  const commits = git(["rev-list", "--reverse", "--no-merges", `${base}..${head}`], cwd)
    .split("\n")
    .filter(Boolean);
  const checked = commits.slice(-MAX_COMMITS);
  const entries = manifests ?? baseManifestEntries(base, cwd);
  const known = subjects ?? baseSubjects(base, cwd);
  const findings = [];
  for (const sha of checked) {
    const short = sha.slice(0, 12);
    const parent = tryGit(["rev-parse", "--verify", "-q", `${sha}^`], cwd)?.trim();
    if (!parent) continue;
    for (const f of analyzeChange(parent, sha, { cwd, known: entries }))
      findings.push({ ...f, commit: short });
    const [subject, date, email] = git(["show", "-s", "--format=%s%x1f%aI%x1f%ae", sha], cwd)
      .trim()
      .split("\x1f");
    const copied = known.get(subject);
    const sameDate = copied?.date === date;
    // The same author reusing a subject (a batch of identical maintenance commits) is not a copy,
    // and neither is a commit whose patch is the base commit's (a rebase or a cherry-pick).
    if (
      copied &&
      (sameDate || copied.email !== email) &&
      patchId(sha, cwd) !== patchId(copied.sha, cwd)
    ) {
      findings.push({
        rule: "copied-commit",
        commit: short,
        file: "",
        detail: `subject copies base commit ${copied.sha}${sameDate ? " and its author date" : ""}`,
      });
    }
  }
  for (const f of analyzeChange(mergeBase, head, { cwd, known: entries }))
    findings.push({ ...f, commit: "net" });
  return { commits: commits.length, checked: checked.length, findings: dedupe(findings) };
}

/** Stable patch id of one commit, or "" when it has none (an empty commit). */
function patchId(sha, cwd) {
  const patch = tryGit(["show", "--format=", sha], cwd) ?? "";
  if (!patch) return `empty:${sha}`;
  const out = execFileSync("git", ["patch-id", "--stable"], {
    cwd,
    input: patch,
    encoding: "utf8",
    maxBuffer: 512 * 1024 * 1024,
  });
  return out.split(" ")[0] || `none:${sha}`;
}

function dedupe(findings) {
  const seen = new Set();
  const out = [];
  for (const f of findings) {
    const key = `${f.rule}\0${f.file}\0${f.line ?? ""}\0${f.detail}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(f);
  }
  return out;
}

/** Escape the data part of a workflow command, so a path cannot start a new command line. */
export function escapeCommandData(value) {
  return String(value).replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
}

function escapeProperty(value) {
  return escapeCommandData(value).replaceAll(":", "%3A").replaceAll(",", "%2C");
}

async function prLabels() {
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPOSITORY;
  const number = process.env.PR_NUMBER;
  if (!token || !repo || !/^\d+$/.test(String(number ?? ""))) return null;
  try {
    const res = await fetch(
      `https://api.github.com/repos/${repo}/issues/${number}/labels?per_page=100`,
      {
        headers: { authorization: `Bearer ${token}`, accept: "application/vnd.github+json" },
      }
    );
    if (!res.ok) return null;
    const body = await res.json();
    return Array.isArray(body) ? body.map((label) => label?.name).filter(Boolean) : null;
  } catch {
    return null;
  }
}

const lower = (value) => String(value ?? "").toLowerCase();
const toMs = (iso) => {
  const ms = Date.parse(String(iso ?? ""));
  return Number.isFinite(ms) ? ms : null;
};
const escapeRegExp = (text) => String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function isApprover(config, login) {
  return Boolean(login) && config.approvers.some((a) => lower(a) === lower(login));
}

function citesApprover(config, description) {
  const text = String(description ?? "");
  return config.approvers.some((a) =>
    new RegExp(`(?<![A-Za-z0-9-])@?${escapeRegExp(a)}(?![A-Za-z0-9-])`, "i").test(text)
  );
}

/**
 * Whether the waiver label on this PR approves THIS head. Same rule as approvalFor in
 * scripts/merge-queue/eligibility.mjs, read from the raw REST shapes:
 *  - the latest `labeled` event of the label is by an approver, and
 *  - the newest PROTECTED_APPROVAL_CONTEXT status on the head is `success`, written by
 *    `<appSlug>[bot]`, names an approver, and is no more than 60 s older than that event.
 * @param {{ config: { approvers: string[], appSlug: string, protectedApprovalLabel: string },
 *   labels: string[], timeline: any[], statuses: any[] }} input
 * @returns {{ waived: boolean, reason: string | null, actor?: string | null }}
 */
export function verifyWaiver({ config, labels, timeline, statuses }) {
  const label = config.protectedApprovalLabel;
  if (!(labels ?? []).some((name) => lower(name) === lower(label))) {
    return { waived: false, reason: null };
  }
  let event = null;
  let eventMs = -Infinity;
  for (const ev of timeline ?? []) {
    if (ev?.event !== "labeled" || lower(ev.label?.name) !== lower(label)) continue;
    const ms = toMs(ev.created_at);
    if (ms !== null && ms >= eventMs) {
      event = ev;
      eventMs = ms;
    }
  }
  if (!event) return { waived: false, reason: `no "labeled" event for ${label} in the timeline` };
  const actor = event.actor?.login ?? null;
  if (!isApprover(config, actor)) {
    return {
      waived: false,
      actor,
      reason: `${label} was applied by ${actor ?? "an unknown account"}, who is not an approver`,
    };
  }
  let status = null;
  let statusMs = -Infinity;
  for (const s of statuses ?? []) {
    if (s?.context !== PROTECTED_APPROVAL_CONTEXT) continue;
    const ms = toMs(s.created_at);
    if (ms !== null && ms > statusMs) {
      status = s;
      statusMs = ms;
    }
  }
  const bot = `${config.appSlug}[bot]`;
  const fail = (why) => ({ waived: false, actor, reason: why });
  if (!status) {
    return fail(
      `this head has no ${PROTECTED_APPROVAL_CONTEXT} status; after a push the label has to be applied again`
    );
  }
  if (status.state !== "success") {
    return fail(`the newest ${PROTECTED_APPROVAL_CONTEXT} status on this head is ${status.state}`);
  }
  if (lower(status.creator?.login) !== lower(bot)) {
    return fail(
      `the newest ${PROTECTED_APPROVAL_CONTEXT} status was written by ${status.creator?.login ?? "an unknown account"}, not ${bot}`
    );
  }
  if (!citesApprover(config, status.description)) {
    return fail(`the newest ${PROTECTED_APPROVAL_CONTEXT} status names no approver`);
  }
  if (statusMs < eventMs - STATUS_BEFORE_LABEL_TOLERANCE_MS) {
    return fail(
      `the newest ${PROTECTED_APPROVAL_CONTEXT} status is older than the latest ${label} label`
    );
  }
  return { waived: true, actor, reason: null };
}

/** The merge queue's config as the BASE branch has it, or null when it cannot be read. */
function readQueueConfig(base) {
  try {
    const config = JSON.parse(
      execFileSync("git", ["show", `${base}:${QUEUE_CONFIG_PATH}`], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
        maxBuffer: 1 << 20,
      })
    );
    const text = (v) => typeof v === "string" && v.length > 0;
    const ok =
      Array.isArray(config?.approvers) &&
      config.approvers.length > 0 &&
      config.approvers.every(text) &&
      text(config.appSlug) &&
      text(config.protectedApprovalLabel);
    return ok ? config : null;
  } catch {
    return null;
  }
}

function nextPage(link) {
  for (const part of String(link ?? "").split(",")) {
    const match = /^\s*<([^>]+)>\s*;\s*rel="next"\s*$/.exec(part);
    if (match) return match[1];
  }
  return null;
}

/** Every page of a REST list; throws on an error, a non-list answer or too many pages. */
async function githubList(apiPath, token) {
  const items = [];
  let url = `https://api.github.com${apiPath}?per_page=100`;
  for (let page = 0; url; page++) {
    if (page >= MAX_API_PAGES) throw new Error(`${apiPath} has more than ${MAX_API_PAGES} pages`);
    if (new URL(url).origin !== "https://api.github.com") {
      throw new Error(`${apiPath}: the next page is not on api.github.com`);
    }
    const res = await fetch(url, {
      headers: { authorization: `Bearer ${token}`, accept: "application/vnd.github+json" },
    });
    if (!res.ok) throw new Error(`${apiPath}: HTTP ${res.status}`);
    const body = await res.json();
    if (!Array.isArray(body)) throw new Error(`${apiPath}: the answer is not a list`);
    items.push(...body);
    url = nextPage(res.headers.get("link"));
  }
  return items;
}

/** Reads the label, the timeline and the head statuses, then applies verifyWaiver. */
async function checkWaiver(args) {
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  const repo = String(process.env.GITHUB_REPOSITORY ?? "");
  const number = String(process.env.PR_NUMBER ?? "");
  if (!token || !/^[\w.-]+\/[\w.-]+$/.test(repo) || !/^\d+$/.test(number)) {
    return { waived: false, reason: null };
  }
  const labels = await prLabels();
  if (!labels) return { waived: false, reason: "cannot read the PR labels" };
  const config = readQueueConfig(args.base);
  const label = config?.protectedApprovalLabel ?? WAIVER_LABEL;
  if (!labels.some((name) => lower(name) === lower(label))) return { waived: false, reason: null };
  if (!config) {
    return { waived: false, reason: `cannot read ${QUEUE_CONFIG_PATH} from ${args.base}` };
  }
  let head;
  try {
    head = execFileSync("git", ["rev-parse", "--verify", `${args.head}^{commit}`], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return { waived: false, reason: `cannot resolve ${args.head}` };
  }
  try {
    const [timeline, statuses] = await Promise.all([
      githubList(`/repos/${repo}/issues/${number}/timeline`, token),
      githubList(`/repos/${repo}/commits/${head}/statuses`, token),
    ]);
    return verifyWaiver({ config, labels, timeline, statuses });
  } catch (error) {
    return {
      waived: false,
      reason: `cannot read the approval from the GitHub API (${error?.message ?? error})`,
    };
  }
}

/**
 * Whether the run's event payload is the release pull request: release/vX.Y.Z of this repository
 * into its main. Never decided from the title or a label, which anyone who edits the PR can set.
 * @param {any} event the pull_request payload
 * @param {string | undefined} repository GITHUB_REPOSITORY, "owner/name"
 */
export function isReleasePullRequest(event, repository) {
  const { base, head } = event?.pull_request ?? {};
  return (
    Boolean(repository) &&
    base?.repo?.full_name === repository &&
    head?.repo?.full_name === repository &&
    base.ref === "main" &&
    RELEASE_BRANCH.test(head.ref)
  );
}

/** The event payload GitHub wrote for this run, or null outside CI and when it is not JSON. */
function readEvent() {
  try {
    return JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
  } catch {
    return null;
  }
}

function summaryMarkdown(result, waiver, releasePr) {
  const waived = waiver.waived;
  const lines = ["## Sensitive content, commit by commit", ""];
  lines.push(
    `Read ${result.checked} of ${result.commits} commit(s) one by one, then the net diff.`
  );
  if (!result.findings.length) {
    lines.push("", "No finding.");
    return lines.join("\n") + "\n";
  }
  lines.push(
    "",
    waived
      ? `Findings waived by the \`${WAIVER_LABEL}\` label, approved on this head by ${waiver.actor}.`
      : releasePr
        ? "Warnings, not errors: this is the release pull request. Its diff is the whole cycle, " +
          "reviewed pull request by pull request on the way into the release branch, and the merge " +
          "queue records no approval on a pull request into `main`. Read the list before the merge."
        : result.findings.some((f) => !ADVISORY_RULES.has(f.rule))
          ? "Someone has to read these lines before this PR lands."
          : "Advisory only: worth a look, the job does not fail on these.",
    ""
  );
  if (!waived && waiver.reason) {
    lines.push(`The \`${WAIVER_LABEL}\` label does not waive them yet: ${waiver.reason}.`, "");
  }
  lines.push("| Rule | Commit | File | Line | What |", "| --- | --- | --- | --- | --- |");
  const limit = releasePr ? Infinity : MAX_REPORTED;
  for (const f of result.findings.slice(0, limit)) {
    const cell = (v) =>
      String(v ?? "")
        .replaceAll("|", "\\|")
        .replaceAll("\n", " ");
    lines.push(
      `| ${f.rule} | ${f.commit} | ${cell(f.file)} | ${f.line ?? ""} | ${cell(f.detail)} |`
    );
  }
  if (result.findings.length > limit)
    lines.push("", `… and ${result.findings.length - limit} more.`);
  return lines.join("\n") + "\n";
}

function parseArgs(argv) {
  const args = { base: null, head: null, summaryFile: null, waiver: true, json: false };
  for (const arg of argv) {
    if (arg.startsWith("--base=")) args.base = arg.slice(7);
    else if (arg.startsWith("--head=")) args.head = arg.slice(7);
    else if (arg.startsWith("--summary-file=")) args.summaryFile = arg.slice(15);
    else if (arg === "--no-waiver") args.waiver = false;
    else if (arg === "--json") args.json = true;
  }
  args.base ??= process.env.GITHUB_BASE_REF ? `origin/${process.env.GITHUB_BASE_REF}` : null;
  args.head ??= process.env.PR_HEAD_SHA || "HEAD";
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.base) {
    console.log(`${TAG} SKIP: no base ref (pass --base or run in a pull_request job)`);
    return 0;
  }
  let result;
  try {
    result = analyzePullRequest({ base: args.base, head: args.head });
  } catch (error) {
    console.error(
      `${TAG} FAIL: cannot read ${args.base}..${args.head}: ${error?.message ?? error}`
    );
    return 1;
  }
  const blocking = result.findings.filter((f) => !ADVISORY_RULES.has(f.rule));
  const releasePr = args.waiver && isReleasePullRequest(readEvent(), process.env.GITHUB_REPOSITORY);
  const waiver =
    blocking.length && args.waiver && !releasePr
      ? await checkWaiver(args)
      : { waived: false, reason: null };
  const waived = waiver.waived;
  if (args.summaryFile) {
    fs.mkdirSync(path.dirname(args.summaryFile), { recursive: true });
    fs.writeFileSync(args.summaryFile, summaryMarkdown(result, waiver, releasePr));
  }
  if (args.json) {
    console.log(JSON.stringify({ ...result, waived, waiverReason: waiver.reason }, null, 2));
  }
  // Nothing else stops the release pull request on a finding, so its list is never cut short.
  for (const f of result.findings.slice(0, releasePr ? Infinity : MAX_REPORTED)) {
    const where = f.file ? `file=${escapeProperty(f.file)}${f.line ? `,line=${f.line}` : ""},` : "";
    const level = waived || releasePr || ADVISORY_RULES.has(f.rule) ? "warning" : "error";
    console.log(
      `::${level} ${where}title=${escapeProperty(`${TAG} ${f.rule}`)}::${escapeCommandData(`${f.commit}: ${f.detail}`)}`
    );
  }
  if (!result.findings.length) {
    console.log(`${TAG} OK: ${result.checked} commit(s) and the net diff read, no finding.`);
    return 0;
  }
  if (!blocking.length) {
    console.log(`${TAG} OK: ${result.findings.length} advisory finding(s), nothing blocking.`);
    return 0;
  }
  if (waived) {
    console.log(
      `${TAG} OK: ${result.findings.length} finding(s) waived by ${WAIVER_LABEL}, approved on this head by ${waiver.actor}.`
    );
    return 0;
  }
  if (releasePr) {
    console.log(
      `${TAG} OK: ${result.findings.length} finding(s) listed as warnings: this is the release pull request. Read them before the merge.`
    );
    return 0;
  }
  if (waiver.reason) console.log(`${TAG} waiver not verified: ${waiver.reason}.`);
  console.log(
    `${TAG} FAIL: ${blocking.length} blocking finding(s). Read them; the owner's ${WAIVER_LABEL} label waives them once the merge queue has recorded it on this head.`
  );
  return 1;
}

const invokedDirectly = process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename;
if (invokedDirectly) {
  process.exitCode = await main();
}

// scripts/merge-queue/ready.mjs — the owner's block approval, pinned to head SHAs.
//
//   npm run queue -- ready [--base <branch>] [--out <dir>] [--external] [--plans <dir>]
//                          [--holds <file>]
//   npm run queue -- approve --list <file.json> [--only 1,3,5] [--dry-run]
//                            [--class | --include-agent-surface] [--holds <file>]
//
// "ready" lists the open PRs of one managed base that could take the queue label now and do not
// carry it yet: every gate of config.prChecksRequired green on the head, mergeable, no blocking
// label, not held, no release-freeze and no open base-red issue for the base, and a clean chain:
// the PR's head merges onto the base tip plus, in order, every labeled PR whose files cross its
// own (git merge-tree --write-tree, then commit-tree, at each step; exit 1 with a tree written is
// a conflict, anything else an error, and an error never reads as a conflict). Each line also
// says whether the PR needs protected-approved (config.protectedPaths; with
// config.protectedSurfaceFromBase, judged on the landing diff: what merging the head into the
// base tip changes, as the tick and `why` judge it, and a diff that could not be read keeps the
// PR protected), whether it touches an agent-instruction surface (AGENT_SURFACE_GLOBS: the
// owner's explicit OK per PR, left out of the block by default), the CodeQL check and the open
// SonarCloud issues of the PR, and its title. It writes a JSON file with the head SHAs and a
// numbered markdown file for the owner to read; it changes nothing on GitHub and writes no ref in
// the local repository.
//
// SCOPE. By default only our own PRs: author in config.approvers, or a head branch in this
// repository (not a fork). --external lists the others, and only those whose review plan in
// _tasks/pipeline/prs/1-analyzed/<N>-*.plan.md (read-only) says `verdict: merge-ready`
// (LANDING_REVIEW_VERDICTS). A plan with any other verdict puts the PR under "not ready"
// (review-verdict), before any REST request. No plan, a plan without a verdict and a plan marked
// `unanalyzed` are no review: those PRs are left out and counted on one line. The review plans
// of our own PRs are not read.
//
// HELD. A PR with a blocking label (config.blockLabels) or a line "#N reason" in the holds file
// (--holds, default holds.txt next to the lists) is listed as held, with the reason, and stays
// out of the block.
//
// API BUDGET. The token is the owner's, whose hourly REST quota also lands the queue. One run:
// GraphQL pages of 25 PRs (15, then 10, after a 502/504: state, head, base, labels, mergeable,
// author, files, and the check-run rollup of the head); the cheap rules first; REST only for the PRs that pass them (the
// file list, read once per head and kept in cache.json next to the lists, and, with
// config.protectedSurfaceFromBase, the landing diff: one compare request, kept there per head
// and base tip); then the git chain and Sonar. It refuses to start, and stops, below RATE_FLOOR
// remaining (core or graphql) and prints what it spent.
//
// "approve" takes that JSON after the owner's OK: for each chosen item it reads the PR again and
// labels it only when the head is still the SHA of the list, the base is the list's and the PR is
// still ready (the landing diff is read again too), applying protected-approved first when the
// PR needs it now, then the queue label: a PR whose landing diff touches no protected path gets
// the queue label only. It stops at the first problem and prints what it did. The labels are
// applied with the caller's own token (gh), so the approval job of omni-queue.yml records the
// approval for the labeler, as for a label put by hand.

import {
  appendFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { classifyPull, TIERS } from "./approval-shadow.mjs";
import { isManagedBase, validateConfig } from "./config.mjs";
import { readLandingFiles } from "./github.mjs";
import {
  BASE_RED_LABEL,
  CLASS_TOKEN_LABEL,
  LEGACY_CLASS_TOKEN_LABEL,
  FREEZE_LABEL,
  baseRedTitle,
  classTokenLabel,
  commentMarker,
  isProtectedPath,
  isSha,
  sanitizeBase,
  sanitizeTitle,
} from "./contracts.mjs";

export const READY_SCHEMA = "omni-queue-ready/1";
export const CACHE_SCHEMA = "omni-queue-ready-cache/1";
/** Below this many remaining requests (core or graphql), ready and approve do not run. */
export const RATE_FLOOR = 2000;
/** ready re-reads /rate_limit before every RATE_CHECK_EVERY PRs it reads over REST. */
const RATE_CHECK_EVERY = 10;

/** Agent-instruction surfaces: the owner approves each PR that touches one by name. */
export const AGENT_SURFACE_GLOBS = Object.freeze([
  "**/AGENTS.md",
  "**/CLAUDE.md",
  "**/GEMINI.md",
  "**/llm.txt",
  "skills/**/SKILL.md",
]);

/** Verdicts of a review plan that let an external PR into the block (ready --external). */
export const LANDING_REVIEW_VERDICTS = new Set(["merge-ready"]);
/** The verdict of a plan nobody analyzed yet: a marker, not a review. */
const UNANALYZED_VERDICT = "unanalyzed";

/** Refs an earlier version of ready wrote; removed when seen (nothing writes them now). */
const LEGACY_REF_PREFIX = "refs/omni-queue-ready/";

/** Reasons of evaluateEligibility that say nothing about a PR that is not labeled yet. */
const IGNORED_REASONS = new Set(["no-label", "shadow-processed", "blocked-label"]);
const CODEQL_CHECK = "CodeQL";
const SONAR_API = "https://sonarcloud.io/api/issues/search";
const SONAR_TIMEOUT_MS = 10_000;
const CLASS_PREVIEW_DEFAULTS = { classes: ["L0", "L1"], maxPerRun: 10 };
const CLASS_POLICY_FILE = "config/merge-queue/config.json";
const PROBE_IDENTITY = { name: "omni-queue ready", email: "ready@omni-queue.invalid" };

const lower = (s) => String(s ?? "").toLowerCase();
const short = (sha) => String(sha ?? "").slice(0, 12) || "-";
const byNumber = (a, b) => a.number - b.number;
const hashes = (numbers) => numbers.map((n) => `#${n}`).join(" ");

/** Control characters flattened: file names are chosen by the PR author. */
const cleanPath = (path) => String(path ?? "").replace(/[\u0000-\u001f\u007f]/g, "_");

/** True when one of `files` is an agent-instruction surface. */
export function touchesAgentSurface(files) {
  return (files ?? []).some((f) => isProtectedPath(cleanPath(f), AGENT_SURFACE_GLOBS));
}

/** True when `author` is the owner's own identity (one of config.approvers). */
export function isOwnAuthor(config, author) {
  const who = lower(author);
  return config.approvers.some((a) => lower(a) === who);
}

/** A bot account: GraphQL says so (authorIsBot); over REST its login ends in "[bot]". */
const isBot = (pull) => pull.authorIsBot ?? /\[bot\]$/.test(String(pull.author ?? ""));

/**
 * Our own PR: written by an approver, or by a person (never a bot, such as dependabot) from a
 * branch of this repository (not a fork).
 */
export function isOwnPull(config, pull) {
  if (isOwnAuthor(config, pull.author)) return true;
  return pull.crossRepo === false && !isBot(pull);
}

// ───────────────────────────── API budget ─────────────────────────────

/**
 * Counts the requests a GitHub client sends (wrap its fetchImpl): REST, GraphQL, and the GraphQL
 * points the responses report (added by the caller from rateLimit.cost).
 */
export function createRequestCounter() {
  const counts = { rest: 0, graphql: 0, points: 0 };
  return {
    counts,
    wrap: (fetchFn) => (url, init) => {
      if (new URL(url).pathname.endsWith("/graphql")) counts.graphql += 1;
      else counts.rest += 1;
      return fetchFn(url, init);
    },
  };
}

/** {core, graphql} requests remaining (GET /rate_limit, which spends none of them). */
export async function readRateLimit(gh) {
  const res = await gh.request("GET", "/rate_limit");
  const resources = res.data?.resources ?? {};
  return { core: resources.core?.remaining ?? 0, graphql: resources.graphql?.remaining ?? 0 };
}

/** Why the remaining quota is too low to go on, or null. */
function lowQuota(remaining) {
  const low = ["core", "graphql"].filter((k) => remaining[k] < RATE_FLOOR);
  if (!low.length) return null;
  const named = low.map((k) => `${k} ${remaining[k]}`).join(", ");
  return `API quota below ${RATE_FLOOR} remaining (${named})`;
}

function apiLine(ctx) {
  const c = ctx.counter?.counts;
  if (!c) return "API: not counted";
  return `API spent: ${c.rest} REST requests, ${c.graphql} GraphQL requests (${c.points} points)`;
}

// ───────────────────────────── GraphQL batch ─────────────────────────────

/**
 * The query of one page of open PRs on a base ($first of them). Kept light, because GitHub
 * answers a heavy page with a 502 or 504: the head's statusCheckRollup only (name, status and
 * conclusion of its first 100 check runs), 20 labels, 100 file paths, no timeline.
 */
export function buildReadyQuery(classDetails = false) {
  return [
    "query OmniQueueReady($owner: String!, $repo: String!, $base: String!, $baseRef: String!, $after: String, $first: Int!) {",
    "  rateLimit { cost remaining }",
    "  repository(owner: $owner, name: $repo) {",
    "    ref(qualifiedName: $baseRef) { target { oid } }",
    "    pullRequests(states: OPEN, baseRefName: $base, first: $first, after: $after, orderBy: {field: CREATED_AT, direction: ASC}) {",
    "      totalCount pageInfo { hasNextPage endCursor }",
    "      nodes {",
    "        number title isDraft baseRefName headRefOid isCrossRepository mergeable mergeStateStatus",
    "        changedFiles author { __typename login } labels(first: 20) { nodes { name } }",
    `        files(first: 100) { nodes { path${classDetails ? " additions deletions changeType" : ""} } }`,
    "        commits(last: 1) { nodes { commit { statusCheckRollup { contexts(first: 100) {",
    "          pageInfo { hasNextPage } nodes { __typename ... on CheckRun { name status conclusion } }",
    "        } } } } }",
    "      }",
    "    }",
    "  }",
    "}",
  ].join("\n");
}

const MERGEABLE = { MERGEABLE: true, CONFLICTING: false };

/**
 * One GraphQL pull request node → the fields the cheap rules read. Its check runs come from the
 * rollup, which names neither the suite nor the App: each run counts on its own and as an
 * Actions run. That reading only decides which PRs go on to the REST pass, where the head's
 * check runs are read again in full (deepAssess); it never makes a PR ready by itself.
 */
export function liteFromNode(node, classDetails = false) {
  const rollup = node.commits?.nodes?.[0]?.commit?.statusCheckRollup;
  const contexts = rollup?.contexts;
  const checkRuns = (contexts?.nodes ?? [])
    .filter((c) => c?.__typename === "CheckRun")
    .map((run, i) => ({
      id: i + 1,
      name: String(run.name ?? ""),
      status: lower(run.status),
      conclusion: run.conclusion ? lower(run.conclusion) : null,
      checkSuiteId: null,
      appSlug: "github-actions",
      output: { title: null },
    }));
  const files = (node.files?.nodes ?? []).map((f) => f.path);
  return {
    number: node.number,
    title: String(node.title ?? ""),
    draft: node.isDraft === true,
    baseRef: node.baseRefName,
    headSha: node.headRefOid,
    crossRepo: node.isCrossRepository !== false,
    author: node.author?.login ?? "",
    authorIsBot: node.author?.__typename === "Bot",
    labels: (node.labels?.nodes ?? []).map((l) => l.name),
    mergeable: MERGEABLE[node.mergeable] ?? null,
    mergeableState: node.mergeable === "CONFLICTING" ? "dirty" : lower(node.mergeStateStatus),
    changedFiles: Number.isSafeInteger(node.changedFiles) ? node.changedFiles : null,
    files,
    listed: files.length,
    ...(classDetails ? { classFiles: node.files?.nodes ?? [] } : {}),
    checkRuns,
    checksComplete: contexts?.pageInfo?.hasNextPage !== true,
  };
}

/**
 * Default GraphQL transport: POST /graphql with the client's token, ONE attempt (the client's
 * own retries would replay a page GitHub just timed out on, at full size). Errors throw.
 */
export function graphqlVia(gh) {
  return async (query, variables) => {
    const res = await gh.request("POST", "/graphql", { body: { query, variables }, retry: false });
    const errors = res.data?.errors;
    if (Array.isArray(errors) && errors.length) {
      const first = sanitizeTitle(String(errors[0]?.message ?? "error")).slice(0, 200);
      throw new Error(`GraphQL: ${first}`);
    }
    return res.data?.data ?? {};
  };
}

/** Page sizes, largest first: a page GitHub times out on is asked again at the next one. */
export const PAGE_SIZES = Object.freeze([25, 15, 10]);
/** Repeats of one page after a timeout, each at the next smaller size. */
const PAGE_RETRIES = 2;

/** An answer without the page in it (GitHub can answer 200 with no data under load). */
class MalformedPageError extends Error {}

/** A GitHub-side timeout of a heavy page: 502, 504, no answer in time, or no page in the answer. */
function isPageTimeout(error) {
  if (error instanceof MalformedPageError) return true;
  const status = error?.status;
  if (status === 502 || status === 504) return true;
  return status === 0 && /timed out/.test(String(error?.message ?? ""));
}

/** The page of an answer, or MalformedPageError: never read a missing page as an empty last one. */
function pageOf(data) {
  const page = data?.repository?.pullRequests;
  const ok =
    Array.isArray(page?.nodes) &&
    typeof page?.pageInfo?.hasNextPage === "boolean" &&
    Number.isSafeInteger(page?.totalCount);
  if (!ok) throw new MalformedPageError("the answer holds no page of pull requests");
  return page;
}

/**
 * Every open PR on `base`, plus the base tip, through ctx.graphql, in pages of PAGE_SIZES[0],
 * following pageInfo.endCursor. A page that fails as a timeout (isPageTimeout) is asked again,
 * from the same cursor (the last page read), at the next smaller size, at most PAGE_RETRIES times;
 * the smaller size stays for the pages after it. Prints the PRs and points of each page and adds
 * the points to ctx.counter. Stops with {stopped} (what was read so far is kept) when a page still
 * fails, on any other error, when the graphql quota falls below RATE_FLOOR, or when the PRs read
 * are fewer than the connection's totalCount.
 * @returns {Promise<{pulls: object[], tipSha: string|null, stopped: string|null, total: number|null}>}
 */
export async function fetchBasePulls(ctx, base, classDetails = false) {
  const query = buildReadyQuery(classDetails);
  const variables = {
    owner: ctx.gh.owner,
    repo: ctx.gh.repo,
    base,
    baseRef: `refs/heads/${base}`,
    after: null,
  };
  const pulls = [];
  let tipSha = null;
  let total = null;
  let size = 0;
  let retries = 0;
  const done = (stopped) => ({ pulls, tipSha, stopped, total });
  for (let number = 1; ;) {
    let data;
    let page;
    try {
      data = await ctx.graphql(query, { ...variables, first: PAGE_SIZES[size] });
      page = pageOf(data);
    } catch (error) {
      const message = sanitizeTitle(String(error?.message ?? error)).slice(0, 200);
      if (!isPageTimeout(error) || retries >= PAGE_RETRIES) {
        return done(`GraphQL page ${number} failed: ${message}`);
      }
      retries += 1;
      size = Math.min(size + 1, PAGE_SIZES.length - 1);
      ctx.out(`GraphQL page ${number}: ${message}; asking again with ${PAGE_SIZES[size]} PRs`);
      continue;
    }
    retries = 0;
    const cost = data.rateLimit?.cost ?? 0;
    if (ctx.counter) ctx.counter.counts.points += cost;
    tipSha = tipSha ?? data.repository.ref?.target?.oid ?? null;
    total = total ?? page.totalCount;
    for (const node of page.nodes) pulls.push(liteFromNode(node, classDetails));
    ctx.out(
      `GraphQL page ${number}: ${page.nodes.length} PRs (first ${PAGE_SIZES[size]}), ${cost} points, ${pulls.length} of ${total} read`
    );
    if (!page.pageInfo.hasNextPage) {
      return done(pulls.length < total ? `read ${pulls.length} of ${total} open PRs` : null);
    }
    const remaining = data.rateLimit?.remaining;
    if (Number.isSafeInteger(remaining) && remaining < RATE_FLOOR) {
      return done(`GraphQL quota below ${RATE_FLOOR} (${remaining} left)`);
    }
    variables.after = page.pageInfo.endCursor;
    number += 1;
  }
}

// ───────────────────────────── holds, cache, reviews ─────────────────────────────

/** "#N reason" (or "N reason") per line → Map<number, reason>; other lines are ignored. */
export function parseHolds(text) {
  const holds = new Map();
  for (const raw of String(text ?? "").split("\n")) {
    const line = raw.trim();
    const m = /^#?(\d{1,10})(?=\s|$)/.exec(line);
    if (!m) continue;
    const reason = sanitizeTitle(line.slice(m[0].length).trim()).slice(0, 200);
    holds.set(Number(m[1]), reason || "held");
  }
  return holds;
}

/** Why `pull` is held (blocking labels, the holds file), or null. */
export function holdReason(config, holds, pull) {
  const parts = (pull.labels ?? [])
    .filter((l) => (config.blockLabels ?? []).some((b) => lower(b) === lower(l)))
    .map((l) => `label ${l}`);
  const listed = holds?.get(pull.number);
  if (listed) parts.push(listed);
  return parts.length ? parts.join("; ") : null;
}

/** The cache of ready: `files` (headFiles) and `landing` (landingOf), both keyed by PR number. */
function loadCache(path) {
  const isMap = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
  try {
    const cache = JSON.parse(readFileSync(path, "utf8"));
    if (cache?.schema === CACHE_SCHEMA && isMap(cache.files)) {
      // `landing` is absent from a cache written before the landing diff was read.
      return { ...cache, landing: isMap(cache.landing) ? cache.landing : {} };
    }
  } catch {
    // no cache yet, or an unreadable one: start empty
  }
  return { schema: CACHE_SCHEMA, files: {}, landing: {} };
}

/** The REST file list of `lite`'s head: from the cache when the head is the same. */
async function headFiles(ctx, cache, lite) {
  const hit = cache.files[String(lite.number)];
  if (hit?.head === lite.headSha && Array.isArray(hit.files)) {
    return { ...hit, classFiles: hit.classFiles ?? lite.classFiles };
  }
  const manifest = await ctx.gh.listPullFileManifest(lite.number, { classDetails: true });
  cache.files[String(lite.number)] = { ...manifest, head: lite.headSha };
  return manifest;
}

/**
 * The landing diff of `pull`, read only with config.protectedSurfaceFromBase (null without it):
 * the files merging its head into the base tip changes (github.readLandingFiles, against the tip
 * the GraphQL pages reported), which is what the protected rule judges, here as in the tick and
 * in `why`. {files} when the whole diff was read; {files: null, why} when it was not: the read
 * failed, the tip is unknown, the comparison was made against another tip, or GitHub cut the
 * list short (not completed here: the tick completes it from git, `why` from the PR's list). The
 * PR then stays protected (eligibility.protectedSurfaceFiles), so this never throws. With
 * `cache` (ready), a whole diff is kept per head and base tip; approve passes none and always
 * reads.
 * @returns {Promise<{files: string[]|null, why: string|null}|null>}
 */
async function landingOf(ctx, env, pull, cache = null) {
  if (ctx.config.protectedSurfaceFromBase !== true) return null;
  const tip = env.batch.tipSha;
  const key = String(pull.number);
  const hit = cache?.landing[key];
  const kept = hit?.head === pull.headSha && isSha(tip) && hit.tip === tip;
  if (kept && Array.isArray(hit.files) && hit.files.every((f) => typeof f === "string")) {
    return { files: hit.files, why: null };
  }
  let landing;
  try {
    landing = await readLandingFiles(ctx.gh, tip, pull.headSha);
  } catch (error) {
    const message = String(error?.message ?? error).replace(/^landing files: /, "");
    return { files: null, why: sanitizeTitle(message) };
  }
  if (!landing.files) return { files: null, why: landing.why };
  if (cache) cache.landing[key] = { head: pull.headSha, tip, files: landing.files };
  return { files: landing.files, why: null };
}

/**
 * {gate name → state} of the PR gates (config.prChecksRequired) on `pull`'s head, read as the
 * tick reads them (Tick.snapshotPull, Tick.gateSuites): eligibility.prCheckState of each name over
 * the head's check runs; only when a gate is ambiguous (eligibility.prChecksNeedWorkflowRuns) are
 * the head's workflow runs listed, and a listing that fails leaves every suite current.
 */
export async function readPrGates(gh, eligibility, config, pull, checkRuns) {
  const gates = config.prChecksRequired ?? [];
  let suiteIsCurrent;
  if (gates.length && eligibility.prChecksNeedWorkflowRuns(checkRuns, gates)) {
    try {
      const runs = await gh.listWorkflowRuns({ headSha: pull.headSha });
      const own = (runs ?? []).filter((run) => run?.headSha === pull.headSha);
      suiteIsCurrent = eligibility.currentSuitePredicate(own);
    } catch {
      suiteIsCurrent = undefined; // the stricter reading, as the tick's
    }
  }
  return Object.fromEntries(
    gates.map((name) => [name, eligibility.prCheckState(checkRuns, name, suiteIsCurrent)])
  );
}

/** The newest CodeQL check run of the head: {state, title} or null when there is none. */
export function codeqlOf(checkRuns) {
  let latest = null;
  for (const run of checkRuns ?? []) {
    if (run?.name === CODEQL_CHECK && (!latest || run.id > latest.id)) latest = run;
  }
  if (!latest) return null;
  const state = latest.status === "completed" ? (latest.conclusion ?? "unknown") : "pending";
  return { state, title: latest.output?.title ? sanitizeTitle(latest.output.title) : null };
}

/**
 * Why the head's CodeQL check blocks a PR from the block, or null: a CodeQL check that failed,
 * or one whose summary reports a new high or critical alert. A new alert lands as an open alert
 * on the release and counts in the CodeQL ratchet, so the security session looks at it first.
 */
export function codeqlHold(codeql) {
  if (!codeql) return null;
  const severe = /\b(?:high|critical) severity\b/i.test(codeql.title ?? "");
  if (codeql.state !== "failure" && !severe) return null;
  const summary = codeql.title ? `${codeql.state}: ${codeql.title}` : codeql.state;
  return `CodeQL: ${summary} — needs the SecNovos session`;
}

/**
 * Open SonarCloud issues of PR `n` (public API, no token): {open: number}, or {open: null, error}
 * when the API does not answer. Never throws. Used as a mark in ready and a gate in --class.
 */
export async function sonarOf(fetchFn, { owner, repo, n }) {
  const url = new URL(SONAR_API);
  url.searchParams.set("componentKeys", `${owner}_${repo}`);
  url.searchParams.set("pullRequest", String(n));
  url.searchParams.set("issueStatuses", "OPEN,CONFIRMED");
  url.searchParams.set("ps", "1");
  try {
    const res = await fetchFn(url.toString(), { signal: AbortSignal.timeout(SONAR_TIMEOUT_MS) });
    if (!res.ok) return { open: null, error: `HTTP ${res.status}` };
    const body = await res.json();
    const total = body?.paging?.total ?? body?.total;
    return Number.isSafeInteger(total) ? { open: total } : { open: null, error: "no total" };
  } catch (error) {
    return { open: null, error: sanitizeTitle(String(error?.message ?? error)).slice(0, 120) };
  }
}

/**
 * Review plan of PR `n` in `dir` (`<n>-*.plan.md`, front matter only): {verdict, stars,
 * reviewedHead, file}, or null. Read-only.
 */
export function reviewOf(dir, n) {
  if (!dir || !existsSync(dir)) return null;
  const name = readdirSync(dir)
    .filter((f) => f.startsWith(`${n}-`) && f.endsWith(".plan.md"))
    .sort((a, b) => a.localeCompare(b))[0];
  if (!name) return null;
  const text = readFileSync(join(dir, name), "utf8");
  const end = text.startsWith("---\n") ? text.indexOf("\n---", 4) : -1;
  const front = end > 0 ? text.slice(4, end).split("\n") : [];
  const field = (key) => {
    const line = front.find((l) => l.startsWith(`${key}:`));
    if (!line) return null;
    const value = line.slice(key.length + 1).trim();
    const unquoted = value.startsWith('"') && value.endsWith('"') ? value.slice(1, -1) : value;
    return unquoted || null;
  };
  const stars = Number.parseInt(field("stars") ?? "", 10);
  return {
    verdict: field("verdict"),
    stars: Number.isSafeInteger(stars) ? stars : null,
    reviewedHead: field("fixed_head") ?? field("head"),
    file: name,
  };
}

// ───────────────────────────── chain check (git) ─────────────────────────────

/**
 * `git merge-tree --write-tree a b` → {clean: true, tree} | {clean: false}. Exit 0 = clean; exit 1
 * WITH the toplevel tree on the first line of stdout = conflict (git writes the conflicted tree
 * too). Anything else throws, and that includes exit 1 without a tree: git 2.43 also exits 1 for
 * "not something we can merge" (an unknown commit), which must never read as a conflict.
 */
export function mergeTreeProbe(git, a, b) {
  const res = git.run(["merge-tree", "--write-tree", "--no-messages", a, b], { allowFail: true });
  const tree = res.stdout.split("\n")[0].trim();
  if (res.code === 0 && isSha(tree)) return { clean: true, tree };
  if (res.code === 1 && isSha(tree)) return { clean: false };
  const stderr = res.stderr.trim().slice(0, 500);
  throw new Error(`git merge-tree failed (exit ${res.code}): ${stderr || "no tree written"}`);
}

/**
 * Merge `candidate` onto `tipSha`, then onto the chain of the tip plus each of `steps` in order
 * (each step is merge-tree, then commit-tree with both parents, never a working tree). A step
 * that does not merge onto the chain itself is skipped (it would not land either) and reported.
 * @returns {{clean: boolean, conflictWith?: "tip"|number, skipped: number[]}}  conflictWith: the
 *   tip, or the number of the first step after which the candidate stops merging
 */
export function checkChain(git, { tipSha, steps, candidate }) {
  const skipped = [];
  if (!mergeTreeProbe(git, tipSha, candidate).clean) {
    return { clean: false, conflictWith: "tip", skipped };
  }
  let current = tipSha;
  for (const step of steps) {
    const merged = mergeTreeProbe(git, current, step.head);
    if (!merged.clean) {
      skipped.push(step.n);
      continue;
    }
    const message = `omni-queue ready probe: #${step.n}`;
    current = git.out(["commit-tree", merged.tree, "-p", current, "-p", step.head, "-m", message]);
    if (!isSha(current)) throw new Error("git commit-tree returned no commit id");
    if (!mergeTreeProbe(git, current, candidate).clean) {
      return { clean: false, conflictWith: step.n, skipped };
    }
  }
  return { clean: true, skipped };
}

const hasCommit = (git, sha) =>
  isSha(sha) && git.run(["cat-file", "-e", `${sha}^{commit}`], { allowFail: true }).code === 0;

/** Remove the refs an earlier version of ready left under refs/omni-queue-ready/. */
function dropLegacyRefs(git) {
  const res = git.run(["for-each-ref", "--format=%(refname)", LEGACY_REF_PREFIX], {
    allowFail: true,
  });
  for (const ref of res.stdout.split("\n").filter((r) => r.startsWith(LEGACY_REF_PREFIX))) {
    git.run(["update-ref", "-d", ref], { allowFail: true });
  }
}

/**
 * Make the base tip and the PR heads (SHAs from GitHub) present in the repository `git` runs in,
 * fetching from `remote` only what is missing: `refs/heads/<base>` and `refs/pull/<n>/head`, with
 * no destination and --no-write-fetch-head, so no ref is written. A head is usable only when the
 * very SHA GitHub reported is present afterwards (a push in between leaves it absent).
 * @param {{base: string, tipSha: string, prs: {n: number, head: string}[], remote?: string}} input
 * @returns {{tipSha: string|null, heads: Object<number, string|null>}}
 */
export function fetchChainObjects(git, { base, tipSha, prs, remote = "origin" }) {
  dropLegacyRefs(git);
  const fetchArgs = ["fetch", "--no-tags", "--no-write-fetch-head", "--quiet", remote];
  const specs = prs.filter((p) => !hasCommit(git, p.head)).map((p) => `refs/pull/${p.n}/head`);
  if (!hasCommit(git, tipSha)) specs.unshift(`refs/heads/${base}`);
  if (specs.length && git.run([...fetchArgs, ...specs], { allowFail: true }).code !== 0) {
    for (const spec of specs) git.run([...fetchArgs, spec], { allowFail: true });
  }
  const heads = Object.fromEntries(prs.map((p) => [p.n, hasCommit(git, p.head) ? p.head : null]));
  return { tipSha: hasCommit(git, tipSha) ? tipSha : null, heads };
}

/**
 * The chain checker of the CLI: git in `cwd` (the operator's checkout), fetching from `remote`.
 * @param {{createGit: Function, cwd: string, remote?: string}} input
 */
export function createChainChecker({ createGit, cwd, remote = "origin" }) {
  const git = createGit({ cwd, identity: PROBE_IDENTITY });
  return {
    prepare: (input) => fetchChainObjects(git, { ...input, remote }),
    check: (input) => checkChain(git, input),
  };
}

// ───────────────────────────── assessment ─────────────────────────────

/** Blockers of the whole base: an open release-freeze for it, an open base-red issue for it. */
export async function baseBlockers(gh, eligibility, base) {
  const [freezeIssues, redIssues] = await Promise.all([
    gh.listIssues({ labels: [FREEZE_LABEL], state: "open" }),
    gh.listIssues({ labels: [BASE_RED_LABEL], state: "open" }),
  ]);
  const freeze = freezeIssues.map((i) => ({ number: i.number, title: i.title, body: i.body }));
  const blockers = [];
  for (const issue of freeze) {
    if (eligibility.isBaseFrozen(base, [issue])) {
      blockers.push({ code: "base-frozen", issue: issue.number });
    }
  }
  for (const issue of redIssues) {
    if (issue.title === baseRedTitle(base))
      blockers.push({ code: "base-red", issue: issue.number });
  }
  return { blockers, freezeIssues: freeze };
}

/** The chain reason of `pull` (null when its chain is clean). */
function chainReason(ctx, env, pull, files) {
  if (!env.tipSha) return { code: "chain-error", detail: "the base tip could not be fetched" };
  const fetchedHead = env.heads[pull.number] ?? null;
  if (fetchedHead !== pull.headSha) {
    return { code: "head-unfetched", detail: `head ${short(pull.headSha)} not fetched` };
  }
  const mine = new Set(files);
  const steps = env.labeled
    .filter((l) => l.number !== pull.number && l.files.some((f) => mine.has(f)))
    .map((l) => ({ n: l.number, head: env.heads[l.number] }))
    .filter((s) => isSha(s.head));
  try {
    const res = ctx.chain.check({ tipSha: env.tipSha, steps, candidate: pull.headSha });
    if (res.clean) return null;
    const what =
      res.conflictWith === "tip" ? "the base tip" : `the tip + labeled #${res.conflictWith}`;
    return { code: "chain-conflict", detail: `conflicts with ${what}` };
  } catch (error) {
    const detail = sanitizeTitle(String(error?.message ?? error)).slice(0, 300);
    return { code: "chain-error", detail };
  }
}

/**
 * The eligibility snapshot of a PR (REST pull or GraphQL lite pull). `landing` (landingOf) gives
 * it landingFiles when the landing diff was read whole; without them the protected rule fails
 * closed under config.protectedSurfaceFromBase.
 */
function snapshotOf(pull, files, listed, prChecks, landing = null) {
  return {
    number: pull.number,
    state: pull.state ?? "open",
    draft: pull.draft,
    merged: pull.merged === true,
    baseRef: pull.baseRef,
    headSha: pull.headSha,
    title: pull.title,
    author: pull.author,
    labels: pull.labels,
    mergeable: pull.mergeable,
    mergeableState: pull.mergeableState,
    files,
    filesComplete: Number.isSafeInteger(pull.changedFiles) && listed >= pull.changedFiles,
    ...(landing?.files ? { landingFiles: landing.files } : {}),
    timeline: [],
    headStatuses: [],
    ...(prChecks ? { prChecks } : {}),
  };
}

/** The rules over one snapshot: {reasons, protectedSurface}. */
function judgeSnapshot(ctx, env, snapshot) {
  const { config, eligibility } = ctx;
  const judge = {
    config,
    freezeIssues: env.freezeIssues,
    state: env.state,
    baseSha: env.tipSha,
    now: ctx.now(),
  };
  const lane = eligibility.laneOf(snapshot, judge);
  const verdict = eligibility.evaluateEligibility(snapshot, lane ? { ...judge, lane } : judge);
  const reasons = (verdict.reasons ?? []).filter((r) => !IGNORED_REASONS.has(r.code));
  if (snapshot.labels.includes(config.label)) {
    reasons.push({ code: "already-labeled", detail: `label ${config.label} is applied` });
  }
  const parked = eligibility.parkedReason(snapshot, judge);
  if (parked) reasons.push(parked);
  if (snapshot.mergeable === null) {
    reasons.push({ code: "mergeable-unknown", detail: "GitHub has not computed mergeability" });
  }
  return { reasons, protectedSurface: Boolean(verdict.protectedSurface) };
}

/**
 * One line of the list. `landingUnread` is there only when the landing diff could not be read
 * (landingOf): why the item is protected without a protected path having been seen.
 */
function itemOf(ctx, pull, snapshot, judged, checkRuns, landing) {
  return {
    number: pull.number,
    headSha: pull.headSha,
    title: sanitizeTitle(pull.title),
    author: pull.author,
    external: !isOwnPull(ctx.config, pull),
    protected: judged.protectedSurface,
    ...(landing && !landing.files ? { landingUnread: landing.why } : {}),
    agentSurface: !snapshot.filesComplete || touchesAgentSurface(snapshot.files),
    codeql: codeqlOf(checkRuns),
    sonar: null,
    crosses: [],
  };
}

/** Classify the PR's own diff, also honoring any protected path on its landing diff. */
function itemClass(config, pull, snapshot, manifest, landing) {
  const details = manifest.classFiles ?? [];
  const paths = new Set(details.map((file) => file.path));
  const filesComplete =
    snapshot.filesComplete &&
    (!landing || Boolean(landing.files)) &&
    paths.size === snapshot.files.length &&
    snapshot.files.every((path) => paths.has(path)) &&
    details.every(
      (file) =>
        typeof file.path === "string" &&
        file.path.length > 0 &&
        Number.isSafeInteger(file.additions) &&
        file.additions >= 0 &&
        Number.isSafeInteger(file.deletions) &&
        file.deletions >= 0 &&
        typeof file.changeType === "string" &&
        file.changeType.length > 0
    );
  // Keep known paths even with a legacy cache that lacks metadata for some of them.
  const files = filesComplete ? [...details] : snapshot.files.map((path) => ({ path }));
  const ownPaths = new Set(snapshot.files);
  for (const path of landing?.files ?? []) {
    if (!ownPaths.has(path) && isProtectedPath(path, config.protectedPaths)) files.push({ path });
  }
  const { tier, reasons } = classifyPull(
    { files, filesComplete, isCrossRepository: pull.crossRepo, author: pull.author },
    config
  );
  return { class: tier, classReasons: reasons };
}

/**
 * Whether one open PR is ready for the queue label now, read fresh over REST (approve): the pull,
 * its file list, its check runs and its landing diff (landingOf). `ctx.chain` decides the chain
 * (null skips it).
 * @returns {Promise<{ready: boolean, reasons: {code: string, detail: string}[], item: object,
 *   files: string[], pull: object, landing: object|null}>}
 */
export async function assessPull(ctx, n, env) {
  const reads = await readPullAssessment(ctx, n, (pull) => landingOf(ctx, env, pull));
  return assessSnapshot(ctx, env, reads, reads.landing);
}

async function readPullAssessment(ctx, n, readLanding = () => null) {
  const { gh, config, eligibility } = ctx;
  const classDetails = ctx.flags?.class === true;
  const raw = await gh.getPull(n);
  const pull = { ...raw, crossRepo: raw.headRepoFullName !== `${gh.owner}/${gh.repo}` };
  const [manifest, checkRuns, landing] = await Promise.all([
    classDetails ? gh.listPullFileManifest(n, { classDetails }) : gh.listPullFileManifest(n),
    gh.listCheckRuns(pull.headSha),
    readLanding(pull),
  ]);
  const prChecks = await readPrGates(gh, eligibility, config, pull, checkRuns);
  return { pull, manifest, checkRuns, prChecks, landing };
}

function assessSnapshot(ctx, env, { pull, manifest, checkRuns, prChecks }, landing) {
  const { config } = ctx;
  const snapshot = snapshotOf(pull, manifest.files, manifest.listed, prChecks, landing);
  const judged = judgeSnapshot(ctx, env, snapshot);
  const reasons = [...judged.reasons];
  const held = holdReason(config, ctx.holds, pull);
  if (held) reasons.push({ code: "held", detail: held });
  const item = itemOf(ctx, pull, snapshot, judged, checkRuns, landing);
  if (ctx.flags?.class === true)
    Object.assign(item, itemClass(config, pull, snapshot, manifest, landing));
  if (reasons.length === 0 && ctx.chain) {
    const chain = chainReason(ctx, env, pull, manifest.files);
    if (chain) reasons.push(chain);
  }
  return { ready: reasons.length === 0, reasons, item, files: manifest.files, pull, landing };
}

/** The cheap rules over a GraphQL lite pull (no REST): its reasons, [] when it may be ready. */
function cheapReasons(ctx, env, lite) {
  const gates = ctx.config.prChecksRequired ?? [];
  const exact =
    lite.checksComplete && !ctx.eligibility.prChecksNeedWorkflowRuns(lite.checkRuns, gates);
  const prChecks = exact
    ? Object.fromEntries(
        gates.map((name) => [name, ctx.eligibility.prCheckState(lite.checkRuns, name)])
      )
    : null;
  return judgeSnapshot(ctx, env, snapshotOf(lite, lite.files, lite.listed, prChecks)).reasons;
}

/**
 * The full rules over a lite pull that passed the cheap ones: REST file list (cached), gates, and
 * the landing diff (cached; landingOf).
 */
async function deepAssess(ctx, env, cache, lite) {
  const { gh, config, eligibility } = ctx;
  const manifest = await headFiles(ctx, cache, lite);
  // The head's check runs in full (suites, Apps, titles): the rollup only sorted the PRs out.
  const checkRuns = await gh.listCheckRuns(lite.headSha);
  const prChecks = await readPrGates(gh, eligibility, config, lite, checkRuns);
  const landing = await landingOf(ctx, env, lite, cache);
  const snapshot = snapshotOf(lite, manifest.files, manifest.listed, prChecks, landing);
  const judged = judgeSnapshot(ctx, env, snapshot);
  return {
    reasons: judged.reasons,
    item: {
      ...itemOf(ctx, lite, snapshot, judged, checkRuns, landing),
      ...itemClass(config, lite, snapshot, manifest, landing),
    },
    files: manifest.files,
  };
}

// ───────────────────────────── output ─────────────────────────────

function reviewFlag(item) {
  if (!item.review) return item.external ? "no review plan" : null;
  const stars = item.review.stars === null ? "" : `, ${item.review.stars} stars`;
  const stale = item.review.reviewedHead === item.headSha ? "" : ", older head";
  return `review ${item.review.verdict ?? "?"}${stars}${stale}`;
}

function itemFlags(item) {
  const flags = [item.class, item.external ? "external" : "own"].filter(Boolean);
  if (item.protected) {
    const unread = item.landingUnread ? ` (landing diff not read: ${item.landingUnread})` : "";
    flags.push(`needs protected-approved${unread}`);
  }
  if (item.agentSurface) flags.push("AGENT SURFACE: owner OK by name");
  if (item.codeql && item.codeql.state !== "success") {
    const title = item.codeql.title ? `: ${item.codeql.title}` : "";
    flags.push(`CodeQL ${item.codeql.state}${title}`);
  }
  if (item.sonar?.open === null) flags.push("Sonar unknown");
  else if (item.sonar?.open) flags.push(`Sonar ${item.sonar.open} open`);
  const review = reviewFlag(item);
  if (review) flags.push(review);
  if (item.crosses.length) flags.push(`crosses ready ${hashes(item.crosses)}`);
  return flags;
}

/** "Read 763 of 763 open PRs of <base> at <time>: complete" (INCOMPLETE when it is not). */
function readLine(list) {
  const state = list.incomplete ? "INCOMPLETE" : "complete";
  return `Read ${list.read} of ${list.total ?? "?"} open PRs of ${list.base} at ${list.readAt}: ${state}.`;
}

/** The numbered markdown the owner reads (one line per PR). */
export function renderReadyMarkdown(list) {
  const lines = [
    `# omni-queue ready list: ${list.base} @ ${short(list.baseSha)}`,
    "",
    `${readLine(list)}`,
    `Generated ${list.generatedAt} (scope: ${list.scope}).`,
  ];
  if (list.incomplete) lines.push("", `**Incomplete: ${list.incomplete}.**`);
  if (list.baseBlockers.length) {
    const named = list.baseBlockers.map((b) => `${b.code} #${b.issue}`).join(", ");
    lines.push("", `**Base blocked: ${named}.** Nothing can be approved until it clears.`);
  }
  lines.push("", `## Ready (${list.items.length})`, "");
  if (!list.items.length) lines.push("None.");
  for (const item of list.items) {
    const head = short(item.headSha);
    const flags = itemFlags(item).join("; ");
    lines.push(`${item.index}. #${item.number} @ ${head} ${item.title} (${item.author}): ${flags}`);
  }
  const agent = list.items.filter((i) => i.agentSurface).map((i) => i.index);
  if (agent.length) {
    lines.push(
      "",
      `Agent surface items (${agent.join(", ")}) stay out of the block unless named with --only and --include-agent-surface.`
    );
  }
  if (list.withoutReview) {
    lines.push(
      "",
      `Without a review (no plan, or a plan not analyzed yet; left out): ${list.withoutReview}`
    );
  }
  lines.push("", `## Held (${list.held.length})`, "");
  for (const p of list.held) {
    lines.push(`- #${p.number} @ ${short(p.headSha)} ${p.title}: held by ${p.heldBy}`);
  }
  lines.push("", `## Not ready (${list.notReady.length})`, "");
  for (const p of list.notReady) {
    const why = p.reasons.map((r) => `${r.code}: ${r.detail}`).join("; ");
    lines.push(`- #${p.number} @ ${short(p.headSha)} ${p.title}: ${why}`);
  }
  lines.push("");
  return lines.join("\n");
}

/** "2026-11-29T17:40:12.000Z" → "20261129T1740". */
const stamp = (iso) => String(iso).replace(/[-:]/g, "").slice(0, 13);

// ───────────────────────────── commands ─────────────────────────────

/** Managed bases the open PRs target (sorted). */
function managedBases(config, pulls) {
  const bases = [...new Set(pulls.map((p) => p.baseRef).filter((b) => isManagedBase(config, b)))];
  return bases.sort((a, b) => a.localeCompare(b));
}

async function resolveBase(ctx) {
  const { config, flags } = ctx;
  if (flags.base) {
    if (!isManagedBase(config, flags.base)) {
      throw ctx.usage(`${flags.base} is not a queue-managed base`);
    }
    return flags.base;
  }
  const bases = managedBases(config, await ctx.gh.listOpenPulls());
  if (bases.length !== 1) {
    const seen = bases.join(", ") || "no managed base";
    throw ctx.usage(`ready needs --base (open PRs target ${seen})`);
  }
  return bases[0];
}

const notReadyEntry = (pull, reasons) => ({
  number: pull.number,
  headSha: pull.headSha,
  title: sanitizeTitle(pull.title),
  reasons: reasons.map((r) => ({ code: r.code, detail: sanitizeTitle(r.detail) })),
});

/** What the assessment of one base reads once: blockers, queue state and the GraphQL pages. */
async function baseEnv(ctx, base, classDetails = false) {
  const { blockers, freezeIssues } = await baseBlockers(ctx.gh, ctx.eligibility, base);
  const state = await ctx.loadState(base);
  const batch = await fetchBasePulls(ctx, base, classDetails);
  const labeled = batch.pulls
    .filter((p) => p.labels.includes(ctx.config.label))
    .map((p) => ({ number: p.number, files: p.files, head: p.headSha }));
  return { blockers, freezeIssues, state, labeled, tipSha: batch.tipSha, heads: {}, batch };
}

/** Fetch the objects the chains need (the tip, `prs` and the labeled PRs crossing them). */
function prepareChain(ctx, env, base, prs) {
  if (!ctx.chain) return;
  const wanted = new Map(prs.map((p) => [p.n, p.head]));
  for (const l of env.labeled) wanted.set(l.number, l.head);
  const res = ctx.chain.prepare({
    base,
    tipSha: env.tipSha,
    prs: [...wanted].map(([n, head]) => ({ n, head })),
  });
  env.tipSha = res.tipSha;
  Object.assign(env.heads, res.heads);
}

/**
 * Split the open PRs of the batch: out of scope (other authors, or external without a review:
 * no plan, no verdict in it, or `unanalyzed`; counted), not ready because the review plan of an
 * external PR says a verdict outside LANDING_REVIEW_VERDICTS, held, failing a cheap rule, or
 * survivors for the REST pass. A PR whose only cheap reason is mergeable-unknown waits in
 * `pending` for settleMergeable.
 */
function triage(ctx, env) {
  const { config, flags } = ctx;
  const out = {
    survivors: [],
    pending: [],
    held: [],
    notReady: [],
    withoutReview: 0,
    reviews: new Map(),
  };
  for (const lite of env.batch.pulls.filter((p) => !p.draft && !p.labels.includes(config.label))) {
    if (isOwnPull(config, lite) === Boolean(flags.external)) continue;
    if (flags.external) {
      const review = reviewOf(ctx.plansDir, lite.number);
      if (!review?.verdict || review.verdict === UNANALYZED_VERDICT) {
        out.withoutReview += 1;
        continue;
      }
      if (!LANDING_REVIEW_VERDICTS.has(review.verdict)) {
        const reason = { code: "review-verdict", detail: `review ${review.verdict}` };
        out.notReady.push(notReadyEntry(lite, [reason]));
        continue;
      }
      out.reviews.set(lite.number, review);
    }
    const heldBy = holdReason(config, ctx.holds, lite);
    if (heldBy) {
      out.held.push({ ...notReadyEntry(lite, []), heldBy });
      continue;
    }
    const reasons = cheapReasons(ctx, env, lite);
    if (reasons.length === 1 && reasons[0].code === "mergeable-unknown") out.pending.push(lite);
    else if (reasons.length) out.notReady.push(notReadyEntry(lite, reasons));
    else out.survivors.push(lite);
  }
  return out;
}

/** GitHub computes mergeability when asked; ready asks again this many times, this far apart. */
const MERGEABLE_ROUNDS = 2;
const MERGEABLE_WAIT_MS = 5_000;
const MERGEABLE_CHUNK = 50;

/** One GraphQL request for the mergeability of `numbers` (one alias per PR). */
export function buildMergeableQuery(numbers) {
  const fields = numbers.map(
    (n) => `p${n}: pullRequest(number: ${n}) { number headRefOid mergeable mergeStateStatus }`
  );
  return [
    "query OmniQueueMergeable($owner: String!, $repo: String!) {",
    "  rateLimit { cost remaining }",
    `  repository(owner: $owner, name: $repo) { ${fields.join(" ")} }`,
    "}",
  ].join("\n");
}

/**
 * The PRs whose only cheap reason was mergeable-unknown: GitHub starts computing mergeability
 * when it is asked, so after a short wait ask again (one GraphQL request per MERGEABLE_CHUNK PRs),
 * up to MERGEABLE_ROUNDS times, and sort them out with the answer. A PR still unknown, or whose
 * head moved meanwhile, stays not ready with its reason.
 */
async function settleMergeable(ctx, env, triaged) {
  let pending = triaged.pending;
  for (let round = 0; round < MERGEABLE_ROUNDS && pending.length; round++) {
    await ctx.sleep(MERGEABLE_WAIT_MS);
    const still = [];
    for (let i = 0; i < pending.length; i += MERGEABLE_CHUNK) {
      const chunk = pending.slice(i, i + MERGEABLE_CHUNK);
      let data;
      try {
        data = await ctx.graphql(buildMergeableQuery(chunk.map((p) => p.number)), {
          owner: ctx.gh.owner,
          repo: ctx.gh.repo,
        });
      } catch {
        still.push(...chunk);
        continue;
      }
      if (ctx.counter) ctx.counter.counts.points += data.rateLimit?.cost ?? 0;
      for (const lite of chunk) {
        const node = data.repository?.[`p${lite.number}`];
        if (node?.headRefOid !== lite.headSha || !Object.hasOwn(MERGEABLE, node.mergeable)) {
          still.push(lite);
          continue;
        }
        lite.mergeable = MERGEABLE[node.mergeable];
        lite.mergeableState =
          node.mergeable === "CONFLICTING" ? "dirty" : lower(node.mergeStateStatus);
        const reasons = cheapReasons(ctx, env, lite);
        if (reasons.length) triaged.notReady.push(notReadyEntry(lite, reasons));
        else triaged.survivors.push(lite);
      }
    }
    pending = still;
  }
  for (const lite of pending) {
    triaged.notReady.push(notReadyEntry(lite, cheapReasons(ctx, env, lite)));
  }
  triaged.survivors.sort(byNumber);
  ctx.out(
    `mergeability asked again: ${triaged.pending.length} PRs, ${pending.length} still unknown`
  );
}

/** The REST pass over the survivors, with the quota re-read every RATE_CHECK_EVERY PRs. */
async function deepPass(ctx, env, cache, triaged) {
  const passed = [];
  let incomplete = null;
  for (const [i, lite] of triaged.survivors.entries()) {
    if (!incomplete && i > 0 && i % RATE_CHECK_EVERY === 0) {
      incomplete = lowQuota(await readRateLimit(ctx.gh));
    }
    if (incomplete) {
      triaged.notReady.push(notReadyEntry(lite, [{ code: "not-assessed", detail: incomplete }]));
      continue;
    }
    const res = await deepAssess(ctx, env, cache, lite);
    const codeql = res.reasons.length ? null : codeqlHold(res.item.codeql);
    if (res.reasons.length) triaged.notReady.push(notReadyEntry(lite, res.reasons));
    else if (codeql) triaged.held.push({ ...notReadyEntry(lite, []), heldBy: codeql });
    else passed.push({ lite, ...res });
  }
  return { passed, incomplete };
}

function markCrossings(ready, filesOf) {
  ready.forEach((item, i) => {
    item.index = i + 1;
    const mine = new Set(filesOf.get(item.number));
    item.crosses = ready
      .filter((o) => o.number !== item.number && filesOf.get(o.number).some((f) => mine.has(f)))
      .map((o) => o.number);
  });
}

/** `ready` (see the header). Writes the list under --out (or ctx.defaultOutDir). */
export async function cmdReady(ctx) {
  const { gh, flags, out, err, now } = ctx;
  const refused = lowQuota(await readRateLimit(gh));
  if (refused) {
    err(`refusing to run: ${refused}`);
    return 1;
  }
  const base = await resolveBase(ctx);
  const dir = resolve(flags.out ?? ctx.defaultOutDir);
  const cachePath = join(dir, "cache.json");
  const cache = loadCache(cachePath);
  const readAt = now();
  const env = await baseEnv(ctx, base, true);
  if (env.batch.stopped && !env.batch.pulls.length) {
    err(`nothing read: ${env.batch.stopped}`);
    out(apiLine(ctx));
    return 1;
  }
  const triaged = triage(ctx, env);
  if (triaged.pending.length) await settleMergeable(ctx, env, triaged);
  const deep = await deepPass(ctx, env, cache, triaged);
  prepareChain(
    ctx,
    env,
    base,
    deep.passed.map((p) => ({ n: p.lite.number, head: p.lite.headSha }))
  );
  const ready = [];
  const filesOf = new Map();
  for (const p of deep.passed) {
    const blocked = env.blockers.length
      ? { code: "base-blocked", detail: "the base is blocked" }
      : null;
    const chain = ctx.chain ? chainReason(ctx, env, p.lite, p.files) : null;
    const reasons = [blocked ?? chain].filter(Boolean);
    if (reasons.length) {
      triaged.notReady.push(notReadyEntry(p.lite, reasons));
      continue;
    }
    p.item.sonar = await sonarOf(ctx.fetchFn, { owner: gh.owner, repo: gh.repo, n: p.lite.number });
    if (flags.external) p.item.review = triaged.reviews.get(p.lite.number) ?? null;
    ready.push(p.item);
    filesOf.set(p.lite.number, p.files);
  }
  markCrossings(ready, filesOf);
  const live = new Set(env.batch.pulls.map((p) => String(p.number)));
  const onlyLive = (map) => Object.fromEntries(Object.entries(map).filter(([n]) => live.has(n)));
  cache.files = onlyLive(cache.files);
  cache.landing = onlyLive(cache.landing);
  const list = {
    schema: READY_SCHEMA,
    generatedAt: now(),
    repository: `${gh.owner}/${gh.repo}`,
    base,
    baseSha: env.tipSha,
    scope: flags.external ? "external" : "own",
    readAt,
    read: env.batch.pulls.length,
    total: env.batch.total,
    incomplete: env.batch.stopped ?? deep.incomplete,
    baseBlockers: env.blockers,
    items: ready,
    held: triaged.held.sort(byNumber),
    withoutReview: triaged.withoutReview,
    notReady: triaged.notReady.sort(byNumber),
  };
  const markdown = renderReadyMarkdown(list);
  mkdirSync(dir, { recursive: true });
  const name = `ready-${sanitizeBase(base)}-${list.scope}-${stamp(list.generatedAt)}`;
  const jsonPath = join(dir, `${name}.json`);
  writeFileSync(jsonPath, `${JSON.stringify(list, null, 2)}\n`);
  writeFileSync(join(dir, `${name}.md`), markdown);
  writeFileSync(cachePath, `${JSON.stringify(cache)}\n`);
  for (const line of markdown.trimEnd().split("\n")) out(line);
  out("");
  out(`list: ${jsonPath}`);
  out(`after the owner's OK: npm run queue -- approve --list ${jsonPath} [--only 1,3]`);
  if (list.incomplete) err(`stopped early: ${list.incomplete}`);
  out(apiLine(ctx));
  return 0;
}

function validItem(item) {
  return (
    Number.isSafeInteger(item?.index) &&
    Number.isSafeInteger(item?.number) &&
    item.number > 0 &&
    isSha(item?.headSha)
  );
}

/** Parse and check a ready list file; throws ctx.usage on anything malformed. */
function readList(ctx, path) {
  let list;
  try {
    list = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw ctx.usage(`cannot read the list ${path}: ${error.message}`);
  }
  if (list?.schema !== READY_SCHEMA) throw ctx.usage(`${path} is not a ${READY_SCHEMA} list`);
  const repository = `${ctx.gh.owner}/${ctx.gh.repo}`;
  if (list.repository !== repository) {
    throw ctx.usage(`the list is for ${list.repository}, not ${repository}`);
  }
  if (!isManagedBase(ctx.config, list.base)) {
    throw ctx.usage(`${list.base} is not a queue-managed base`);
  }
  const items = Array.isArray(list.items) ? list.items : [];
  const bad = items.find((item) => !validItem(item));
  if (bad) throw ctx.usage(`malformed item in ${path}: ${JSON.stringify(bad).slice(0, 120)}`);
  return { ...list, items };
}

/** The items --only names; without it every item but the agent-surface ones. */
function selectItems(ctx, list) {
  const { flags, out } = ctx;
  if (flags.only === undefined) {
    if (flags.class) return list.items;
    for (const i of list.items.filter((item) => item.agentSurface)) {
      out(
        `#${i.number}: agent surface, left out of the block (use --only with --include-agent-surface)`
      );
    }
    return list.items.filter((i) => !i.agentSurface);
  }
  if (!/^[1-9]\d{0,3}(?:,[1-9]\d{0,3}){0,199}$/.test(flags.only)) {
    throw ctx.usage("--only takes item numbers of the list, such as 1,3,5");
  }
  const chosen = [];
  for (const index of new Set(flags.only.split(",").map(Number))) {
    const item = list.items.find((i) => i.index === index);
    if (!item) throw ctx.usage(`the list has no item ${index}`);
    if (!flags.class && item.agentSurface && !flags["include-agent-surface"]) {
      throw ctx.usage(
        `item ${index} (#${item.number}) touches an agent surface: add --include-agent-surface once the owner approved it by name`
      );
    }
    chosen.push(item);
  }
  return chosen;
}

/** Why `item` cannot be labeled now (null when it can), given its fresh assessment `res`. */
function refusal(ctx, list, item, res) {
  if (res.pull.baseRef !== list.base) {
    return `it now targets ${res.pull.baseRef}, the list was made for ${list.base}`;
  }
  if (res.item.headSha !== item.headSha) {
    const prefix = ctx.flags.class ? "head moved: " : "";
    return `${prefix}head is ${short(res.item.headSha)}, the list approved ${short(item.headSha)}`;
  }
  if (!res.ready) return res.reasons.map((r) => `${r.code}: ${r.detail}`).join("; ");
  if (ctx.flags.class && !ctx.flags["dry-run"] && touchesAgentSurface(res.landing?.files ?? [])) {
    return "touches an agent surface on the landing diff";
  }
  if (res.item.agentSurface && !ctx.flags["include-agent-surface"]) {
    if (ctx.flags.class) return "touches an agent surface or the file list is incomplete";
    return "touches an agent surface now: needs --include-agent-surface";
  }
  if (ctx.flags.class && res.item.protected) {
    const detail = res.item.landingUnread;
    return detail
      ? `protected landing surface could not be verified: ${detail}`
      : "touches the protected landing surface";
  }
  if (res.item.protected && !item.protected) {
    const unread = res.item.landingUnread;
    return `needs protected-approved now, and the list did not say so${
      unread ? ` (landing diff not read: ${unread})` : ""
    }`;
  }
  const codeql = codeqlHold(res.item.codeql);
  if (codeql && !ctx.flags["allow-codeql-red"]) {
    if (ctx.flags.class) return codeql;
    return `${codeql} (the owner's decision: --allow-codeql-red)`;
  }
  return null;
}

/**
 * Apply `labels` to `item` in order, pinned to its listed head: the head is read again just
 * before the first label and again after the last one. A head that moved in between (a push while
 * the chain was read, or while labeling) gets every label this call applied removed
 * again, since the approval job binds the approval to the head of the label event, which the list
 * never named. Returns {ok: true} or {ok: false, why, left}: `left` = the labels this call applied
 * that are still on the PR (a failed label or a failed removal).
 */
async function labelPinned(ctx, item, labels) {
  const { gh } = ctx;
  const headNow = async () => (await gh.getPull(item.number)).headSha;
  const moved = (sha) =>
    `head moved to ${short(sha)} while labeling (listed ${short(item.headSha)})`;
  const before = await gh.getPull(item.number);
  if (before.headSha !== item.headSha) return { ok: false, why: moved(before.headSha), left: [] };
  const applied = [];
  try {
    for (const label of labels) {
      await gh.addLabels(item.number, [label]);
      applied.push(label);
    }
  } catch (error) {
    return { ok: false, why: `labeling failed: ${error.message}`, left: applied };
  }
  const after = await headNow();
  if (after === item.headSha) return { ok: true };
  const left = [];
  for (const label of [...applied].reverse()) {
    try {
      await gh.removeLabel(item.number, label);
    } catch {
      left.push(label);
    }
  }
  return { ok: false, why: `${moved(after)}; the labels were removed again`, left };
}

function staleClassToken(labels, number, headSha) {
  const expected = classTokenLabel(number, headSha);
  return (labels ?? []).find(
    (label) =>
      label !== expected && (CLASS_TOKEN_LABEL.test(label) || LEGACY_CLASS_TOKEN_LABEL.test(label))
  );
}

function classRefusal(ctx, list, item, res, policy) {
  const stale = staleClassToken(res.pull.labels, item.number, item.headSha);
  if (stale) return `stale class token ${stale}: remove it`;
  const why = refusal(ctx, list, item, res);
  if (why) return why;
  if (res.pull.crossRepo) return "the head branch is from a fork or its repository is unknown";
  if (!isOwnPull(ctx.config, res.pull)) return "the pull request is not ours";
  const { class: tier, classReasons } = res.item;
  const classification = `${tier} (${classReasons.join(", ")})`;
  // Class metadata can only veto a write. The current manifest alone can qualify a PR.
  if (TIERS.includes(item.class) && item.class !== tier) {
    return `class changed from ${item.class} to ${classification}`;
  }
  if (!policy.classes.includes(tier))
    return `class ${classification} is outside the configured classes`;
  return null;
}

function rememberLabel(env, item, res) {
  env.labeled.push({ number: item.number, files: res.files, head: item.headSha });
  env.heads[item.number] = item.headSha;
}

function classApprovalComment(ctx, item, key, actor, tier, reasons) {
  const { gh } = ctx;
  const head = short(item.headSha);
  const body =
    `Queued under approval class ${tier} (${reasons.join(", ")}): a pull request of this repository with green gates, ` +
    "no CodeQL hold, no open Sonar issue, no protected path and no agent surface, " +
    `at head ${head}. Rule: docs/ops/OMNI_QUEUE.md, "Approval by class". ` +
    "To take it out of the queue, remove the \`omni-queue\` label.";
  const marked = `${body}\n\n${commentMarker(key)}`;
  let before;
  return {
    async post() {
      // Keep the IDs from commentOnce's first read. It may throw after its POST, and cleanup
      // should only consider matching comments that appeared after that first read.
      const reader = {
        async listIssueComments(n) {
          const comments = await gh.listIssueComments(n);
          before ??= new Set(comments.map(({ id }) => id));
          return comments;
        },
      };
      let posted;
      try {
        ({ posted } = await gh.commentOnce(item.number, key, body, { reader }));
      } catch (error) {
        throw new Error(`class approval comment failed: ${error.message}`);
      }
      if (!posted) {
        before = undefined;
        throw new Error("class approval comment marker already exists");
      }
    },
    async remove() {
      if (!before) return;
      const comments = await gh.listIssueComments(item.number);
      for (const { id, author, body } of comments) {
        if (!before.has(id) && author === actor && body === marked) await gh.deleteIssueComment(id);
      }
    },
  };
}

function appendClassApproval(ctx, record) {
  try {
    mkdirSync(ctx.readyDir, { recursive: true });
    appendFileSync(join(ctx.readyDir, "class-approvals.jsonl"), `${JSON.stringify(record)}\n`, {
      encoding: "utf8",
      mode: 0o600,
    });
  } catch (error) {
    throw new Error(`class approval audit failed: ${error.message}`);
  }
}

async function classSonarReason(ctx, item) {
  const { gh } = ctx;
  const sonar = await sonarOf(ctx.fetchFn, { owner: gh.owner, repo: gh.repo, n: item.number });
  if (sonar.open === 0) return null;
  if (sonar.open > 0) return `Sonar has ${sonar.open} open issue(s)`;
  return "Sonar could not be verified";
}

async function classAssessment(ctx, list, item, env, policy) {
  const res = await assessPull(ctx, item.number, env);
  const why = classRefusal(ctx, list, item, res, policy) ?? (await classSonarReason(ctx, item));
  return { res, why };
}

function blockedBase(base, blockers) {
  const named = blockers.map((b) => `${b.code} #${b.issue}`).join(", ");
  return `${base} is blocked (${named})`;
}

/** Re-read the entire assessment, including the chain and its base tip, after the comment. */
async function reassessClass(ctx, list, item, policy, first) {
  const sonar = await classSonarReason(ctx, item);
  const reads = await readPullAssessment(ctx, item.number);
  const env = await baseEnv(ctx, list.base);
  if (env.blockers.length) throw new Error(blockedBase(list.base, env.blockers));
  if (env.batch.stopped) throw new Error(`could not read every open PR: ${env.batch.stopped}`);
  prepareChain(ctx, env, list.base, [{ n: item.number, head: item.headSha }]);

  // Finish the network reads with the current tip and the diff pinned to that tip.
  const tipSha = await ctx.gh.getBranchSha(list.base);
  const landing = await landingOf(ctx, { batch: { tipSha } }, reads.pull);
  if (tipSha !== env.batch.tipSha) throw new Error("the base advanced while preparing the chain");
  const res = assessSnapshot({ ...ctx, holds: null }, env, reads, landing);
  const why = classRefusal(ctx, list, item, res, policy) ?? sonar;
  if (why) throw new Error(why);
  if (
    res.item.class !== first.class ||
    res.item.classReasons.join(", ") !== first.classReasons.join(", ")
  ) {
    throw new Error(
      `classification changed since the comment (now ${res.item.class}: ${res.item.classReasons.join(", ")})`
    );
  }
  // Read the operator's local holds after the network and chain checks.
  const held = ctx.reloadHolds().get(item.number);
  if (held) throw new Error(`held: ${held}`);
}

async function verifyClassHead(gh, item, repoPath) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    let head;
    try {
      const { data } = await gh.request("GET", `${repoPath}/pulls/${item.number}`, {
        retry: false,
      });
      head = data?.head?.sha;
    } catch {
      continue;
    }
    if (!isSha(head)) continue;
    if (head === item.headSha) return;
    throw new Error(`head moved to ${short(head)} while labeling (listed ${short(item.headSha)})`);
  }
  throw new Error("could not verify the head after 3 attempts");
}

async function removeClassLabels(ctx, item, repoPath, token, reason) {
  const { gh, config } = ctx;
  const labelPath = `${repoPath}/issues/${item.number}/labels/${encodeURIComponent(config.label)}`;
  try {
    // A 404 does not confirm that a timed-out POST will never reach GitHub.
    await gh.request("DELETE", labelPath, { retry: false });
  } catch (error) {
    // Keep the token available to the job as long as the queue label might be attached.
    return {
      outcome: "label-state-unknown",
      reason: `label-state-unknown: the approval job decides by the token; ${reason}; could not confirm removal of ${config.label} (${error.message})`,
    };
  }
  let detail = `${reason}; the ${config.label} label was removed again`;
  try {
    await gh.removeLabel(item.number, token);
  } catch (error) {
    detail += `; could not remove class token ${token}: ${error.message}`;
  }
  return { outcome: "not-labeled", reason: detail };
}

/** Record the attempt, then attach the queue label and its head token in one request. */
async function attemptClassLabel(ctx, list, item, policy, actor, first, onLabelPost) {
  const { gh, config, out } = ctx;
  const time = ctx.now();
  const stamp = new Date(time)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
  const commentKey = `class-approved:${short(item.headSha)}:${stamp}`;
  const { class: tier, classReasons: reasons } = first;
  const comment = classApprovalComment(ctx, item, commentKey, actor, tier, reasons);
  const token = classTokenLabel(item.number, item.headSha);
  const repoPath = `/repos/${gh.owner}/${gh.repo}`;
  let commentPosted = false;
  let tokenPrepared = false;
  let postAttempted = false;
  const record = {
    time,
    pr: item.number,
    head: item.headSha,
    class: tier,
    reasons,
    listFile: resolve(ctx.flags.list),
    actor,
    commentKey,
  };
  const auditOutcome = (outcome, reason) =>
    appendClassApproval(ctx, {
      ...record,
      time: ctx.now(),
      event: "outcome",
      outcome,
      ...(reason ? { reason } : {}),
    });

  try {
    await comment.post();
    commentPosted = true;
    appendClassApproval(ctx, { ...record, event: "attempt" });
    await reassessClass(ctx, list, item, policy, first);
    try {
      await gh.createRepositoryLabel({
        name: token,
        color: "ededed",
        description: "omni-queue class approval token",
      });
    } catch (error) {
      throw new Error(`class token could not be created: ${error.message}`);
    }
    tokenPrepared = true;
    onLabelPost();
    postAttempted = true;
    // Do not replay a timed-out POST: it may have already attached the labels.
    await gh.request("POST", `${repoPath}/issues/${item.number}/labels`, {
      body: { labels: [config.label, token] },
      retry: false,
    });
    await verifyClassHead(gh, item, repoPath);
    auditOutcome("labeled");
  } catch (error) {
    let outcome = "not-labeled";
    let reason = sanitizeTitle(String(error?.message ?? error));
    if (postAttempted) {
      ({ outcome, reason } = await removeClassLabels(ctx, item, repoPath, token, reason));
    } else {
      if (tokenPrepared) {
        try {
          await gh.deleteRepositoryLabel(token);
        } catch (cleanupError) {
          reason += `; could not delete repository class token ${token}: ${cleanupError.message}`;
        }
      }
      try {
        await comment.remove();
      } catch (cleanupError) {
        reason += `; could not delete the class approval comment: ${cleanupError.message}`;
      }
    }
    if (commentPosted) {
      try {
        auditOutcome(outcome, reason);
      } catch (auditError) {
        out(`#${item.number}: could not record the outcome — ${auditError.message}`);
      }
    }
    throw new Error(reason);
  }
}

/** Same assessment as block approval, with class-only vetoes and a per-run write limit. */
async function approveByClass(ctx, list, chosen, env, policy, actor) {
  const { gh, config, flags, out } = ctx;
  const dry = Boolean(flags["dry-run"]);
  const left = (item, why) => out(`#${item.number}: left for the owner — ${why}`);
  let used = 0;
  let failed = false;
  for (const item of chosen) {
    try {
      const { res, why } = await classAssessment(ctx, list, item, env, policy);
      if (why) {
        left(item, why);
        continue;
      }
      if (used >= policy.maxPerRun) {
        left(item, `reached approvalClasses.maxPerRun (${policy.maxPerRun})`);
        continue;
      }
      const tier = res.item.class;
      const line = `#${item.number} @ ${short(item.headSha)}`;
      if (dry) {
        used += 1;
        out(`${line}: would apply ${config.label} (class ${tier})`);
      } else {
        const { blockers } = await baseBlockers(gh, ctx.eligibility, list.base);
        if (blockers.length) throw new Error(blockedBase(list.base, blockers));
        await attemptClassLabel(ctx, list, item, policy, actor, res.item, () => {
          used += 1;
        });
        out(`${line}: applied ${config.label} (class ${tier})`);
      }
      rememberLabel(env, item, res);
    } catch (error) {
      left(item, sanitizeTitle(String(error?.message ?? error)));
      failed = true;
    }
  }
  out(apiLine(ctx));
  return failed ? 1 : 0;
}

/** True when the local block and the default-branch block disagree on enabled, classes or maxPerRun. */
function classPolicyDiffers(local, remote) {
  const localClasses = local?.classes ?? [];
  const remoteClasses = remote.classes ?? [];
  return (
    local?.enabled !== remote.enabled ||
    local?.maxPerRun !== remote.maxPerRun ||
    localClasses.length !== remoteClasses.length ||
    localClasses.some((tier, index) => tier !== remoteClasses[index])
  );
}

/**
 * The class policy of the repository's default branch, read once (contents API, ref omitted).
 * Returns null when the block is off or absent. Throws when the file cannot be used.
 */
async function defaultBranchClassPolicy(ctx) {
  let file;
  try {
    file = await ctx.gh.getFileContent(CLASS_POLICY_FILE);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`approval by class could not read the default branch policy: ${message}`);
  }
  if (!file?.content) {
    throw new Error(
      `approval by class could not read the default branch policy: ${CLASS_POLICY_FILE} is absent on the default branch`
    );
  }
  let raw;
  try {
    raw = JSON.parse(file.content);
  } catch {
    throw new Error(
      `approval by class could not read the default branch policy: ${CLASS_POLICY_FILE} is not JSON`
    );
  }
  const result = validateConfig(raw);
  if (!result.ok) {
    throw new Error(
      `approval by class could not read the default branch policy: ${result.errors[0]}`
    );
  }
  return result.config.approvalClasses?.enabled === true ? result.config.approvalClasses : null;
}

/** Apply the owner's block or check each selected PR against the opt-in class policy. */
export async function cmdApproveList(ctx) {
  const { config, flags, out, err } = ctx;
  if (!flags.list) throw ctx.usage("approve needs --list <ready list .json>");
  const dry = Boolean(flags["dry-run"]);
  let policy = config.approvalClasses ?? CLASS_PREVIEW_DEFAULTS;
  let classActor;
  if (flags.class) {
    for (const flag of ["include-agent-surface", "allow-codeql-red"]) {
      if (flags[flag]) throw ctx.usage(`--class cannot be combined with --${flag}`);
    }
    if (!dry && policy.enabled !== true) {
      err("approval by class is off: nothing labeled (use --dry-run to preview)");
      return 1;
    }
    if (config.mode !== "live") {
      err("approval by class requires queue mode live: nothing labeled");
      return 1;
    }
    if (!dry) {
      if (config.protectedSurfaceFromBase !== true || config.landingProtectedCheck !== true) {
        err(
          "approval by class requires protectedSurfaceFromBase and landingProtectedCheck to both be true: nothing labeled"
        );
        return 1;
      }
      classActor = await ctx.gh.getAuthenticatedLogin();
      if (
        !classActor ||
        !config.approvers.some((login) => login.toLowerCase() === classActor.toLowerCase())
      ) {
        err(
          classActor
            ? `approval by class refused: ${classActor} is not an approver`
            : "approval by class could not identify the GitHub token's login"
        );
        return 1;
      }
      let remote;
      try {
        remote = await defaultBranchClassPolicy(ctx);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        err(`${message}: nothing labeled`);
        return 1;
      }
      if (!remote) {
        err("approval by class is off on the default branch: nothing labeled");
        return 1;
      }
      if (classPolicyDiffers(config.approvalClasses, remote)) {
        out(
          `approval by class: using the default branch policy (classes ${remote.classes.join(", ")}; maxPerRun ${remote.maxPerRun}); the local file differs`
        );
      }
      policy = remote;
    }
    if (dry && policy.enabled !== true) out("Preview if class approval were on (no writes).");
  }
  const list = readList(ctx, flags.list);
  const chosen = selectItems(ctx, list);
  if (!chosen.length) {
    out("nothing to approve");
    return 0;
  }
  const refused = lowQuota(await readRateLimit(ctx.gh));
  if (refused) {
    err(`refusing to run: ${refused}`);
    return 1;
  }
  const done = [];
  const stop = (item, why) => {
    err(`stopped at #${item.number}: ${why}`);
    out(`labeled: ${hashes(done) || "none"}`);
    const rest = chosen.slice(chosen.indexOf(item) + 1).map((i) => i.number);
    if (rest.length) out(`not attempted: ${hashes(rest)}`);
    out(apiLine(ctx));
    return 1;
  };
  const env = await baseEnv(ctx, list.base);
  if (env.batch.stopped) {
    // The labeled PRs of the chains come from these pages: without all of them, label nothing.
    err(`could not read every open PR of ${list.base} (${env.batch.stopped}): nothing labeled`);
    out(apiLine(ctx));
    return 1;
  }
  if (env.blockers.length) {
    const named = env.blockers.map((b) => `${b.code} #${b.issue}`).join(", ");
    err(`${list.base} is blocked (${named}): nothing labeled`);
    return 1;
  }
  prepareChain(
    ctx,
    env,
    list.base,
    chosen.map((i) => ({ n: i.number, head: i.headSha }))
  );
  if (flags.class) return approveByClass(ctx, list, chosen, env, policy, classActor);
  for (const item of chosen) {
    const res = await assessPull(ctx, item.number, env);
    const why = refusal(ctx, list, item, res);
    if (why) return stop(item, why);
    const labels = res.item.protected
      ? [config.protectedApprovalLabel, config.label]
      : [config.label];
    const head = short(item.headSha);
    if (dry) {
      out(`#${item.number} @ ${head}: would apply ${labels.join(", then ")}`);
      continue;
    }
    const labeled = await labelPinned(ctx, item, labels);
    if (!labeled.ok) {
      if (labeled.left.length) out(`left on #${item.number}: ${labeled.left.join(", ")}`);
      return stop(item, labeled.why);
    }
    out(`#${item.number} @ ${head}: applied ${labels.join(", then ")}`);
    done.push(item.number);
    // A PR labeled now counts in the chains of the next items, as it will in the queue.
    rememberLabel(env, item, res);
  }
  if (!dry) out("approval is recorded by the omni-queue workflow when the labeler is an approver");
  out(apiLine(ctx));
  return 0;
}

/** The holds of the central (see the header); a missing default file means none. */
export function loadHolds(path, { required = false } = {}) {
  if (!path || !existsSync(path)) {
    if (required) throw new Error(`holds file not found: ${path}`);
    return new Map();
  }
  return parseHolds(readFileSync(path, "utf8"));
}

/** The default directory of the lists, the cache and the central's holds.txt. */
export function defaultReadyDir(home) {
  return join(home, "_artifacts", "omni-queue", "ready");
}

/** Default directory of the review plans: _tasks/ next to the git common dir (main checkout). */
export function defaultPlansDir(gitCommonDir) {
  if (!gitCommonDir) return null;
  return join(dirname(resolve(gitCommonDir)), "_tasks", "pipeline", "prs", "1-analyzed");
}

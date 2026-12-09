// scripts/merge-queue/github.mjs — WP4. Minimal REST client for omni-queue (fetch, no deps).
//
// Every method returns NORMALIZED objects (shapes below / in eligibility.mjs, checks.mjs,
// classify.mjs) so pure modules never see raw API payloads. Retries with exponential backoff on
// network errors, 5xx, 429 and secondary-rate-limit 403 (honors Retry-After / x-ratelimit-reset).
// Never logs the token or Authorization headers; every error message is redacted.

import { CANDIDATE_PREFIX, commentMarker, isSha } from "./contracts.mjs";

export class GitHubError extends Error {
  /** @param {number} status @param {string} method @param {string} path @param {string} message */
  constructor(status, method, path, message) {
    super(`${method} ${path} → ${status}: ${message}`);
    this.name = "GitHubError";
    this.status = status;
    this.method = method;
    this.path = path;
  }
}

/**
 * @typedef {object} PullSummary
 * @property {number} number
 * @property {boolean} draft
 * @property {string} baseRef
 * @property {string} headSha
 * @property {string} headRef
 * @property {string|null} headRepoFullName
 * @property {string} title
 * @property {string} author
 * @property {string[]} labels
 * @property {string} createdAt
 * @property {string} updatedAt
 */

/**
 * @typedef {PullSummary & {state: "open"|"closed", merged: boolean, mergeable: boolean|null,
 *           mergeableState: string, body: string, changedFiles: number|null,
 *           baseSha?: string}} Pull
 *   changedFiles = GitHub's `changed_files` count (null when absent)
 *   baseSha = `base.sha`, the base commit GitHub pinned the PR's own diff to (absent when the
 *   payload has none)
 */

/**
 * @typedef {object} WorkflowRun
 * @property {number} id
 * @property {string} name
 * @property {string} status
 * @property {string|null} conclusion
 * @property {string} htmlUrl
 * @property {string} headSha
 * @property {string|null} headBranch    branch (or tag) whose event started the run
 * @property {string} event              "push" | "pull_request" | "workflow_dispatch" | ...
 * @property {number|null} workflowId    the workflow (file) this is a run of: a new run of it on
 *                                       the same head has a higher id and its own check suite
 * @property {number|null} checkSuiteId  the check suite holding this run's check runs
 * @property {number|null} runAttempt    1 for the first attempt, 2 after a re-run, ... (null when
 *                                       the payload has none)
 */

/**
 * @typedef {object} GitHubClient
 * @property {string} owner
 * @property {string} repo
 * @property {(method: string, path: string, opts?: {query?: object, body?: unknown,
 *            accept?: string, allowStatuses?: number[], retryServerErrors?: boolean,
 *            retry?: boolean, timeoutMs?: number, signal?: AbortSignal})
 *            => Promise<{status: number, data: any, headers: Headers}>} request
 *            retryServerErrors:false = a 5xx / network error / timeout is thrown at once (for
 *            non-idempotent writes whose outcome must be verified instead of replayed);
 *            retry:false = one attempt, nothing retried, a rate limit included; timeoutMs = this
 *            request's own bound (default: requestTimeoutMs); signal = an abort from the caller
 * @property {(path: string, query?: object) => Promise<any[]>} paginate  follows Link rel="next";
 *            unwraps {total_count, <items>} envelopes (check_runs, workflow_runs, ...)
 *
 * — pull requests / issues —
 * @property {(opts?: {base?: string}) => Promise<PullSummary[]>} listOpenPulls
 * @property {(n: number) => Promise<Pull>} getPull
 * @property {(n: number) => Promise<string[]>} listPullFiles   incl. previous_filename of renames
 * @property {(n: number, opts?: {classDetails?: boolean}) => Promise<{files: string[],
 *            listed: number, classFiles?: {path: string, additions: number, deletions: number,
 *            changeType: string}[]}>} listPullFileManifest
 *            files as listPullFiles; listed = entries GitHub returned (it stops at 3,000), to
 *            compare with Pull.changedFiles
 * @property {(base: string, head: string) => Promise<CompareFiles>} compareFiles
 *            files of the three-dot diff base...head (GET /compare): what merging `head` into
 *            the current tip of branch `base` changes. Same paths as listPullFiles (previous
 *            names of renames included); throws when GitHub returns no file list
 * @property {(n: number) => Promise<import("./eligibility.mjs").TimelineEvent[]>} listIssueTimeline
 * @property {(n: number, labels: string[]) => Promise<void>} addLabels
 * @property {(n: number, label: string) => Promise<void>} removeLabel   404 = already absent (ok)
 * @property {(n: number) => Promise<{id: number, body: string, author: string,
 *            createdAt: string}[]>} listIssueComments
 * @property {(n: number, body: string) => Promise<{id: number}>} createIssueComment
 * @property {(n: number, key: string, body: string, opts?: {reader?: GitHubClient|null,
 *            alsoLogins?: string[]}) => Promise<{posted: boolean}>} commentOnce
 *            posts `body + "\n\n" + contracts.commentMarker(key)` unless a comment on issue/PR n
 *            already contains that marker (then {posted:false}). The ONLY way queue code comments.
 *            After posting it re-reads the comments: when two writers raced (approval job + tick,
 *            or a POST replayed after a 5xx), the lowest comment id wins and the newer duplicate
 *            this call created is deleted ({posted:false}). opts (owner voice, voice.mjs):
 *            `reader` = the client that lists the comments (the App's: every read stays the
 *            App's), the POST and DELETE stay this client's; `alsoLogins` = more logins whose
 *            markers count next to botLogin (the owner's login, read from the owner's token)
 * @property {(label: {name: string, color: string, description: string}) => Promise<void>} createRepositoryLabel
 * @property {(name: string) => Promise<void>} deleteRepositoryLabel   404 = already gone
 * @property {(commentId: number) => Promise<void>} deleteIssueComment   404 = already gone
 * @property {(opts: {labels?: string[], state?: "open"|"closed"|"all"}) => Promise<{number: number,
 *            title: string, body: string, labels: string[], state: string,
 *            updatedAt: string}[]>} listIssues   issues only (PRs filtered out)
 * @property {(input: {title: string, body: string, labels?: string[]}) => Promise<{number: number}>} createIssue
 * @property {(n: number, patch: {title?: string, body?: string, state?: string}) => Promise<void>} updateIssue
 * @property {() => Promise<string>} getAuthenticatedLogin   GET /user: the login of the token's
 *            own account ("" when the answer names none); voice.mjs reads the owner's with it
 *
 * — commits / checks / statuses —
 * @property {(branch: string) => Promise<string|null>} getBranchSha   null when absent
 * @property {(branch: string, n: number) => Promise<{tip: string|null, headSha: string,
 *            state: "open"|"closed", baseRef: string}>} getEliminationSnapshot
 *            ONE POST /graphql, the base tip (`ref.target.oid`, null when the ref is absent)
 *            and pull request n's head SHA, state and base ref, from the same answer. Throws
 *            when the request fails, the payload carries GraphQL errors, or the pull request
 *            is absent or incomplete. No other client method reads the ref and the pull request
 *            in the same request.
 * @property {(sha: string) => Promise<{sha: string, treeSha: string, parents: string[],
 *            message: string}>} getCommit
 * @property {(sha: string) => Promise<import("./checks.mjs").CheckRun[]>} listCheckRuns
 *            every run carries checkSuiteId (its check suite; null when the payload has none),
 *            headBranch (head_branch of that suite, read from GET /commits/{sha}/check-suites;
 *            null when unknown), appSlug, startedAt, completedAt
 * @property {(checkRunId: number) => Promise<import("./classify.mjs").Annotation[]>} listCheckRunAnnotations
 * @property {(sha: string) => Promise<import("./eligibility.mjs").CommitStatus[]>} listCommitStatuses  newest first
 * @property {(sha: string, s: {state: string, context: string, description: string,
 *            targetUrl?: string}) => Promise<void>} createCommitStatus
 *
 * — merge (squash-api landing) —
 * @property {(n: number, opts: {method: "squash"|"merge", sha: string, commitTitle?: string,
 *            commitMessage?: string}) => Promise<{merged: boolean, sha: string|null,
 *            status: number, message: string}>} mergePull   405/409 → merged:false (no throw).
 *            The PUT is never replayed blindly: after a 5xx / network error / timeout, and on
 *            405/409, GET /pulls/{n} decides — merged with head === sha → merged:true (the
 *            earlier attempt landed); otherwise a 5xx / network error is retried with backoff.
 *
 * — contents API (state store CAS) —
 * @property {(path: string, ref: string, opts?: {retry?: boolean, timeoutMs?: number,
 *            signal?: AbortSignal}) => Promise<{content: string, sha: string}|null>} getFileContent
 *            opts as request's, for both of its requests (contents, then the blob of a file over
 *            1 MB)
 * @property {(path: string, ref: string) => Promise<{name: string, path: string, type: string,
 *            sha: string}[]>} listDirectory   [] when the directory or the ref is absent
 * @property {(dir: string, ref: string, opts?: {retry?: boolean, timeoutMs?: number,
 *            signal?: AbortSignal}) => Promise<string[]>} listTreeFiles   every file below a
 *            nested directory (e.g. "src/app") at `ref` (a commit SHA), as root-relative paths:
 *            its parent's listing (GET /contents/<parent>) gives the directory's tree, read once
 *            recursively (GET /git/trees/<tree>?recursive=1). [] when the directory is absent; a
 *            listing GitHub truncated throws
 * @property {(path: string, opts: {ref: string, since?: string, until?: string,
 *            maxPages?: number}) => Promise<{sha: string, date: string}[]>} listPathCommits
 *            the commits reachable from `ref` that changed `path`, newest first, each with its
 *            committer date; `since` / `until` (ISO) bound that date. [] when the ref is absent.
 *            Never truncated: more than `maxPages` pages (default 100, of 100 commits) throws
 * @property {(path: string, input: {branch: string, message: string, content: string,
 *            sha?: string|null}) => Promise<{ok: true, sha: string}|{ok: false,
 *            conflict: true}>} putFileContent   409/422 sha mismatch → conflict
 * @property {(branch: string, files: {path: string, content: string}[], message: string)
 *            => Promise<string|null>} createOrphanBranch   commit sha; null if branch exists
 *
 * — refs / actions / rulesets —
 * @property {(prefix: string) => Promise<{ref: string, sha: string}[]>} listMatchingBranches
 *            (GET /git/matching-refs/heads/<prefix>; ref = branch name without refs/heads/)
 * @property {(branch: string) => Promise<void>} deleteBranch   refuses names outside
 *            contracts.CANDIDATE_PREFIX; 404/422 = already gone
 * @property {(q: {branch?: string, headSha?: string, event?: string})
 *            => Promise<WorkflowRun[]>} listWorkflowRuns   GET /actions/runs filtered by branch /
 *            head_sha / event (at most 10 pages). Any of those filters reads a delayed index: a run
 *            can be missing from it for 30+ minutes (b176, 2026-12-02) while getWorkflowRun answers it
 * @property {(runId: number) => Promise<WorkflowRun|null>} getWorkflowRun   GET
 *            /actions/runs/{runId}: the run as GitHub holds it now (no index in between); null on
 *            404. Throws on an id that is not a positive safe integer, before any request
 * @property {(runId: number) => Promise<WorkflowJob[]>} listWorkflowRunJobs   GET
 *            /actions/runs/{runId}/jobs?filter=all (every page): the jobs of every attempt of the
 *            run, each with the id of its check run (checkRunId, read from check_run_url), its
 *            htmlUrl and runnerId. GitHub also lists here a check run created through the Checks
 *            API in the run's suite: contracts.isRealWorkflowJob tells the real jobs apart
 * @property {(workflowFile: string, q: {branch?: string, event?: string})
 *            => Promise<WorkflowRun[]>} listWorkflowFileRuns   runs of ONE workflow file, newest
 *            first (first page only: callers look for runs they just triggered)
 * @property {(workflowFile: string, ref: string, inputs: object) => Promise<void>} dispatchWorkflow
 * @property {(jobId: number, opts?: {maxBytes?: number, tailBytes?: number, timeoutMs?: number,
 *            signal?: AbortSignal}) => Promise<string>} readJobLogTail   the end of a job's log (GET
 *            /actions/jobs/<id>/logs): GitHub answers with a redirect to a short-lived download
 *            URL, which is read WITHOUT the token (https only, or this API's own origin), streamed,
 *            and only its last `tailBytes` (default JOB_LOG_TAIL_BYTES) kept, from a line start.
 *            A log over `maxBytes` (default JOB_LOG_MAX_BYTES), any status but the redirect and
 *            200, no answer within `timeoutMs` (default: the request timeout) or an abort of
 *            `signal` throws, while the body is read too; one attempt, no retry. Every error,
 *            the ones raised while the body is read included, is a GitHubError that names the
 *            API path, never the download URL
 * @property {(runId: number) => Promise<void>} rerunFailedJobs   POST
 *            /actions/runs/{runId}/rerun-failed-jobs: GitHub re-runs the run's failed jobs (and
 *            the jobs that need them) as its next attempt; needs the Actions write permission.
 *            Refusals (403 running already or no permission, 404, 422) throw GitHubError
 * @property {(runId: number) => Promise<void>} cancelWorkflowRun   POST /actions/runs/{runId}/cancel:
 *            the run of a candidate the queue abandoned (tick cancelAbandoned); a completed run
 *            answers 409 (GitHubError)
 * @property {(branch: string) => Promise<{type: string, rulesetId: number|null}[]>} getBranchRules
 *            the ACTIVE rules that apply to a branch name (GET /rules/branches/<branch>, every
 *            page, every ruleset that matches the name, organization ones included); GitHub
 *            matches by name pattern, so a branch that does not exist yet gets its rules too
 * @property {() => Promise<object[]>} listRulesets
 * @property {(id: number) => Promise<object>} getRuleset
 * @property {(body: object) => Promise<object>} createRuleset
 * @property {(id: number, body: object) => Promise<object>} updateRuleset
 */

const DEFAULT_API_URL = "https://api.github.com";
const DEFAULT_USER_AGENT = "omni-queue";
const API_VERSION = "2022-11-28";
const PER_PAGE = 100;
const MAX_PAGES = 50;
/** listPathCommits reads at most this many pages (of PER_PAGE commits) before it throws. */
const PATH_COMMITS_MAX_PAGES = 100;
const MAX_STATUS_DESCRIPTION = 140;
const DEFAULT_REQUEST_TIMEOUT_MS = 30_000;
/** readJobLogTail: most bytes of a job log read before it gives up (the largest seen: ~47 MB). */
export const JOB_LOG_MAX_BYTES = 64 * 1024 * 1024;
/** readJobLogTail: bytes kept from the end of a job log (its failure summary is at the end). */
export const JOB_LOG_TAIL_BYTES = 512 * 1024;
const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);

const defaultSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ───────────────────────────── helpers (exported for tests) ─────────────────────────────

/**
 * Parse an RFC 8288 Link header into {rel: url}.
 * @param {string|null|undefined} header
 * @returns {Object<string, string>}
 */
export function parseLinkHeader(header) {
  const out = {};
  for (const part of String(header ?? "").split(",")) {
    const m = /<([^>]+)>\s*;\s*rel="([^"]+)"/.exec(part);
    if (m) for (const rel of m[2].split(/\s+/)) out[rel] = m[1];
  }
  return out;
}

/**
 * `error` with `rateLimited: true` when the client classified its answer as a rate limit
 * (isRateLimited: a 429, or a 403 with a Retry-After header, `x-ratelimit-remaining: 0` or the
 * words "rate limit"), whether it gave up at once (a wait over the cap) or after its retries;
 * unchanged otherwise. Callers that stop at a rate limit read it.
 */
function markRateLimited(error, rateLimited) {
  if (rateLimited) error.rateLimited = true;
  return error;
}

/**
 * True when a 403/429 is a (primary or secondary) rate limit and thus worth retrying.
 * @param {number} status @param {Headers|null} headers @param {any} data
 */
export function isRateLimited(status, headers, data) {
  if (status === 429) return true;
  if (status !== 403) return false;
  if (headers?.get("retry-after")) return true;
  if (headers?.get("x-ratelimit-remaining") === "0") return true;
  return /rate limit/i.test(String(data?.message ?? ""));
}

const GRAPHQL_RATE_LIMIT_FALLBACK_MS = 60_000;

/** GraphQL can signal a limit with HTTP 200 or report it only in the errors array. */
function isGraphQLRateLimited(status, headers, data) {
  if (isRateLimited(status, headers, data)) return true;
  if (status !== 200 && status !== 403) return false;
  if (headers.get("retry-after") || headers.get("x-ratelimit-remaining") === "0") return true;
  return (
    Array.isArray(data?.errors) &&
    data.errors.some(
      (error) =>
        error?.type === "RATE_LIMITED" ||
        error?.type === "RATE_LIMIT" ||
        /rate limit/i.test(String(error?.message ?? ""))
    )
  );
}

function retryAfterMs(headers) {
  const retryAfter = headers?.get("retry-after")?.trim();
  return retryAfter && /^\d+$/.test(retryAfter) ? Number(retryAfter) * 1000 : null;
}

/** Honor both deadlines when a GraphQL rate limit carries both headers. */
function graphQLRateLimitDelayMs(headers, nowMs) {
  const retryAfter = retryAfterMs(headers);
  const resetMs = Number(headers.get("x-ratelimit-reset") ?? NaN) * 1000;
  if (headers.get("x-ratelimit-remaining") === "0" && Number.isFinite(resetMs) && resetMs > nowMs) {
    return Math.max(retryAfter ?? 0, resetMs - nowMs + 1000);
  }
  return retryAfter ?? GRAPHQL_RATE_LIMIT_FALLBACK_MS;
}

/**
 * Delay before retry `attempt` (0-based): Retry-After seconds, else the primary-limit reset
 * time, else exponential backoff. Only the local backoff is capped at maxDelayMs: a delay the
 * server asked for is never shortened, so a result above maxDelayMs means "do not retry now".
 * @param {number} attempt
 * @param {Headers|null} headers
 * @param {{baseDelayMs: number, maxDelayMs: number, nowMs: number}} opts
 */
export function retryDelayMs(attempt, headers, { baseDelayMs, maxDelayMs, nowMs }) {
  const clamp = (ms) => Math.min(maxDelayMs, Math.max(0, Math.round(ms)));
  const server = (ms) => Math.max(0, Math.round(ms));
  const retryAfter = retryAfterMs(headers);
  if (retryAfter !== null) return server(retryAfter);
  if (headers?.get("x-ratelimit-remaining") === "0") {
    const reset = Number(headers.get("x-ratelimit-reset"));
    if (Number.isFinite(reset) && reset > 0) return server(reset * 1000 - nowMs + 1000);
  }
  return clamp(baseDelayMs * 2 ** attempt);
}

/** GitHub's compare API lists at most this many files of a comparison (GET /compare). */
export const COMPARE_FILES_CAP = 300;

/**
 * @typedef {object} CompareFiles
 * @property {string[]} files      changed paths, including previous names of renames
 * @property {number} listed       entries GitHub returned
 * @property {boolean} truncated   listed reached COMPARE_FILES_CAP: more files may be unlisted
 * @property {string|null} mergeBase  merge_base_commit.sha
 * @property {string|null} baseSha    base_commit.sha (the tip `base` resolved to)
 */

/**
 * @typedef {object} LandingFallback  how readLandingFiles completes a list GitHub cut short
 * @property {(baseTip: string, headSha: string, mergeBase: string|null) =>
 *   string[]|Promise<string[]>} [gitFiles]  the three-dot diff baseTip...headSha read with git,
 *   with no cap: the diff from `mergeBase` (the comparison's merge_base_commit) to the head
 *   (compose.landingDiffFiles); throws when git cannot read it
 * @property {Pull} [pull]   the PR (gh.getPull): its pinned base (baseSha), head and file count
 * @property {{files: string[], listed: number}} [manifest]  its file list
 *   (gh.listPullFileManifest), when the caller already read it; listed again otherwise
 * @property {boolean} [gitErrorsThrow]  a read error of gitFiles (a fetch that failed or timed
 *   out) that the PR's list cannot stand in for is thrown instead of counting as an incomplete
 *   list: the re-read before landing (Tick.revalidate), where read errors fail the tick and the
 *   next one retries, never a batch refused for a passing network error
 */

/**
 * The landing files of a PR: the paths the three-dot diff from `baseTip` (the base tip just read,
 * a SHA) to `headSha` changes (gh.compareFiles), the only files merging the head into that tip can
 * change. When GitHub cut the list short (COMPARE_FILES_CAP) and `fallback` is given, the list is
 * completed, first that holds (`via` names it):
 *  1. "git diff": fallback.gitFiles, the same three-dot diff read with git (no cap); it must list
 *     every file the comparison listed;
 *  2. "PR file list": the PR's own file list (pulls/N/files, up to 3,000 files), only when the
 *     base GitHub pinned the PR to (pull.baseSha) IS the merge base of the tip and the head (the
 *     comparison's merge_base_commit): the PR's list is then that same diff. Any other base and
 *     it is no superset: a stacked PR that undoes a landed change of the PR below does not list
 *     that file. The list must be whole (changedFiles) and the PR must not move while it is read.
 * Otherwise `files` is null, with `why` (each refused source and its reason), or, with
 * fallback.gitErrorsThrow, the error git threw is thrown when there is one: the protected rule
 * then treats the surface as incomplete and requires the protected label
 * (eligibility.protectedSurfaceFiles). Without `fallback`, a list cut short is never completed.
 * Throws when the comparison cannot be read, or was made against another tip than `baseTip`
 * (the tip moved between the two reads): the caller skips the PR or fails its tick.
 * @param {LandingFallback|null} [fallback]
 * @returns {Promise<{files: string[]|null, why: string|null, via?: string}>}
 */
export async function readLandingFiles(gh, baseTip, headSha, fallback = null) {
  if (!isSha(baseTip)) throw new Error(`landing files: base tip not read (${baseTip})`);
  const compared = await gh.compareFiles(baseTip, headSha);
  if (compared.baseSha !== baseTip) {
    throw new Error(
      `landing files: compared against ${String(compared.baseSha).slice(0, 12)}, not the tip ` +
        `${baseTip.slice(0, 12)}`
    );
  }
  if (!compared.truncated) return { files: compared.files, why: null };
  const why = `GitHub listed ${compared.listed} files, its cap`;
  if (!fallback) return { files: null, why };
  const refused = [];
  const failed = { error: null };
  const viaGit = await landingFilesFromGit(
    fallback.gitFiles,
    baseTip,
    headSha,
    compared,
    refused,
    failed
  );
  if (viaGit) return { files: viaGit, why: null, via: "git diff" };
  const viaPull = await landingFilesFromPull(gh, fallback, headSha, compared, refused);
  if (viaPull) return { files: viaPull, why: null, via: "PR file list" };
  if (fallback.gitErrorsThrow === true && failed.error) {
    throw new Error(`landing files: ${why}; ${refused.join("; ")}`, { cause: failed.error });
  }
  return { files: null, why: `${why}; ${refused.join("; ")}` };
}

const oneLine = (text) =>
  String(text ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 300);

/** `files` with every path the comparison listed, or null when one of them is missing. */
function coversCompared(files, compared) {
  const set = new Set(files);
  return compared.files.every((f) => set.has(f)) ? [...set] : null;
}

/**
 * Step 1 of readLandingFiles: the three-dot diff read with git, or null (reason in refused; the
 * error git threw, if any, in failed.error).
 */
async function landingFilesFromGit(gitFiles, baseTip, headSha, compared, refused, failed) {
  if (typeof gitFiles !== "function") {
    refused.push("git diff not available");
    return null;
  }
  let files;
  try {
    files = await gitFiles(baseTip, headSha, compared.mergeBase);
  } catch (err) {
    failed.error = err;
    refused.push(`git diff failed: ${oneLine(err?.message)}`);
    return null;
  }
  if (!Array.isArray(files) || !files.every((f) => typeof f === "string" && f)) {
    refused.push("git diff gave no file list");
    return null;
  }
  const covered = coversCompared(files, compared);
  if (!covered) refused.push("git diff misses a file GitHub listed");
  return covered;
}

/** Step 2 of readLandingFiles: the PR's own file list, or null (reason in refused). */
async function landingFilesFromPull(
  gh,
  { pull = null, manifest = null },
  headSha,
  compared,
  refused
) {
  const short = (sha) => String(sha ?? "none").slice(0, 12);
  if (!pull || pull.headSha !== headSha || !isSha(pull.baseSha)) {
    refused.push("PR file list: the PR's pinned base was not read for this head");
    return null;
  }
  if (pull.baseSha !== compared.mergeBase) {
    refused.push(
      `PR file list: its base ${short(pull.baseSha)} is not the merge base ` +
        `${short(compared.mergeBase)} of the tip and the head`
    );
    return null;
  }
  try {
    const listed = manifest ?? (await gh.listPullFileManifest(pull.number));
    if (!Number.isSafeInteger(pull.changedFiles) || listed.listed < pull.changedFiles) {
      refused.push(`PR file list cut short (${listed.listed} of ${pull.changedFiles ?? "?"})`);
      return null;
    }
    const again = await gh.getPull(pull.number);
    if (again.headSha !== pull.headSha || again.baseSha !== pull.baseSha) {
      refused.push("PR file list: the PR moved while it was read");
      return null;
    }
    const covered = coversCompared(listed.files, compared);
    if (!covered) refused.push("PR file list misses a file GitHub's comparison listed");
    return covered;
  } catch (err) {
    refused.push(`PR file list failed: ${oneLine(err?.message)}`);
    return null;
  }
}

const ROUTE_SHA_RE = /^[0-9a-f]{40}$/;
const ROUTE_NUMBER_RE = /^\d+$/;
/** Segments followed by a free path (a file, a ref, a branch name with slashes): cut there. */
const ROUTE_TAIL_SEGMENTS = new Set(["contents", "ref", "matching-refs", "branches"]);
/** Segments followed by one name segment (a label, a workflow file). */
const ROUTE_NAME_SEGMENTS = new Set(["labels", "workflows"]);

/**
 * The route of an API path, for counting requests by kind: "/repos/acme/w/pulls/7/files" →
 * "/repos/{owner}/{repo}/pulls/{n}/files". Numbers become {n}, full SHAs {sha}, a label or
 * workflow file {name}, and whatever follows contents/, ref/, matching-refs/ or branches/ one
 * {path}. `prefix` is the path of the API root (GitHub Enterprise Server's /api/v3), dropped.
 * @param {string} pathname @param {string} [prefix]
 */
/**
 * text without its trailing slashes ("https://api.github.com///" → "https://api.github.com",
 * "/api/v3//" → "/api/v3"). A loop, not /\/+$/: that regex backtracks on a long run of slashes
 * that is not at the end (SonarCloud S8786).
 */
export function trimTrailingSlashes(text) {
  let end = text.length;
  while (end > 0 && text[end - 1] === "/") end -= 1;
  return text.slice(0, end);
}

export function apiRoute(pathname, prefix = "") {
  const text = String(pathname ?? "");
  const path = prefix && text.startsWith(`${prefix}/`) ? text.slice(prefix.length) : text;
  const parts = path.split("/").filter(Boolean);
  const repos = parts[0] === "repos";
  const out = [];
  for (const [i, part] of parts.entries()) {
    if (repos && i === 1) out.push("{owner}");
    else if (repos && i === 2) out.push("{repo}");
    else if (ROUTE_SHA_RE.test(part)) out.push("{sha}");
    else if (ROUTE_NUMBER_RE.test(part)) out.push("{n}");
    else if (ROUTE_NAME_SEGMENTS.has(parts[i - 1])) out.push("{name}");
    else out.push(part);
    if (ROUTE_TAIL_SEGMENTS.has(part) && i < parts.length - 1) {
      out.push("{path}");
      break;
    }
  }
  return `/${out.join("/")}`;
}

/**
 * Requests per route (`"GET /repos/{owner}/{repo}/pulls/{n}"` → count) of every client in
 * `clients` that counts them (createGitHubClient's apiCalls), summed; others are skipped.
 * @param {unknown[]} clients @returns {Record<string, number>}
 */
export function sumApiCalls(clients) {
  const total = {};
  for (const client of new Set(clients)) {
    if (typeof client?.apiCalls !== "function") continue;
    for (const [route, count] of Object.entries(client.apiCalls())) {
      total[route] = (total[route] ?? 0) + count;
    }
  }
  return total;
}

/** `after` minus `before` (sumApiCalls), the routes with no new request left out. */
export function diffApiCalls(before, after) {
  const diff = {};
  for (const [route, count] of Object.entries(after ?? {})) {
    const added = count - (before?.[route] ?? 0);
    if (added > 0) diff[route] = added;
  }
  return diff;
}

/**
 * One log line: the total, then the `top` busiest routes ("GET …/pulls/{n} ×106"), most first,
 * ties by route name.
 * @param {Record<string, number>} counts @param {{top?: number}} [options]
 */
export function formatApiCalls(counts, { top = 8 } = {}) {
  const entries = Object.entries(counts ?? {}).sort(
    ([a, x], [b, y]) => y - x || (a < b ? -1 : Number(a > b))
  );
  const total = entries.reduce((sum, [, count]) => sum + count, 0);
  if (!entries.length) return "API calls: 0";
  const shown = entries.slice(0, top).map(([route, count]) => `${route} ×${count}`);
  const rest = entries.length > top ? `, +${entries.length - top} more route(s)` : "";
  return `API calls: ${total} (${shown.join(", ")}${rest})`;
}

/** "a/b c" → "a/b%20c": encodes each path segment, keeps the separators. */
export function encodePath(path) {
  return String(path)
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

/**
 * `path` for a contents API read (getFileContent, listTreeFiles), encoded: refused before any
 * request when it is absolute or a segment is "." or "..", which would leave /repos/<o>/<r>/.
 */
function contentsPath(path) {
  const text = String(path);
  if (text.startsWith("/") || text.split("/").some((s) => s === "." || s === "..")) {
    throw new Error(`refusing a contents path outside the repository: ${text}`);
  }
  return encodePath(text);
}

const labelNames = (labels) =>
  (labels ?? []).map((l) => (typeof l === "string" ? l : l?.name)).filter(Boolean);

/** @returns {PullSummary} */
export function normalizePullSummary(raw) {
  return {
    number: raw.number,
    draft: raw.draft === true,
    baseRef: raw.base?.ref ?? "",
    headSha: raw.head?.sha ?? "",
    headRef: raw.head?.ref ?? "",
    headRepoFullName: raw.head?.repo?.full_name ?? null,
    title: String(raw.title ?? ""),
    author: raw.user?.login ?? "",
    labels: labelNames(raw.labels),
    createdAt: raw.created_at ?? "",
    updatedAt: raw.updated_at ?? "",
  };
}

/** @returns {Pull} */
export function normalizePull(raw) {
  return {
    ...normalizePullSummary(raw),
    state: raw.state === "closed" ? "closed" : "open",
    merged: raw.merged === true || Boolean(raw.merged_at),
    mergeable: typeof raw.mergeable === "boolean" ? raw.mergeable : null,
    mergeableState: String(raw.mergeable_state ?? "unknown"),
    body: String(raw.body ?? ""),
    changedFiles: Number.isSafeInteger(raw.changed_files) ? raw.changed_files : null,
    ...(isSha(raw.base?.sha) ? { baseSha: raw.base.sha } : {}),
  };
}

/**
 * Normalize one issue timeline event. Server-side `created_at`/`actor` are trusted; `committed`
 * events carry only git dates (author/committer), which are forgeable, so createdAt is null.
 * @returns {import("./eligibility.mjs").TimelineEvent}
 */
export function normalizeTimelineEvent(raw) {
  const event = String(raw.event ?? "");
  const out = {
    event,
    actor: raw.actor?.login ?? null,
    createdAt: event === "committed" ? null : (raw.created_at ?? null),
  };
  if ((event === "labeled" || event === "unlabeled") && raw.label?.name) out.label = raw.label.name;
  const sha = raw.commit_id ?? (event === "committed" ? raw.sha : undefined);
  if (sha) out.sha = sha;
  return out;
}

/**
 * @param {any} raw   check run payload
 * @param {Map<number, string|null>} [branchBySuite]  check_suite.id → check suite head_branch
 *   (GET /commits/{sha}/check-suites); headBranch is null when the suite is unknown
 * @returns {import("./checks.mjs").CheckRun}
 */
export function normalizeCheckRun(raw, branchBySuite) {
  const branch = branchBySuite?.get(raw.check_suite?.id);
  return {
    id: raw.id,
    name: String(raw.name ?? ""),
    status: String(raw.status ?? ""),
    conclusion: raw.conclusion ?? null,
    startedAt: raw.started_at ?? null,
    completedAt: raw.completed_at ?? null,
    htmlUrl: raw.html_url ?? null,
    appSlug: raw.app?.slug ?? null,
    headBranch: typeof branch === "string" && branch ? branch : null,
    checkSuiteId: raw.check_suite?.id ?? null,
    output: {
      title: raw.output?.title ?? null,
      summary: raw.output?.summary ?? null,
      text: raw.output?.text ?? null,
    },
  };
}

/** @returns {import("./classify.mjs").Annotation} */
export function normalizeAnnotation(raw) {
  return {
    path: raw.path ?? null,
    title: raw.title ?? null,
    message: String(raw.message ?? ""),
    level: String(raw.annotation_level ?? raw.level ?? "notice"),
  };
}

/** @returns {import("./eligibility.mjs").CommitStatus} */
export function normalizeStatus(raw) {
  return {
    context: String(raw.context ?? ""),
    state: raw.state,
    creator: raw.creator?.login ?? null,
    description: String(raw.description ?? ""),
    createdAt: raw.created_at ?? "",
    targetUrl: raw.target_url ?? null,
  };
}

export function normalizeIssue(raw) {
  return {
    number: raw.number,
    title: String(raw.title ?? ""),
    body: String(raw.body ?? ""),
    labels: labelNames(raw.labels),
    state: String(raw.state ?? ""),
    updatedAt: raw.updated_at ?? "",
  };
}

export function normalizeComment(raw) {
  return {
    id: raw.id,
    body: String(raw.body ?? ""),
    author: raw.user?.login ?? "",
    createdAt: raw.created_at ?? "",
  };
}

/** @returns {WorkflowRun} */
export function normalizeWorkflowRun(raw) {
  return {
    id: raw.id,
    name: String(raw.name ?? ""),
    status: String(raw.status ?? ""),
    conclusion: raw.conclusion ?? null,
    htmlUrl: raw.html_url ?? "",
    headSha: raw.head_sha ?? "",
    headBranch: typeof raw.head_branch === "string" && raw.head_branch ? raw.head_branch : null,
    event: String(raw.event ?? ""),
    workflowId: raw.workflow_id ?? null,
    checkSuiteId: raw.check_suite_id ?? null,
    runAttempt: Number.isSafeInteger(raw.run_attempt) ? raw.run_attempt : null,
  };
}

/**
 * @typedef {object} WorkflowJob  normalized by github.listWorkflowRunJobs
 * @property {number} id
 * @property {number|null} runId
 * @property {number|null} runAttempt
 * @property {string} name
 * @property {string} status
 * @property {string|null} conclusion
 * @property {number|null} checkRunId  the id of the job's check run: the last path segment of its
 *                                     `check_run_url`; null when the payload has none
 * @property {string|null} htmlUrl  `html_url`: …/actions/runs/<run id>/job/<job id> for a real job,
 *                                  …/runs/<check run id> for a check run created through the
 *                                  Checks API that GitHub lists among the run's jobs
 *                                  (contracts.isRealWorkflowJob); null when absent
 * @property {number|null} runnerId  `runner_id`: null for a job that never ran and for such a
 *                                   check run
 * @property {string[]} failedSteps  names of the job's `steps` that concluded `failure`; [] when
 *                                   the payload lists none (a job that did not fail, or one
 *                                   whose steps GitHub does not name)
 */

/** @returns {WorkflowJob} */
export function normalizeWorkflowJob(raw) {
  const match = /\/check-runs\/(\d+)\/?$/.exec(String(raw.check_run_url ?? ""));
  const checkRunId = match ? Number(match[1]) : null;
  return {
    id: raw.id,
    runId: raw.run_id ?? null,
    runAttempt: Number.isSafeInteger(raw.run_attempt) ? raw.run_attempt : null,
    name: String(raw.name ?? ""),
    status: String(raw.status ?? ""),
    conclusion: raw.conclusion ?? null,
    checkRunId: Number.isSafeInteger(checkRunId) ? checkRunId : null,
    htmlUrl: typeof raw.html_url === "string" && raw.html_url ? raw.html_url : null,
    runnerId: Number.isSafeInteger(raw.runner_id) ? raw.runner_id : null,
    failedSteps: (Array.isArray(raw.steps) ? raw.steps : [])
      .filter((step) => step?.conclusion === "failure")
      .map((step) => String(step.name ?? "")),
  };
}

/** Items of a list response: the array itself, or the array inside a {total_count, …} envelope. */
function unwrapItems(data) {
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object") {
    for (const [key, value] of Object.entries(data)) {
      if (key !== "total_count" && Array.isArray(value)) return value;
    }
  }
  return [];
}

function errorMessage(data, fallback) {
  if (data && typeof data === "object") {
    const parts = [String(data.message ?? fallback)];
    if (Array.isArray(data.errors)) {
      for (const e of data.errors.slice(0, 5)) {
        parts.push(typeof e === "string" ? e : String(e?.message ?? e?.code ?? ""));
      }
    }
    return parts.filter(Boolean).join("; ").slice(0, 1000);
  }
  return String(data || fallback).slice(0, 1000);
}

/**
 * The last `tailBytes` of a response body read as a stream (from a line start when the body was
 * longer); throws once more than `maxBytes` arrived.
 * @param {ReadableStream<Uint8Array>|null} body
 */
async function readBodyTail(body, { maxBytes, tailBytes }) {
  if (!body) return "";
  const reader = body.getReader();
  const chunks = [];
  let kept = 0;
  let total = 0;
  for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
    total += chunk.value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      throw new Error(`job log larger than ${maxBytes} bytes`);
    }
    chunks.push(chunk.value);
    kept += chunk.value.byteLength;
    while (chunks.length > 1 && kept - chunks[0].byteLength >= tailBytes) {
      kept -= chunks.shift().byteLength;
    }
  }
  const buffer = Buffer.concat(chunks);
  const text = buffer.subarray(Math.max(0, buffer.length - tailBytes)).toString("utf8");
  return total > tailBytes ? text.slice(text.indexOf("\n") + 1) : text;
}

// ───────────────────────────── client ─────────────────────────────

/**
 * @param {{token: string, repository: string, apiUrl?: string, fetchImpl?: typeof fetch,
 *          sleep?: (ms: number) => Promise<void>, log?: (msg: string) => void,
 *          maxRetries?: number, userAgent?: string, baseDelayMs?: number, maxDelayMs?: number,
 *          nowMs?: () => number, botLogin?: string, requestTimeoutMs?: number}} options
 *   baseDelayMs/maxDelayMs/nowMs tune the backoff (tests); maxDelayMs (default 120 s) is also
 *   the longest Retry-After / rate-limit reset wait honored: a longer one throws at once;
 *   botLogin, when set, makes commentOnce
 *   count only markers in comments authored by that login, or by a login its caller adds
 *   (`alsoLogins`: the owner's, read from the owner's own token): a third party cannot pre-post
 *   one;
 *   requestTimeoutMs (default 30 s) aborts a hung request, which then counts as a network error.
 * @returns {GitHubClient}
 */
export function createGitHubClient(options) {
  const {
    token,
    repository,
    apiUrl = DEFAULT_API_URL,
    fetchImpl = globalThis.fetch,
    sleep = defaultSleep,
    log = () => {},
    maxRetries = 4,
    userAgent = DEFAULT_USER_AGENT,
    baseDelayMs = 1000,
    maxDelayMs = 120_000,
    nowMs = () => Date.now(),
    botLogin,
    requestTimeoutMs = DEFAULT_REQUEST_TIMEOUT_MS,
    sharedRateLimitPause = false,
  } = options ?? {};
  if (!token || typeof token !== "string") throw new Error("createGitHubClient: token required");
  const m = /^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/.exec(String(repository ?? ""));
  if (!m) throw new Error(`createGitHubClient: invalid repository ${JSON.stringify(repository)}`);
  const [, owner, repo] = m;
  const apiBase = trimTrailingSlashes(String(apiUrl));
  const apiOrigin = new URL(apiBase).origin;
  const apiPrefix = trimTrailingSlashes(new URL(apiBase).pathname);
  const graphqlUrl = `${apiBase.replace(/\/api\/v3$/, "/api")}/graphql`;
  /**
   * Shared rate-limit pause. A rate-limited REST or GraphQL response holds EVERY request of
   * this client until the response's rate-limit pause has elapsed:
   * readers running side by side (tick readSnapshots) would otherwise each send a request into
   * the same limit window, and GitHub asks for requests in series there. A request that would
   * have to wait longer than maxDelayMs, or that may not be retried (retry: false), is not sent:
   * it throws a rate-limited GitHubError at once, as the refused request does. rateLimitHits
   * counts the rate-limited responses (the tick reads one PR at a time after one). Only with
   * options.sharedRateLimitPause (the tick's clients, createTickDeps); otherwise each request
   * backs off alone, as before.
   */
  let pausedUntilMs = 0;
  let rateLimitHits = 0;
  /** @param {number} after the pause the caller already waited out itself (its own retry) */
  async function awaitSharedPause(method, shown, retry, after) {
    if (!sharedRateLimitPause || pausedUntilMs <= after) return;
    const wait = pausedUntilMs - nowMs();
    if (wait <= 0) return;
    if (wait > maxDelayMs || !retry) {
      const seconds = Math.ceil(wait / 1000);
      throw markRateLimited(
        new GitHubError(
          429,
          method,
          shown,
          `not sent: this client is rate-limited for ${seconds} s more (another request hit the limit)`
        ),
        true
      );
    }
    log(`${method} ${shown}: waits ${wait} ms for the rate limit another request hit`);
    await sleep(wait);
  }
  /** HTTP requests sent to the API, by "METHOD route" (apiRoute): every attempt, retries too. */
  const calls = new Map();
  const countCall = (method, url) => {
    const key = `${method} ${apiRoute(url.pathname, apiPrefix)}`;
    calls.set(key, (calls.get(key) ?? 0) + 1);
  };
  const repoPath = `/repos/${owner}/${repo}`;

  const redact = (text) =>
    String(text ?? "")
      .split(token)
      .join("***");

  /** Resolve a path (relative to the API root) or a pagination URL on the same origin. */
  function resolveUrl(path, query) {
    let url;
    if (/^https?:\/\//i.test(path)) {
      url = new URL(path);
      if (url.origin !== apiOrigin)
        throw new Error(`refusing to call foreign origin ${url.origin}`);
    } else {
      url = new URL(`${apiBase}${path.startsWith("/") ? "" : "/"}${path}`);
    }
    for (const [key, value] of Object.entries(query ?? {})) {
      if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
    }
    return url;
  }

  async function request(method, path, opts = {}) {
    const {
      query,
      body,
      accept,
      allowStatuses = [],
      retryServerErrors = true,
      graphql = false,
    } = opts;
    // retry false: one attempt, nothing retried (a network error, a 5xx, a rate limit all
    // throw); timeoutMs / signal: this request's own bound, and an abort from the caller.
    const { retry = true, timeoutMs = requestTimeoutMs, signal: callerSignal } = opts;
    const url = resolveUrl(path, query);
    const shown = `${url.pathname}${url.search}`;
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: accept ?? "application/vnd.github+json",
      "X-GitHub-Api-Version": API_VERSION,
      "User-Agent": userAgent,
    };
    let payload;
    if (body !== undefined) {
      headers["Content-Type"] = "application/json";
      payload = JSON.stringify(body);
    }
    let waitedOut = 0;
    for (let attempt = 0; ; attempt++) {
      let res;
      let text;
      await awaitSharedPause(method, shown, retry, waitedOut);
      try {
        // The signal also bounds reading the body: a stalled response cannot hold the tick.
        const bound = AbortSignal.timeout(timeoutMs);
        const signal = callerSignal ? AbortSignal.any([bound, callerSignal]) : bound;
        countCall(method, url);
        res = await fetchImpl(url.href, { method, headers, body: payload, signal });
        text = await res.text();
      } catch (error) {
        const timedOut = error?.name === "TimeoutError" || error?.name === "AbortError";
        const message = timedOut
          ? `timed out after ${timeoutMs} ms`
          : redact(error?.message ?? error);
        if (attempt >= maxRetries || !retryServerErrors || !retry) {
          throw new GitHubError(0, method, shown, `network: ${message}`);
        }
        const delay = retryDelayMs(attempt, null, { baseDelayMs, maxDelayMs, nowMs: nowMs() });
        log(`${method} ${shown} → network error (${message}); retry in ${delay} ms`);
        await sleep(delay);
        continue;
      }
      let data = null;
      if (text) {
        try {
          data = JSON.parse(text);
        } catch {
          data = text;
        }
      }
      const status = res.status;
      const accepted = status < 400 || allowStatuses.includes(status);
      const rateLimited = graphql
        ? isGraphQLRateLimited(status, res.headers, data)
        : !accepted && isRateLimited(status, res.headers, data);
      if (accepted && !rateLimited) {
        return { status, data, headers: res.headers };
      }
      if (rateLimited) {
        rateLimitHits += 1;
        const now = nowMs();
        const deadline = graphql
          ? now + graphQLRateLimitDelayMs(res.headers, now)
          : retryDelayMs(attempt, res.headers, { baseDelayMs, maxDelayMs, nowMs: now }) + nowMs();
        pausedUntilMs = Math.max(pausedUntilMs, deadline);
      }
      // REST retries as before. An elimination read abandons its proof on a rate limit.
      const retryable =
        retry && ((status >= 500 && retryServerErrors) || (rateLimited && !graphql));
      if (retryable && attempt < maxRetries) {
        const delay = retryDelayMs(attempt, res.headers, {
          baseDelayMs,
          maxDelayMs,
          nowMs: nowMs(),
        });
        if (delay > maxDelayMs) {
          // The server asked for a longer wait than one tick should sleep: retrying earlier only
          // adds rate-limit pressure. Fail now; the next tick tries again.
          const wait = Math.ceil(delay / 1000);
          const why = redact(errorMessage(data, res.statusText));
          throw markRateLimited(
            new GitHubError(
              status,
              method,
              shown,
              `retry after ${wait} s (over the ${maxDelayMs} ms retry cap): ${why}`
            ),
            rateLimited
          );
        }
        log(`${method} ${shown} → ${status}; retry ${attempt + 1}/${maxRetries} in ${delay} ms`);
        // Its own wait covers the shared pause it set: not waited twice.
        waitedOut = pausedUntilMs;
        await sleep(delay);
        continue;
      }
      throw markRateLimited(
        new GitHubError(status, method, shown, redact(errorMessage(data, res.statusText))),
        rateLimited
      );
    }
  }

  async function paginate(path, query = {}, { maxPages = MAX_PAGES } = {}) {
    const items = [];
    let next = path;
    let q = { per_page: PER_PAGE, ...query };
    for (let page = 0; next; page++) {
      if (page >= maxPages) {
        log(`paginate ${path}: stopped after ${maxPages} pages`);
        break;
      }
      const res = await request("GET", next, { query: q });
      items.push(...unwrapItems(res.data));
      next = parseLinkHeader(res.headers.get("link")).next ?? null;
      q = undefined; // the next URL already carries every query parameter
    }
    return items;
  }

  const r = (suffix) => `${repoPath}${suffix}`;
  const assertNumber = (n) => {
    if (!Number.isSafeInteger(n) || n <= 0) throw new Error(`invalid issue/PR number: ${n}`);
  };
  const assertSha = (sha) => {
    if (!isSha(sha)) throw new Error(`invalid sha: ${sha}`);
  };
  const toBase64 = (s) => Buffer.from(String(s), "utf8").toString("base64");
  const fromBase64 = (s) => Buffer.from(String(s).replace(/\s+/g, ""), "base64").toString("utf8");

  async function listIssueComments(n) {
    assertNumber(n);
    return (await paginate(r(`/issues/${n}/comments`))).map(normalizeComment);
  }

  async function listPullFileManifest(n, { classDetails = false } = {}) {
    assertNumber(n);
    const files = new Set();
    const classFiles = [];
    const entries = await paginate(r(`/pulls/${n}/files`));
    for (const f of entries) {
      if (f.filename) files.add(f.filename);
      if (f.previous_filename) files.add(f.previous_filename);
      if (classDetails) {
        const { additions, deletions, status: changeType } = f;
        classFiles.push({ path: f.filename, additions, deletions, changeType });
        if (f.previous_filename) {
          // Classify both names of a rename; count its lines once.
          classFiles.push({ path: f.previous_filename, additions: 0, deletions: 0, changeType });
        }
      }
    }
    return { files: [...files], listed: entries.length, ...(classDetails ? { classFiles } : {}) };
  }

  async function createIssueComment(n, body) {
    assertNumber(n);
    const res = await request("POST", r(`/issues/${n}/comments`), { body: { body } });
    return { id: res.data?.id };
  }

  async function deleteIssueComment(commentId) {
    assertNumber(commentId);
    await request("DELETE", r(`/issues/comments/${commentId}`), { allowStatuses: [404] });
  }

  /** Raw PR payload → a merge result when it is merged at `sha`, else null. */
  async function mergedAt(n, sha) {
    const raw = (await request("GET", r(`/pulls/${n}`))).data;
    const merged = raw?.merged === true || Boolean(raw?.merged_at);
    if (!merged || raw?.head?.sha !== sha) return null;
    return {
      merged: true,
      sha: raw.merge_commit_sha ?? null,
      status: 200,
      message: "already merged (confirmed by GET /pulls)",
    };
  }

  return {
    owner,
    repo,
    request,
    paginate,

    /** Requests sent so far by this client, per "METHOD route" (a copy). */
    apiCalls() {
      return Object.fromEntries(calls);
    },

    /** Rate-limited responses this client received so far (see awaitSharedPause). */
    rateLimitHits() {
      return rateLimitHits;
    },

    async listOpenPulls({ base } = {}) {
      const query = { state: "open", ...(base ? { base } : {}) };
      return (await paginate(r("/pulls"), query)).map(normalizePullSummary);
    },

    async getPull(n) {
      assertNumber(n);
      const { data } = await request("GET", r(`/pulls/${n}`));
      const labelsListed =
        Array.isArray(data?.labels) && data.labels.every((l) => typeof l?.name === "string");
      return { ...normalizePull(data), labelsListed };
    },

    async listPullFiles(n) {
      return (await listPullFileManifest(n)).files;
    },

    listPullFileManifest,

    async compareFiles(base, head) {
      if (typeof base !== "string" || !base) throw new Error(`invalid base: ${base}`);
      assertSha(head);
      const { data } = await request("GET", r(`/compare/${encodePath(base)}...${head}`));
      if (!Array.isArray(data?.files)) {
        throw new Error(`compare ${base}...${head.slice(0, 12)}: no file list in the response`);
      }
      const files = new Set();
      for (const f of data.files) {
        if (typeof f?.filename !== "string" || !f.filename) {
          throw new Error(`compare ${base}...${head.slice(0, 12)}: an entry has no filename`);
        }
        files.add(f.filename);
        if (typeof f.previous_filename === "string" && f.previous_filename) {
          files.add(f.previous_filename);
        }
      }
      return {
        files: [...files],
        listed: data.files.length,
        truncated: data.files.length >= COMPARE_FILES_CAP,
        mergeBase: data.merge_base_commit?.sha ?? null,
        baseSha: data.base_commit?.sha ?? null,
      };
    },

    async listIssueTimeline(n) {
      assertNumber(n);
      return (await paginate(r(`/issues/${n}/timeline`))).map(normalizeTimelineEvent);
    },

    async addLabels(n, labels) {
      assertNumber(n);
      await request("POST", r(`/issues/${n}/labels`), { body: { labels } });
    },

    async removeLabel(n, label) {
      assertNumber(n);
      await request("DELETE", r(`/issues/${n}/labels/${encodeURIComponent(label)}`), {
        allowStatuses: [404],
      });
    },

    async createRepositoryLabel({ name, color, description }) {
      const path = r("/labels");
      const { status, data } = await request("POST", path, {
        body: { name, color, description },
        allowStatuses: [422],
        retry: false,
      });
      if (status === 201) return;
      if (
        status === 422 &&
        Array.isArray(data?.errors) &&
        data.errors.some((error) => error?.field === "name" && error?.code === "already_exists")
      ) {
        return;
      }
      throw new GitHubError(
        status,
        "POST",
        path,
        redact(errorMessage(data, "label creation failed"))
      );
    },

    async deleteRepositoryLabel(name) {
      await request("DELETE", r(`/labels/${encodeURIComponent(name)}`), {
        allowStatuses: [404],
      });
    },

    listIssueComments,
    createIssueComment,

    deleteIssueComment,

    async commentOnce(n, key, body, { reader = null, alsoLogins = [] } = {}) {
      const marker = commentMarker(key);
      // Logins whose markers are the queue's own: the App's, and the owner's under the owner
      // voice. Exact logins only, as GitHub returns them; nobody else's marker ever counts.
      const trusted = botLogin ? new Set([botLogin, ...alsoLogins.filter(Boolean)]) : null;
      const ours = (c) => c.body.includes(marker) && (!trusted || trusted.has(c.author));
      // Under the owner voice the App's client reads, this (the owner's) client writes.
      const list = reader ? (m) => reader.listIssueComments(m) : listIssueComments;
      if ((await list(n)).some(ours)) return { posted: false };
      const { id } = await createIssueComment(n, `${body}\n\n${marker}`);
      // Read-then-write is not atomic: another writer may have posted the same marker meanwhile,
      // and each POST replayed after a 5xx may have left one more copy. The lowest id wins; drop
      // every newer copy written by a trusted login (never a comment of someone else).
      const found = (await list(n)).filter(ours).sort((a, b) => a.id - b.id);
      const winner = found[0]?.id;
      if (winner === undefined || id === undefined) return { posted: true };
      const self = found.find((c) => c.id === id)?.author;
      const mine = (c) => (trusted ? trusted.has(c.author) : c.author === self);
      const extra = found.filter((c) => c.id !== winner && (c.id === id || mine(c)));
      for (const c of extra) await deleteIssueComment(c.id);
      if (extra.length) {
        const ids = extra.map((c) => c.id).join(", ");
        log(`commentOnce #${n} ${key}: duplicate(s) ${ids} removed (kept ${winner})`);
      }
      return { posted: winner === id };
    },

    async listIssues({ labels, state = "open" } = {}) {
      const query = { state, ...(labels?.length ? { labels: labels.join(",") } : {}) };
      return (await paginate(r("/issues"), query))
        .filter((i) => !i.pull_request)
        .map(normalizeIssue);
    },

    async createIssue({ title, body, labels }) {
      const res = await request("POST", r("/issues"), {
        body: { title, body, ...(labels ? { labels } : {}) },
      });
      return { number: res.data?.number };
    },

    async updateIssue(n, patch) {
      assertNumber(n);
      await request("PATCH", r(`/issues/${n}`), { body: patch });
    },

    async getAuthenticatedLogin() {
      const { data } = await request("GET", "/user");
      return typeof data?.login === "string" ? data.login : "";
    },

    async getBranchSha(branch) {
      const res = await request("GET", r(`/git/ref/heads/${encodePath(branch)}`), {
        allowStatuses: [404],
      });
      if (res.status === 404) return null;
      // A prefix match returns an array (older API behavior): only an exact ref counts.
      if (Array.isArray(res.data)) return null;
      return res.data?.object?.sha ?? null;
    },

    async getEliminationSnapshot(branch, n) {
      if (typeof branch !== "string" || branch.length === 0) {
        throw new Error(`invalid branch: ${branch}`);
      }
      assertNumber(n);
      // Static query: branch name and PR number travel as variables, one POST.
      const query = [
        "query($owner:String!,$name:String!,$ref:String!,$number:Int!){",
        "repository(owner:$owner,name:$name){",
        "ref(qualifiedName:$ref){target{oid}}",
        "pullRequest(number:$number){headRefOid state baseRefName}",
        "}}",
      ].join("");
      const res = await request("POST", graphqlUrl, {
        graphql: true,
        body: {
          query,
          variables: { owner, name: repo, ref: `refs/heads/${branch}`, number: n },
        },
      });
      const body = res.data;
      const errors = body && typeof body === "object" ? body.errors : null;
      const repoData = body && typeof body === "object" ? body.data?.repository : null;
      // A GraphQL `errors` array is a failed read even when `data` is also present: the
      // answer is not a single consistent view the caller can act on.
      if (!repoData || (Array.isArray(errors) && errors.length > 0)) {
        throw new GitHubError(
          res.status,
          "POST",
          "/graphql",
          "elimination snapshot could not be read"
        );
      }
      const pull = repoData.pullRequest;
      const state =
        pull?.state === "OPEN"
          ? "open"
          : pull?.state === "CLOSED" || pull?.state === "MERGED"
            ? "closed"
            : null;
      const oid = repoData.ref?.target?.oid ?? null;
      if (
        !pull ||
        !state ||
        !isSha(pull.headRefOid) ||
        typeof pull.baseRefName !== "string" ||
        pull.baseRefName.length === 0 ||
        (oid !== null && !isSha(oid))
      ) {
        throw new GitHubError(
          res.status,
          "POST",
          "/graphql",
          "elimination snapshot could not be read"
        );
      }
      return { tip: oid, headSha: pull.headRefOid, state, baseRef: pull.baseRefName };
    },

    async getCommit(sha) {
      assertSha(sha);
      const { data } = await request("GET", r(`/git/commits/${sha}`));
      return {
        sha: data.sha,
        treeSha: data.tree?.sha ?? "",
        parents: (data.parents ?? []).map((p) => p.sha),
        message: String(data.message ?? ""),
      };
    },

    async listCheckRuns(sha) {
      assertSha(sha);
      const runs = await paginate(r(`/commits/${sha}/check-runs`), { filter: "all" });
      if (!runs.length) return [];
      // A check run carries only its suite id; the suite says which branch push started it, so
      // the tick reads only the runs of the candidate ref when one SHA lives on several refs.
      const branchBySuite = new Map();
      for (const suite of await paginate(r(`/commits/${sha}/check-suites`))) {
        if (suite?.id !== undefined) branchBySuite.set(suite.id, suite.head_branch ?? null);
      }
      return runs.map((run) => normalizeCheckRun(run, branchBySuite));
    },

    async listCheckRunAnnotations(checkRunId) {
      assertNumber(checkRunId);
      return (await paginate(r(`/check-runs/${checkRunId}/annotations`))).map(normalizeAnnotation);
    },

    async listCommitStatuses(sha) {
      assertSha(sha);
      const statuses = (await paginate(r(`/commits/${sha}/statuses`))).map(normalizeStatus);
      // Newest first; the sort is stable, so equal timestamps keep the API order.
      return statuses
        .map((s, i) => ({ s, i, t: Date.parse(s.createdAt) || 0 }))
        .sort((a, b) => b.t - a.t || a.i - b.i)
        .map(({ s }) => s);
    },

    async createCommitStatus(sha, { state, context, description, targetUrl }) {
      assertSha(sha);
      await request("POST", r(`/statuses/${sha}`), {
        body: {
          state,
          context,
          description: String(description ?? "").slice(0, MAX_STATUS_DESCRIPTION),
          ...(targetUrl ? { target_url: targetUrl } : {}),
        },
      });
    },

    async mergePull(n, { method, sha, commitTitle, commitMessage }) {
      assertNumber(n);
      assertSha(sha);
      const body = {
        merge_method: method,
        sha,
        ...(commitTitle !== undefined ? { commit_title: commitTitle } : {}),
        ...(commitMessage !== undefined ? { commit_message: commitMessage } : {}),
      };
      for (let attempt = 0; ; attempt++) {
        let res;
        try {
          // Never replayed by request(): a 5xx may hide a merge that did happen.
          res = await request("PUT", r(`/pulls/${n}/merge`), {
            body,
            allowStatuses: [405, 409],
            retryServerErrors: false,
          });
        } catch (error) {
          const ambiguous =
            error instanceof GitHubError && (error.status === 0 || error.status >= 500);
          if (!ambiguous) throw error;
          const confirmed = await mergedAt(n, sha);
          if (confirmed) return confirmed;
          if (attempt >= maxRetries) throw error;
          const delay = retryDelayMs(attempt, null, { baseDelayMs, maxDelayMs, nowMs: nowMs() });
          log(`mergePull #${n}: ${error.message}; not merged, retry in ${delay} ms`);
          await sleep(delay);
          continue;
        }
        if (res.status === 405 || res.status === 409) {
          // "not mergeable" also answers a PR that an earlier (ambiguous) attempt merged.
          const confirmed = await mergedAt(n, sha);
          if (confirmed) return confirmed;
        }
        return {
          merged: res.status < 300 && res.data?.merged === true,
          sha: res.status < 300 ? (res.data?.sha ?? null) : null,
          status: res.status,
          message: String(res.data?.message ?? ""),
        };
      }
    },

    async getFileContent(path, ref, { retry, timeoutMs, signal } = {}) {
      const bounds = { retry, timeoutMs, signal };
      const res = await request("GET", r(`/contents/${contentsPath(path)}`), {
        query: { ref },
        allowStatuses: [404],
        ...bounds,
      });
      if (res.status === 404) return null;
      const data = res.data;
      if (!data || Array.isArray(data) || data.type !== "file") {
        throw new Error(`getFileContent: ${path} is not a file`);
      }
      if (data.encoding === "base64" && typeof data.content === "string") {
        return { content: fromBase64(data.content), sha: data.sha };
      }
      // Files over 1 MB come back without inline content: read the blob instead.
      const blob = (await request("GET", r(`/git/blobs/${data.sha}`), bounds)).data;
      return { content: fromBase64(blob.content), sha: data.sha };
    },

    async listDirectory(path, ref) {
      const res = await request("GET", r(`/contents/${encodePath(path)}`), {
        query: { ref },
        allowStatuses: [404],
      });
      if (res.status === 404 || !Array.isArray(res.data)) return [];
      return res.data.map((e) => ({
        name: String(e.name ?? ""),
        path: String(e.path ?? ""),
        type: String(e.type ?? ""),
        sha: String(e.sha ?? ""),
      }));
    },

    async listTreeFiles(dir, ref, { retry, timeoutMs, signal } = {}) {
      const bounds = { retry, timeoutMs, signal };
      const slash = String(dir).lastIndexOf("/");
      if (slash <= 0) throw new Error(`listTreeFiles: ${dir} is not a nested directory`);
      const parent = dir.slice(0, slash);
      const name = dir.slice(slash + 1);
      const listing = await request("GET", r(`/contents/${contentsPath(parent)}`), {
        query: { ref },
        allowStatuses: [404],
        ...bounds,
      });
      const entry = Array.isArray(listing.data)
        ? listing.data.find((e) => e?.name === name && e?.type === "dir")
        : null;
      if (listing.status === 404 || !isSha(entry?.sha ?? "")) return [];
      const { data } = await request("GET", r(`/git/trees/${entry.sha}`), {
        query: { recursive: 1 },
        ...bounds,
      });
      if (data?.truncated) throw new Error(`listTreeFiles: GitHub truncated the tree of ${dir}`);
      return (Array.isArray(data?.tree) ? data.tree : [])
        .filter((e) => e?.type === "blob" && typeof e.path === "string")
        .map((e) => `${dir}/${e.path}`);
    },

    async listPathCommits(path, { ref, since, until, maxPages = PATH_COMMITS_MAX_PAGES } = {}) {
      const commits = [];
      let next = r("/commits");
      let query = { per_page: PER_PAGE, sha: ref, path, since, until };
      for (let page = 0; next; page++) {
        // Unlike paginate, never a shorter list in silence: the caller unions what it reads.
        if (page >= maxPages) {
          throw new Error(
            `listPathCommits: ${path} has more than ${maxPages} page(s) of commits here: ` +
              "narrow the range"
          );
        }
        const res = await request("GET", next, { query, allowStatuses: page === 0 ? [404] : [] });
        if (res.status === 404) return [];
        for (const raw of unwrapItems(res.data)) {
          commits.push({
            sha: String(raw?.sha ?? ""),
            date: String(raw?.commit?.committer?.date ?? ""),
          });
        }
        next = parseLinkHeader(res.headers.get("link")).next ?? null;
        query = undefined; // the next URL already carries every query parameter
      }
      return commits;
    },

    async putFileContent(path, { branch, message, content, sha }) {
      const res = await request("PUT", r(`/contents/${encodePath(path)}`), {
        body: {
          message,
          content: toBase64(content),
          branch,
          ...(sha ? { sha } : {}),
        },
        allowStatuses: [409, 422],
      });
      if (res.status === 409) return { ok: false, conflict: true };
      if (res.status === 422) {
        const message422 = errorMessage(res.data, "Unprocessable Entity");
        if (/\bsha\b/i.test(message422)) return { ok: false, conflict: true };
        throw new GitHubError(422, "PUT", `${r("/contents/")}${path}`, redact(message422));
      }
      return { ok: true, sha: res.data?.content?.sha };
    },

    async createOrphanBranch(branch, files, message) {
      const tree = [];
      for (const file of files) {
        const blob = await request("POST", r("/git/blobs"), {
          body: { content: toBase64(file.content), encoding: "base64" },
        });
        tree.push({ path: file.path, mode: "100644", type: "blob", sha: blob.data.sha });
      }
      const treeRes = await request("POST", r("/git/trees"), { body: { tree } });
      const commit = await request("POST", r("/git/commits"), {
        body: { message, tree: treeRes.data.sha, parents: [] },
      });
      const ref = await request("POST", r("/git/refs"), {
        body: { ref: `refs/heads/${branch}`, sha: commit.data.sha },
        allowStatuses: [422],
      });
      if (ref.status === 422) {
        const msg = errorMessage(ref.data, "Unprocessable Entity");
        if (/already exists/i.test(msg)) return null;
        throw new GitHubError(422, "POST", r("/git/refs"), redact(msg));
      }
      return commit.data.sha;
    },

    async listMatchingBranches(prefix) {
      const refs = await paginate(r(`/git/matching-refs/heads/${encodePath(prefix)}`));
      return refs.map((x) => ({
        ref: String(x.ref ?? "").replace(/^refs\/heads\//, ""),
        sha: x.object?.sha ?? "",
      }));
    },

    async deleteBranch(branch) {
      const name = String(branch ?? "");
      if (
        !name.startsWith(CANDIDATE_PREFIX) ||
        name.length === CANDIDATE_PREFIX.length ||
        name.split("/").some((s) => s === ".." || s === "")
      ) {
        throw new Error(`deleteBranch: refusing to delete ${JSON.stringify(name)}`);
      }
      await request("DELETE", r(`/git/refs/heads/${encodePath(name)}`), {
        allowStatuses: [404, 422],
      });
    },

    async listWorkflowRuns({ branch, headSha, event } = {}) {
      const query = {
        ...(branch ? { branch } : {}),
        ...(headSha ? { head_sha: headSha } : {}),
        ...(event ? { event } : {}),
      };
      const runs = await paginate(r("/actions/runs"), query, { maxPages: 10 });
      return runs.map(normalizeWorkflowRun);
    },

    async getWorkflowRun(runId) {
      if (!Number.isSafeInteger(runId) || runId <= 0) {
        throw new Error(`getWorkflowRun: invalid workflow run id: ${runId}`);
      }
      const res = await request("GET", r(`/actions/runs/${runId}`), { allowStatuses: [404] });
      return res.status === 404 ? null : normalizeWorkflowRun(res.data);
    },

    async listWorkflowRunJobs(runId) {
      if (!Number.isSafeInteger(runId) || runId <= 0) {
        throw new Error(`listWorkflowRunJobs: invalid workflow run id: ${runId}`);
      }
      // filter=all: the jobs of every attempt, so a re-run's attempt keeps the jobs before it.
      const jobs = await paginate(r(`/actions/runs/${runId}/jobs`), { filter: "all" });
      return jobs.map(normalizeWorkflowJob);
    },

    async listWorkflowFileRuns(workflowFile, { branch, event } = {}) {
      const query = { ...(branch ? { branch } : {}), ...(event ? { event } : {}) };
      const path = r(`/actions/workflows/${encodeURIComponent(workflowFile)}/runs`);
      const runs = await paginate(path, query, { maxPages: 1 });
      return runs.map(normalizeWorkflowRun);
    },

    async dispatchWorkflow(workflowFile, ref, inputs) {
      await request(
        "POST",
        r(`/actions/workflows/${encodeURIComponent(workflowFile)}/dispatches`),
        {
          body: { ref, inputs },
        }
      );
    },

    async rerunFailedJobs(runId) {
      if (!Number.isSafeInteger(runId) || runId <= 0) {
        throw new Error(`rerunFailedJobs: invalid workflow run id: ${runId}`);
      }
      await request("POST", r(`/actions/runs/${runId}/rerun-failed-jobs`));
    },

    async cancelWorkflowRun(runId) {
      if (!Number.isSafeInteger(runId) || runId <= 0) {
        throw new Error(`cancelWorkflowRun: invalid workflow run id: ${runId}`);
      }
      await request("POST", r(`/actions/runs/${runId}/cancel`));
    },

    async readJobLogTail(
      jobId,
      {
        maxBytes = JOB_LOG_MAX_BYTES,
        tailBytes = JOB_LOG_TAIL_BYTES,
        timeoutMs = requestTimeoutMs,
        signal: callerSignal,
      } = {}
    ) {
      if (!Number.isSafeInteger(jobId) || jobId <= 0) {
        throw new Error(`readJobLogTail: invalid job id: ${jobId}`);
      }
      const url = resolveUrl(r(`/actions/jobs/${jobId}/logs`));
      const shown = url.pathname;
      // One signal bounds both requests and the reading of the body; the caller may abort it.
      const bound = AbortSignal.timeout(timeoutMs);
      const signal = callerSignal ? AbortSignal.any([bound, callerSignal]) : bound;
      // Tried once: under a shared rate-limit pause it is not sent at all.
      await awaitSharedPause("GET", shown, false, 0);
      const failure = (error) => {
        const timedOut = error?.name === "TimeoutError" || error?.name === "AbortError";
        const why = timedOut ? `timed out after ${timeoutMs} ms` : redact(error?.message ?? error);
        return new GitHubError(0, "GET", shown, `network: ${why}`);
      };
      const get = async (target, headers, redirect) => {
        if (new URL(target).origin === apiOrigin) countCall("GET", new URL(target));
        try {
          return await fetchImpl(target, { method: "GET", headers, redirect, signal });
        } catch (error) {
          throw failure(error);
        }
      };
      let res = await get(
        url.href,
        {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": API_VERSION,
          "User-Agent": userAgent,
        },
        "manual"
      );
      if (REDIRECT_STATUSES.has(res.status)) {
        await res.body?.cancel();
        const location = res.headers.get("location");
        const target = location ? new URL(location, url) : null;
        if (!target || (target.protocol !== "https:" && target.origin !== apiOrigin)) {
          throw new GitHubError(res.status, "GET", shown, "log redirect to an unexpected location");
        }
        // The download URL carries its own short-lived signature: the token never goes there.
        res = await get(target.href, { "User-Agent": userAgent }, "error");
      }
      if (res.status !== 200) {
        await res.body?.cancel();
        throw new GitHubError(res.status, "GET", shown, `job log not readable (${res.status})`);
      }
      try {
        return await readBodyTail(res.body, { maxBytes, tailBytes });
      } catch (error) {
        // A body cut by the time limit or the abort, or too large: named by the API path too.
        if (error?.name === "TimeoutError" || error?.name === "AbortError") throw failure(error);
        throw new GitHubError(200, "GET", shown, redact(error?.message ?? error));
      }
    },

    async getBranchRules(branch) {
      const name = String(branch ?? "");
      if (!name) throw new Error("getBranchRules: a branch name is required");
      const rules = await paginate(r(`/rules/branches/${encodePath(name)}`));
      return rules.map((rule) => ({
        type: String(rule?.type ?? ""),
        rulesetId: rule?.ruleset_id ?? null,
      }));
    },

    async listRulesets() {
      return paginate(r("/rulesets"));
    },

    async getRuleset(id) {
      assertNumber(id);
      return (await request("GET", r(`/rulesets/${id}`))).data;
    },

    async createRuleset(body) {
      return (await request("POST", r("/rulesets"), { body })).data;
    },

    async updateRuleset(id, body) {
      assertNumber(id);
      return (await request("PUT", r(`/rulesets/${id}`), { body })).data;
    },
  };
}

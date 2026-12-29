// In-memory fakes for the omni-queue tick tests: a GitHub client that records every write, and
// fake eligibility/checks/compose/land/dashboard modules driven by a small "world" (which PRs
// are culprits, whether the base is broken, which PRs conflict). The real state store
// (state.mjs), bisection (bisect.mjs) and red classifier (classify.mjs) run on top of these
// fakes.
import { createHash } from "node:crypto";
import {
  classifyRed,
  extractSignatures,
  hangSignatures,
  normalizeCheckName,
} from "../../../../scripts/merge-queue/classify.mjs";
import { assertRefNamesSha } from "../../../../scripts/merge-queue/compose.mjs";
import { loadConfig } from "../../../../scripts/merge-queue/config.mjs";
import {
  APPROVAL_CONTEXTS,
  CANDIDATE_PREFIX,
  STATE_BRANCH,
  commentMarker,
} from "../../../../scripts/merge-queue/contracts.mjs";
import {
  conflictReason,
  laneOf,
  parkedReason,
  preflightReasonOrNone,
  prGatesReason,
  selectLane,
} from "../../../../scripts/merge-queue/eligibility.mjs";
import { createStateStore, gitBlobSha } from "../../../../scripts/merge-queue/state.mjs";
import { runTick } from "../../../../scripts/merge-queue/tick.mjs";

export const BASE = "release/v9.9.9";
export const REPOSITORY = "acme/widgets";
/** Login GitHub records as the creator of the App's statuses (`<config.appSlug>[bot]`). */
export const APP_BOT = `${loadConfig().appSlug}[bot]`;

/** The failing test of a red composition (world.failure) and the signature key it yields. */
export const FAILURE = Object.freeze({
  path: "tests/unit/widget.test.ts",
  title: "widget renders its label",
});
export const FAILURE_KEY = "tests/unit/widget.test.ts widget renders its label";

/** The step a failed job of the fake GitHub failed in, unless gh.failedSteps names others. */
export const FAILED_STEP = "Run the job's own command";

export function fakeSha(seed) {
  return createHash("sha1").update(String(seed)).digest("hex");
}

/** Controllable ISO clock. */
export function createClock(start = "2026-11-13T12:00:00.000Z") {
  let ms = Date.parse(start);
  return {
    now: () => new Date(ms).toISOString(),
    advance(minutes) {
      ms += minutes * 60_000;
    },
  };
}

/**
 * Rules GitHub enforces on the queue's own refs once the queue-refs ruleset is applied
 * (apply-ruleset.mjs --kind queue-refs): what GET /rules/branches/<branch> lists for the state
 * branch and for any branch under the candidate prefix (measured on a real repository).
 */
export const QUEUE_REFS_RULESET_ID = 4242;
export const QUEUE_REFS_RULE_TYPES = Object.freeze([
  "creation",
  "update",
  "deletion",
  "non_fast_forward",
]);
const defaultBranchRules = (branch) =>
  branch === STATE_BRANCH || String(branch).startsWith(CANDIDATE_PREFIX)
    ? QUEUE_REFS_RULE_TYPES.map((type) => ({ type, rulesetId: QUEUE_REFS_RULESET_ID }))
    : [];

const WRITE_METHODS = [
  "addLabels",
  "removeLabel",
  "createIssueComment",
  "commentOnce",
  "createIssue",
  "updateIssue",
  "createCommitStatus",
  "mergePull",
  "putFileContent",
  "createOrphanBranch",
  "deleteBranch",
  "dispatchWorkflow",
  "rerunFailedJobs",
  "cancelWorkflowRun",
];

/**
 * In-memory GitHub client following the github.mjs contract. Every write is appended to
 * `gh.writes`; with `readOnly` every write throws (and is still recorded). With `calls` (an array
 * shared with the fake land module) every write is also appended there as {name, args, client},
 * so a test can read the order of status writes and landings and which client made each write.
 */
export function createFakeGitHub({ readOnly = false, calls = null, client = "app" } = {}) {
  let issueSeq = 1000;
  let commentSeq = 1;
  const gh = {
    owner: "acme",
    repo: "widgets",
    readOnly,
    branches: new Map(),
    pulls: new Map(),
    files: new Map(),
    /**
     * head sha → what compareFiles answers for it ({files, truncated?, baseSha?, mergeBase?}), or
     * an Error it throws; a head without an entry answers 404 (no comparison)
     */
    compares: new Map(),
    timelines: new Map(),
    statuses: new Map(),
    /** commit SHAs the repository holds (getCommit answers 404 for any other) */
    commits: new Set(),
    checkRuns: new Map(),
    /** workflow runs (normalized, github.listWorkflowRuns): the check suite of each push / PR run */
    workflowRuns: [],
    annotations: new Map(),
    issues: [],
    comments: new Map(),
    contents: new Map(),
    writes: [],
    reads: [],
    /** test hook: runs before a putFileContent is applied (simulate a concurrent writer) */
    beforePut: null,
    /** test hook: (method, args) => Error|null; a returned Error is thrown, the write not applied */
    writeError: null,
    /**
     * test switch: a rerunFailedJobs call is accepted but its attempt never shows (the run keeps
     * its completed first attempt, as GitHub lists it before the re-run starts)
     */
    rerunHidden: false,
    /**
     * branch → the rules ({type, rulesetId}) getBranchRules answers for it. A branch without an
     * entry gets the default: protected by the queue-refs ruleset when it is the state branch or
     * under the candidate prefix (so every landing test runs with the queue refs protected),
     * nothing otherwise. `unprotect(ref, rule)` removes one rule from one ref.
     */
    branchRules: new Map(),
    /**
     * ids of check runs on a SHA that are NOT jobs of any workflow run (a check run created with
     * a token through POST /check-runs, filed by GitHub in an Actions suite of that commit).
     * listWorkflowRunJobs lists them among the jobs of the run whose suite holds them, as GitHub
     * does (measured 2026-11-19): `htmlUrl` …/runs/<check run id>, no runner. Every other check
     * run of a workflow run's suite is a job of that run (htmlUrl …/actions/runs/<run>/job/<id>).
     */
    nonJobs: new Set(),
    /** test switch: false = listWorkflowRunJobs leaves gh.nonJobs out of the listing */
    nonJobsListed: true,
    /**
     * ids of workflow runs that GET /actions/runs with a filter (branch, head_sha, event) does not
     * list yet: the delayed index those filters read (b176, 2026-12-02: 30+ min). GET
     * /actions/runs/{id} (getWorkflowRun) answers them, as GitHub does.
     */
    laggingRuns: new Set(),
    /** ids of check runs listed as jobs (job URL form) but without a runner, whatever they report */
    runnerless: new Set(),
    /**
     * check run id → the names of the steps of its job that concluded `failure`, as
     * listWorkflowRunJobs reports them (`failedSteps`). A failed check run without an entry
     * failed in one step of the job's own (FAILED_STEP).
     */
    failedSteps: new Map(),
    /**
     * job id → its log as readJobLogTail answers it (a string, or a function of the call's
     * options {signal, timeoutMs, …} returning the answer, e.g. a promise that never settles); a
     * job without an entry answers 404
     */
    jobLogs: new Map(),
    /** `<ref>:<dir>` → the files listTreeFiles answers (none when absent) */
    treeFiles: new Map(),
  };

  const write = (method, args) => {
    // test hook: an Error returned here is thrown instead of applying the write (GitHub refused it)
    const refused = gh.writeError?.(method, args);
    if (refused) throw refused;
    gh.writes.push({ method, args });
    calls?.push({ name: method, args, client });
    if (gh.readOnly) throw new Error(`fake gh is read-only: ${method}`);
  };
  const read = (method, args) => gh.reads.push({ method, args });
  const copy = (value) => structuredClone(value);
  const summary = (p) => ({
    number: p.number,
    draft: p.draft,
    baseRef: p.baseRef,
    headSha: p.headSha,
    headRef: `feature/${p.number}`,
    headRepoFullName: REPOSITORY,
    title: p.title,
    author: p.author,
    labels: [...p.labels],
    createdAt: p.createdAt,
    updatedAt: p.createdAt,
  });

  Object.assign(gh, {
    async listOpenPulls({ base } = {}) {
      read("listOpenPulls", [base]);
      return [...gh.pulls.values()]
        .filter((p) => p.state === "open" && (!base || p.baseRef === base))
        .map(summary);
    },
    async getPull(n) {
      read("getPull", [n]);
      const p = gh.pulls.get(n);
      if (!p) {
        throw Object.assign(new Error(`GET /pulls/${n} → 404`), {
          name: "GitHubError",
          status: 404,
        });
      }
      return {
        ...summary(p),
        state: p.state,
        merged: p.merged,
        mergeable: p.mergeable,
        mergeableState: p.mergeableState ?? "clean",
        body: p.body ?? "",
        changedFiles: (gh.files.get(n) ?? []).length,
        ...(p.baseSha ? { baseSha: p.baseSha } : {}),
      };
    },
    async listPullFiles(n) {
      read("listPullFiles", [n]);
      return copy(gh.files.get(n) ?? []);
    },
    async listPullFileManifest(n) {
      read("listPullFileManifest", [n]);
      const files = copy(gh.files.get(n) ?? []);
      return { files, listed: files.length };
    },
    async compareFiles(base, head) {
      read("compareFiles", [base, head]);
      const answer = gh.compares.get(head);
      if (answer instanceof Error) throw answer;
      if (!answer) throw new Error(`GET /compare/${base}...${head} → 404`);
      return {
        files: copy(answer.files),
        listed: answer.files.length,
        truncated: Boolean(answer.truncated),
        mergeBase: answer.mergeBase ?? null,
        baseSha: answer.baseSha ?? base,
      };
    },
    async listIssueTimeline(n) {
      read("listIssueTimeline", [n]);
      return copy(gh.timelines.get(n) ?? []);
    },
    async addLabels(n, labels) {
      write("addLabels", [n, labels]);
      gh.pulls.get(n)?.labels.push(...labels);
    },
    async removeLabel(n, label) {
      write("removeLabel", [n, label]);
      const p = gh.pulls.get(n);
      if (p) p.labels = p.labels.filter((l) => l !== label);
    },
    async listIssueComments(n) {
      read("listIssueComments", [n]);
      return copy(gh.comments.get(n) ?? []);
    },
    async createIssueComment(n, body) {
      write("createIssueComment", [n, body]);
      const list = gh.comments.get(n) ?? [];
      const id = commentSeq++;
      list.push({ id, body, author: "omni-queue[bot]", createdAt: "2026-11-13T00:00:00Z" });
      gh.comments.set(n, list);
      return { id };
    },
    async commentOnce(n, key, body) {
      write("commentOnce", [n, key, body]);
      const marker = commentMarker(key);
      const list = gh.comments.get(n) ?? [];
      if (list.some((c) => c.body.includes(marker))) return { posted: false };
      list.push({ id: commentSeq++, body: `${body}\n\n${marker}`, key });
      gh.comments.set(n, list);
      return { posted: true };
    },
    async listIssues({ labels = [], state = "open" } = {}) {
      read("listIssues", [labels, state]);
      return copy(
        gh.issues.filter(
          (i) => (state === "all" || i.state === state) && labels.every((l) => i.labels.includes(l))
        )
      );
    },
    async createIssue({ title, body, labels = [] }) {
      write("createIssue", [{ title, body, labels }]);
      const number = issueSeq++;
      gh.issues.push({ number, title, body, labels, state: "open", updatedAt: "" });
      return { number };
    },
    async updateIssue(n, patch) {
      write("updateIssue", [n, patch]);
      Object.assign(gh.issues.find((i) => i.number === n) ?? {}, patch);
    },
    async getBranchSha(branch) {
      read("getBranchSha", [branch]);
      return gh.branches.get(branch) ?? null;
    },
    /** The one live elimination read: base tip and pull request, from the same in-memory state. */
    async getEliminationSnapshot(branch, n) {
      read("getEliminationSnapshot", [branch, n]);
      const pull = gh.pulls.get(n);
      if (!pull) throw new Error(`elimination snapshot: pull #${n} is absent`);
      return {
        tip: gh.branches.get(branch) ?? null,
        headSha: pull.headSha,
        state: pull.state === "open" ? "open" : "closed",
        baseRef: pull.baseRef,
      };
    },
    async getBranchRules(branch) {
      read("getBranchRules", [branch]);
      return copy(gh.branchRules.get(branch) ?? defaultBranchRules(branch));
    },
    /** Test switch: GitHub no longer enforces rule type `rule` on branch `ref`. */
    unprotect(ref, rule) {
      const rules = gh.branchRules.get(ref) ?? defaultBranchRules(ref);
      gh.branchRules.set(
        ref,
        rules.filter((r) => r.type !== rule)
      );
    },
    /**
     * test hook: (sha) => more check runs listed on `sha` (the harness reports the PR gates of an
     * open PR's current head through it, see world.prGates)
     */
    extraCheckRuns: null,
    async listCheckRuns(sha) {
      read("listCheckRuns", [sha]);
      return copy([...(gh.checkRuns.get(sha) ?? []), ...(gh.extraCheckRuns?.(sha) ?? [])]);
    },
    async listWorkflowRuns({ branch, headSha, event } = {}) {
      read("listWorkflowRuns", [{ branch, headSha, event }]);
      const filtered = Boolean(branch || headSha || event);
      return copy(
        gh.workflowRuns.filter(
          (run) =>
            (!branch || run.headBranch === branch) &&
            (!headSha || run.headSha === headSha) &&
            (!event || run.event === event) &&
            !(filtered && gh.laggingRuns.has(run.id))
        )
      );
    },
    /** GET /actions/runs/{id} as github.getWorkflowRun answers it: the run, null when unknown. */
    async getWorkflowRun(runId) {
      read("getWorkflowRun", [runId]);
      if (!Number.isSafeInteger(runId) || runId <= 0) {
        throw new Error(`getWorkflowRun: invalid workflow run id: ${runId}`);
      }
      const run = gh.workflowRuns.find((r) => r.id === runId);
      return run ? copy(run) : null;
    },
    /**
     * GET /actions/runs/{id}/jobs?filter=all as GitHub answers it (normalized like
     * github.normalizeWorkflowJob): every check run of the run's suite, every attempt. A job's id
     * is its check run's id; a job that ran has a runner, one never started (queued) or skipped
     * has none. A check run of gh.nonJobs is listed too (unless gh.nonJobsListed is false) in the
     * shape GitHub gives an API-created check run: `htmlUrl` …/runs/<id>, no runner. 404 for an
     * unknown run. `failedSteps`: gh.failedSteps for that check run, else FAILED_STEP for a
     * failed one.
     */
    async listWorkflowRunJobs(runId) {
      read("listWorkflowRunJobs", [runId]);
      const run = gh.workflowRuns.find((r) => r.id === runId);
      if (!run) {
        throw Object.assign(new Error(`GET /actions/runs/${runId}/jobs → 404`), {
          name: "GitHubError",
          status: 404,
        });
      }
      const jobs = [];
      for (const list of gh.checkRuns.values()) {
        for (const cr of list) {
          if (cr.checkSuiteId !== run.checkSuiteId) continue;
          const forged = gh.nonJobs.has(cr.id);
          if (forged && !gh.nonJobsListed) continue;
          const ran = cr.status !== "queued" && cr.conclusion !== "skipped";
          jobs.push({
            id: cr.id,
            runId,
            runAttempt: run.runAttempt ?? 1,
            name: cr.name,
            status: cr.status,
            conclusion: cr.conclusion,
            checkRunId: cr.id,
            htmlUrl: forged
              ? `https://github.com/${REPOSITORY}/runs/${cr.id}`
              : `https://github.com/${REPOSITORY}/actions/runs/${runId}/job/${cr.id}`,
            runnerId: !forged && ran && !gh.runnerless.has(cr.id) ? 1_000_000_000 + cr.id : null,
            failedSteps:
              gh.failedSteps.get(cr.id) ?? (cr.conclusion === "failure" ? [FAILED_STEP] : []),
          });
        }
      }
      return copy(jobs);
    },
    async listCheckRunAnnotations(id) {
      read("listCheckRunAnnotations", [id]);
      return copy(gh.annotations.get(id) ?? []);
    },
    async getCommit(sha) {
      read("getCommit", [sha]);
      if (!gh.commits.has(sha)) {
        throw Object.assign(new Error(`GET /git/commits/${sha} → 404: Not Found`), {
          name: "GitHubError",
          status: 404,
        });
      }
      return { sha, treeSha: fakeSha(`tree:${sha}`), parents: [], message: "commit" };
    },
    async listCommitStatuses(sha) {
      read("listCommitStatuses", [sha]);
      return copy(gh.statuses.get(sha) ?? []);
    },
    async createCommitStatus(sha, status) {
      write("createCommitStatus", [sha, status]);
      // listed newest first, like github.listCommitStatuses; GitHub records who wrote it (the
      // App's bot user for the App's client, as github.normalizeStatus reads `creator`)
      const creator = client === "app" ? APP_BOT : client;
      gh.statuses.set(sha, [{ ...status, creator }, ...(gh.statuses.get(sha) ?? [])]);
    },
    async mergePull(n, opts) {
      write("mergePull", [n, opts]);
      return { merged: false, sha: null, status: 405, message: "not used by these tests" };
    },
    async readJobLogTail(jobId, opts) {
      read("readJobLogTail", [jobId, opts]);
      if (!gh.jobLogs.has(jobId)) {
        throw Object.assign(new Error(`GET /actions/jobs/${jobId}/logs → 404: Not Found`), {
          name: "GitHubError",
          status: 404,
        });
      }
      const log = gh.jobLogs.get(jobId);
      return typeof log === "function" ? log(opts) : log;
    },
    async listTreeFiles(dir, ref, opts) {
      read("listTreeFiles", [dir, ref, opts]);
      return copy(gh.treeFiles.get(`${ref}:${dir}`) ?? []);
    },
    async getFileContent(path, ref, opts) {
      read("getFileContent", opts === undefined ? [path, ref] : [path, ref, opts]);
      const file = gh.contents.get(`${ref}:${path}`);
      return file ? { ...file } : null;
    },
    async putFileContent(path, { branch, message, content, sha }) {
      write("putFileContent", [path, { branch, message, sha }]);
      if (gh.beforePut) {
        const hook = gh.beforePut;
        gh.beforePut = null;
        await hook();
      }
      if (!gh.branches.has(branch)) throw new Error(`PUT contents on missing branch ${branch}`);
      const key = `${branch}:${path}`;
      const current = gh.contents.get(key);
      if (current ? current.sha !== sha : sha) return { ok: false, conflict: true };
      const blob = gitBlobSha(content);
      gh.contents.set(key, { content, sha: blob });
      return { ok: true, sha: blob };
    },
    async createOrphanBranch(branch, files, message) {
      write("createOrphanBranch", [branch, files.map((f) => f.path), message]);
      if (gh.branches.has(branch)) return null;
      const commit = fakeSha(`orphan:${branch}:${message}`);
      gh.branches.set(branch, commit);
      for (const file of files) {
        gh.contents.set(`${branch}:${file.path}`, {
          content: file.content,
          sha: gitBlobSha(file.content),
        });
      }
      return commit;
    },
    async listMatchingBranches(prefix) {
      read("listMatchingBranches", [prefix]);
      return [...gh.branches.entries()]
        .filter(([name]) => name.startsWith(prefix))
        .map(([ref, sha]) => ({ ref, sha }));
    },
    async deleteBranch(branch) {
      write("deleteBranch", [branch]);
      if (!branch.startsWith(CANDIDATE_PREFIX)) throw new Error(`refusing to delete ${branch}`);
      gh.branches.delete(branch);
    },
    async dispatchWorkflow(...args) {
      write("dispatchWorkflow", args);
    },
    /**
     * POST /actions/runs/{id}/rerun-failed-jobs as GitHub answers it: 404 for an unknown run, 403
     * while the run is not completed; otherwise the run starts its next attempt (`runAttempt` + 1,
     * queued, no conclusion; h.startRerun moves it to in_progress) and the re-run jobs report
     * later, when the attempt concludes (h.rerunCi). With `gh.rerunHidden` the call is accepted and
     * the run still shows its completed attempt (the re-run has not started).
     */
    /** Cancels a workflow run still in progress (it concludes "cancelled"); 409 once completed. */
    async cancelWorkflowRun(runId) {
      write("cancelWorkflowRun", [runId]);
      const run = gh.workflowRuns.find((r) => r.id === runId);
      if (!run || run.status === "completed") {
        throw Object.assign(new Error(`POST /actions/runs/${runId}/cancel → 409`), {
          name: "GitHubError",
          status: 409,
        });
      }
      Object.assign(run, { status: "completed", conclusion: "cancelled" });
    },
    async rerunFailedJobs(runId) {
      write("rerunFailedJobs", [runId]);
      const run = gh.workflowRuns.find((r) => r.id === runId);
      if (!run) {
        throw Object.assign(new Error(`POST /actions/runs/${runId}/rerun-failed-jobs → 404`), {
          name: "GitHubError",
          status: 404,
        });
      }
      if (run.status !== "completed") {
        throw Object.assign(
          new Error(`POST /actions/runs/${runId}/rerun-failed-jobs → 403: already running`),
          { name: "GitHubError", status: 403 }
        );
      }
      if (gh.rerunHidden) return;
      Object.assign(run, {
        runAttempt: (run.runAttempt ?? 1) + 1,
        status: "queued",
        conclusion: null,
      });
    },
  });
  return gh;
}

const SHA40 = /^[0-9a-f]{40}$/;

/**
 * Fake git runner over a fake object store (`objects`, emptied by the fake prepareRepo like the
 * fresh scratch repository of every real tick). Records argv. Without `gh` every command
 * succeeds; with `gh`:
 *  - `fetch origin +refs/heads/<b>:<dst>` fails (like gitexec: throws unless allowFail) when the
 *    branch is absent on the fake origin, else brings its commit and ancestry;
 *  - `fetch origin +<sha>:<dst>` succeeds only for a SHA reachable from an origin branch or listed
 *    in `world.fetchableShas` (GitHub may still serve an unreferenced object);
 *  - `cat-file -e <sha>^{commit}` succeeds only when the object is local.
 * Ancestry: a composed candidate's parent is the base it was composed on (world.compositions).
 * `objects` shares the object store with another fake git (two runners on one scratch directory,
 * like the App's git and the owner's landing git).
 */
export function createFakeGit({
  gh = null,
  world = null,
  cwd = "/fake/compose.git",
  objects = new Set(),
} = {}) {
  const runs = [];
  const parentsOf = (sha) => {
    const composition = world?.compositions.get(sha);
    return composition ? [composition.baseSha] : [];
  };
  const ancestry = (sha) => {
    const out = new Set();
    const stack = [sha];
    while (stack.length) {
      const next = stack.pop();
      if (!next || out.has(next)) continue;
      out.add(next);
      stack.push(...parentsOf(next));
    }
    return out;
  };
  const reachable = (sha) =>
    Boolean(world?.fetchableShas?.has(sha)) ||
    [...gh.branches.values()].some((tip) => ancestry(tip).has(sha));
  const fail = (args, allowFail, stderr) => {
    if (allowFail) return { code: 128, stdout: "", stderr };
    throw new Error(`git ${args.join(" ")} failed (128): ${stderr}`);
  };
  const git = {
    cwd,
    runs,
    objects,
    addWithAncestry(sha) {
      for (const s of ancestry(sha)) objects.add(s);
    },
    run(args, { allowFail = false } = {}) {
      runs.push(args);
      if (gh && args[0] === "fetch") {
        const source = String(args.at(-1)).replace(/^\+/, "").split(":")[0];
        if (source.startsWith("refs/heads/")) {
          const sha = gh.branches.get(source.slice("refs/heads/".length));
          if (!sha) return fail(args, allowFail, `fatal: couldn't find remote ref ${source}`);
          git.addWithAncestry(sha);
        } else if (SHA40.test(source)) {
          if (!reachable(source)) return fail(args, allowFail, `fatal: not our ref ${source}`);
          git.addWithAncestry(source);
        }
      } else if (gh && args[0] === "cat-file") {
        const sha = String(args.at(-1)).replace(/\^\{commit\}$/, "");
        if (!objects.has(sha)) return fail(args, allowFail, "");
      }
      return { code: 0, stdout: "", stderr: "" };
    },
    out(args) {
      runs.push(args);
      return "";
    },
  };
  return git;
}

/**
 * The world behind the fake modules: compositions (candidate SHA → base + PRs), culprit PRs,
 * broken base SHAs, conflicts, and logs of pushes / landings / dashboard upserts.
 */
export function createWorld(gh, clock) {
  return {
    gh,
    clock,
    compositions: new Map(),
    culprits: new Set(),
    brokenBases: new Set(),
    baseConflicts: new Set(),
    batchConflicts: new Set(),
    /** PRs whose head is already reachable from the bare base (ComposeResult.alreadyInBase) */
    alreadyInBase: new Set(),
    /** PRs stacked on an earlier PR of the batch (ComposeResult.alreadyContained) */
    stacked: new Set(),
    /** PRs that fix a broken base: a composition holding one is green on a `brokenBases` SHA */
    repairs: new Set(),
    /**
     * The job a culprit breaks, by PR number: a composition reports one check run per job named
     * here, failed when it holds a culprit of that job, passed otherwise ("Gate / CI" fails as
     * usual). Empty: no such job is reported.
     */
    culpritChecks: new Map(),
    /** pairs of PRs that only fail together (an interaction across bisection segments) */
    interactions: [],
    /** PRs whose diff touches a protected surface (need the protected approval label) */
    protectedPrs: new Set(),
    /** unreferenced SHAs GitHub still serves to `git fetch origin <sha>` */
    fetchableShas: new Set(),
    /** head sha → files of compose.landingDiffFiles (or an Error); its calls, in order */
    landingDiffs: new Map(),
    landingDiffCalls: [],
    /**
     * The failing test a red composition reports on "Gate / CI", as a failure annotation (path =
     * test file, title = test name). The real extractSignatures keys it as "<path> <title>",
     * lower-cased: FAILURE_KEY.
     */
    failure: { ...FAILURE },
    /** PRs whose composition makes the `hangRuns` jobs end without a verdict (a hanging test) */
    hangs: new Set(),
    /** base SHAs on which the `hangRuns` jobs end the same way (bare base and batches on it) */
    hangingBases: new Set(),
    /**
     * The jobs reported for a hanging composition, next to the "Gate / CI" failure they cause:
     * by default the real shape of a job that hit its time limit. A test can swap in runner
     * loss, a startup failure or a plain cancel to check that those are not taken for a hang.
     */
    hangRuns: [{ name: "Unit Tests (3/8)", conclusion: "timed_out", annotations: [] }],
    eligibilityActions: () => [],
    /**
     * PR number → what the fake compose.probeMerge (the local check of a conflict GitHub reports,
     * config.localConflictCheck) answers for its head: "clean", "conflict" or an Error it throws;
     * a PR without an entry answers "conflict" when it is in `baseConflicts`, else "clean"
     */
    localMerges: new Map(),
    /** compose.probeMerge calls ({ours, theirs, n}): one per locally checked conflict */
    mergeProbes: [],
    /**
     * The PR gates (config.prChecksRequired) GitHub Actions reports on the CURRENT head of PR n:
     * "success" (the default for a PR not in the map), "failure", "pending", null (no run of
     * that gate), or an object naming one of those per gate. A new head reports the same states.
     */
    prGates: new Map(),
    /**
     * Gate runs reported one at a time (h.prGateRun), per PR number: [{name, headSha, state,
     * workflowId, runId, suiteId, checkRunId}] in report order. A gate name with an entry on the
     * PR's current head is listed from these (every run, as GitHub lists them) instead of from
     * world.prGates.
     */
    prGateRuns: new Map(),
    /** workflow name → workflowId of the PR gate workflows h.prGateRun runs */
    workflowIds: new Map(),
    pushes: [],
    lands: [],
    composeCalls: [],
    /** land.verifyComposition calls ({expectedBaseSha, candidateSha, prs: numbers, treeSha}) */
    verifications: [],
    prepareCalls: 0,
    renders: [],
    upserts: [],
    squashResult: null,
    /** thrown by the fake landings when set (a push or merge that gives no verdict) */
    landError: null,
    /**
     * When set, the fake landings first move the base to this SHA (and clear it): somebody merged
     * between the tick's tip read and the push or the first merge, the race the landing's own
     * compare-and-swap refuses ("base-moved") after the land status was written.
     */
    baseMovesOnLand: null,
    /** GitHub writes and landings in call order ({name, args, client}); see createFakeGitHub */
    calls: [],
    runSeq: 1,
  };
}

const SUCCESS_STATES = new Set(["completed"]);
const RED = new Set(["failure", "cancelled", "timed_out", "action_required", "startup_failure"]);

export function createFakeModules(world) {
  const { gh } = world;
  const eligibility = {
    evaluateEligibility(pr, ctx) {
      const { label } = ctx.config;
      const labeled = pr.timeline.filter((e) => e.event === "labeled" && e.label === label);
      const labeledAt = labeled.length ? labeled[labeled.length - 1].createdAt : null;
      const inFlight = ctx.state?.inFlight?.prs?.some((p) => p.n === pr.number) ?? false;
      // As eligibility.evaluateEligibility: a head settled in shadow mode is skipped in shadow
      // mode only; live mode batches it again.
      const processed =
        ctx.config.mode === "shadow" &&
        ctx.state?.shadow?.processed?.[String(pr.number)] === pr.headSha;
      // newest status of the approval context on the head (approve.mjs writes `failure` when the
      // label is removed; a re-label by a non-approver writes nothing)
      const approval = pr.headStatuses.find((st) => st.context === APPROVAL_CONTEXTS.queue);
      // the base named as a whole whitespace-delimited token (no pattern built from the ref)
      const frozen = ctx.freezeIssues.some((i) =>
        `${i.title} ${i.body}`.split(/\s+/).includes(pr.baseRef)
      );
      const reasons = [];
      if (!pr.labels.includes(label)) reasons.push({ code: "no-label", detail: "" });
      if (pr.labels.some((l) => ctx.config.blockLabels.includes(l))) {
        reasons.push({ code: "blocked-label", detail: "" });
      }
      if (frozen) reasons.push({ code: "base-frozen", detail: `freeze on ${pr.baseRef}` });
      if (!labeledAt || (approval && approval.state !== "success")) {
        reasons.push({ code: "approval-missing", detail: "" });
      }
      if (
        world.protectedPrs.has(pr.number) &&
        !pr.labels.includes(ctx.config.protectedApprovalLabel)
      ) {
        reasons.push({ code: "protected-approval-missing", detail: "" });
      }
      // The real gate rule (eligibility.prGatesReason, as evaluateEligibility applies it): only
      // when the snapshot read the gates (revalidate does not), never on the reserved
      // "base-repair" lane; no action.
      const gates = prGatesReason(pr, ctx);
      if (gates) reasons.push(gates);
      const parked = parkedReason(pr, ctx);
      if (pr.labels.includes(label) && parked) reasons.push(parked);
      // The real conflict rule (eligibility.conflictReason): GitHub's mergeability, confirmed by
      // the tick's local check when it ran (pr.localMerge); a confirmed or unchecked conflict
      // asks for the comment and the label removal, as evaluateEligibility does.
      const conflict = conflictReason(pr);
      if (conflict) reasons.push({ code: conflict.code, detail: conflict.detail });
      const conflictActions =
        conflict?.dequeue && pr.labels.includes(label) && !inFlight
          ? [
              {
                type: "comment",
                pr: pr.number,
                key: `conflict:${pr.headSha.slice(0, 12)}`,
                body: "",
              },
              { type: "removeLabel", pr: pr.number, label },
            ]
          : [];
      if (inFlight) reasons.push({ code: "in-flight", detail: "" });
      if (processed) reasons.push({ code: "shadow-processed", detail: "" });
      const approvalOfLabel = { valid: !!labeledAt, actor: "owner", labeledAt, reason: null };
      // The real pre-admission rule (eligibility.preflightReasonOrNone, as evaluateEligibility
      // applies it): nothing unless config.preflight.enabled is true.
      const preflight = preflightReasonOrNone(pr, ctx, approvalOfLabel);
      if (preflight) reasons.push({ code: preflight.code, detail: preflight.detail });
      return {
        eligible: reasons.length === 0,
        reasons,
        actions: [
          ...(world.eligibilityActions(pr) ?? []),
          ...conflictActions,
          ...(preflight?.actions ?? []),
        ],
        approval: approvalOfLabel,
        protectedSurface: false,
      };
    },
    selectBatch(candidates, ctx) {
      // As eligibility.selectBatch: ctx.batchSize (the adaptive window) or batch.maxSize. This
      // fake never waits for batch.maxWaitMinutes.
      const size =
        Number.isSafeInteger(ctx.batchSize) && ctx.batchSize >= 1
          ? ctx.batchSize
          : ctx.config.batch.maxSize;
      const batch = [...candidates]
        .sort((a, b) =>
          a.eligibility.approval.labeledAt.localeCompare(b.eligibility.approval.labeledAt)
        )
        .slice(0, size)
        .map(({ pr, eligibility: el }) => ({
          n: pr.number,
          head: pr.headSha,
          title: pr.title,
          author: pr.author,
          labeledAt: el.approval.labeledAt,
        }));
      return { batch, waiting: false, reason: batch.length ? "ok" : "empty" };
    },
    // The real lane rules (pure): which lane a PR is in, and the lane batch of one.
    laneOf,
    selectLane,
  };

  const checks = {
    evaluateChecks({ checkRuns, config, startedAt, now }) {
      const latest = new Map();
      for (const run of checkRuns) {
        if (!latest.has(run.name) || latest.get(run.name).id < run.id) latest.set(run.name, run);
      }
      const runs = [...latest.values()];
      const failures = runs.filter((r) => SUCCESS_STATES.has(r.status) && RED.has(r.conclusion));
      const base = { required: {}, advisoryFailures: [], pending: [] };
      if (failures.length) return { ...base, verdict: "red", failures };
      const green = config.requiredChecks.every(
        (name) =>
          latest.get(name)?.status === "completed" && latest.get(name)?.conclusion === "success"
      );
      if (green) return { ...base, verdict: "green", failures: [] };
      const elapsed = (Date.parse(now) - Date.parse(startedAt)) / 60_000;
      if (elapsed > config.checksTimeoutMinutes)
        return { ...base, verdict: "timeout", failures: [] };
      return { ...base, verdict: "pending", failures: [] };
    },
  };

  // The real classifier (pure, no I/O): a red batch takes the route production would take. The
  // world shapes the check runs and annotations it reads (see runCi).
  const classify = { classifyRed, extractSignatures, hangSignatures, normalizeCheckName };

  const compose = {
    prepareRepo({ git, remoteUrl }) {
      world.prepareCalls += 1;
      git.objects?.clear(); // every tick starts from an empty scratch repository
      void remoteUrl;
    },
    /**
     * world.landingDiffs: head sha → the files git's diff from the merge base lists, or an Error
     * it throws; a head without an entry cannot be fetched (throws).
     */
    landingDiffFiles({ mergeBase, headSha, sources }) {
      world.landingDiffCalls.push({ mergeBase, headSha, sources });
      const answer = world.landingDiffs.get(headSha);
      if (answer instanceof Error) throw answer;
      if (!answer)
        throw new Error(`landingDiffFiles: ${headSha.slice(0, 12)} could not be fetched`);
      return [...answer];
    },
    fetchInputs({ git, base, prs }) {
      const heads = {};
      for (const pr of prs) heads[pr.n] = gh.pulls.get(pr.n)?.headSha ?? null;
      const baseSha = gh.branches.get(base);
      git.addWithAncestry?.(baseSha);
      return { baseSha, heads };
    },
    composeCandidate({ git, base, baseSha, prs, batchId, heads, trailerBaseSha = null }) {
      if (git.objects && !git.objects.has(baseSha)) {
        throw new Error(`compose: base ${baseSha} is not in the scratch repository`);
      }
      world.composeCalls.push({
        base,
        baseSha,
        prs: prs.map((p) => p.n),
        batchId,
        ...(trailerBaseSha ? { trailerBaseSha } : {}),
      });
      const included = [];
      const excludedBatchConflict = [];
      const excludedBaseConflict = [];
      const excludedHeadMoved = [];
      const alreadyInBase = [];
      const alreadyContained = [];
      for (const pr of prs) {
        if (heads[pr.n] !== pr.head) excludedHeadMoved.push(pr);
        else if (world.alreadyInBase.has(pr.n)) alreadyInBase.push(pr);
        else if (world.stacked.has(pr.n) && included.length) {
          included.push(pr);
          alreadyContained.push(pr);
        } else if (world.baseConflicts.has(pr.n)) excludedBaseConflict.push(pr);
        else if (world.batchConflicts.has(pr.n) && included.length) excludedBatchConflict.push(pr);
        else included.push(pr);
      }
      if (!included.length) {
        return {
          candidateSha: null,
          treeSha: null,
          baseSha,
          included,
          excludedBatchConflict,
          excludedBaseConflict,
          excludedHeadMoved,
          alreadyContained,
          alreadyInBase,
        };
      }
      const candidateSha = fakeSha(`${baseSha}|${batchId}|${included.map((p) => p.head)}`);
      world.compositions.set(candidateSha, {
        baseSha,
        trailerBaseSha: trailerBaseSha ?? baseSha,
        prs: included.map((p) => p.n),
        heads: included.map((p) => p.head),
      });
      git.objects?.add(candidateSha);
      return {
        candidateSha,
        treeSha: fakeSha(`tree:${candidateSha}`),
        baseSha,
        included,
        excludedBatchConflict,
        excludedBaseConflict,
        excludedHeadMoved,
        alreadyContained,
        alreadyInBase,
      };
    },
    pushCandidate({ git, sha, ref }) {
      if (!ref.startsWith(CANDIDATE_PREFIX)) throw new Error(`push outside prefix: ${ref}`);
      assertRefNamesSha(ref, sha); // the real naming rule of compose.pushCandidate
      if (git.objects && !git.objects.has(sha)) throw new Error(`push: ${sha} is not local`);
      if (gh.branches.has(ref)) throw new Error(`push: ${ref} exists (would need a force)`);
      world.pushes.push({ ref, sha });
      gh.branches.set(ref, sha);
    },
    deleteCandidate({ ref }) {
      gh.branches.delete(ref);
    },
    probeMerge(git, ours, theirs) {
      const pull = [...gh.pulls.values()].find((p) => p.headSha === theirs);
      const n = pull?.number ?? null;
      world.mergeProbes.push({ ours, theirs, n });
      if (git.objects && !git.objects.has(ours)) {
        throw new Error(`git merge-tree failed (exit 128): ${ours} is not local`);
      }
      const answer =
        world.localMerges.get(n) ?? (world.baseConflicts.has(n) ? "conflict" : "clean");
      if (answer instanceof Error) throw answer;
      return answer;
    },
  };

  function mergeComposition(base, candidateSha) {
    // Every composition between the old tip and the candidate lands, as a fast-forward makes
    // every PR head of the chain reachable (two links of a stack landed at once, landOverInfra).
    const tip = gh.branches.get(base);
    const prs = [];
    for (let sha = candidateSha; sha && sha !== tip;) {
      const composition = world.compositions.get(sha);
      if (!composition) break;
      prs.unshift(...composition.prs);
      sha = composition.baseSha;
    }
    gh.branches.set(base, candidateSha);
    for (const n of prs) {
      const pull = gh.pulls.get(n);
      pull.merged = true;
      pull.state = "closed";
    }
    return prs;
  }

  function moveBaseOnLand(base) {
    if (!world.baseMovesOnLand) return;
    gh.branches.set(base, world.baseMovesOnLand);
    world.baseMovesOnLand = null;
  }

  const land = {
    // The real rule over the fake object store: the candidate is the composition of exactly
    // these PRs at these heads on this base (and of this tree when one is given).
    // `trees` (recompose each merge commit and compare its tree) is recorded only: the fake
    // object store has no trees; integration/land.test.mjs checks it on real git.
    verifyComposition({ git, expectedBaseSha, candidateSha, prs, treeSha, trees }) {
      world.verifications.push({
        expectedBaseSha,
        candidateSha,
        prs: (prs ?? []).map((p) => p.n),
        treeSha,
        trees,
      });
      const fail = (detail) => ({ ok: false, detail });
      if (!prs?.length) return fail("the batch names no pull request");
      if (git.objects && !git.objects.has(candidateSha)) return fail("candidate not local");
      // The first-parent chain expectedBaseSha..candidateSha: one composition, or a stacked chain of
      // them (each composed on the one below), every merge commit naming expectedBaseSha.
      const links = [];
      let below = candidateSha;
      while (below !== expectedBaseSha) {
        const link = world.compositions.get(below);
        if (!link) return fail(links.length ? "composed on another base" : "not a composition");
        // a rolling chain walks up to MAX_STACK_DEPTH x batch.maxSize PRs: a loop guard only
        if (links.length > 64) return fail("composed on another base");
        links.unshift(link);
        below = link.baseSha;
      }
      if (links.some((link) => (link.trailerBaseSha ?? link.baseSha) !== expectedBaseSha)) {
        return fail("a merge commit names another Omni-Queue-Base");
      }
      const composition = {
        prs: links.flatMap((link) => link.prs),
        heads: links.flatMap((link) => link.heads),
      };
      const named = prs.map((p) => `${p.n}@${p.head}`).join(",");
      const merged = composition.prs.map((n, i) => `${n}@${composition.heads[i]}`).join(",");
      if (named !== merged) return fail(`the candidate merges ${merged}, the batch says ${named}`);
      if (treeSha !== undefined && treeSha !== fakeSha(`tree:${candidateSha}`)) {
        return fail("another tree");
      }
      return { ok: true };
    },
    landMergeFf(input) {
      const { git, base, candidateSha, expectedBaseSha, prs } = input;
      world.calls.push({ name: "landMergeFf", args: [input] });
      if (world.landError) throw world.landError;
      moveBaseOnLand(base);
      if (git.objects && !git.objects.has(candidateSha)) {
        throw new Error(`land: ${candidateSha} is not in the scratch repository`);
      }
      world.lands.push({
        mode: "merge-ff",
        base,
        candidateSha,
        expectedBaseSha,
        prs: prs === undefined ? undefined : prs.map((p) => p.n),
      });
      const tip = gh.branches.get(base);
      if (tip !== expectedBaseSha) return { ok: false, reason: "base-moved", newBaseSha: tip };
      const merged = mergeComposition(base, candidateSha);
      return { ok: true, newBaseSha: candidateSha, merged };
    },
    async landSquashApi(input) {
      const { base, prs, expectedBaseSha, candidateTreeSha } = input;
      world.calls.push({ name: "landSquashApi", args: [input] });
      if (world.landError) throw world.landError;
      moveBaseOnLand(base);
      world.lands.push({
        mode: "squash-api",
        base,
        prs: prs.map((p) => p.n),
        expectedBaseSha,
        candidateTreeSha,
      });
      if (world.squashResult) {
        for (const n of world.squashResult.merged ?? []) {
          Object.assign(gh.pulls.get(n), { merged: true, state: "closed" });
        }
        return world.squashResult;
      }
      if (gh.branches.get(base) !== expectedBaseSha) return { ok: false, reason: "base-moved" };
      return {
        ok: true,
        merged: prs.map((p) => p.n),
        newBaseSha: fakeSha(`squash:${expectedBaseSha}`),
      };
    },
  };

  const dashboard = {
    renderDashboard(input) {
      world.renders.push(structuredClone(input));
      return `dashboard ${input.base}`;
    },
    async upsertDashboard({ gh: client, base, body }) {
      if (client.readOnly) throw new Error("upsertDashboard in read-only mode");
      world.upserts.push({ base, body });
      return 1;
    },
  };

  return { eligibility, checks, classify, compose, land, dashboard };
}

/** Landing identity of the repository owner in the fixtures (config.landing.identity). */
export const OWNER_IDENTITY = Object.freeze({
  name: "owner",
  email: "1+owner@users.noreply.github.com",
});

/**
 * A ready-to-tick queue: fake gh with the base branch, fake modules, the real state store.
 * `actor` is config.landing.actor. With "owner" the landing runs with a second fake client
 * (`h.landGh`, writes recorded with client "owner") and a second fake git on the same object
 * store (`h.landGit`), as createTickDeps builds them from OMNI_QUEUE_LAND_TOKEN; `landToken:
 * false` leaves both null (the token is missing). With "app" they are the App's own gh and git.
 * `flakyReruns` is config.flakyReruns, 0 by default here (the shipped config says 1). Reason: the
 * scenarios written before the re-run test what follows it, the classification of a red
 * candidate; with 1, each of their red ticks would first become a re-run tick (and one more tick
 * for the re-run's verdict). The re-run tests ask for it with `flakyReruns: 1`.
 * config.deterministicChecks is [] here for the same reason (the shipped config lists jobs): the
 * re-run scenarios name their failing jobs freely ("Lint"); tick-deterministic-red.test.mjs sets
 * the list it tests on `h.config`. config.batch.windowFloor is batch.minSize here (the shipped
 * config says 4), so the window scenarios still halve down to minSize; batch-window-floor.test.mjs
 * sets the floor it tests on `h.config`. config.batch.onRed is "halve" here (the shipped config
 * says "step"), so the window scenarios still halve; batch-window-on-red.test.mjs sets the rule
 * it tests on `h.config`.
 * config.lanes has no maxConsecutive here (the shipped
 * config says 2), so the lane scenarios still start any number of hotfix batches in a row;
 * tick-lane-cap.test.mjs sets the cap it tests on `h.config`.
 * protectedSurfaceFromBase, confirmedRetryChecks, parallel, inFlightSnapshot, localConflictCheck
 * and landingProtectedCheck are today's defaults here (false, [], one prefix and one candidate with
 * no round option, "full", false, false; the shipped config turns each of them on), so the scenarios
 * written before them still read the PR's file list, re-run every red, bisect in halves, read every
 * labeled PR, drop a PR GitHub calls conflicting and land without listing the candidate's merge
 * commits; protected-surface-three-dot, tick-confirmed-retry, tick-parallel-round,
 * tick-round-second-signal, tick-round-elimination, tick-lean-inflight, tick-local-conflict and
 * tick-landing-protected set the value they test on `h.config`.
 * @param {{mode?: "shadow"|"live", landing?: "merge-ff"|"squash-api", readOnly?: boolean,
 *          infraRetries?: number, actor?: "app"|"owner", landToken?: boolean,
 *          flakyReruns?: number, voice?: "app"|"owner", signing?: "none"|"ssh"}} [options]
 */
export function createHarness({
  mode = "live",
  landing = "merge-ff",
  infraRetries = 1,
  actor = "app",
  landToken = true,
  flakyReruns = 0,
  voice = "app",
  signing = "none",
} = {}) {
  const clock = createClock();
  const calls = [];
  const gh = createFakeGitHub({ calls });
  const world = createWorld(gh, clock);
  world.calls = calls;
  const modules = createFakeModules(world);
  const base = loadConfig();
  // This fixture defaults to the App's voice and unsigned merge commits.
  // config.test.mjs and tick-voice.test.mjs cover the shipped settings.
  const config = {
    ...base,
    mode,
    voice,
    landing: {
      mode: landing,
      actor,
      ...(actor === "owner" ? { identity: { ...OWNER_IDENTITY } } : {}),
      statusContext: "omni-queue/land",
      signing,
    },
    infraRetries,
    flakyReruns,
    deterministicChecks: [],
    batch: { ...base.batch, windowFloor: base.batch.minSize, onRed: "halve" },
    lanes: {
      hotfixLabel: base.lanes.hotfixLabel,
      baseRepairLabel: base.lanes.baseRepairLabel,
    },
    protectedSurfaceFromBase: false,
    confirmedRetryChecks: [],
    parallel: { prefixes: 1, stacked: 1 },
    inFlightSnapshot: "full",
    localConflictCheck: false,
    landingProtectedCheck: false,
  };
  /** A PR gate check run as github.listCheckRuns normalizes it. */
  const gateCheckRun = ({ id, name, state, suiteId, pull }) => {
    const done = state !== "pending";
    return {
      id,
      name,
      status: done ? "completed" : "in_progress",
      conclusion: done ? state : null,
      startedAt: "2026-11-13T10:30:00.000Z",
      completedAt: done ? "2026-11-13T10:40:00.000Z" : null,
      htmlUrl: `https://github.com/${REPOSITORY}/actions/runs/2/job/${id}`,
      appSlug: "github-actions",
      output: { title: null, summary: null, text: null },
      checkSuiteId: suiteId,
      headBranch: `feature-${pull.number}`,
    };
  };
  // The PR gates of each open PR's current head, as GitHub Actions reports them: the runs
  // reported one at a time (world.prGateRuns, h.prGateRun) for a gate that has any on this head;
  // otherwise world.prGates: one check suite per gate, stable ids per PR (listCheckRuns is read
  // on every tick), so a change of state there is a re-run in the same suite.
  gh.extraCheckRuns = (sha) => {
    const pull = [...gh.pulls.values()].find((p) => p.headSha === sha);
    if (!pull) return [];
    const reported = (world.prGateRuns.get(pull.number) ?? []).filter((r) => r.headSha === sha);
    const named = new Set(reported.map((r) => r.name));
    const setting = world.prGates.has(pull.number) ? world.prGates.get(pull.number) : "success";
    const fixed = (config.prChecksRequired ?? []).flatMap((name, i) => {
      if (named.has(name)) return [];
      const state = setting !== null && typeof setting === "object" ? setting[name] : setting;
      if (state === null || state === undefined) return [];
      const id = 900_000 + pull.number * 10 + i;
      return [gateCheckRun({ id, name, state, suiteId: 800_000 + pull.number * 10 + i, pull })];
    });
    return [...fixed, ...reported.map((r) => gateCheckRun({ ...r, id: r.checkRunId, pull }))];
  };
  const git = createFakeGit({ gh, world });
  const owner = actor === "owner";
  const landGit = owner ? createFakeGit({ gh, world, objects: git.objects }) : git;
  const landGh = owner ? createFakeGitHub({ calls, client: "owner" }) : gh;
  const store = createStateStore({ gh, now: clock.now });
  const logs = [];
  const baseSha = fakeSha("base-0");
  gh.branches.set(BASE, baseSha);
  const deps = {
    config,
    gh,
    store,
    gitFor: () => git,
    landGitFor: !owner ? () => git : landToken ? () => landGit : null,
    landGh: !owner || landToken ? landGh : null,
    repoDir: "/fake/compose.git",
    remoteUrl: `https://github.com/${REPOSITORY}.git`,
    identity: { name: "omni-queue[bot]", email: "omni-queue[bot]@users.noreply.github.com" },
    now: clock.now,
    log: (line) => logs.push(line),
    runUrl: `https://github.com/${REPOSITORY}/actions/runs/77`,
    repository: REPOSITORY,
    modules,
  };

  const h = {
    clock,
    gh,
    world,
    modules,
    config,
    git,
    landGit,
    landGh,
    calls,
    store,
    deps,
    logs,
    /** Open PR #n on BASE carrying the queue label (labeled `minute` minutes after start). */
    addPr(n, { labeled = true, minute = n, base: prBase = BASE } = {}) {
      const head = fakeSha(`head-${n}`);
      gh.pulls.set(n, {
        number: n,
        state: "open",
        merged: false,
        draft: false,
        baseRef: prBase,
        headSha: head,
        title: `PR number ${n}`,
        author: `dev${n}`,
        labels: labeled ? [config.label] : [],
        mergeable: true,
        createdAt: "2026-11-13T10:00:00.000Z",
      });
      gh.timelines.set(
        n,
        labeled
          ? [
              {
                event: "labeled",
                actor: "diegosouzapw",
                label: config.label,
                createdAt: new Date(
                  Date.parse("2026-11-13T11:00:00.000Z") + minute * 60_000
                ).toISOString(),
              },
            ]
          : []
      );
      return head;
    },
    /**
     * Lane label `label` (config.lanes.hotfixLabel / baseRepairLabel, or any label) on open PR
     * #n, applied by `actor` (default: the approver) `minute` minutes after start (default:
     * one minute after its queue label).
     */
    addLane(n, label, { actor = "diegosouzapw", minute = n + 1 } = {}) {
      const pull = gh.pulls.get(n);
      pull.labels = [...pull.labels, label];
      gh.timelines.get(n).push({
        event: "labeled",
        actor,
        label,
        createdAt: new Date(Date.parse("2026-11-13T11:00:00.000Z") + minute * 60_000).toISOString(),
      });
    },
    async state() {
      return (await store.load(BASE)).state;
    },
    tick(options = {}) {
      return runTick(deps, { base: BASE, action: "tick", ...options });
    },
    /** PRs contained in `sha`: its composition plus every composition it was stacked on. */
    prsIn(sha) {
      const prs = new Set();
      for (let c = world.compositions.get(sha); c; c = world.compositions.get(c.baseSha)) {
        for (const n of c.prs) prs.add(n);
      }
      return prs;
    },
    /** Newest candidate branch of the fake origin that points at `sha` (null when none does). */
    candidateRefAt(sha) {
      const refs = [...gh.branches.entries()].filter(
        ([name, tip]) => name.startsWith(CANDIDATE_PREFIX) && tip === sha
      );
      return refs.length ? refs.at(-1)[0] : null;
    },
    /**
     * PR #n's gate `name` reports `state` ("success", "failure", "cancelled", "pending", ...) on
     * the PR's current head, as GitHub Actions lists it. By default from a NEW workflow run of
     * `workflow` (default: a workflow of the gate's own name), with a check suite of its own: the
     * run a retarget or a re-trigger starts on the same head, after the one it superseded. With
     * `rerun: true` the failed jobs of that workflow's newest run on the head are re-run instead:
     * a new check run (higher id) in the SAME suite, the run's next attempt. `event` (default
     * "pull_request"; "workflow_dispatch" for a maintainer's dispatch at the same SHA) is the
     * event that started the run: a re-run targets the newest run of that workflow AND event. The
     * workflow run is listed by gh.listWorkflowRuns (with its event, workflowId and checkSuiteId)
     * unless `listed: false` (a suite the workflow-run listing does not show). Returns
     * {runId, suiteId, checkRunId}.
     */
    prGateRun(
      n,
      name,
      state,
      { workflow = name, rerun = false, listed = true, event = "pull_request" } = {}
    ) {
      const pull = gh.pulls.get(n);
      if (!world.workflowIds.has(workflow)) {
        world.workflowIds.set(workflow, 300 + world.workflowIds.size);
      }
      const workflowId = world.workflowIds.get(workflow);
      const runs = world.prGateRuns.get(n) ?? [];
      world.prGateRuns.set(n, runs);
      const done = state !== "pending";
      const checkRunId = 1_000_000 + world.runSeq++;
      if (rerun) {
        const last = runs.findLast(
          (r) => r.headSha === pull.headSha && r.workflowId === workflowId && r.event === event
        );
        if (!last) throw new Error(`prGateRun: no ${workflow} run on #${n}'s head to re-run`);
        const entry = { ...last, name, state, checkRunId };
        runs.push(entry);
        const run = gh.workflowRuns.find((r) => r.id === last.runId);
        if (run) {
          Object.assign(run, {
            runAttempt: run.runAttempt + 1,
            status: done ? "completed" : "in_progress",
            conclusion: done ? state : null,
          });
        }
        return { runId: entry.runId, suiteId: entry.suiteId, checkRunId };
      }
      const runId = world.runSeq++;
      const suiteId = 700_000 + runId;
      runs.push({
        name,
        headSha: pull.headSha,
        state,
        workflowId,
        event,
        runId,
        suiteId,
        checkRunId,
      });
      if (listed) {
        gh.workflowRuns.push({
          id: runId,
          name: workflow,
          status: done ? "completed" : "in_progress",
          conclusion: done ? state : null,
          htmlUrl: `https://github.com/${REPOSITORY}/actions/runs/${runId}`,
          headSha: pull.headSha,
          headBranch: `feature-${n}`,
          event,
          workflowId,
          checkSuiteId: suiteId,
          runAttempt: 1,
        });
      }
      return { runId, suiteId, checkRunId };
    },
    /**
     * A workflow run on `sha` as GitHub Actions lists it: `event` "push" on branch `headBranch`
     * (the candidate's own CI) or "pull_request" (a PR whose head is that commit; `headBranch` is
     * then the PR's head branch name), at its first attempt, `status` (default completed),
     * concluded `conclusion`. Returns the id of its check suite, to put on its check runs as
     * `checkSuiteId`.
     */
    workflowRun(sha, { headBranch, event = "push", conclusion = null, status = "completed" } = {}) {
      const checkSuiteId = 5000 + world.runSeq++;
      gh.workflowRuns.push({
        id: world.runSeq++,
        name: "CI",
        status,
        conclusion,
        htmlUrl: `https://github.com/${REPOSITORY}/actions/runs/${checkSuiteId}`,
        headSha: sha,
        headBranch: headBranch ?? null,
        event,
        checkSuiteId,
        runAttempt: 1,
      });
      return checkSuiteId;
    },
    /**
     * Report CI on `sha`: red (a "Gate / CI" failure) when the composition contains a culprit, a
     * full interaction pair (counting the PRs it was stacked on) or sits on a broken base SHA;
     * `infra` reports a startup_failure; `kind` "base-check" tests the bare base SHA. A
     * composition holding a `world.hangs` PR, or a base in `world.hangingBases`, also reports the
     * `world.hangRuns` jobs, and "Gate / CI" fails without a failure annotation (an aggregate gate
     * whose needed job did not succeed). `at` pins the run time. The runs belong to the check
     * suite of a push workflow run on `headBranch` (default: the newest candidate ref pointing at
     * `sha`, as the push of that ref starts CI), which concludes `failure` when a job failed
     * (`startup_failure` when the only failure is `infra`), else `success`. `concluded: false`
     * reports the same check runs, completed, while the workflow run stays `in_progress` with no
     * conclusion (a job failed first and others still run: the aggregate job waits for every job);
     * h.concludeRun concludes it later.
     */
    runCi(
      sha,
      { infra = false, kind = "batch", at: pinned = null, headBranch, concluded = true } = {}
    ) {
      clock.advance(1);
      const at = pinned ?? clock.now();
      const branch = headBranch ?? h.candidateRefAt(sha);
      const checkSuiteId = h.workflowRun(sha, { headBranch: branch, event: "push" });
      const workflowRun = gh.workflowRuns.at(-1);
      let red;
      let hangs;
      const tested = new Set();
      if (kind === "base-check") {
        red = world.brokenBases.has(sha);
        hangs = world.hangingBases.has(sha);
      } else {
        const composition = world.compositions.get(sha);
        const prs = h.prsIn(sha);
        // A stacked link's CI tests the links below it too: their culprits fail it, down to the
        // base tip (what landed is not re-blamed).
        for (const n of composition.prs) tested.add(n);
        const tip = gh.branches.get(BASE);
        for (let s = composition.baseSha; s !== tip && world.compositions.has(s);) {
          const below = world.compositions.get(s);
          for (const n of below.prs) tested.add(n);
          s = below.baseSha;
        }
        red =
          [...tested].some((n) => world.culprits.has(n)) ||
          world.interactions.some((pair) => pair.every((n) => prs.has(n))) ||
          (world.brokenBases.has(composition.baseSha) &&
            !composition.prs.some((n) => world.repairs.has(n)));
        hangs =
          composition.prs.some((n) => world.hangs.has(n)) ||
          world.hangingBases.has(composition.baseSha);
      }
      const hangRuns = (hangs ? world.hangRuns : []).map(({ name, conclusion, annotations }) => {
        const id = world.runSeq++;
        if (annotations.length) gh.annotations.set(id, structuredClone(annotations));
        return {
          id,
          name,
          status: "completed",
          conclusion,
          startedAt: at,
          completedAt: at,
          htmlUrl: `https://github.com/${REPOSITORY}/actions/runs/${workflowRun.id}/job/${id}`,
          appSlug: "github-actions",
          output: { title: null, summary: null, text: null },
          checkSuiteId,
          ...(headBranch ? { headBranch } : {}),
        };
      });
      const requiredRuns = config.requiredChecks.map((name) => {
        const id = world.runSeq++;
        const failing = name === "Gate / CI" && (red || infra || hangs);
        if (failing && !infra && red) {
          gh.annotations.set(id, [
            {
              path: world.failure.path,
              title: world.failure.title,
              message: "AssertionError: expected",
              level: "failure",
            },
          ]);
        }
        return {
          id,
          name,
          status: "completed",
          conclusion: failing ? (infra ? "startup_failure" : "failure") : "success",
          startedAt: at,
          completedAt: at,
          htmlUrl: `https://github.com/${REPOSITORY}/actions/runs/${workflowRun.id}/job/${id}`,
          appSlug: "github-actions",
          output: { title: null, summary: null, text: null },
          checkSuiteId,
          ...(headBranch ? { headBranch } : {}),
        };
      });
      const composed = [...tested];
      const jobNames = [...new Set(world.culpritChecks.values())].sort((a, b) =>
        a.localeCompare(b)
      );
      const jobRuns = jobNames.map((name) => {
        const id = world.runSeq++;
        const failing = composed.some(
          (n) => world.culprits.has(n) && world.culpritChecks.get(n) === name
        );
        return {
          id,
          name,
          status: "completed",
          conclusion: failing ? "failure" : "success",
          startedAt: at,
          completedAt: at,
          htmlUrl: `https://github.com/${REPOSITORY}/actions/runs/${workflowRun.id}/job/${id}`,
          appSlug: "github-actions",
          output: { title: null, summary: null, text: null },
          checkSuiteId,
          ...(headBranch ? { headBranch } : {}),
        };
      });
      const reported = [...requiredRuns, ...hangRuns, ...jobRuns];
      gh.checkRuns.set(sha, [...(gh.checkRuns.get(sha) ?? []), ...reported]);
      const failed = reported.some((run) => RED.has(run.conclusion));
      if (concluded) {
        workflowRun.conclusion = !failed
          ? "success"
          : infra && !red && !hangs
            ? "startup_failure"
            : "failure";
      } else {
        Object.assign(workflowRun, { status: "in_progress", conclusion: null });
      }
      clock.advance(1);
    },
    /**
     * Every push workflow run on `sha` that is not completed concludes now: `failure` when the
     * newest check run of a name in its suite failed, else `success`. Returns their ids.
     */
    concludeRun(sha) {
      clock.advance(1);
      const open = gh.workflowRuns.filter(
        (run) => run.headSha === sha && run.event === "push" && run.status !== "completed"
      );
      for (const workflowRun of open) {
        const latest = new Map();
        for (const run of gh.checkRuns.get(sha) ?? []) {
          if (run.checkSuiteId !== workflowRun.checkSuiteId) continue;
          if (!latest.has(run.name) || latest.get(run.name).id < run.id) latest.set(run.name, run);
        }
        const failed = [...latest.values()].some((run) => RED.has(run.conclusion));
        Object.assign(workflowRun, {
          status: "completed",
          conclusion: failed ? "failure" : "success",
        });
      }
      clock.advance(1);
      return open.map((run) => run.id);
    },
    /** The queued re-run attempts of the push runs on `sha` start: status `in_progress`. */
    startRerun(sha) {
      for (const run of gh.workflowRuns) {
        if (run.headSha === sha && run.event === "push" && run.runAttempt > 1) {
          if (run.status === "queued") run.status = "in_progress";
        }
      }
    },
    /**
     * A person clicks "Re-run failed jobs" on every failed push run on `sha` (no call of the
     * queue's client): each starts its next attempt, queued, with no conclusion.
     */
    manualRerun(sha) {
      const runs = gh.workflowRuns.filter(
        (run) =>
          run.headSha === sha &&
          run.event === "push" &&
          run.status === "completed" &&
          RED.has(run.conclusion)
      );
      for (const run of runs) {
        Object.assign(run, { runAttempt: run.runAttempt + 1, status: "queued", conclusion: null });
      }
      return runs.map((run) => run.id);
    },
    /**
     * The jobs re-run by a `rerunFailedJobs` call report (GitHub re-runs a workflow run's failed
     * jobs in the same run, at its next attempt): for every push run on `sha` whose re-run
     * attempt (`runAttempt` above 1) is not completed, each failed check run of its suite (newest
     * per name) gets a new check run of the same name and suite, with a higher id and a later
     * start, that passes (`pass`) or fails the same way (same conclusion and annotations); the
     * attempt then concludes. Returns the names of the jobs that reported.
     */
    rerunCi(sha, { pass }) {
      clock.advance(1);
      const at = clock.now();
      const jobs = [];
      const waiting = gh.workflowRuns.filter(
        (run) =>
          run.headSha === sha &&
          run.event === "push" &&
          run.runAttempt > 1 &&
          run.status !== "completed"
      );
      for (const workflowRun of waiting) {
        const latest = new Map();
        for (const run of gh.checkRuns.get(sha) ?? []) {
          if (run.checkSuiteId !== workflowRun.checkSuiteId) continue;
          if (!latest.has(run.name) || latest.get(run.name).id < run.id) latest.set(run.name, run);
        }
        const rerun = [...latest.values()]
          .filter((run) => RED.has(run.conclusion))
          .map((old) => {
            const id = world.runSeq++;
            if (!pass && gh.annotations.has(old.id)) {
              gh.annotations.set(id, structuredClone(gh.annotations.get(old.id)));
            }
            jobs.push(old.name);
            return {
              ...old,
              id,
              conclusion: pass ? "success" : old.conclusion,
              startedAt: at,
              completedAt: at,
            };
          });
        gh.checkRuns.set(sha, [...(gh.checkRuns.get(sha) ?? []), ...rerun]);
        Object.assign(workflowRun, {
          status: "completed",
          conclusion: pass ? "success" : "failure",
        });
      }
      clock.advance(1);
      return jobs;
    },
    /**
     * Check runs that a pull_request workflow run reports on `sha` (somebody opened a PR whose
     * head is that commit): one run per `names` entry with `conclusion`, in a suite of its own.
     * `headBranch` null = a fork PR (GitHub reports no head_branch for its suite); a string = a
     * PR opened from a branch of this repository.
     */
    runPrCi(
      sha,
      { headBranch = null, conclusion = "success", names = config.requiredChecks } = {}
    ) {
      clock.advance(1);
      const at = clock.now();
      const checkSuiteId = h.workflowRun(sha, {
        headBranch: headBranch ?? "fork-branch",
        event: "pull_request",
      });
      const runs = names.map((name) => ({
        id: world.runSeq++,
        name,
        status: "completed",
        conclusion,
        startedAt: at,
        completedAt: at,
        htmlUrl: null,
        appSlug: "github-actions",
        output: { title: null, summary: null, text: null },
        checkSuiteId,
        headBranch,
      }));
      gh.checkRuns.set(sha, [...(gh.checkRuns.get(sha) ?? []), ...runs]);
      clock.advance(1);
      return runs;
    },
    /** Run CI for whatever is in flight, then tick; repeat until the queue is idle. */
    async drain({ maxTicks = 40 } = {}) {
      for (let i = 0; i < maxTicks; i++) {
        const before = await h.state();
        if (before.inFlight) {
          h.runCi(before.inFlight.candidateSha, { kind: before.inFlight.kind });
        }
        await h.tick();
        const after = await h.state();
        if (!after.inFlight) return after;
      }
      throw new Error("queue did not drain");
    },
    writesOf(method) {
      return gh.writes.filter((w) => w.method === method);
    },
    /** GitHub no longer enforces rule type `rule` on queue ref `ref` (gh.unprotect). */
    unprotect(ref, rule) {
      gh.unprotect(ref, rule);
    },
  };
  return h;
}

export { STATE_BRANCH, WRITE_METHODS };

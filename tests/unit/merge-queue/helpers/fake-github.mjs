// tests/unit/merge-queue/helpers/fake-github.mjs — in-process fake of the GitHub REST API used by
// scripts/merge-queue/github.mjs. Shared by the omni-queue unit and integration tests.
//
// ── API ────────────────────────────────────────────────────────────────────────────────────────
//   const fake = await startFakeGitHub({ owner = "acme", repo = "widget", token = "test-token",
//                                        actor = "diegosouzapw", maxPerPage = 100,
//                                        now = () => new Date().toISOString() });
//   fake.url            "http://127.0.0.1:<port>" — pass as `apiUrl` to createGitHubClient
//   fake.repository     "acme/widget"
//   fake.token          bearer token the server requires (401 without it; null = no auth check)
//   fake.actor          login recorded as actor/creator/author of every write (mutable)
//   fake.tokenActors    Map<token, login> — further bearer tokens the server accepts; a request
//                       made with one of them acts as that login (e.g. a user's own token next
//                       to the App's installation token)
//   fake.maxPerPage     page size cap (set to 1–2 to exercise Link pagination)
//   fake.now            ISO clock used for created_at of writes (mutable)
//   fake.requests       [{method, path, query, body, headers}] — every request, in order
//                       (path is relative to /repos/<owner>/<repo>, e.g. "/pulls/7")
//   fake.inject({method?, path, status, body?, headers?, times = 1, apply = false, delayMs = 0})
//                       answer the next `times` matching requests with this response instead of
//                       routing them (path: exact relative path or RegExp; method default any).
//                       apply:true routes the request normally FIRST (its side effects happen,
//                       e.g. a merge lands) and then answers with the injected response — the
//                       "GitHub did it but returned 502" case. delayMs holds the response that
//                       long (timeouts; the server drops it when the client aborts).
//   fake.close()        stop the server (await it in t.after / finally)
//
// Programmable state (plain Maps/arrays of RAW GitHub payloads; mutate freely):
//   fake.repoInfo                        GET /repos/o/r payload ({default_branch: "main", ...})
//   GET /user                            {login, type} of the login the request's token acts as
//   fake.addPull({number?, title, user?, base?, head?, labels?, draft?, ...}) → raw pull
//   fake.pulls       Map<number, rawPull>      (labels: [{name}] — shared with the issue endpoints)
//   fake.files       Map<number, [{filename, previous_filename?, status}]>
//                    GET /pulls/:n reports changed_files = its length (unless the pull sets
//                    changed_files); GET /pulls/:n/files lists at most 3,000 of them, like GitHub;
//                    GET /compare/<base>...<head> answers the files of the open pull whose head
//                    is <head> (else of any pull with that head, a merged one included; at most
//                    300, GitHub's cap), compared against <base> as given
//                    (config.protectedSurfaceFromBase); a head no pull has: 404
//   fake.timeline    Map<number, rawEvent[]>   (labels POST/DELETE append labeled/unlabeled)
//   fake.addIssue({number?, title, body?, labels?, state?}) → raw issue
//   fake.issues      Map<number, rawIssue>
//   fake.comments    Map<number, rawComment[]>
//   fake.statuses    Map<sha, rawStatus[]>     newest first (POST /statuses/:sha unshifts)
//   fake.checkRuns   Map<sha, rawCheckRun[]>   (GET wraps them in {total_count, check_runs})
//   fake.checkSuites Map<sha, rawCheckSuite[]> (GET wraps them in {total_count, check_suites})
//   fake.addCheckRun(sha, {name, conclusion = "success", status?, headBranch?, suiteId?,
//                    appSlug = "github-actions", startedAt?, completedAt?, output?, htmlUrl?})
//                       → raw check run linked to a check suite (`check_run.check_suite.id`);
//                       a new suite {id, head_branch, head_sha, app} is created unless `suiteId`
//                       names an existing one (headBranch null = suite without a branch)
//   fake.annotations Map<runId, rawAnnotation[]>
//   fake.workflowRuns rawRun[]                 (filters: branch, head_sha, event; the
//                       per-workflow listing also matches `path` .github/workflows/<file>)
//   fake.addWorkflowRun({headSha, headBranch, event = "push", checkSuiteId?, name = "CI",
//                    status = "completed", conclusion = null, runAttempt = 1, path?,
//                    workflowId?}) → raw workflow run appended to fake.workflowRuns (ids grow
//                       with every call, as GitHub's); `checkSuiteId` = the suite of its check
//                       runs (the `check_run.check_suite.id` fake.addCheckRun returns / takes as
//                       `suiteId`); `workflowId` = its `workflow_id` (absent when not given)
//   fake.dispatches  [{workflow, ref, inputs}] recorded workflow_dispatch calls
//   fake.reruns      [runId] recorded POST /actions/runs/:id/rerun-failed-jobs calls: 404 for an
//                       unknown run, 403 while it is not completed; otherwise the run starts its
//                       next attempt (run_attempt + 1, status "queued", conclusion null) and 201
//   fake.jobListings [{runId, filter}]       recorded GET /actions/runs/:id/jobs calls; the jobs are
//                       the check runs of the run's suite (every attempt), each with its
//                       check_run_url, its html_url …/actions/runs/<run>/job/<id> and a runner
//                       (none when skipped or queued). A check run added with addCheckRun
//                       `job: false` (created through POST /check-runs) is listed too, as GitHub
//                       lists it (measured 2026-11-19): html_url …/runs/<id>, no runner, no
//                       labels, no steps; with `listedInJobs: false` the listing leaves it out
//   fake.merges      [{number, body}]          recorded PUT /pulls/:n/merge calls
//   fake.mergeResponses Map<number, {status, body}>  override the default merge behavior
//   fake.rulesets    Map<id, ruleset>
//   fake.branchRules Map<branch, rawRule[]>   GET /rules/branches/<branch> (the ACTIVE rules that
//                       apply to that name, paginated). A branch without an entry gets the default:
//                       the queue-refs ruleset's creation/update/deletion/non_fast_forward (ruleset
//                       QUEUE_REFS_RULESET_ID) for omni-queue-state and any omni-queue/… name, as
//                       GitHub matches rules by name pattern (the branch need not exist); nothing
//                       for other names. fake.unprotect(branch, type) drops one rule from one name.
//   Git object store (real git blob hashing; tree/commit ids are fake but deterministic):
//   fake.blobs Map<sha, Buffer>, fake.trees Map<sha, entry[]>, fake.commits Map<sha, commit>,
//   fake.refs Map<"heads/<branch>", sha>
//   fake.externalRefs  null | {get(key) → sha|null, list(prefix) → [key, sha][], delete(key) →
//                       boolean} — refs NOT in fake.refs (keys "heads/<branch>") are served by
//                       this backend: integration tests plug a real bare repository in, so the
//                       branches the queue pushes with git and reads/deletes over the API agree
//   fake.commitFiles({branch?, files: {path: content}, message?, parents?}) → commit sha
//                       creates blobs/tree/commit (tree = parent tree + files) and moves the
//                       branch when given
//   fake.readFile(branch, path) → string | null
//   fake.dirTrees    Map<sha, {tree, dir}>  the tree id GET /contents/<dir> gives a sub-directory
//                       (a fake id, as GitHub gives the directory's own tree); GET /git/trees/<sha>
//                       answers it (or a commit's root tree) as {sha, tree, truncated: false},
//                       with ?recursive every file below it, paths relative to it
//   fake.jobLogs     Map<jobId, string>  GET /actions/jobs/<id>/logs answers 302 to a download URL
//                       on this server (/_blob/job-logs/<id>?sig=…, outside /repos/…, served
//                       without any token check, as the storage GitHub redirects to) that returns
//                       the text; 404 for a job without an entry
//
// Default behaviors that mimic GitHub:
//   - list endpoints paginate with `per_page`/`page` and a Link header (rel="next"/"last");
//   - Contents API: GET → {type:"file", encoding:"base64", content (60-col wrapped), sha};
//     PUT on an existing path without `sha` → 422 "\"sha\" wasn't supplied."; with a stale
//     `sha` → 409; unknown branch → 404; returns {content: {sha}, commit: {sha}};
//   - POST /git/refs on an existing ref → 422 "Reference already exists";
//   - DELETE /issues/:n/labels/:name on an absent label → 404;
//   - PUT /pulls/:n/merge: closed/merged → 405, `sha` ≠ head → 409, else merges (200) and sets
//     merged/merged_at/merge_commit_sha on the pull;
//   - DELETE /issues/comments/:id removes a comment (404 when absent);
//   - PATCH /issues/:n with state "closed" stamps closed_at (fake.now), with "open" clears it;
//   - GET /issues honors `since` (updated_at at or after it), as GitHub does;
//   - GET /contents/<dir> lists the direct children [{type: "file"|"dir", name, path, sha}];
//   - every commit is dated fake.now() when it is created; GET /commits?sha=&path=&since=&until=
//     lists, newest first, the first-parent commits of `sha` that changed `path` and are dated
//     inside [since, until] (404 for an unknown `sha`).

import { createHash } from "node:crypto";
import { createServer } from "node:http";

import { CANDIDATE_PREFIX, STATE_BRANCH } from "../../../../scripts/merge-queue/contracts.mjs";

/** Ruleset id of the queue-refs rules every queue ref carries by default (fake.branchRules). */
export const QUEUE_REFS_RULESET_ID = 4242;
const QUEUE_REFS_RULE_TYPES = Object.freeze(["creation", "update", "deletion", "non_fast_forward"]);

const json = (status, body, headers = {}) => ({ status, body, headers });
const rawText = (status, text) => ({
  status,
  body: text,
  headers: { "content-type": "text/plain" },
  raw: true,
});
const notFound = () => json(404, { message: "Not Found" });
const gitBlobSha = (buf) =>
  createHash("sha1")
    .update(Buffer.concat([Buffer.from(`blob ${buf.length}\0`), buf]))
    .digest("hex");
const fakeSha = (value) => createHash("sha1").update(JSON.stringify(value)).digest("hex");
const wrap60 = (b64) => b64.replace(/(.{60})/g, "$1\n");

/** GitHub lists at most this many files of a pull request (GET /pulls/:n/files). */
const PULL_FILES_CAP = 3000;
/** GitHub lists at most this many files of a comparison (GET /compare, github.COMPARE_FILES_CAP). */
const COMPARE_FILES_CAP = 300;

export async function startFakeGitHub(options = {}) {
  const {
    owner = "acme",
    repo = "widget",
    token = "test-token",
    actor = "diegosouzapw",
    maxPerPage = 100,
    now = () => new Date().toISOString(),
  } = options;

  let nextNumber = 1;
  let nextId = 1000;
  const fake = {
    repository: `${owner}/${repo}`,
    token,
    actor,
    tokenActors: new Map(),
    maxPerPage,
    now,
    requests: [],
    injections: [],
    repoInfo: { full_name: `${owner}/${repo}`, default_branch: "main", private: false },
    pulls: new Map(),
    files: new Map(),
    timeline: new Map(),
    issues: new Map(),
    comments: new Map(),
    repoLabels: new Map(),
    statuses: new Map(),
    checkRuns: new Map(),
    checkSuites: new Map(),
    externalRefs: null,
    annotations: new Map(),
    workflowRuns: [],
    dispatches: [],
    reruns: [],
    /** GET /actions/runs/:id/jobs calls, in order: {runId, filter} */
    jobListings: [],
    merges: [],
    mergeResponses: new Map(),
    rulesets: new Map(),
    branchRules: new Map(),
    blobs: new Map(),
    trees: new Map(),
    commits: new Map(),
    refs: new Map(),
    dirTrees: new Map(),
    jobLogs: new Map(),
  };

  const user = (login = fake.actor) => ({ login, type: /\[bot\]$/.test(login) ? "Bot" : "User" });

  fake.inject = ({
    method,
    path,
    status,
    body = {},
    headers = {},
    times = 1,
    apply = false,
    delayMs = 0,
  }) => {
    fake.injections.push({ method, path, status, body, headers, times, apply, delayMs });
  };

  /** Default active rules of `branch`: the queue-refs ruleset on the queue's own refs. */
  const defaultBranchRules = (branch) =>
    branch === STATE_BRANCH || branch.startsWith(CANDIDATE_PREFIX)
      ? QUEUE_REFS_RULE_TYPES.map((type) => ({
          type,
          ruleset_source_type: "Repository",
          ruleset_source: `${owner}/${repo}`,
          ruleset_id: QUEUE_REFS_RULESET_ID,
        }))
      : [];
  const branchRulesOf = (branch) => fake.branchRules.get(branch) ?? defaultBranchRules(branch);
  fake.unprotect = (branch, type) => {
    fake.branchRules.set(
      branch,
      branchRulesOf(branch).filter((rule) => rule.type !== type)
    );
  };

  fake.addPull = (input) => {
    const number = input.number ?? nextNumber;
    nextNumber = Math.max(nextNumber, number + 1);
    const headSha = input.head?.sha ?? fakeSha({ pr: number, t: "head" });
    const pull = {
      number,
      state: "open",
      draft: false,
      merged: false,
      merged_at: null,
      mergeable: true,
      mergeable_state: "clean",
      title: `PR ${number}`,
      body: "",
      user: user(input.user?.login ?? "contributor"),
      created_at: "2026-11-01T00:00:00Z",
      updated_at: "2026-11-01T00:00:00Z",
      ...input,
      labels: (input.labels ?? []).map((l) => (typeof l === "string" ? { name: l } : l)),
      base: { ref: "release/v3.8.54", ...(input.base ?? {}) },
      head: {
        ref: `feature-${number}`,
        repo: { full_name: `${owner}/${repo}` },
        ...(input.head ?? {}),
        sha: headSha,
      },
    };
    fake.pulls.set(number, pull);
    return pull;
  };

  fake.addCheckRun = (sha, input) => {
    const {
      name,
      conclusion = "success",
      status = conclusion === null ? "in_progress" : "completed",
      headBranch = null,
      suiteId,
      appSlug = "github-actions",
      startedAt = fake.now(),
      completedAt = status === "completed" ? fake.now() : null,
      output = { title: null, summary: null, text: null },
      htmlUrl,
      job = true,
      listedInJobs = true,
    } = input;
    if (!fake.checkSuites.has(sha)) fake.checkSuites.set(sha, []);
    const suites = fake.checkSuites.get(sha);
    let suite = suiteId === undefined ? null : suites.find((x) => x.id === suiteId);
    if (!suite) {
      suite = {
        id: suiteId ?? nextId++,
        head_branch: headBranch,
        head_sha: sha,
        status: "completed",
        app: { slug: appSlug },
      };
      suites.push(suite);
    }
    const id = nextId++;
    const run = {
      id,
      name,
      head_sha: sha,
      status,
      conclusion,
      started_at: startedAt,
      completed_at: completedAt,
      html_url: htmlUrl ?? `https://github.com/${owner}/${repo}/actions/runs/1/job/${id}`,
      app: { slug: appSlug },
      check_suite: { id: suite.id },
      output,
      // false: created through POST /check-runs, no job of any workflow run (GET .../jobs lists
      // it in the shape GitHub gives such a check run, or not at all with listedInJobs false);
      // not fields GitHub sends, the client ignores them
      ...(job ? {} : { not_a_job: true }),
      ...(job || listedInJobs ? {} : { not_listed_in_jobs: true }),
    };
    if (!fake.checkRuns.has(sha)) fake.checkRuns.set(sha, []);
    fake.checkRuns.get(sha).push(run);
    return run;
  };

  fake.addWorkflowRun = (input) => {
    const {
      headSha,
      headBranch = null,
      event = "push",
      checkSuiteId = null,
      name = "CI",
      status = "completed",
      conclusion = null,
      runAttempt = 1,
      path,
      workflowId = null,
    } = input;
    const id = nextId++;
    const run = {
      id,
      name,
      head_sha: headSha,
      head_branch: headBranch,
      event,
      status,
      conclusion,
      run_attempt: runAttempt,
      html_url: `https://github.com/${owner}/${repo}/actions/runs/${id}`,
      check_suite_id: checkSuiteId,
      ...(workflowId === null ? {} : { workflow_id: workflowId }),
      ...(path ? { path } : {}),
    };
    fake.workflowRuns.push(run);
    return run;
  };

  fake.addIssue = (input) => {
    const number = input.number ?? nextNumber;
    nextNumber = Math.max(nextNumber, number + 1);
    const issue = {
      number,
      state: "open",
      title: `Issue ${number}`,
      body: "",
      user: user(),
      updated_at: fake.now(),
      ...input,
      labels: (input.labels ?? []).map((l) => (typeof l === "string" ? { name: l } : l)),
    };
    fake.issues.set(number, issue);
    return issue;
  };

  function putBlob(content) {
    const buf = Buffer.isBuffer(content) ? content : Buffer.from(String(content), "utf8");
    const sha = gitBlobSha(buf);
    fake.blobs.set(sha, buf);
    return sha;
  }

  function putTree(entries) {
    const sorted = [...entries].sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
    const sha = fakeSha({ tree: sorted });
    fake.trees.set(sha, sorted);
    return sha;
  }

  /** The fake tree id of directory `dir` inside root tree `tree` (GET /git/trees answers it). */
  function dirTreeSha(tree, dir) {
    const sha = fakeSha({ tree, dir });
    fake.dirTrees.set(sha, { tree, dir });
    return sha;
  }

  function putCommit({ tree, parents, message }) {
    const sha = fakeSha({ tree, parents, message, n: fake.commits.size });
    fake.commits.set(sha, { sha, tree, parents, message, date: fake.now() });
    return sha;
  }

  /** Resolve a branch name or commit sha to a commit sha. */
  function resolveRef(ref) {
    if (fake.refs.has(`heads/${ref}`)) return fake.refs.get(`heads/${ref}`);
    if (fake.commits.has(ref)) return ref;
    return null;
  }

  fake.commitFiles = ({ branch, files, message = "commit", parents }) => {
    const parentList =
      parents ??
      (branch && fake.refs.has(`heads/${branch}`) ? [fake.refs.get(`heads/${branch}`)] : []);
    const baseEntries = parentList.length
      ? fake.trees.get(fake.commits.get(parentList[0]).tree)
      : [];
    const map = new Map(baseEntries.map((e) => [e.path, e]));
    for (const [path, content] of Object.entries(files)) {
      map.set(path, { path, mode: "100644", type: "blob", sha: putBlob(content) });
    }
    const sha = putCommit({ tree: putTree([...map.values()]), parents: parentList, message });
    if (branch) fake.refs.set(`heads/${branch}`, sha);
    return sha;
  };

  fake.readFile = (ref, path) => {
    const commitSha = resolveRef(ref);
    if (!commitSha) return null;
    const entry = fake.trees.get(fake.commits.get(commitSha).tree).find((e) => e.path === path);
    return entry ? fake.blobs.get(entry.sha).toString("utf8") : null;
  };

  function issueLike(n) {
    return fake.pulls.get(n) ?? fake.issues.get(n) ?? null;
  }

  function paginated(req, items, envelopeKey) {
    const perPage = Math.min(Number(req.query.per_page ?? 30) || 30, fake.maxPerPage);
    const page = Math.max(1, Number(req.query.page ?? 1) || 1);
    const slice = items.slice((page - 1) * perPage, page * perPage);
    const lastPage = Math.max(1, Math.ceil(items.length / perPage));
    const headers = {};
    const link = (p) => {
      const url = new URL(`${fake.url}${req.rawPath}`);
      for (const [k, v] of Object.entries(req.query)) url.searchParams.set(k, v);
      url.searchParams.set("page", String(p));
      url.searchParams.set("per_page", String(perPage));
      return url.href;
    };
    if (page < lastPage) {
      headers.link = `<${link(page + 1)}>; rel="next", <${link(lastPage)}>; rel="last"`;
    }
    const body = envelopeKey ? { total_count: items.length, [envelopeKey]: slice } : slice;
    return json(200, body, headers);
  }

  function addTimeline(n, event) {
    if (!fake.timeline.has(n)) fake.timeline.set(n, []);
    fake.timeline.get(n).push({ id: nextId++, created_at: fake.now(), actor: user(), ...event });
  }

  // ─────────────── routes: [method, RegExp on the repo-relative path, handler] ───────────────
  const routes = [
    ["GET", /^$/, () => json(200, fake.repoInfo)],
    // GET /user (outside the repository prefix): the login the bearer token acts as.
    ["GET", /^!\/user$/, () => json(200, user())],
    // POST /graphql: one answer with the branch tip and one pull request (getEliminationSnapshot).
    [
      "POST",
      /^!\/graphql$/,
      (req) => {
        const variables = req.body?.variables ?? {};
        const refName = String(variables.ref ?? "");
        const branch = refName.startsWith("refs/heads/") ? refName.slice("refs/heads/".length) : "";
        const key = `heads/${branch}`;
        const oid = branch ? (fake.refs.get(key) ?? fake.externalRefs?.get(key) ?? null) : null;
        const pull = fake.pulls.get(variables.number);
        const state = !pull
          ? null
          : pull.merged
            ? "MERGED"
            : pull.state === "closed"
              ? "CLOSED"
              : "OPEN";
        return json(200, {
          data: {
            repository: {
              ref: oid ? { target: { oid } } : null,
              pullRequest: pull
                ? { headRefOid: pull.head.sha, state, baseRefName: pull.base.ref }
                : null,
            },
          },
        });
      },
    ],

    [
      "GET",
      /^\/pulls$/,
      (req) => {
        const list = [...fake.pulls.values()]
          .filter(
            (p) => (req.query.state ?? "open") === "all" || p.state === (req.query.state ?? "open")
          )
          .filter((p) => !req.query.base || p.base.ref === req.query.base)
          .sort((a, b) => b.number - a.number);
        return paginated(req, list);
      },
    ],
    [
      "GET",
      /^\/pulls\/(\d+)$/,
      (_req, [n]) =>
        fake.pulls.has(+n)
          ? json(200, { changed_files: (fake.files.get(+n) ?? []).length, ...fake.pulls.get(+n) })
          : notFound(),
    ],
    [
      "GET",
      /^\/pulls\/(\d+)\/files$/,
      (req, [n]) =>
        fake.pulls.has(+n)
          ? paginated(req, (fake.files.get(+n) ?? []).slice(0, PULL_FILES_CAP))
          : notFound(),
    ],
    [
      "GET",
      /^\/compare\/([^/]+)\.\.\.([0-9a-f]{40})$/,
      (_req, [base, head]) => {
        const pulls = [...fake.pulls.values()].filter((p) => p.head?.sha === head);
        const pull = pulls.find((p) => p.state === "open") ?? pulls[0];
        if (!pull) return notFound();
        const files = (fake.files.get(pull.number) ?? []).slice(0, COMPARE_FILES_CAP);
        const sha = decodeURIComponent(base);
        return json(200, { base_commit: { sha }, merge_base_commit: { sha }, files });
      },
    ],
    [
      "PUT",
      /^\/pulls\/(\d+)\/merge$/,
      (req, [n]) => {
        const number = +n;
        fake.merges.push({ number, body: req.body });
        if (fake.mergeResponses.has(number)) {
          const { status, body } = fake.mergeResponses.get(number);
          return json(status, body);
        }
        const pull = fake.pulls.get(number);
        if (!pull) return notFound();
        if (pull.state !== "open" || pull.merged) {
          return json(405, { message: "Pull Request is not mergeable" });
        }
        if (req.body?.sha && req.body.sha !== pull.head.sha) {
          return json(409, {
            message: "Head branch was modified. Review and try the merge again.",
          });
        }
        const sha = fakeSha({ merge: number, method: req.body?.merge_method });
        Object.assign(pull, {
          state: "closed",
          merged: true,
          merged_at: fake.now(),
          merge_commit_sha: sha,
        });
        return json(200, { sha, merged: true, message: "Pull Request successfully merged" });
      },
    ],

    [
      "GET",
      /^\/issues$/,
      (req) => {
        const state = req.query.state ?? "open";
        const wanted = req.query.labels ? String(req.query.labels).split(",") : [];
        const list = [
          ...[...fake.issues.values()],
          ...[...fake.pulls.values()].map((p) => ({ ...p, pull_request: { url: "x" } })),
        ]
          .filter((i) => state === "all" || i.state === state)
          .filter((i) => wanted.every((w) => i.labels.some((l) => l.name === w)))
          // GitHub's `since`: updated at or after that instant.
          .filter(
            (i) => !req.query.since || Date.parse(i.updated_at) >= Date.parse(req.query.since)
          )
          .sort((a, b) => b.number - a.number);
        return paginated(req, list);
      },
    ],
    [
      "POST",
      /^\/issues$/,
      (req) => {
        if (!req.body?.title) return json(422, { message: "Validation Failed" });
        const issue = fake.addIssue({
          title: req.body.title,
          body: req.body.body ?? "",
          labels: req.body.labels ?? [],
          user: user(),
        });
        return json(201, issue);
      },
    ],
    [
      "GET",
      /^\/issues\/(\d+)$/,
      (_req, [n]) => (issueLike(+n) ? json(200, issueLike(+n)) : notFound()),
    ],
    [
      "PATCH",
      /^\/issues\/(\d+)$/,
      (req, [n]) => {
        const target = issueLike(+n);
        if (!target) return notFound();
        for (const key of ["title", "body", "state"]) {
          if (req.body?.[key] !== undefined) target[key] = req.body[key];
        }
        // GitHub stamps closed_at when an issue closes and clears it when it reopens.
        if (req.body?.state === "closed") target.closed_at = fake.now();
        if (req.body?.state === "open") target.closed_at = null;
        target.updated_at = fake.now();
        return json(200, target);
      },
    ],
    [
      "GET",
      /^\/issues\/(\d+)\/timeline$/,
      (req, [n]) => (issueLike(+n) ? paginated(req, fake.timeline.get(+n) ?? []) : notFound()),
    ],
    [
      "POST",
      /^\/labels$/,
      (req) => {
        const { name, color, description } = req.body;
        if (fake.repoLabels.has(name)) {
          return json(422, {
            errors: [{ resource: "Label", field: "name", code: "already_exists" }],
          });
        }
        const label = { name, color, description };
        fake.repoLabels.set(name, label);
        return json(201, label);
      },
    ],
    [
      "DELETE",
      /^\/labels\/(.+)$/,
      (_req, [rawName]) => {
        const name = decodeURIComponent(rawName);
        if (!fake.repoLabels.delete(name)) return notFound();
        for (const issue of [...fake.pulls.values(), ...fake.issues.values()]) {
          issue.labels = issue.labels.filter((label) => label.name !== name);
        }
        return { status: 204 };
      },
    ],
    [
      "POST",
      /^\/issues\/(\d+)\/labels$/,
      (req, [n]) => {
        const target = issueLike(+n);
        if (!target) return notFound();
        const labels = req.body?.labels ?? [];
        if (
          labels.some((name) => name.startsWith("omni-queue-class-") && !fake.repoLabels.has(name))
        ) {
          return json(422, { message: "Unknown class token label" });
        }
        for (const name of labels) {
          if (!target.labels.some((l) => l.name === name)) {
            target.labels.push({ name });
            addTimeline(+n, { event: "labeled", label: { name } });
          }
        }
        return json(200, target.labels);
      },
    ],
    [
      "DELETE",
      /^\/issues\/(\d+)\/labels\/(.+)$/,
      (_req, [n, rawName]) => {
        const target = issueLike(+n);
        if (!target) return notFound();
        const name = decodeURIComponent(rawName);
        const index = target.labels.findIndex((l) => l.name === name);
        if (index < 0) return json(404, { message: "Label does not exist" });
        target.labels.splice(index, 1);
        addTimeline(+n, { event: "unlabeled", label: { name } });
        return json(200, target.labels);
      },
    ],
    [
      "GET",
      /^\/issues\/(\d+)\/comments$/,
      (req, [n]) => (issueLike(+n) ? paginated(req, fake.comments.get(+n) ?? []) : notFound()),
    ],
    [
      "POST",
      /^\/issues\/(\d+)\/comments$/,
      (req, [n]) => {
        if (!issueLike(+n)) return notFound();
        const comment = {
          id: nextId++,
          body: req.body?.body ?? "",
          user: user(),
          created_at: fake.now(),
        };
        if (!fake.comments.has(+n)) fake.comments.set(+n, []);
        fake.comments.get(+n).push(comment);
        return json(201, comment);
      },
    ],
    [
      "DELETE",
      /^\/issues\/comments\/(\d+)$/,
      (_req, [id]) => {
        for (const list of fake.comments.values()) {
          const index = list.findIndex((c) => c.id === +id);
          if (index >= 0) {
            list.splice(index, 1);
            return json(204, null);
          }
        }
        return notFound();
      },
    ],

    [
      "GET",
      /^\/commits$/,
      (req) => {
        const start = resolveRef(req.query.sha ?? fake.repoInfo.default_branch);
        if (!start) return notFound();
        const path = req.query.path ?? null;
        const blobAt = (commit) =>
          fake.trees.get(commit.tree).find((e) => e.path === path)?.sha ?? null;
        const since = req.query.since ? Date.parse(req.query.since) : -Infinity;
        const until = req.query.until ? Date.parse(req.query.until) : Infinity;
        const list = [];
        for (let c = fake.commits.get(start); c; c = fake.commits.get(c.parents[0])) {
          const parent = c.parents.length ? fake.commits.get(c.parents[0]) : null;
          const touched = !path || blobAt(c) !== (parent ? blobAt(parent) : null);
          const at = Date.parse(c.date);
          if (!touched || at < since || at > until) continue;
          list.push({
            sha: c.sha,
            commit: { message: c.message, committer: { date: c.date }, author: { date: c.date } },
            parents: c.parents.map((sha) => ({ sha })),
          });
        }
        return paginated(req, list);
      },
    ],
    [
      "GET",
      /^\/commits\/([0-9a-f]{40})\/check-runs$/,
      (req, [sha]) => paginated(req, fake.checkRuns.get(sha) ?? [], "check_runs"),
    ],
    [
      "GET",
      /^\/commits\/([0-9a-f]{40})\/check-suites$/,
      (req, [sha]) => paginated(req, fake.checkSuites.get(sha) ?? [], "check_suites"),
    ],
    [
      "GET",
      /^\/check-runs\/(\d+)\/annotations$/,
      (req, [id]) => paginated(req, fake.annotations.get(+id) ?? []),
    ],
    [
      "GET",
      /^\/commits\/([0-9a-f]{40})\/statuses$/,
      (req, [sha]) => paginated(req, fake.statuses.get(sha) ?? []),
    ],
    [
      "POST",
      /^\/statuses\/([0-9a-f]{40})$/,
      (req, [sha]) => {
        const status = {
          id: nextId++,
          state: req.body?.state,
          context: req.body?.context ?? "default",
          description: req.body?.description ?? null,
          target_url: req.body?.target_url ?? null,
          creator: user(),
          created_at: fake.now(),
          updated_at: fake.now(),
        };
        if (!fake.statuses.has(sha)) fake.statuses.set(sha, []);
        fake.statuses.get(sha).unshift(status);
        return json(201, status);
      },
    ],

    [
      "GET",
      /^\/contents\/(.+)$/,
      (req, [rawPath]) => {
        const path = decodeURIComponent(rawPath);
        const ref = req.query.ref ?? fake.repoInfo.default_branch;
        const commitSha = resolveRef(ref);
        if (!commitSha) return json(404, { message: `No commit found for the ref ${ref}` });
        const rootTree = fake.commits.get(commitSha).tree;
        const entries = fake.trees.get(rootTree);
        const entry = entries.find((e) => e.path === path);
        if (!entry) {
          const dir = `${path.replace(/\/+$/, "")}/`;
          const children = new Map();
          for (const e of entries) {
            if (!e.path.startsWith(dir)) continue;
            const [name, ...rest] = e.path.slice(dir.length).split("/");
            const type = rest.length ? "dir" : "file";
            children.set(name, {
              type,
              name,
              path: `${dir}${name}`,
              sha: rest.length ? dirTreeSha(rootTree, `${dir}${name}`) : e.sha,
            });
          }
          if (!children.size) return notFound();
          return json(
            200,
            [...children.values()].sort((a, b) => a.name.localeCompare(b.name))
          );
        }
        const content = wrap60(fake.blobs.get(entry.sha).toString("base64"));
        return json(200, { type: "file", encoding: "base64", path, sha: entry.sha, content });
      },
    ],
    [
      "PUT",
      /^\/contents\/(.+)$/,
      (req, [rawPath]) => {
        const path = decodeURIComponent(rawPath);
        const branch = req.body?.branch ?? fake.repoInfo.default_branch;
        const head = fake.refs.get(`heads/${branch}`);
        if (!head) return json(404, { message: `Branch ${branch} not found` });
        const current = fake.trees.get(fake.commits.get(head).tree).find((e) => e.path === path);
        if (current && !req.body?.sha) {
          return json(422, { message: 'Invalid request.\n\n"sha" wasn\'t supplied.' });
        }
        if (current && req.body.sha !== current.sha) {
          return json(409, { message: `${path} does not match ${req.body.sha}` });
        }
        const content = Buffer.from(String(req.body?.content ?? ""), "base64");
        const commitSha = fake.commitFiles({
          branch,
          files: { [path]: content },
          message: req.body?.message ?? "update",
        });
        const blobSha = gitBlobSha(content);
        return json(current ? 200 : 201, {
          content: { path, sha: blobSha },
          commit: { sha: commitSha },
        });
      },
    ],

    [
      "POST",
      /^\/git\/blobs$/,
      (req) => {
        const enc = req.body?.encoding ?? "utf-8";
        const buf = Buffer.from(
          String(req.body?.content ?? ""),
          enc === "base64" ? "base64" : "utf8"
        );
        return json(201, { sha: putBlob(buf) });
      },
    ],
    [
      "GET",
      /^\/git\/trees\/([0-9a-f]{40})$/,
      (req, [sha]) => {
        const sub = fake.dirTrees.get(sha);
        const rootTree =
          sub?.tree ?? (fake.commits.get(sha)?.tree || (fake.trees.has(sha) ? sha : null));
        if (!rootTree) return notFound();
        const prefix = sub ? `${sub.dir}/` : "";
        const below = fake.trees
          .get(rootTree)
          .filter((e) => e.path.startsWith(prefix))
          .map((e) => ({ ...e, path: e.path.slice(prefix.length) }));
        const tree = req.query.recursive ? below : below.filter((e) => !e.path.includes("/"));
        return json(200, { sha, tree, truncated: false });
      },
    ],
    [
      "GET",
      /^\/actions\/jobs\/(\d+)\/logs$/,
      (_req, [id]) =>
        fake.jobLogs.has(Number(id))
          ? json(302, null, { location: `${fake.url}/_blob/job-logs/${id}?sig=download-secret` })
          : notFound(),
    ],
    [
      "GET",
      /^!\/_blob\/job-logs\/(\d+)$/,
      (_req, [id]) =>
        fake.jobLogs.has(Number(id)) ? rawText(200, fake.jobLogs.get(Number(id))) : notFound(),
    ],
    [
      "GET",
      /^\/git\/blobs\/([0-9a-f]{40})$/,
      (_req, [sha]) =>
        fake.blobs.has(sha)
          ? json(200, {
              sha,
              encoding: "base64",
              content: wrap60(fake.blobs.get(sha).toString("base64")),
            })
          : notFound(),
    ],
    [
      "POST",
      /^\/git\/trees$/,
      (req) => {
        const base = req.body?.base_tree ? (fake.trees.get(req.body.base_tree) ?? []) : [];
        const map = new Map(base.map((e) => [e.path, e]));
        for (const e of req.body?.tree ?? []) {
          if (!fake.blobs.has(e.sha)) return json(422, { message: `Invalid tree info: ${e.sha}` });
          map.set(e.path, { path: e.path, mode: e.mode, type: e.type, sha: e.sha });
        }
        return json(201, { sha: putTree([...map.values()]) });
      },
    ],
    [
      "POST",
      /^\/git\/commits$/,
      (req) => {
        if (!fake.trees.has(req.body?.tree))
          return json(422, { message: "Tree SHA does not exist" });
        const sha = putCommit({
          tree: req.body.tree,
          parents: req.body.parents ?? [],
          message: req.body.message ?? "",
        });
        return json(201, {
          sha,
          tree: { sha: req.body.tree },
          parents: (req.body.parents ?? []).map((p) => ({ sha: p })),
        });
      },
    ],
    [
      "GET",
      /^\/git\/commits\/([0-9a-f]{40})$/,
      (_req, [sha]) => {
        const c = fake.commits.get(sha);
        if (!c) return notFound();
        return json(200, {
          sha,
          message: c.message,
          tree: { sha: c.tree },
          parents: c.parents.map((p) => ({ sha: p })),
        });
      },
    ],
    [
      "POST",
      /^\/git\/refs$/,
      (req) => {
        const ref = String(req.body?.ref ?? "");
        if (!ref.startsWith("refs/")) return json(422, { message: "Reference name is invalid" });
        const key = ref.replace(/^refs\//, "");
        if (fake.refs.has(key) || fake.externalRefs?.get(key)) {
          return json(422, { message: "Reference already exists" });
        }
        if (!fake.commits.has(req.body?.sha))
          return json(422, { message: "Object does not exist" });
        fake.refs.set(key, req.body.sha);
        return json(201, { ref, object: { sha: req.body.sha, type: "commit" } });
      },
    ],
    [
      "GET",
      /^\/git\/ref\/(heads\/.+)$/,
      (_req, [raw]) => {
        const key = decodeURIComponent(raw);
        const sha = fake.refs.get(key) ?? fake.externalRefs?.get(key) ?? null;
        return sha
          ? json(200, { ref: `refs/${key}`, object: { sha, type: "commit" } })
          : notFound();
      },
    ],
    [
      "GET",
      /^\/git\/matching-refs\/(heads\/.*)$/,
      (req, [raw]) => {
        const prefix = decodeURIComponent(raw);
        const all = new Map(fake.externalRefs?.list(prefix) ?? []);
        for (const [key, value] of fake.refs) all.set(key, value);
        const list = [...all.entries()]
          .filter(([key]) => key.startsWith(prefix))
          .sort(([a], [b]) => (a < b ? -1 : 1))
          .map(([key, sha]) => ({ ref: `refs/${key}`, object: { sha, type: "commit" } }));
        return paginated(req, list);
      },
    ],
    [
      "DELETE",
      /^\/git\/refs\/(heads\/.+)$/,
      (_req, [raw]) => {
        const key = decodeURIComponent(raw);
        if (fake.refs.has(key)) {
          fake.refs.delete(key);
          return json(204, null);
        }
        if (fake.externalRefs?.delete(key)) return json(204, null);
        return json(422, { message: "Reference does not exist" });
      },
    ],

    [
      "GET",
      /^\/actions\/runs$/,
      (req) => {
        const list = fake.workflowRuns
          .filter((r) => !req.query.branch || r.head_branch === req.query.branch)
          .filter((r) => !req.query.head_sha || r.head_sha === req.query.head_sha)
          .filter((r) => !req.query.event || r.event === req.query.event);
        return paginated(req, list, "workflow_runs");
      },
    ],
    [
      "GET",
      /^\/actions\/runs\/(\d+)$/,
      (_req, [id]) => {
        const run = fake.workflowRuns.find((r) => r.id === Number(id));
        return run ? json(200, run) : notFound();
      },
    ],
    [
      "GET",
      /^\/actions\/workflows\/([^/]+)\/runs$/,
      (req, [file]) => {
        const path = `.github/workflows/${decodeURIComponent(file)}`;
        const list = fake.workflowRuns
          .filter((r) => r.path === path)
          .filter((r) => !req.query.branch || r.head_branch === req.query.branch)
          .filter((r) => !req.query.event || r.event === req.query.event);
        return paginated(req, list, "workflow_runs");
      },
    ],
    [
      "GET",
      /^\/actions\/runs\/(\d+)\/jobs$/,
      (req, [id]) => {
        const run = fake.workflowRuns.find((r) => r.id === Number(id));
        if (!run) return notFound();
        fake.jobListings.push({ runId: run.id, filter: req.query.filter ?? null });
        // Every check run of the run's suite is listed (every attempt), in the shape GitHub
        // gives it: a job of the run (its id is its check run's id), or one created through
        // POST /check-runs (addCheckRun `job: false`), listed by GitHub all the same.
        const jobs = [];
        for (const runs of fake.checkRuns.values()) {
          for (const cr of runs) {
            if (cr.check_suite?.id !== run.check_suite_id || cr.not_listed_in_jobs) continue;
            const forged = Boolean(cr.not_a_job);
            const ran = !forged && cr.status !== "queued" && cr.conclusion !== "skipped";
            const runnerId = ran ? 1_000_000_000 + cr.id : null;
            jobs.push({
              id: cr.id,
              run_id: run.id,
              workflow_name: run.name,
              head_branch: run.head_branch,
              run_attempt: run.run_attempt ?? 1,
              head_sha: run.head_sha,
              html_url: forged
                ? `https://github.com/${owner}/${repo}/runs/${cr.id}`
                : `https://github.com/${owner}/${repo}/actions/runs/${run.id}/job/${cr.id}`,
              status: cr.status,
              conclusion: cr.conclusion,
              started_at: cr.started_at,
              completed_at: cr.completed_at,
              name: cr.name,
              steps: ran
                ? [{ name: "Set up job", status: "completed", conclusion: "success" }]
                : [],
              check_run_url: `https://api.github.com/repos/${owner}/${repo}/check-runs/${cr.id}`,
              labels: forged ? [] : ["ubuntu-latest"],
              runner_id: runnerId,
              runner_name: ran ? `GitHub Actions ${runnerId}` : null,
              runner_group_id: ran ? 0 : null,
              runner_group_name: ran ? "GitHub Actions" : null,
            });
          }
        }
        return paginated(req, jobs, "jobs");
      },
    ],
    [
      "POST",
      /^\/actions\/runs\/(\d+)\/rerun-failed-jobs$/,
      (_req, [id]) => {
        const run = fake.workflowRuns.find((r) => r.id === Number(id));
        if (!run) return notFound();
        if (run.status !== "completed") {
          return json(403, { message: "This workflow is already running" });
        }
        fake.reruns.push(run.id);
        Object.assign(run, {
          run_attempt: (run.run_attempt ?? 1) + 1,
          status: "queued",
          conclusion: null,
        });
        return json(201, {});
      },
    ],
    [
      "POST",
      /^\/actions\/workflows\/([^/]+)\/dispatches$/,
      (req, [file]) => {
        if (!req.body?.ref) return json(422, { message: "ref is required" });
        fake.dispatches.push({
          workflow: decodeURIComponent(file),
          ref: req.body.ref,
          inputs: req.body.inputs ?? {},
        });
        return json(204, null);
      },
    ],

    [
      "GET",
      /^\/rules\/branches\/(.+)$/,
      (req, [raw]) => paginated(req, branchRulesOf(decodeURIComponent(raw))),
    ],
    ["GET", /^\/rulesets$/, (req) => paginated(req, [...fake.rulesets.values()])],
    [
      "GET",
      /^\/rulesets\/(\d+)$/,
      (_req, [id]) => (fake.rulesets.has(+id) ? json(200, fake.rulesets.get(+id)) : notFound()),
    ],
    [
      "POST",
      /^\/rulesets$/,
      (req) => {
        const ruleset = { ...req.body, id: nextId++ };
        fake.rulesets.set(ruleset.id, ruleset);
        return json(201, ruleset);
      },
    ],
    [
      "PUT",
      /^\/rulesets\/(\d+)$/,
      (req, [id]) => {
        if (!fake.rulesets.has(+id)) return notFound();
        const ruleset = { ...fake.rulesets.get(+id), ...req.body, id: +id };
        fake.rulesets.set(+id, ruleset);
        return json(200, ruleset);
      },
    ],
  ];

  function route(req) {
    const index = fake.injections.findIndex(
      (inj) =>
        (!inj.method || inj.method === req.method) &&
        (inj.path instanceof RegExp ? inj.path.test(req.path) : inj.path === req.path)
    );
    if (index >= 0) {
      const inj = fake.injections[index];
      inj.times -= 1;
      if (inj.times <= 0) fake.injections.splice(index, 1);
      if (inj.apply) routeNormally(req);
      return { ...json(inj.status, inj.body, inj.headers), delayMs: inj.delayMs };
    }
    return routeNormally(req);
  }

  function routeNormally(req) {
    for (const [method, re, handler] of routes) {
      if (method !== req.method) continue;
      const m = re.exec(req.path);
      if (m) return handler(req, m.slice(1));
    }
    return notFound();
  }

  const prefix = `/repos/${owner}/${repo}`;
  const server = createServer((incoming, res) => {
    const chunks = [];
    incoming.on("data", (c) => chunks.push(c));
    incoming.on("end", () => {
      const url = new URL(incoming.url, "http://127.0.0.1");
      const text = Buffer.concat(chunks).toString("utf8");
      let body = null;
      try {
        body = text ? JSON.parse(text) : null;
      } catch {
        body = text;
      }
      const query = Object.fromEntries(url.searchParams.entries());
      const rawPath = url.pathname;
      const path = rawPath.startsWith(prefix) ? rawPath.slice(prefix.length) : `!${rawPath}`;
      const req = {
        method: incoming.method,
        path,
        rawPath,
        query,
        body,
        headers: incoming.headers,
      };
      fake.requests.push({ method: req.method, path, query, body, headers: incoming.headers });
      let result;
      const bearer = String(incoming.headers.authorization ?? "").replace(/^Bearer /, "");
      const actingAs = fake.tokenActors.get(bearer) ?? null;
      // The download URL GitHub redirects a job log to is a storage URL: no token is checked there.
      const download = path.startsWith("!/_blob/");
      if (fake.token && bearer !== fake.token && !actingAs && !download) {
        result = json(401, { message: "Bad credentials" });
      } else {
        const actor = fake.actor;
        if (actingAs) fake.actor = actingAs;
        try {
          result = route(req);
        } catch (error) {
          result = json(500, { message: `fake-github: ${error.message}` });
        } finally {
          fake.actor = actor;
        }
      }
      const headers = { "content-type": "application/json; charset=utf-8", ...result.headers };
      const send = () => {
        if (res.destroyed) return;
        res.writeHead(result.status, headers);
        if (result.raw) {
          res.end(result.body);
        } else {
          res.end(result.body === null || result.status === 204 ? "" : JSON.stringify(result.body));
        }
      };
      if (result.delayMs > 0) {
        const timer = setTimeout(send, result.delayMs);
        res.on("close", () => clearTimeout(timer));
      } else {
        send();
      }
    });
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  fake.url = `http://127.0.0.1:${server.address().port}`;
  fake.close = () =>
    new Promise((resolve) => {
      server.closeAllConnections?.();
      server.close(() => resolve());
    });
  return fake;
}

/** Deterministic 40-hex SHA for fixtures: sha("a") → sha1 of "a". */
export function sha(seed) {
  return createHash("sha1").update(String(seed)).digest("hex");
}

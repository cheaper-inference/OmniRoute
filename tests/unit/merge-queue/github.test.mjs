// omni-queue REST client (scripts/merge-queue/github.mjs) against the in-process fake GitHub.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { commentMarker } from "../../../scripts/merge-queue/contracts.mjs";
import {
  createGitHubClient,
  encodePath,
  GitHubError,
  isRateLimited,
  normalizeCheckRun,
  normalizePull,
  normalizeStatus,
  normalizeTimelineEvent,
  normalizeWorkflowJob,
  parseLinkHeader,
  retryDelayMs,
  trimTrailingSlashes,
} from "../../../scripts/merge-queue/github.mjs";
import { sha, startFakeGitHub } from "./helpers/fake-github.mjs";

/** GET …/actions/runs/{id}/jobs payloads captured on real GitHub (see the fixture's _source). */
const JOB_PAYLOADS = JSON.parse(
  readFileSync(new URL("./fixtures/workflow-jobs-api-check-run.json", import.meta.url), "utf8")
);

const TOKEN = "ghs_SuperSecretInstallationToken0123456789";

async function setup(t, fakeOptions = {}, clientOptions = {}) {
  const fake = await startFakeGitHub({ token: TOKEN, ...fakeOptions });
  t.after(() => fake.close());
  const sleeps = [];
  const logs = [];
  const gh = createGitHubClient({
    token: TOKEN,
    repository: fake.repository,
    apiUrl: fake.url,
    sleep: async (ms) => {
      sleeps.push(ms);
    },
    log: (msg) => logs.push(msg),
    ...clientOptions,
  });
  return { fake, gh, sleeps, logs };
}

// ───────────────────────────── pure helpers ─────────────────────────────

test("parseLinkHeader extracts every rel", () => {
  const header =
    '<https://api.github.com/x?page=2>; rel="next", <https://api.github.com/x?page=9>; rel="last"';
  assert.deepEqual(parseLinkHeader(header), {
    next: "https://api.github.com/x?page=2",
    last: "https://api.github.com/x?page=9",
  });
  assert.deepEqual(parseLinkHeader(null), {});
  assert.deepEqual(parseLinkHeader("garbage"), {});
});

test("retryDelayMs honors Retry-After, then x-ratelimit-reset, then exponential backoff", () => {
  const opts = { baseDelayMs: 1000, maxDelayMs: 60_000, nowMs: 1_000_000 };
  assert.equal(retryDelayMs(0, new Headers({ "retry-after": "7" }), opts), 7000);
  const reset = new Headers({ "x-ratelimit-remaining": "0", "x-ratelimit-reset": "1010" });
  assert.equal(retryDelayMs(0, reset, opts), 11_000); // (1010 s − 1000 s) + 1 s margin
  assert.equal(retryDelayMs(0, null, opts), 1000);
  assert.equal(retryDelayMs(3, null, opts), 8000);
  assert.equal(retryDelayMs(10, null, opts), 60_000, "clamped to maxDelayMs");
  // A server-requested wait is never shortened (the caller refuses it when over the cap).
  assert.equal(retryDelayMs(0, new Headers({ "retry-after": "999999" }), opts), 999_999_000);
  const far = new Headers({ "x-ratelimit-remaining": "0", "x-ratelimit-reset": "3400" });
  assert.equal(retryDelayMs(0, far, opts), 2_401_000, "reset 40 min away is not clamped");
  const past = new Headers({ "x-ratelimit-remaining": "0", "x-ratelimit-reset": "1" });
  assert.equal(retryDelayMs(0, past, opts), 0, "never negative");
});

test("isRateLimited separates rate limits from permission errors", () => {
  assert.equal(isRateLimited(429, new Headers(), null), true);
  assert.equal(isRateLimited(403, new Headers({ "retry-after": "3" }), null), true);
  assert.equal(isRateLimited(403, new Headers({ "x-ratelimit-remaining": "0" }), null), true);
  assert.equal(
    isRateLimited(403, new Headers(), { message: "You have exceeded a secondary rate limit" }),
    true
  );
  assert.equal(isRateLimited(403, new Headers(), { message: "Resource not accessible" }), false);
  assert.equal(isRateLimited(404, new Headers({ "retry-after": "3" }), null), false);
});

test("encodePath keeps separators and escapes segments", () => {
  assert.equal(encodePath("state/release-v3.8.54.json"), "state/release-v3.8.54.json");
  assert.equal(encodePath("a b/c#d"), "a%20b/c%23d");
});

test("normalizePull flattens the API payload", () => {
  const pull = normalizePull({
    number: 7,
    state: "open",
    draft: false,
    merged: false,
    mergeable: null,
    mergeable_state: "unknown",
    title: "feat: x",
    body: null,
    user: { login: "alice" },
    labels: [{ name: "omni-queue" }, { name: "hold" }],
    base: { ref: "release/v3.8.54" },
    head: { sha: sha("h"), ref: "feat-x", repo: { full_name: "alice/fork" } },
    created_at: "2026-11-01T00:00:00Z",
    updated_at: "2026-11-02T00:00:00Z",
  });
  assert.deepEqual(pull, {
    number: 7,
    draft: false,
    baseRef: "release/v3.8.54",
    headSha: sha("h"),
    headRef: "feat-x",
    headRepoFullName: "alice/fork",
    title: "feat: x",
    author: "alice",
    labels: ["omni-queue", "hold"],
    createdAt: "2026-11-01T00:00:00Z",
    updatedAt: "2026-11-02T00:00:00Z",
    state: "open",
    merged: false,
    mergeable: null,
    mergeableState: "unknown",
    body: "",
    changedFiles: null,
  });
  assert.equal(normalizePull({ number: 1, changed_files: 3001 }).changedFiles, 3001);
  assert.equal(normalizePull({ number: 1, head: null, repo: null }).headRepoFullName, null);
  assert.equal(normalizePull({ number: 1, merged_at: "2026-11-01T00:00:00Z" }).merged, true);
});

test("normalizeTimelineEvent trusts server time, never commit dates", () => {
  assert.deepEqual(
    normalizeTimelineEvent({
      event: "labeled",
      actor: { login: "diegosouzapw" },
      created_at: "2026-11-13T10:00:00Z",
      label: { name: "omni-queue", color: "fff" },
    }),
    {
      event: "labeled",
      actor: "diegosouzapw",
      createdAt: "2026-11-13T10:00:00Z",
      label: "omni-queue",
    }
  );
  const committed = normalizeTimelineEvent({
    event: "committed",
    sha: sha("c"),
    author: { date: "2030-01-01T00:00:00Z" },
    committer: { date: "2030-01-01T00:00:00Z" },
  });
  assert.deepEqual(committed, { event: "committed", actor: null, createdAt: null, sha: sha("c") });
  assert.deepEqual(
    normalizeTimelineEvent({
      event: "head_ref_force_pushed",
      actor: { login: "bob" },
      created_at: "2026-11-13T11:00:00Z",
      commit_id: sha("f"),
    }),
    {
      event: "head_ref_force_pushed",
      actor: "bob",
      createdAt: "2026-11-13T11:00:00Z",
      sha: sha("f"),
    }
  );
});

test("normalizeCheckRun and normalizeStatus produce the pure-module shapes", () => {
  assert.deepEqual(
    normalizeCheckRun({
      id: 5,
      name: "Gate / CI",
      status: "completed",
      conclusion: "failure",
      started_at: "a",
      completed_at: "b",
      html_url: "https://x",
      app: { slug: "github-actions" },
      output: { title: "t", summary: null },
    }),
    {
      id: 5,
      name: "Gate / CI",
      status: "completed",
      conclusion: "failure",
      startedAt: "a",
      completedAt: "b",
      htmlUrl: "https://x",
      appSlug: "github-actions",
      headBranch: null,
      checkSuiteId: null,
      output: { title: "t", summary: null, text: null },
    }
  );
  assert.deepEqual(
    normalizeStatus({
      context: "omni-queue/approval",
      state: "success",
      creator: { login: "omni-queue[bot]" },
      description: null,
      created_at: "2026-11-13T10:00:00Z",
    }),
    {
      context: "omni-queue/approval",
      state: "success",
      creator: "omni-queue[bot]",
      description: "",
      createdAt: "2026-11-13T10:00:00Z",
      targetUrl: null,
    }
  );
});

test("createGitHubClient rejects a missing token and a malformed repository", () => {
  assert.throws(() => createGitHubClient({ repository: "a/b" }), /token required/);
  assert.throws(() => createGitHubClient({ token: "x", repository: "a/b/c" }), /invalid repo/);
});

// ───────────────────────────── transport ─────────────────────────────

test("sends the auth, accept, API-version and user-agent headers", async (t) => {
  const { fake, gh } = await setup(t);
  fake.addPull({ number: 1 });
  await gh.getPull(1);
  const headers = fake.requests.at(-1).headers;
  assert.equal(headers.authorization, `Bearer ${TOKEN}`);
  assert.equal(headers.accept, "application/vnd.github+json");
  assert.equal(headers["x-github-api-version"], "2022-11-28");
  assert.equal(headers["user-agent"], "omni-queue");
});

test("paginate follows Link rel=next across pages", async (t) => {
  const { fake, gh } = await setup(t, { maxPerPage: 2 });
  for (let n = 1; n <= 5; n++) fake.addPull({ number: n, base: { ref: "release/v3.8.54" } });
  fake.addPull({ number: 6, base: { ref: "main" } });
  const pulls = await gh.listOpenPulls({ base: "release/v3.8.54" });
  assert.deepEqual(
    pulls.map((p) => p.number),
    [5, 4, 3, 2, 1]
  );
  const pages = fake.requests.filter((r) => r.path === "/pulls");
  assert.equal(pages.length, 3);
  assert.deepEqual(
    pages.map((r) => r.query.page ?? "1"),
    ["1", "2", "3"]
  );
  assert.ok(pages.every((r) => r.query.base === "release/v3.8.54" && r.query.state === "open"));
});

test("paginate unwraps {total_count, check_runs} envelopes over several pages", async (t) => {
  const { fake, gh } = await setup(t, { maxPerPage: 2 });
  const head = sha("candidate");
  fake.checkRuns.set(
    head,
    [1, 2, 3].map((id) => ({ id, name: `job ${id}`, status: "completed", conclusion: "success" }))
  );
  const runs = await gh.listCheckRuns(head);
  assert.deepEqual(
    runs.map((r) => r.name),
    ["job 1", "job 2", "job 3"]
  );
  assert.equal(fake.requests.filter((r) => r.path.endsWith("/check-runs")).length, 2);
  assert.equal(fake.requests[0].query.filter, "all");
});

test("listCheckRuns maps each run to the head_branch of its check suite (paginated)", async (t) => {
  const { fake, gh } = await setup(t, { maxPerPage: 1 });
  const head = sha("candidate-on-two-refs");
  const ref = "omni-queue/release-v3.8.54/b7-0123456789ab";
  const ours = fake.addCheckRun(head, {
    name: "Gate / CI",
    headBranch: ref,
    startedAt: "2026-11-13T10:00:00Z",
    completedAt: "2026-11-13T10:30:00Z",
  });
  // Same suite, second job: both runs resolve through the one suite.
  fake.addCheckRun(head, { name: "Gate / Quality", suiteId: ours.check_suite.id });
  // The base's own push of the same SHA (another suite, another branch).
  fake.addCheckRun(head, {
    name: "Gate / CI",
    conclusion: "failure",
    headBranch: "release/v3.8.54",
  });
  // A suite GitHub reports without a branch, and a run whose suite is not listed at all.
  fake.addCheckRun(head, { name: "external", appSlug: "some-app", headBranch: null });
  fake.checkRuns.get(head).push({ id: 9001, name: "orphan", status: "queued", conclusion: null });

  const runs = await gh.listCheckRuns(head);
  assert.deepEqual(
    runs.map((r) => [r.name, r.headBranch, r.appSlug]),
    [
      ["Gate / CI", ref, "github-actions"],
      ["Gate / Quality", ref, "github-actions"],
      ["Gate / CI", "release/v3.8.54", "github-actions"],
      ["external", null, "some-app"],
      ["orphan", null, null],
    ]
  );
  assert.equal(runs[0].startedAt, "2026-11-13T10:00:00Z");
  assert.equal(runs[0].completedAt, "2026-11-13T10:30:00Z");
  assert.equal(runs[4].startedAt, null);
  assert.equal(runs[4].completedAt, null);
  // The suite id links a check run to the workflow run that produced it (listWorkflowRuns).
  assert.equal(runs[0].checkSuiteId, ours.check_suite.id);
  assert.equal(runs[1].checkSuiteId, ours.check_suite.id);
  assert.notEqual(runs[2].checkSuiteId, ours.check_suite.id);
  assert.equal(runs[4].checkSuiteId, null, "a run without a suite has no id");
  // Every page of the suites was read (3 suites at 1 per page).
  assert.equal(fake.requests.filter((r) => r.path.endsWith("/check-suites")).length, 3);
});

test("listCheckRuns skips the check-suites call when the SHA has no run", async (t) => {
  const { fake, gh } = await setup(t);
  assert.deepEqual(await gh.listCheckRuns(sha("no-runs")), []);
  assert.equal(fake.requests.filter((r) => r.path.endsWith("/check-suites")).length, 0);
});

test("retries a 502 with backoff and then succeeds", async (t) => {
  const { fake, gh, sleeps, logs } = await setup(t);
  fake.addPull({ number: 3, title: "ok" });
  fake.inject({ method: "GET", path: "/pulls/3", status: 502, body: { message: "bad" }, times: 2 });
  const pull = await gh.getPull(3);
  assert.equal(pull.title, "ok");
  assert.deepEqual(sleeps, [1000, 2000]);
  assert.equal(logs.filter((l) => l.includes("502")).length, 2);
});

test("getPull marks whether the response listed readable labels", async (t) => {
  const { fake, gh } = await setup(t);
  for (const [labels, listed, normalized] of [
    [[{ name: "omni-queue" }], true, ["omni-queue"]],
    [[], true, []],
    [undefined, false, []],
    [null, false, []],
    [[null, {}, { name: 7 }, "legacy"], false, [7, "legacy"]],
  ]) {
    fake.inject({ method: "GET", path: "/pulls/3", status: 200, body: { number: 3, labels } });
    const pull = await gh.getPull(3);
    assert.deepEqual(pull.labels, normalized);
    assert.equal(pull.labelsListed, listed);
  }
  fake.inject({ method: "GET", path: "/pulls/3", status: 200, body: { number: 3, labels: {} } });
  await assert.rejects(
    gh.getPull(3),
    (error) => error instanceof TypeError && !Object.hasOwn(error, "labelsListed")
  );
});

test("gives up after maxRetries and throws GitHubError with the status", async (t) => {
  const { fake, gh, sleeps } = await setup(t, {}, { maxRetries: 2 });
  fake.addPull({ number: 3 });
  fake.inject({ path: "/pulls/3", status: 503, body: { message: "down" }, times: 10 });
  await assert.rejects(gh.getPull(3), (error) => {
    assert.ok(error instanceof GitHubError);
    assert.equal(error.status, 503);
    assert.equal(error.method, "GET");
    assert.match(error.message, /down/);
    return true;
  });
  assert.equal(sleeps.length, 2);
});

test("retries a secondary rate-limit 403 honoring Retry-After", async (t) => {
  const { fake, gh, sleeps } = await setup(t);
  fake.addPull({ number: 4 });
  fake.inject({
    path: "/pulls/4",
    status: 403,
    body: { message: "You have exceeded a secondary rate limit" },
    headers: { "retry-after": "7" },
  });
  assert.equal((await gh.getPull(4)).number, 4);
  assert.deepEqual(sleeps, [7000]);
});

test("retries a primary rate-limit 403 until x-ratelimit-reset", async (t) => {
  const { fake, gh, sleeps } = await setup(t, {}, { nowMs: () => 1_000_000 });
  fake.addPull({ number: 4 });
  fake.inject({
    path: "/pulls/4",
    status: 403,
    body: { message: "API rate limit exceeded" },
    headers: { "x-ratelimit-remaining": "0", "x-ratelimit-reset": "1030" },
  });
  await gh.getPull(4);
  assert.deepEqual(sleeps, [31_000]);
});

test("a server-requested wait over maxDelayMs fails at once instead of retrying early", async (t) => {
  const { fake, gh, sleeps } = await setup(t, {}, { nowMs: () => 1_000_000 });
  fake.addPull({ number: 4 });
  fake.inject({
    path: "/pulls/4",
    status: 403,
    body: { message: "You have exceeded a secondary rate limit" },
    headers: { "retry-after": "900" },
    times: 10,
  });
  await assert.rejects(gh.getPull(4), (error) => {
    assert.ok(error instanceof GitHubError);
    assert.equal(error.status, 403);
    assert.match(error.message, /retry after 900 s/);
    return true;
  });
  assert.deepEqual(sleeps, [], "never sleeps less than the server asked");
  assert.equal(fake.requests.filter((r) => r.path === "/pulls/4").length, 1);

  // Primary limit resetting 40 min from now: same, no early retry.
  fake.injections.length = 0;
  fake.inject({
    path: "/pulls/4",
    status: 403,
    body: { message: "API rate limit exceeded" },
    headers: { "x-ratelimit-remaining": "0", "x-ratelimit-reset": "3400" },
    times: 10,
  });
  await assert.rejects(gh.getPull(4), (e) => e instanceof GitHubError && e.status === 403);
  assert.deepEqual(sleeps, []);
});

test("does not retry a plain 403 or a 404", async (t) => {
  const { fake, gh, sleeps } = await setup(t);
  fake.inject({ path: "/pulls/9", status: 403, body: { message: "Resource not accessible" } });
  await assert.rejects(gh.getPull(9), (e) => e instanceof GitHubError && e.status === 403);
  await assert.rejects(gh.getPull(10), (e) => e instanceof GitHubError && e.status === 404);
  assert.deepEqual(sleeps, []);
});

test("the error of an answer the client classified as a rate limit is marked rateLimited; others are not", async (t) => {
  const { fake, gh } = await setup(t, {}, { nowMs: () => 1_000_000, maxRetries: 1 });
  fake.addPull({ number: 4 });
  const rejected = async () => {
    try {
      await gh.getPull(4);
    } catch (error) {
      assert.ok(error instanceof GitHubError);
      return error;
    }
    throw new Error("expected a rejection");
  };
  // A secondary limit whose text never says "rate limit": the Retry-After header classifies it.
  fake.inject({
    path: "/pulls/4",
    status: 403,
    body: { message: "You have triggered an abuse detection mechanism." },
    headers: { "retry-after": "900" },
    times: 5,
  });
  let error = await rejected();
  assert.equal(error.rateLimited, true, "a wait over the cap");
  // The primary limit, retried until the attempts run out.
  fake.injections.length = 0;
  fake.inject({
    path: "/pulls/4",
    status: 403,
    body: { message: "quota" },
    headers: { "x-ratelimit-remaining": "0", "x-ratelimit-reset": "1001" },
    times: 5,
  });
  error = await rejected();
  assert.equal(error.rateLimited, true, "retries exhausted");
  // A plain 403, a 404 and a 502 are not rate limits.
  for (const [status, message] of [
    [403, "Resource not accessible by integration"],
    [404, "Not Found"],
    [502, "Bad Gateway"],
  ]) {
    fake.injections.length = 0;
    fake.inject({ path: "/pulls/4", status, body: { message }, times: 5 });
    error = await rejected();
    assert.equal(error.rateLimited, undefined, `${status} ${message}`);
  }
});

test("retries network errors", async (t) => {
  const fake = await startFakeGitHub({ token: TOKEN });
  t.after(() => fake.close());
  fake.addPull({ number: 2 });
  let calls = 0;
  const sleeps = [];
  const gh = createGitHubClient({
    token: TOKEN,
    repository: fake.repository,
    apiUrl: fake.url,
    sleep: async (ms) => sleeps.push(ms),
    fetchImpl: async (url, init) => {
      calls += 1;
      if (calls === 1) throw new TypeError("fetch failed: ECONNRESET");
      return fetch(url, init);
    },
  });
  assert.equal((await gh.getPull(2)).number, 2);
  assert.equal(calls, 2);
  assert.deepEqual(sleeps, [1000]);
});

test("the token never appears in error messages or logs", async (t) => {
  const { fake, gh, logs } = await setup(t, {}, { maxRetries: 1 });
  fake.inject({
    path: "/pulls/1",
    status: 500,
    body: { message: `echo Authorization: Bearer ${TOKEN}` },
    times: 5,
  });
  let caught;
  await gh.getPull(1).catch((e) => (caught = e));
  assert.ok(caught instanceof GitHubError);
  assert.ok(!caught.message.includes(TOKEN), caught.message);
  assert.match(caught.message, /\*\*\*/);
  assert.ok(!JSON.stringify(caught).includes(TOKEN));

  const leaky = createGitHubClient({
    token: TOKEN,
    repository: fake.repository,
    apiUrl: fake.url,
    maxRetries: 1,
    sleep: async () => {},
    log: (msg) => logs.push(msg),
    fetchImpl: async () => {
      throw new Error(`connect failed for Bearer ${TOKEN}`);
    },
  });
  await assert.rejects(leaky.getPull(1), (e) => !e.message.includes(TOKEN) && e.status === 0);
  assert.ok(logs.length > 0);
  for (const line of logs) {
    assert.ok(!line.includes(TOKEN), line);
    assert.ok(!/authorization/i.test(line) || line.includes("***"), line);
  }
});

test("refuses to follow a pagination link to a foreign origin", async (t) => {
  const { fake, gh } = await setup(t);
  fake.inject({
    path: "/pulls",
    status: 200,
    body: [],
    headers: { link: '<https://evil.example/steal?page=2>; rel="next"' },
  });
  await assert.rejects(gh.listOpenPulls(), /foreign origin/);
  assert.equal(fake.requests.length, 1);
});

// ───────────────────────────── pull requests / issues ─────────────────────────────

test("listPullFiles includes the previous names of renames", async (t) => {
  const { fake, gh } = await setup(t);
  fake.addPull({ number: 8 });
  fake.files.set(8, [
    { filename: "src/a.ts", status: "modified" },
    { filename: "docs/new.md", previous_filename: "AGENTS.md", status: "renamed" },
  ]);
  assert.deepEqual(await gh.listPullFiles(8), ["src/a.ts", "docs/new.md", "AGENTS.md"]);
});

test("listPullFileManifest counts the listed entries, not the previous names", async (t) => {
  const { fake, gh } = await setup(t);
  fake.addPull({ number: 8 });
  fake.files.set(8, [
    { filename: "src/a.ts", status: "modified" },
    { filename: "docs/new.md", previous_filename: "AGENTS.md", status: "renamed" },
  ]);
  assert.deepEqual(await gh.listPullFileManifest(8), {
    files: ["src/a.ts", "docs/new.md", "AGENTS.md"],
    listed: 2,
  });
  assert.equal((await gh.getPull(8)).changedFiles, 2);
});

test("a PR over GitHub's 3,000-file cap lists fewer files than changedFiles", async (t) => {
  const { fake, gh } = await setup(t);
  fake.addPull({ number: 9 });
  fake.files.set(
    9,
    Array.from({ length: 3001 }, (_, i) => ({ filename: `f/${i}.txt`, status: "added" }))
  );
  const manifest = await gh.listPullFileManifest(9);
  assert.equal(manifest.listed, 3000);
  assert.equal((await gh.getPull(9)).changedFiles, 3001);
});

test("labels round-trip through the timeline with the server actor", async (t) => {
  let clock = "2026-11-13T10:00:00Z";
  const { fake, gh } = await setup(t, { now: () => clock });
  fake.addPull({ number: 11 });
  fake.timeline.set(11, [
    { event: "committed", sha: sha("c1"), committer: { date: "2099-01-01T00:00:00Z" } },
  ]);
  await gh.addLabels(11, ["omni-queue"]);
  clock = "2026-11-13T10:05:00Z";
  fake.actor = "mallory";
  await gh.removeLabel(11, "omni-queue");
  await gh.removeLabel(11, "omni-queue"); // already absent → no throw
  const timeline = await gh.listIssueTimeline(11);
  assert.deepEqual(timeline, [
    { event: "committed", actor: null, createdAt: null, sha: sha("c1") },
    {
      event: "labeled",
      actor: "diegosouzapw",
      createdAt: "2026-11-13T10:00:00Z",
      label: "omni-queue",
    },
    {
      event: "unlabeled",
      actor: "mallory",
      createdAt: "2026-11-13T10:05:00Z",
      label: "omni-queue",
    },
  ]);
  assert.deepEqual((await gh.getPull(11)).labels, []);
});

test("commentOnce posts once per key and appends the hidden marker", async (t) => {
  const { fake, gh } = await setup(t);
  fake.addPull({ number: 12 });
  assert.deepEqual(await gh.commentOnce(12, "not-approver", "Hello"), { posted: true });
  assert.deepEqual(await gh.commentOnce(12, "not-approver", "Hello again"), { posted: false });
  assert.deepEqual(await gh.commentOnce(12, "conflict", "Other"), { posted: true });
  const comments = await gh.listIssueComments(12);
  assert.equal(comments.length, 2);
  assert.equal(comments[0].body, `Hello\n\n${commentMarker("not-approver")}`);
  assert.equal(comments[0].author, "diegosouzapw");
  await assert.rejects(gh.commentOnce(12, "bad key!", "x"), /unsafe comment key/);
});

test("commentOnce with botLogin ignores markers planted by other users", async (t) => {
  const { fake, gh } = await setup(
    t,
    { actor: "omni-queue[bot]" },
    { botLogin: "omni-queue[bot]" }
  );
  fake.addPull({ number: 13 });
  fake.comments.set(13, [
    { id: 1, body: `spoof ${commentMarker("conflict")}`, user: { login: "mallory" } },
  ]);
  assert.deepEqual(await gh.commentOnce(13, "conflict", "Real"), { posted: true });
  assert.deepEqual(await gh.commentOnce(13, "conflict", "Real"), { posted: false });
});

test("listIssues filters out pull requests and normalizes", async (t) => {
  const { fake, gh } = await setup(t);
  fake.addIssue({ number: 20, title: "Freeze release/v3.8.54", labels: ["release-freeze"] });
  fake.addIssue({ number: 21, title: "unrelated", labels: ["bug"] });
  fake.addPull({ number: 22, labels: ["release-freeze"] });
  const issues = await gh.listIssues({ labels: ["release-freeze"] });
  assert.deepEqual(issues, [
    {
      number: 20,
      title: "Freeze release/v3.8.54",
      body: "",
      labels: ["release-freeze"],
      state: "open",
      updatedAt: fake.issues.get(20).updated_at,
    },
  ]);
  const created = await gh.createIssue({ title: "T", body: "B", labels: ["x"] });
  await gh.updateIssue(created.number, { body: "B2" });
  assert.equal(fake.issues.get(created.number).body, "B2");
});

// ───────────────────────────── commits / statuses / merge ─────────────────────────────

test("statuses come back newest first and descriptions are capped at 140 chars", async (t) => {
  let clock = "2026-11-13T10:00:00Z";
  const { gh } = await setup(t, { actor: "omni-queue[bot]", now: () => clock });
  const head = sha("head");
  await gh.createCommitStatus(head, {
    state: "success",
    context: "omni-queue/approval",
    description: "approved by diegosouzapw",
  });
  clock = "2026-11-13T10:01:00Z";
  await gh.createCommitStatus(head, {
    state: "failure",
    context: "omni-queue/approval",
    description: "x".repeat(300),
    targetUrl: "https://github.com/acme/widget/actions/runs/1",
  });
  const statuses = await gh.listCommitStatuses(head);
  assert.deepEqual(
    statuses.map((s) => [s.state, s.creator, s.description.length]),
    [
      ["failure", "omni-queue[bot]", 140],
      ["success", "omni-queue[bot]", 24],
    ]
  );
  assert.equal(statuses[0].targetUrl, "https://github.com/acme/widget/actions/runs/1");
  await assert.rejects(gh.listCommitStatuses("nothex"), /invalid sha/);
});

test("mergePull reports 405/409 as merged:false without throwing", async (t) => {
  const { fake, gh } = await setup(t);
  const pr = fake.addPull({ number: 30 });
  const stale = await gh.mergePull(30, { method: "squash", sha: sha("stale") });
  assert.deepEqual(
    { merged: stale.merged, status: stale.status, sha: stale.sha },
    { merged: false, status: 409, sha: null }
  );
  const ok = await gh.mergePull(30, { method: "squash", sha: pr.head.sha, commitTitle: "t (#30)" });
  assert.equal(ok.merged, true);
  assert.match(ok.sha, /^[0-9a-f]{40}$/);
  assert.equal(fake.merges.at(-1).body.commit_title, "t (#30)");
  assert.equal(fake.merges.at(-1).body.merge_method, "squash");
  // A repeat at the same head is answered 405, but GET /pulls confirms it landed: idempotent.
  const again = await gh.mergePull(30, { method: "squash", sha: pr.head.sha });
  assert.deepEqual([again.merged, again.status, again.sha], [true, 200, ok.sha]);
  // Merged, but at another head than the one requested: still a rejection.
  const other = await gh.mergePull(30, { method: "squash", sha: sha("other-head") });
  assert.deepEqual([other.merged, other.status, other.sha], [false, 405, null]);
  fake.mergeResponses.set(31, { status: 422, body: { message: "nope" } });
  fake.addPull({ number: 31 });
  await assert.rejects(gh.mergePull(31, { method: "squash", sha: sha("x") }), /422/);
});

test("mergePull never replays a merge that GitHub applied before answering 502", async (t) => {
  const { fake, gh, sleeps } = await setup(t);
  const pr = fake.addPull({ number: 32 });
  fake.inject({
    method: "PUT",
    path: "/pulls/32/merge",
    status: 502,
    body: { message: "Bad Gateway" },
    apply: true,
  });
  const result = await gh.mergePull(32, { method: "squash", sha: pr.head.sha });
  assert.equal(result.merged, true);
  assert.equal(result.sha, fake.pulls.get(32).merge_commit_sha);
  assert.match(result.sha, /^[0-9a-f]{40}$/);
  assert.equal(fake.merges.length, 1, "the PUT was sent exactly once");
  assert.deepEqual(sleeps, [], "no backoff: the GET confirmed the merge");
  assert.ok(fake.requests.some((r) => r.method === "GET" && r.path === "/pulls/32"));
});

test("mergePull retries a 502 that did not merge, after checking the PR", async (t) => {
  const { fake, gh, sleeps } = await setup(t);
  const pr = fake.addPull({ number: 33 });
  fake.inject({ method: "PUT", path: "/pulls/33/merge", status: 502, body: { message: "x" } });
  const result = await gh.mergePull(33, { method: "merge", sha: pr.head.sha });
  assert.equal(result.merged, true);
  assert.equal(result.status, 200);
  assert.equal(fake.merges.length, 1, "the injected 502 never reached the merge handler");
  assert.equal(fake.requests.filter((r) => r.method === "PUT").length, 2);
  assert.deepEqual(sleeps, [1000]);
});

test("mergePull gives up after maxRetries of unconfirmed 5xx", async (t) => {
  const { fake, gh, sleeps } = await setup(t, {}, { maxRetries: 2 });
  const pr = fake.addPull({ number: 34 });
  fake.inject({ method: "PUT", path: "/pulls/34/merge", status: 503, body: {}, times: 10 });
  await assert.rejects(
    gh.mergePull(34, { method: "squash", sha: pr.head.sha }),
    (e) => e instanceof GitHubError && e.status === 503
  );
  assert.equal(fake.requests.filter((r) => r.method === "PUT").length, 3);
  assert.deepEqual(sleeps, [1000, 2000]);
  assert.equal(fake.pulls.get(34).merged, false);
});

// The stalled response is held for 10 minutes. The client times out after 1 s and asks again;
// the answer of that second request (title "slow": the stalled one has no title) arriving in less
// than half the stall can only come from the client giving up on the first. Nothing in this bound
// depends on how loaded the machine is: it fails only if the client waits for the stalled answer.
// A client that does wait fails the test at the test's own 2-minute timeout instead of 10 minutes.
const STALL_MS = 600_000;
test(
  "a hung request times out and is retried as a network error",
  { timeout: 120_000 },
  async (t) => {
    // 1 s, not 100 ms: on a loaded machine the retried (fast) request must not time out too.
    const { fake, gh, sleeps, logs } = await setup(t, {}, { requestTimeoutMs: 1000 });
    fake.addPull({ number: 35, title: "slow" });
    fake.inject({ method: "GET", path: "/pulls/35", status: 200, body: {}, delayMs: STALL_MS });
    const started = Date.now();
    assert.equal((await gh.getPull(35)).title, "slow");
    assert.ok(Date.now() - started < STALL_MS / 2, "the stalled response did not hold the client");
    assert.deepEqual(sleeps, [1000]);
    assert.ok(logs.some((l) => /timed out after 1000 ms/.test(l)));
  }
);

test("a request that keeps timing out fails with GitHubError status 0", async (t) => {
  const { fake, gh } = await setup(t, {}, { requestTimeoutMs: 50, maxRetries: 1 });
  fake.inject({ path: "/pulls/36", status: 200, body: {}, delayMs: 10_000, times: 5 });
  await assert.rejects(gh.getPull(36), (e) => {
    assert.ok(e instanceof GitHubError);
    assert.equal(e.status, 0);
    assert.match(e.message, /timed out after 50 ms/);
    return true;
  });
});

// ── owner voice: the owner's token writes, the App's reads, both logins' markers count ──

const OWNER_TOKEN = "github_pat_OwnerFineGrainedToken0123456789";

/** Fake GitHub with the App's token (omni-queue[bot]) and the owner's (`owner-login`). */
async function voiceSetup(t) {
  const fake = await startFakeGitHub({ token: TOKEN, actor: "omni-queue[bot]" });
  t.after(() => fake.close());
  fake.tokenActors.set(OWNER_TOKEN, "owner-login");
  const client = (token) =>
    createGitHubClient({
      token,
      repository: fake.repository,
      apiUrl: fake.url,
      botLogin: "omni-queue[bot]",
      sleep: async () => {},
    });
  return { fake, app: client(TOKEN), owner: client(OWNER_TOKEN) };
}

const marked = (id, key, login) => ({
  id,
  body: `earlier\n\n${commentMarker(key)}`,
  user: { login, type: /\[bot\]$/.test(login) ? "Bot" : "User" },
  created_at: "2026-11-13T10:00:00Z",
});

test("getAuthenticatedLogin: the login of the token's user (GET /user)", async (t) => {
  const { fake, app, owner } = await voiceSetup(t);
  assert.equal(await owner.getAuthenticatedLogin(), "owner-login");
  assert.equal(await app.getAuthenticatedLogin(), "omni-queue[bot]");
  const reads = fake.requests.filter((r) => r.path === "!/user");
  assert.equal(reads.length, 2);
  assert.ok(reads.every((r) => r.method === "GET"));
});

test("commentOnce alsoLogins: a marker by that login counts as the queue's own", async (t) => {
  const { fake, app } = await voiceSetup(t);
  fake.addPull({ number: 21 });
  fake.comments.set(21, [marked(1, "culprit:abc", "owner-login")]);
  // Without the owner's login only the App's markers count (today's behaviour)...
  assert.deepEqual(await app.commentOnce(21, "culprit:abc", "x"), { posted: true });
  fake.comments.set(21, [marked(1, "culprit:abc", "owner-login")]);
  // ...with it, the owner's earlier comment is the queue's own: nothing is posted again.
  assert.deepEqual(await app.commentOnce(21, "culprit:abc", "x", { alsoLogins: ["owner-login"] }), {
    posted: false,
  });
  assert.equal(fake.comments.get(21).length, 1);
});

test("commentOnce alsoLogins: a marker by anybody else still never counts", async (t) => {
  const { fake, app } = await voiceSetup(t);
  fake.addPull({ number: 22 });
  fake.comments.set(22, [marked(1, "culprit:abc", "mallory")]);
  assert.deepEqual(await app.commentOnce(22, "culprit:abc", "x", { alsoLogins: ["owner-login"] }), {
    posted: true,
  });
  const comments = fake.comments.get(22);
  assert.equal(comments.length, 2, "mallory's planted marker is left alone and ignored");
  assert.equal(comments[0].user.login, "mallory");
  assert.equal(comments[1].user.login, "omni-queue[bot]");
});

test("commentOnce reader: lists through the reader's token, posts through its own", async (t) => {
  const { fake, app, owner } = await voiceSetup(t);
  fake.addPull({ number: 23 });
  const opts = { reader: app, alsoLogins: ["owner-login"] };
  assert.deepEqual(await owner.commentOnce(23, "landed:abc", "Landed", opts), { posted: true });
  const [comment] = fake.comments.get(23);
  assert.equal(comment.user.login, "owner-login", "the comment is the owner's");
  assert.equal(comment.body, `Landed\n\n${commentMarker("landed:abc")}`);
  const auth = (r) => String(r.headers.authorization ?? "");
  const lists = fake.requests.filter((r) => r.method === "GET" && r.path === "/issues/23/comments");
  assert.ok(lists.length >= 1);
  assert.ok(
    lists.every((r) => auth(r) === `Bearer ${TOKEN}`),
    "every read uses the App's token"
  );
  const posts = fake.requests.filter(
    (r) => r.method === "POST" && r.path === "/issues/23/comments"
  );
  assert.deepEqual(
    posts.map((r) => auth(r)),
    [`Bearer ${OWNER_TOKEN}`]
  );
  // The owner's own marker counts on the next call, and on the App's fallback path too.
  assert.deepEqual(await owner.commentOnce(23, "landed:abc", "Landed", opts), { posted: false });
  assert.deepEqual(
    await app.commentOnce(23, "landed:abc", "Landed", { alsoLogins: ["owner-login"] }),
    { posted: false }
  );
  assert.equal(fake.comments.get(23).length, 1);
});

test("commentOnce reader: a duplicate the owner raced with the App is removed, oldest kept", async (t) => {
  const { fake, app } = await voiceSetup(t);
  fake.addPull({ number: 24 });
  let planted = false;
  const racing = createGitHubClient({
    token: OWNER_TOKEN,
    repository: fake.repository,
    apiUrl: fake.url,
    botLogin: "omni-queue[bot]",
    fetchImpl: async (url, init) => {
      if (!planted && init.method === "POST" && url.endsWith("/issues/24/comments")) {
        planted = true; // the App's approval job posts between our read and our write
        fake.comments.set(24, [marked(1, "not-approver", "omni-queue[bot]")]);
      }
      return fetch(url, init);
    },
  });
  const result = await racing.commentOnce(24, "not-approver", "mine", {
    reader: app,
    alsoLogins: ["owner-login"],
  });
  assert.deepEqual(result, { posted: false });
  const comments = fake.comments.get(24);
  assert.equal(comments.length, 1, "the owner's newer duplicate was deleted");
  assert.equal(comments[0].id, 1);
});

test("commentOnce keeps the oldest when another writer posted the same marker meanwhile", async (t) => {
  const fake = await startFakeGitHub({ token: TOKEN, actor: "omni-queue[bot]" });
  t.after(() => fake.close());
  fake.addPull({ number: 14 });
  let planted = false;
  const gh = createGitHubClient({
    token: TOKEN,
    repository: fake.repository,
    apiUrl: fake.url,
    botLogin: "omni-queue[bot]",
    fetchImpl: async (url, init) => {
      if (!planted && init.method === "POST" && url.endsWith("/issues/14/comments")) {
        planted = true; // the approval job posts between our read and our write
        fake.comments.set(14, [
          {
            id: 1,
            body: `other writer\n\n${commentMarker("not-approver")}`,
            user: { login: "omni-queue[bot]", type: "Bot" },
            created_at: "2026-11-13T10:00:00Z",
          },
        ]);
      }
      return fetch(url, init);
    },
  });
  assert.deepEqual(await gh.commentOnce(14, "not-approver", "mine"), { posted: false });
  const comments = fake.comments.get(14);
  assert.equal(comments.length, 1, "the newer duplicate was deleted");
  assert.equal(comments[0].id, 1);
  assert.ok(
    fake.requests.some((r) => r.method === "DELETE" && /^\/issues\/comments\/\d+$/.test(r.path))
  );
});

test("commentOnce removes the duplicate left by a POST replayed after a 502", async (t) => {
  const { fake, gh } = await setup(t);
  fake.addPull({ number: 15 });
  fake.inject({
    method: "POST",
    path: "/issues/15/comments",
    status: 502,
    body: {},
    apply: true,
  });
  await gh.commentOnce(15, "conflict", "body");
  const comments = fake.comments.get(15);
  assert.equal(comments.length, 1, "exactly one comment survives");
  assert.equal(comments[0].body, `body\n\n${commentMarker("conflict")}`);
  assert.deepEqual(await gh.commentOnce(15, "conflict", "body"), { posted: false });
  assert.equal(fake.comments.get(15).length, 1);
});

test("commentOnce removes every duplicate left by POSTs replayed after 502s", async (t) => {
  const { fake, gh } = await setup(t);
  fake.addPull({ number: 17 });
  fake.inject({
    method: "POST",
    path: "/issues/17/comments",
    status: 502,
    body: {},
    apply: true,
    times: 2,
  });
  await gh.commentOnce(17, "conflict", "body");
  const comments = fake.comments.get(17);
  assert.equal(comments.length, 1, "exactly one comment survives");
  const ids = fake.requests
    .filter((r) => r.method === "DELETE")
    .map((r) => Number(r.path.split("/").pop()));
  assert.equal(ids.length, 2, "both replayed duplicates deleted");
  assert.ok(
    ids.every((id) => id > comments[0].id),
    "the oldest comment is the one kept"
  );
  assert.deepEqual(await gh.commentOnce(17, "conflict", "body"), { posted: false });
  assert.equal(fake.comments.get(17).length, 1);
});

test("commentOnce never deletes a marker comment written by someone else", async (t) => {
  const { fake, gh } = await setup(
    t,
    { actor: "omni-queue[bot]" },
    { botLogin: "omni-queue[bot]" }
  );
  fake.addPull({ number: 18 });
  fake.comments.set(18, [
    {
      id: 1,
      body: `planted\n\n${commentMarker("conflict")}`,
      user: { login: "mallory", type: "User" },
      created_at: "2026-11-13T10:00:00Z",
    },
  ]);
  fake.inject({
    method: "POST",
    path: "/issues/18/comments",
    status: 502,
    body: {},
    apply: true,
  });
  await gh.commentOnce(18, "conflict", "body");
  const comments = fake.comments.get(18);
  assert.equal(comments.length, 2, "the third-party comment and one of ours");
  assert.equal(comments[0].id, 1);
  assert.equal(comments[0].user.login, "mallory");
});

test("deleteIssueComment tolerates an already-deleted comment", async (t) => {
  const { fake, gh } = await setup(t);
  fake.addPull({ number: 16 });
  const { id } = await gh.createIssueComment(16, "x");
  await gh.deleteIssueComment(id);
  assert.equal(fake.comments.get(16).length, 0);
  await gh.deleteIssueComment(id); // 404 → ok
});

test("listDirectory lists the children of a directory, [] when absent", async (t) => {
  const { fake, gh } = await setup(t);
  fake.commitFiles({
    branch: "omni-queue-state",
    files: {
      "state/release-v3.8.54.json": "{}",
      "state/release-v3.8.55.json": "{}",
      "state/archive/old.json": "{}",
      "README.md": "x",
    },
  });
  const entries = await gh.listDirectory("state", "omni-queue-state");
  assert.deepEqual(
    entries.map((e) => [e.name, e.type, e.path]),
    [
      ["archive", "dir", "state/archive"],
      ["release-v3.8.54.json", "file", "state/release-v3.8.54.json"],
      ["release-v3.8.55.json", "file", "state/release-v3.8.55.json"],
    ]
  );
  assert.match(entries[1].sha, /^[0-9a-f]{40}$/);
  assert.deepEqual(await gh.listDirectory("nothing", "omni-queue-state"), []);
  assert.deepEqual(await gh.listDirectory("state", "no-such-branch"), []);
  assert.deepEqual(
    await gh.listDirectory("README.md", "omni-queue-state"),
    [],
    "a file is not a dir"
  );
});

test("getCommit and getBranchSha read the git object store", async (t) => {
  const { fake, gh } = await setup(t);
  const root = fake.commitFiles({ branch: "release/v3.8.54", files: { "a.txt": "1" } });
  const tip = fake.commitFiles({
    branch: "release/v3.8.54",
    files: { "b.txt": "2" },
    message: "m",
  });
  assert.equal(await gh.getBranchSha("release/v3.8.54"), tip);
  assert.equal(await gh.getBranchSha("release/v9.9.9"), null);

  const head = sha("pr-head");
  fake.addPull({
    number: 7,
    base: { ref: "release/v3.8.54" },
    head: { sha: head, ref: "feature-7" },
  });
  const before = fake.requests.length;
  const open = await gh.getEliminationSnapshot("release/v3.8.54", 7);
  assert.deepEqual(open, {
    tip,
    headSha: head,
    state: "open",
    baseRef: "release/v3.8.54",
  });
  const posted = fake.requests.slice(before);
  assert.equal(posted.length, 1, "the tip and the pull request are one request");
  assert.deepEqual(
    posted.map((r) => [r.method, r.path]),
    [["POST", "!/graphql"]]
  );
  assert.equal(posted[0].body.variables.ref, "refs/heads/release/v3.8.54");
  assert.equal(posted[0].body.variables.number, 7);
  assert.match(posted[0].body.query, /ref\(qualifiedName:\$ref\)/);
  assert.match(posted[0].body.query, /pullRequest\(number:\$number\)/);

  fake.pulls.get(7).state = "closed";
  assert.equal((await gh.getEliminationSnapshot("release/v3.8.54", 7)).state, "closed");
  fake.pulls.get(7).state = "open";
  fake.pulls.get(7).merged = true;
  assert.equal((await gh.getEliminationSnapshot("release/v3.8.54", 7)).state, "closed");

  assert.equal((await gh.getEliminationSnapshot("release/v9.9.9", 7)).tip, null);
  await assert.rejects(
    gh.getEliminationSnapshot("release/v3.8.54", 8),
    (error) => error instanceof GitHubError && /could not be read/.test(error.message)
  );
  fake.inject({
    method: "POST",
    path: "!/graphql",
    status: 200,
    body: {
      data: {
        repository: {
          ref: { target: { oid: tip } },
          pullRequest: { state: "OPEN", headRefOid: head, baseRefName: "release/v3.8.54" },
        },
      },
      errors: [{ message: "partial" }],
    },
  });
  await assert.rejects(
    gh.getEliminationSnapshot("release/v3.8.54", 7),
    (error) => error instanceof GitHubError && /could not be read/.test(error.message)
  );
  const commit = await gh.getCommit(tip);
  assert.deepEqual(commit.parents, [root]);
  assert.equal(commit.message, "m");
  assert.match(commit.treeSha, /^[0-9a-f]{40}$/);
});

test("getEliminationSnapshot uses the GitHub Enterprise Server GraphQL endpoint", async () => {
  const requests = [];
  const branch = "release/v3.8.54";
  const tip = sha("enterprise-tip");
  const head = sha("enterprise-head");
  const gh = createGitHubClient({
    token: TOKEN,
    repository: "acme/queue",
    apiUrl: "https://ghes.example.invalid/api/v3/",
    fetchImpl: async (url, { method }) => {
      requests.push([method, url]);
      return Response.json({
        data: {
          repository: {
            ref: { target: { oid: tip } },
            pullRequest: { state: "OPEN", headRefOid: head, baseRefName: branch },
          },
        },
      });
    },
  });
  assert.deepEqual(await gh.getEliminationSnapshot(branch, 7), {
    tip,
    headSha: head,
    state: "open",
    baseRef: branch,
  });
  assert.deepEqual(requests, [["POST", "https://ghes.example.invalid/api/graphql"]]);
});

// ───────────────────────────── contents CAS / orphan branch ─────────────────────────────

test("state store primitives: orphan branch, read, CAS write, conflicts", async (t) => {
  const { fake, gh } = await setup(t);
  const path = "state/release-v3.8.54.json";
  assert.equal(await gh.getFileContent(path, "omni-queue-state"), null, "branch absent");

  const commit = await gh.createOrphanBranch(
    "omni-queue-state",
    [{ path, content: '{"v":1}\n' }],
    "omni-queue: init state"
  );
  assert.match(commit, /^[0-9a-f]{40}$/);
  assert.deepEqual(fake.commits.get(commit).parents, [], "orphan: no parents");
  assert.equal(
    await gh.createOrphanBranch("omni-queue-state", [{ path, content: "{}" }], "again"),
    null,
    "existing branch → null"
  );

  const first = await gh.getFileContent(path, "omni-queue-state");
  assert.equal(first.content, '{"v":1}\n');
  assert.match(first.sha, /^[0-9a-f]{40}$/);
  assert.equal(await gh.getFileContent("state/missing.json", "omni-queue-state"), null);

  const write = await gh.putFileContent(path, {
    branch: "omni-queue-state",
    message: "tick",
    content: '{"v":2}\n',
    sha: first.sha,
  });
  assert.equal(write.ok, true);
  const second = await gh.getFileContent(path, "omni-queue-state");
  assert.equal(second.content, '{"v":2}\n');
  assert.equal(write.sha, second.sha);

  const stale = await gh.putFileContent(path, {
    branch: "omni-queue-state",
    message: "late tick",
    content: '{"v":"lost"}\n',
    sha: first.sha,
  });
  assert.deepEqual(stale, { ok: false, conflict: true });
  const noSha = await gh.putFileContent(path, {
    branch: "omni-queue-state",
    message: "blind",
    content: "{}",
    sha: null,
  });
  assert.deepEqual(noSha, { ok: false, conflict: true });
  assert.equal(fake.readFile("omni-queue-state", path), '{"v":2}\n', "losers wrote nothing");

  const created = await gh.putFileContent("state/other.json", {
    branch: "omni-queue-state",
    message: "new base",
    content: "{}",
  });
  assert.equal(created.ok, true);

  fake.inject({
    method: "PUT",
    path: /^\/contents\//,
    status: 422,
    body: { message: "Invalid path" },
  });
  await assert.rejects(
    gh.putFileContent("bad", { branch: "omni-queue-state", message: "m", content: "x" }),
    (e) => e instanceof GitHubError && e.status === 422
  );
});

test("getFileContent falls back to the blob API when inline content is absent", async (t) => {
  const { fake, gh } = await setup(t);
  fake.commitFiles({ branch: "omni-queue-state", files: { "state/big.json": "BIG" } });
  const blobSha = [...fake.blobs.keys()][0];
  fake.inject({
    method: "GET",
    path: "/contents/state/big.json",
    status: 200,
    body: { type: "file", encoding: "none", content: "", sha: blobSha },
  });
  assert.deepEqual(await gh.getFileContent("state/big.json", "omni-queue-state"), {
    content: "BIG",
    sha: blobSha,
  });
});

// ───────────────────────────── refs / actions / rulesets ─────────────────────────────

test("listMatchingBranches strips refs/heads/ and deleteBranch guards the prefix", async (t) => {
  const { fake, gh } = await setup(t);
  const c = fake.commitFiles({ files: { x: "1" } });
  fake.refs.set("heads/omni-queue/release-v3.8.54/b1-0123456789ab", c);
  fake.refs.set("heads/omni-queue/release-v3.8.54/b2-0123456789ab", c);
  fake.refs.set("heads/release/v3.8.54", c);
  fake.refs.set("heads/omni-queue-state", c);
  const list = await gh.listMatchingBranches("omni-queue/");
  assert.deepEqual(list, [
    { ref: "omni-queue/release-v3.8.54/b1-0123456789ab", sha: c },
    { ref: "omni-queue/release-v3.8.54/b2-0123456789ab", sha: c },
  ]);

  for (const bad of [
    "release/v3.8.54",
    "omni-queue-state",
    "omni-queue/",
    "main",
    "",
    "x/omni-queue/a",
  ]) {
    await assert.rejects(gh.deleteBranch(bad), /refusing to delete/, bad);
  }
  await assert.rejects(gh.deleteBranch("omni-queue/../release/v3.8.54"), /refusing/);
  assert.ok(fake.refs.has("heads/release/v3.8.54"));
  assert.ok(!fake.requests.some((r) => r.method === "DELETE"), "refusals never reach the API");

  await gh.deleteBranch("omni-queue/release-v3.8.54/b1-0123456789ab");
  assert.ok(!fake.refs.has("heads/omni-queue/release-v3.8.54/b1-0123456789ab"));
  await gh.deleteBranch("omni-queue/release-v3.8.54/b1-0123456789ab"); // already gone: ok
});

test("listWorkflowRuns by head_sha follows every page and carries the workflow and suite ids and the event", async (t) => {
  const { fake, gh } = await setup(t);
  for (let i = 0; i < 130; i++) {
    fake.addWorkflowRun({
      headSha: i % 2 ? sha("head") : sha("other"),
      headBranch: "feature-1",
      event: i % 4 === 3 ? "workflow_dispatch" : "pull_request",
      checkSuiteId: 9000 + i,
      workflowId: 300 + (i % 4),
    });
  }
  fake.maxPerPage = 20; // 65 runs of that head: four pages
  const from = fake.requests.length;
  const runs = await gh.listWorkflowRuns({ headSha: sha("head") });
  assert.equal(runs.length, 65);
  assert.ok(runs.every((run) => run.headSha === sha("head")));
  assert.deepEqual(
    runs
      .slice(0, 2)
      .map(({ workflowId, checkSuiteId, event }) => ({ workflowId, checkSuiteId, event })),
    [
      { workflowId: 301, checkSuiteId: 9001, event: "pull_request" },
      { workflowId: 303, checkSuiteId: 9003, event: "workflow_dispatch" },
    ]
  );
  const pages = fake.requests.slice(from).filter((r) => r.path === "/actions/runs");
  assert.equal(pages.length, 4);
  assert.ok(pages.every((r) => r.query.head_sha === sha("head")));
  // without workflow_id in the payload: null (an unknown workflow keeps its suite current)
  fake.addWorkflowRun({ headSha: sha("bare"), checkSuiteId: 1 });
  assert.equal((await gh.listWorkflowRuns({ headSha: sha("bare") }))[0].workflowId, null);
  // without an event in the payload: "" (a run of unknown event supersedes nothing)
  fake.workflowRuns.push({ id: 99_999, head_sha: sha("eventless"), check_suite_id: 2 });
  assert.equal((await gh.listWorkflowRuns({ headSha: sha("eventless") }))[0].event, "");
});

test("listWorkflowRunJobs lists every attempt's jobs (filter=all, every page) with the id of each job's check run", async (t) => {
  const { fake, gh } = await setup(t);
  const runs = [];
  for (let i = 0; i < 45; i++) {
    runs.push(fake.addCheckRun(sha("cand"), { name: `Job ${i}`, suiteId: 4242 }));
  }
  // POST /check-runs with a workflow token: in the same suite, no job of the run, and (here) left
  // out of the listing (the listing GitHub really gives is the next test's).
  const planted = fake.addCheckRun(sha("cand"), {
    name: "Gate / CI",
    suiteId: 4242,
    job: false,
    listedInJobs: false,
  });
  const run = fake.addWorkflowRun({
    headSha: sha("cand"),
    headBranch: "omni-queue/x",
    checkSuiteId: 4242,
  });
  fake.maxPerPage = 20;
  const from = fake.requests.length;
  const jobs = await gh.listWorkflowRunJobs(run.id);
  assert.equal(jobs.length, 45);
  assert.deepEqual(
    jobs.map((j) => j.checkRunId),
    runs.map((r) => r.id)
  );
  assert.ok(!jobs.some((j) => j.checkRunId === planted.id));
  assert.deepEqual(Object.keys(jobs[0]).sort(), [
    "checkRunId",
    "conclusion",
    "failedSteps",
    "htmlUrl",
    "id",
    "name",
    "runAttempt",
    "runId",
    "runnerId",
    "status",
  ]);
  const pages = fake.requests.slice(from).filter((r) => r.path === `/actions/runs/${run.id}/jobs`);
  assert.equal(pages.length, 3, "every page");
  assert.equal(pages[0].query.filter, "all", "every attempt");
  await assert.rejects(gh.listWorkflowRunJobs(0), /invalid workflow run id/);
  await assert.rejects(gh.listWorkflowRunJobs(987654), /404/);
});

test("listWorkflowRunJobs: a check run created through POST /check-runs in the run's suite is listed as GitHub lists it (…/runs/<id>, no runner)", async (t) => {
  const { fake, gh } = await setup(t);
  const real = fake.addCheckRun(sha("cand"), { name: "Gate / CI", conclusion: "failure" });
  const suiteId = real.check_suite.id;
  const skipped = fake.addCheckRun(sha("cand"), { name: "Docs", conclusion: "skipped", suiteId });
  const planted = fake.addCheckRun(sha("cand"), { name: "Gate / CI", suiteId, job: false });
  const run = fake.addWorkflowRun({
    headSha: sha("cand"),
    headBranch: "omni-queue/x",
    checkSuiteId: suiteId,
  });
  const jobs = await gh.listWorkflowRunJobs(run.id);
  const byId = new Map(jobs.map((j) => [j.checkRunId, j]));
  assert.equal(jobs.length, 3, "GitHub lists the API-created check run among the run's jobs");
  const base = `https://github.com/${fake.repository}`;
  assert.deepEqual(
    [byId.get(real.id).htmlUrl, byId.get(real.id).runId, byId.get(real.id).id],
    [`${base}/actions/runs/${run.id}/job/${real.id}`, run.id, real.id]
  );
  assert.ok(byId.get(real.id).runnerId > 0, "a job that ran has a runner");
  assert.equal(byId.get(skipped.id).runnerId, null, "a skipped job never had a runner");
  assert.equal(byId.get(skipped.id).htmlUrl, `${base}/actions/runs/${run.id}/job/${skipped.id}`);
  assert.equal(byId.get(planted.id).htmlUrl, `${base}/runs/${planted.id}`);
  assert.equal(byId.get(planted.id).runnerId, null);
  assert.equal(byId.get(planted.id).runId, run.id, "it even carries the run's id");
});

test("normalizeWorkflowJob keeps html_url and runner_id of the payloads GitHub served (captured 2026-11-19)", () => {
  const { variantA, variantB } = JOB_PAYLOADS;
  const a = variantA.jobs.map(normalizeWorkflowJob);
  assert.deepEqual(
    a.map((j) => [j.htmlUrl, j.runnerId]),
    variantA.jobs.map((raw) => [raw.html_url, raw.runner_id])
  );
  const forged = a.at(-1);
  assert.equal(forged.name, "Gate / CI");
  assert.equal(forged.conclusion, "failure");
  assert.equal(forged.runId, variantA.jobs[0].run_id, "listed with the real run's id");
  assert.equal(forged.checkRunId, forged.id);
  assert.match(forged.htmlUrl, /\/runs\/\d+$/);
  assert.equal(forged.runnerId, null);
  for (const job of a.slice(0, -1)) {
    assert.ok(Number.isSafeInteger(job.runnerId) && job.runnerId > 0, job.name);
    assert.ok(job.htmlUrl.endsWith(`/actions/runs/${job.runId}/job/${job.id}`), job.name);
  }
  const b = variantB.jobs.map(normalizeWorkflowJob).at(-1);
  assert.deepEqual([b.name, b.conclusion, b.runnerId], ["Gate / CI", "success", null]);
  // Absent or malformed fields read as null.
  const bare = normalizeWorkflowJob({ id: 1, run_id: 2, html_url: 7, runner_id: "12" });
  assert.deepEqual([bare.htmlUrl, bare.runnerId], [null, null]);
});

test("normalizeWorkflowJob reads the check run id from check_run_url, null when there is none", () => {
  const job = (url) =>
    normalizeWorkflowJob({ id: 1, run_id: 2, run_attempt: 2, check_run_url: url });
  assert.equal(job("https://api.github.com/repos/o/r/check-runs/399444496").checkRunId, 399444496);
  assert.equal(job(undefined).checkRunId, null);
  assert.equal(job("https://api.github.com/repos/o/r/check-runs/").checkRunId, null);
  assert.equal(job("https://api.github.com/repos/o/r/check-runs/12/x").checkRunId, null);
  assert.equal(job("https://api.github.com/repos/o/r/check-runs/12").runAttempt, 2);
});

test("listWorkflowRuns filters and unwraps workflow_runs; dispatchWorkflow posts inputs", async (t) => {
  const { fake, gh } = await setup(t);
  fake.workflowRuns.push(
    {
      id: 1,
      name: "CI",
      status: "completed",
      conclusion: "failure",
      html_url: "https://x/1",
      head_sha: sha("a"),
      head_branch: "release/v3.8.54",
      event: "push",
      run_attempt: 2,
      workflow_id: 234399967,
    },
    {
      id: 2,
      name: "CI",
      status: "in_progress",
      conclusion: null,
      html_url: "https://x/2",
      head_sha: sha("b"),
      head_branch: "main",
      event: "push",
    }
  );
  assert.deepEqual(await gh.listWorkflowRuns({ branch: "release/v3.8.54", event: "push" }), [
    {
      id: 1,
      name: "CI",
      status: "completed",
      conclusion: "failure",
      htmlUrl: "https://x/1",
      headSha: sha("a"),
      headBranch: "release/v3.8.54",
      event: "push",
      workflowId: 234399967,
      checkSuiteId: null,
      runAttempt: 2,
    },
  ]);
  await gh.dispatchWorkflow("omni-queue.yml", "main", { base: "release/v3.8.54", action: "pause" });
  assert.deepEqual(fake.dispatches, [
    {
      workflow: "omni-queue.yml",
      ref: "main",
      inputs: { base: "release/v3.8.54", action: "pause" },
    },
  ]);
});

test("listWorkflowRuns: push runs of one ref and SHA, each with its check suite id", async (t) => {
  const { fake, gh } = await setup(t, { maxPerPage: 1 });
  const head = sha("candidate");
  const ref = "omni-queue/release-v3.8.54/b7-0123456789ab";
  const push = fake.addWorkflowRun({ headSha: head, headBranch: ref, checkSuiteId: 71 });
  fake.addWorkflowRun({ headSha: head, headBranch: ref, checkSuiteId: 72, name: "Quality Gates" });
  // A pull request opened on the same SHA: from this repository's branch, and from a fork.
  fake.addWorkflowRun({ headSha: head, headBranch: ref, event: "pull_request", checkSuiteId: 73 });
  fake.addWorkflowRun({ headSha: head, headBranch: "patch-1", event: "pull_request" });
  // The base's own push of that SHA, and another commit pushed to the same ref name.
  fake.addWorkflowRun({ headSha: head, headBranch: "release/v3.8.54", checkSuiteId: 74 });
  fake.addWorkflowRun({ headSha: sha("other"), headBranch: ref, checkSuiteId: 75 });

  const runs = await gh.listWorkflowRuns({ branch: ref, headSha: head, event: "push" });
  assert.deepEqual(
    runs.map((r) => [r.name, r.headBranch, r.headSha, r.event, r.checkSuiteId]),
    [
      ["CI", ref, head, "push", 71],
      ["Quality Gates", ref, head, "push", 72],
    ]
  );
  assert.equal(runs[0].id, push.id);
  const query = fake.requests.find((r) => r.path === "/actions/runs").query;
  assert.equal(query.branch, ref);
  assert.equal(query.head_sha, head);
  assert.equal(query.event, "push");
});

test("rerunFailedJobs posts rerun-failed-jobs for one workflow run; listWorkflowRuns reads its attempt", async (t) => {
  const { fake, gh } = await setup(t);
  const head = sha("candidate");
  const ref = "omni-queue/release-v3.8.54/b7-0123456789ab";
  const run = fake.addWorkflowRun({ headSha: head, headBranch: ref, conclusion: "failure" });
  const [before] = await gh.listWorkflowRuns({ branch: ref, headSha: head, event: "push" });
  assert.equal(before.runAttempt, 1);
  assert.equal(await gh.rerunFailedJobs(run.id), undefined);
  const post = fake.requests.filter((r) => r.method === "POST");
  assert.deepEqual(
    post.map((r) => r.path),
    [`/actions/runs/${run.id}/rerun-failed-jobs`]
  );
  assert.deepEqual(fake.reruns, [run.id]);
  const [after] = await gh.listWorkflowRuns({ branch: ref, headSha: head, event: "push" });
  assert.equal(after.runAttempt, 2, "the next attempt of the same run");
  assert.equal(after.status, "queued");
  assert.equal(after.conclusion, null);
  // GitHub's refusals reach the caller as GitHubError: running already (403), unknown run (404)
  await assert.rejects(gh.rerunFailedJobs(run.id), (error) => error.status === 403);
  await assert.rejects(gh.rerunFailedJobs(run.id + 999), (error) => error.status === 404);
  // a malformed id never reaches the API
  const sent = fake.requests.length;
  for (const id of [0, -1, 1.5, "7", null, undefined]) {
    await assert.rejects(gh.rerunFailedJobs(id), /rerunFailedJobs: invalid workflow run id/);
  }
  assert.equal(fake.requests.length, sent);
});

test("rulesets CRUD", async (t) => {
  const { gh } = await setup(t);
  const created = await gh.createRuleset({ name: "release", enforcement: "active" });
  assert.equal(typeof created.id, "number");
  assert.equal((await gh.getRuleset(created.id)).name, "release");
  const updated = await gh.updateRuleset(created.id, { enforcement: "disabled" });
  assert.equal(updated.enforcement, "disabled");
  assert.deepEqual(
    (await gh.listRulesets()).map((r) => r.id),
    [created.id]
  );
});

test("getBranchRules: path, pagination, normalization", async (t) => {
  const { fake, gh } = await setup(t, { maxPerPage: 2 });
  const branch = "omni-queue/release-v3.8.54/b1-0123456789ab";
  const raw = (type, id) => ({
    type,
    ruleset_source_type: "Repository",
    ruleset_source: "acme/widget",
    ruleset_id: id,
    parameters: {},
  });
  fake.branchRules.set(branch, [
    raw("creation", 11),
    raw("update", 11),
    raw("deletion", 11),
    raw("non_fast_forward", 11),
    raw("pull_request", 12),
  ]);
  assert.deepEqual(await gh.getBranchRules(branch), [
    { type: "creation", rulesetId: 11 },
    { type: "update", rulesetId: 11 },
    { type: "deletion", rulesetId: 11 },
    { type: "non_fast_forward", rulesetId: 11 },
    { type: "pull_request", rulesetId: 12 },
  ]);
  const pages = fake.requests.filter((r) => r.path.startsWith("/rules/branches/"));
  assert.equal(pages.length, 3, "every page is read");
  assert.ok(pages.every((r) => r.method === "GET"));
  // The branch name is encoded segment by segment: its slashes stay path separators.
  assert.ok(pages.every((r) => r.path === `/rules/branches/${branch}`));
  assert.deepEqual(
    pages.map((r) => r.query.page ?? "1"),
    ["1", "2", "3"]
  );

  // A segment with a character that needs escaping is escaped, the separators are not.
  fake.requests.length = 0;
  await gh.getBranchRules("omni-queue/odd name");
  assert.equal(fake.requests[0].path, "/rules/branches/omni-queue/odd%20name");

  // No rule applies to a name: an empty list, not an error.
  assert.deepEqual(await gh.getBranchRules("feature/x"), []);
});

// ───────────────────────────── job logs and trees (M14 suspects) ─────────────────────────────

test("readJobLogTail follows GitHub's redirect without the token and keeps the log's tail from a line start", async (t) => {
  const { fake, gh } = await setup(t);
  const lines = Array.from({ length: 2000 }, (_, i) => `line ${String(i).padStart(4, "0")}`);
  fake.jobLogs.set(42, lines.join("\n"));
  const whole = await gh.readJobLogTail(42);
  assert.equal(whole, lines.join("\n"));
  const tail = await gh.readJobLogTail(42, { tailBytes: 100 });
  assert.ok(tail.length <= 100, tail);
  assert.ok(tail.startsWith("line "), "cut at a line start");
  assert.ok(tail.endsWith("line 1999"));
  const asked = fake.requests.filter((r) => r.path === "/actions/jobs/42/logs");
  assert.equal(asked.length, 2);
  assert.equal(asked[0].headers.authorization, `Bearer ${TOKEN}`);
  const downloads = fake.requests.filter((r) => r.path.startsWith("!/_blob/job-logs/42"));
  assert.equal(downloads.length, 2);
  for (const download of downloads) {
    assert.equal(download.headers.authorization, undefined, "the token never goes to the download");
  }
});

test("readJobLogTail refuses a log over maxBytes, a failed download and a redirect off https, without printing the download URL", async (t) => {
  const { fake, gh } = await setup(t);
  fake.jobLogs.set(7, "x".repeat(5000));
  await assert.rejects(gh.readJobLogTail(7, { maxBytes: 1000 }), (error) => {
    assert.ok(error instanceof GitHubError, "an error of the body is a GitHubError too");
    assert.match(error.message, /\/actions\/jobs\/7\/logs .*larger than 1000 bytes/);
    assert.doesNotMatch(error.message, /_blob|sig=/);
    return true;
  });
  await assert.rejects(gh.readJobLogTail(8), (error) => {
    assert.equal(error.status, 404);
    return true;
  });
  fake.jobLogs.set(9, "gone");
  fake.inject({ path: "!/_blob/job-logs/9", status: 404, body: { message: "BlobNotFound" } });
  await assert.rejects(gh.readJobLogTail(9), (error) => {
    assert.equal(error.status, 404);
    assert.match(error.message, /\/actions\/jobs\/9\/logs/);
    assert.doesNotMatch(error.message, /_blob|sig=/);
    return true;
  });
  fake.inject({
    path: "/actions/jobs/10/logs",
    status: 302,
    body: {},
    headers: { location: "http://elsewhere.invalid/log?sig=secret" },
  });
  await assert.rejects(gh.readJobLogTail(10), /unexpected location/);
});

test("listTreeFiles lists every file under a directory at a commit, [] when absent, and refuses a truncated tree", async (t) => {
  const { fake, gh } = await setup(t);
  const commit = fake.commitFiles({
    files: {
      "src/app/page.tsx": "a",
      "src/app/(dashboard)/dashboard/api-manager/page.tsx": "b",
      "src/app/api/v1/route.ts": "c",
      "src/lib/x.ts": "d",
      "src/apps.ts": "e",
    },
  });
  assert.deepEqual(await gh.listTreeFiles("src/app", commit), [
    "src/app/(dashboard)/dashboard/api-manager/page.tsx",
    "src/app/api/v1/route.ts",
    "src/app/page.tsx",
  ]);
  assert.deepEqual(await gh.listTreeFiles("src/none", commit), []);
  fake.inject({ path: /^\/git\/trees\//, status: 200, body: { tree: [], truncated: true } });
  await assert.rejects(gh.listTreeFiles("src/app", commit), /truncated/);
});

test("readJobLogTail stops at the caller's abort, naming the API path only", async (t) => {
  const { fake, gh } = await setup(t);
  fake.jobLogs.set(11, "log");
  fake.inject({ path: "!/_blob/job-logs/11", status: 200, body: {}, delayMs: 2000 });
  const controller = new AbortController();
  setTimeout(() => controller.abort(), 30);
  const started = Date.now();
  await assert.rejects(gh.readJobLogTail(11, { signal: controller.signal }), (error) => {
    assert.ok(error instanceof GitHubError);
    assert.match(error.message, /\/actions\/jobs\/11\/logs/);
    assert.doesNotMatch(error.message, /_blob|sig=/);
    return true;
  });
  assert.ok(Date.now() - started < 1500, "it did not wait for the slow download");
});

test("getFileContent and listTreeFiles with retry false: one attempt, a 5xx is not retried", async (t) => {
  const { fake, gh, sleeps } = await setup(t);
  const commit = fake.commitFiles({
    files: { "tests/unit/a.test.ts": "x", "src/app/page.tsx": "p" },
  });
  fake.inject({ path: "/contents/tests/unit/a.test.ts", status: 502, body: { message: "bad" } });
  await assert.rejects(
    gh.getFileContent("tests/unit/a.test.ts", commit, { retry: false }),
    (error) => error.status === 502
  );
  assert.deepEqual(sleeps, [], "no backoff, no second attempt");
  assert.equal(fake.requests.filter((r) => r.path === "/contents/tests/unit/a.test.ts").length, 1);
  fake.inject({ path: "/contents/src", status: 503, body: { message: "bad" } });
  await assert.rejects(
    gh.listTreeFiles("src/app", commit, { retry: false }),
    (error) => error.status === 503
  );
  assert.deepEqual(sleeps, []);
  // the default still retries
  fake.inject({ path: "/contents/tests/unit/a.test.ts", status: 502, body: { message: "bad" } });
  assert.equal((await gh.getFileContent("tests/unit/a.test.ts", commit)).content, "x");
  assert.equal(sleeps.length, 1);
});

test("a request's own timeoutMs and the caller's signal bound it", async (t) => {
  const { fake, gh } = await setup(t);
  const commit = fake.commitFiles({ files: { "tests/unit/a.test.ts": "x" } });
  fake.inject({ path: "/contents/tests/unit/a.test.ts", status: 200, body: {}, delayMs: 2000 });
  const started = Date.now();
  await assert.rejects(
    gh.getFileContent("tests/unit/a.test.ts", commit, { retry: false, timeoutMs: 50 }),
    /timed out after 50 ms/
  );
  assert.ok(Date.now() - started < 1500);
});

test("getFileContent and listTreeFiles refuse a path that would leave the repository, before any request", async (t) => {
  const { fake, gh } = await setup(t);
  const before = fake.requests.length;
  for (const path of [
    "../../../../orgs/acme/x.test.ts",
    "tests/../../x.test.ts",
    "/abs/x.test.ts",
    "./x",
  ]) {
    await assert.rejects(gh.getFileContent(path, sha("c")), /outside the repository/, path);
  }
  await assert.rejects(gh.listTreeFiles("../orgs/app", sha("c")), /outside the repository/);
  assert.equal(fake.requests.length, before, "no request was made");
});

test("trimTrailingSlashes: drops every trailing slash and nothing else", () => {
  assert.equal(trimTrailingSlashes("https://api.github.com///"), "https://api.github.com");
  assert.equal(trimTrailingSlashes("/api/v3//"), "/api/v3");
  assert.equal(trimTrailingSlashes("https://api.github.com"), "https://api.github.com");
  assert.equal(trimTrailingSlashes("/a//b/"), "/a//b");
  assert.equal(trimTrailingSlashes("///"), "");
  assert.equal(trimTrailingSlashes(""), "");
  const long = `${"/".repeat(50_000)}x`;
  assert.equal(trimTrailingSlashes(long), long, "a run of slashes before the end stays");
});

test("createGitHubClient: an apiUrl with trailing slashes sends requests without them", async (t) => {
  const fake = await startFakeGitHub({ token: TOKEN, actor: "omni-queue[bot]" });
  t.after(() => fake.close());
  const urls = [];
  const gh = createGitHubClient({
    token: TOKEN,
    repository: fake.repository,
    apiUrl: `${fake.url}///`,
    sleep: async () => {},
    fetchImpl: async (url, init) => {
      urls.push(String(url));
      return fetch(url, init);
    },
  });
  assert.equal(await gh.getAuthenticatedLogin(), "omni-queue[bot]");
  assert.deepEqual(urls, [`${fake.url}/user`]);
});

test("getWorkflowRun reads one run by id (GET /actions/runs/{id}): the current record, null when GitHub has none", async (t) => {
  const { fake, gh } = await setup(t);
  const run = fake.addWorkflowRun({
    headSha: sha("cand"),
    headBranch: "omni-queue/x",
    event: "push",
    checkSuiteId: 4242,
    status: "in_progress",
  });
  const from = fake.requests.length;
  assert.deepEqual(await gh.getWorkflowRun(run.id), {
    id: run.id,
    name: "CI",
    status: "in_progress",
    conclusion: null,
    htmlUrl: run.html_url,
    headSha: sha("cand"),
    headBranch: "omni-queue/x",
    event: "push",
    workflowId: null,
    checkSuiteId: 4242,
    runAttempt: 1,
  });
  assert.deepEqual(
    fake.requests.slice(from).map((r) => `${r.method} ${r.path}`),
    [`GET /actions/runs/${run.id}`],
    "one request, no filter: the run itself, not the filtered listing's index"
  );
  Object.assign(run, { status: "completed", conclusion: "success" });
  assert.equal((await gh.getWorkflowRun(run.id)).conclusion, "success");
  assert.equal(await gh.getWorkflowRun(987654), null, "404: no such run");
  const before = fake.requests.length;
  for (const bad of [0, -1, 1.5, "12", null, undefined, Number.MAX_SAFE_INTEGER + 1]) {
    await assert.rejects(gh.getWorkflowRun(bad), /getWorkflowRun: invalid workflow run id/);
  }
  assert.equal(fake.requests.length, before, "a refused id never reaches the API");
});

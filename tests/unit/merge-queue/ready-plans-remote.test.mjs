import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { runCli } from "../../../scripts/merge-queue/cli.mjs";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import { sha } from "./helpers/fake-github.mjs";

const BASE = "release/v3.8.56";
const NOW = "2026-12-06T15:00:00.000Z";
const PLAN_DIR = "pipeline/prs/1-analyzed";
const config = { ...loadConfig(), protectedSurfaceFromBase: false };
const head = (n) => sha(`head-${n}`);

function git(cwd, ...args) {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    env: {
      ...process.env,
      GIT_CONFIG_GLOBAL: "/dev/null",
      GIT_CONFIG_NOSYSTEM: "1",
      GIT_AUTHOR_NAME: "Queue Test",
      GIT_AUTHOR_EMAIL: "queue-test@example.com",
      GIT_COMMITTER_NAME: "Queue Test",
      GIT_COMMITTER_EMAIL: "queue-test@example.com",
      GIT_COMMITTER_DATE: NOW,
    },
  }).trim();
}

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), "omni-queue-remote-plans-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const checkout = join(dir, "OmniRoute");
  git(dir, "init", checkout);
  return {
    dir,
    common: git(checkout, "rev-parse", "--path-format=absolute", "--git-common-dir"),
    tasks: join(checkout, "_tasks"),
  };
}

function writePlan(plans, n) {
  mkdirSync(plans, { recursive: true });
  writeFileSync(
    join(plans, `${n}-review.plan.md`),
    `---\nverdict: merge-ready\nstars: 4\nhead: ${head(n)}\n---\n# Review\n`
  );
}

function cloneTasks({ dir, tasks }, seedPlans = []) {
  const origin = join(dir, "origin.git");
  const publisher = join(dir, "publisher");
  git(dir, "init", "--bare", "--initial-branch=main", origin);
  git(dir, "clone", origin, publisher);
  for (const n of seedPlans) writePlan(join(publisher, PLAN_DIR), n);
  git(publisher, "add", ".");
  git(publisher, "commit", "--allow-empty", "-m", "Seed review repository");
  git(publisher, "push", "origin", "main");
  git(dir, "clone", origin, tasks);
  return publisher;
}

/** A green PR page through the CLI's injected GitHub and SonarCloud boundaries. */
async function ready({ dir, common }, args, numbers = [11, 12]) {
  const checkRuns = config.prChecksRequired.map((name, id) => ({
    id,
    name,
    status: "completed",
    conclusion: "success",
    appSlug: "github-actions",
  }));
  const files = [{ path: "src/example.ts", additions: 1, deletions: 0, changeType: "MODIFIED" }];
  const nodes = [...numbers, 10].map((number) => ({
    number,
    title: `fix: change ${number}`,
    baseRefName: BASE,
    headRefOid: head(number),
    isCrossRepository: number !== 10,
    author: { login: number === 10 ? "diegosouzapw" : "contributor" },
    mergeable: "MERGEABLE",
    mergeStateStatus: "CLEAN",
    changedFiles: files.length,
    files: { nodes: files },
    commits: {
      nodes: [
        {
          commit: {
            statusCheckRollup: {
              contexts: { nodes: checkRuns.map((run) => ({ ...run, __typename: "CheckRun" })) },
            },
          },
        },
      ],
    },
  }));
  const stdout = [];
  const stderr = [];
  const gitTrace = join(dir, "git.trace");
  const previousTrace = process.env.GIT_TRACE;
  process.env.GIT_TRACE = gitTrace;
  try {
    const exit = await runCli(["ready", "--base", BASE, ...args], {
      config,
      now: () => NOW,
      readyDir: join(dir, "ready"),
      out: (line) => stdout.push(line),
      err: (line) => stderr.push(line),
      chain: null,
      exec: async (cmd, argv) => {
        assert.equal(cmd, "git");
        assert.deepEqual(argv, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
        return { stdout: common };
      },
      gh: {
        owner: "example",
        repo: "OmniRoute",
        request: async (method, path) => {
          assert.deepEqual([method, path], ["GET", "/rate_limit"]);
          return {
            data: { resources: { core: { remaining: 5000 }, graphql: { remaining: 5000 } } },
          };
        },
        listIssues: async () => [],
        getFileContent: async () => null,
        listCheckRuns: async () => checkRuns,
        listPullFileManifest: async () => ({
          files: files.map((file) => file.path),
          listed: files.length,
          classFiles: files,
        }),
      },
      graphql: async () => ({
        rateLimit: { cost: 1, remaining: 4999 },
        repository: {
          ref: { target: { oid: sha("tip") } },
          pullRequests: { totalCount: nodes.length, pageInfo: { hasNextPage: false }, nodes },
        },
      }),
      fetch: async () => ({ ok: true, json: async () => ({ paging: { total: 0 } }) }),
    });
    assert.equal(exit, 0, stderr.join("\n"));
  } finally {
    if (previousTrace === undefined) delete process.env.GIT_TRACE;
    else process.env.GIT_TRACE = previousTrace;
  }
  const listPath = stdout.find((line) => line.startsWith("list: ")).slice("list: ".length);
  const list = JSON.parse(readFileSync(listPath, "utf8"));
  return {
    list,
    items: list.items.map((item) => item.number),
    stdout,
    stderr,
    trace: existsSync(gitTrace) ? readFileSync(gitTrace, "utf8") : "",
  };
}

test("(a) ready --external fetches a merge-ready plan published after _tasks was cloned", async (t) => {
  const repos = fixture(t);
  const publisher = cloneTasks(repos);
  const oldHead = git(repos.tasks, "rev-parse", "HEAD");
  writePlan(join(publisher, PLAN_DIR), 11);
  git(publisher, "add", PLAN_DIR);
  git(publisher, "commit", "-m", "Publish merge-ready plan");
  git(publisher, "tag", "published-plan");
  git(publisher, "push", "origin", "main");
  git(publisher, "push", "origin", "refs/tags/published-plan");

  const result = await ready(repos, ["--external"]);

  assert.deepEqual(result.items, [11]);
  assert.equal(result.list.withoutReview, 1);
  assert.equal(result.list.items[0].review.reviewedHead, head(11));
  assert.deepEqual(result.stderr, []);
  assert.equal([...result.trace.matchAll(/built-in: git fetch\b/g)].length, 1);
  assert.equal(git(repos.tasks, "rev-parse", "origin/main"), git(publisher, "rev-parse", "HEAD"));
  assert.equal(git(repos.tasks, "rev-parse", "HEAD"), oldHead);
  assert.equal(git(repos.tasks, "tag", "--list"), "");
  assert.equal(existsSync(join(repos.tasks, PLAN_DIR)), false);
});

test("(b) ready --external counts a disk-only or local-only plan as without a review", async (t) => {
  const repos = fixture(t);
  cloneTasks(repos);
  writePlan(join(repos.tasks, PLAN_DIR), 12);
  git(repos.tasks, "add", PLAN_DIR);
  git(repos.tasks, "commit", "-m", "Keep this plan on local main");
  writePlan(join(repos.tasks, PLAN_DIR), 11);

  const result = await ready(repos, ["--external"]);

  assert.equal(result.list.withoutReview, 2);
  assert.deepEqual(result.items, []);
  assert.match(result.stdout.join("\n"), /^Without a review .*: 2$/m);
  assert.deepEqual(result.stderr, []);
});

test("(c) a failed fetch warns once with the existing origin/main SHA and commit date", async (t) => {
  const repos = fixture(t);
  cloneTasks(repos, [11]);
  const short = git(repos.tasks, "rev-parse", "origin/main").slice(0, 12);
  git(repos.tasks, "remote", "set-url", "origin", join(repos.dir, "missing.git"));

  const result = await ready(repos, ["--external"], [11]);

  assert.deepEqual(result.items, [11]);
  assert.equal(result.stderr.length, 1);
  assert.match(result.stderr[0], new RegExp(`^warning: .*fetch.*origin/main ${short}.*2026-12-06`));
});

test("(d) a non-repository _tasks warns once and ignores plans even inside a Git checkout", async (t) => {
  const repos = fixture(t);
  writePlan(join(repos.tasks, PLAN_DIR), 11);

  const result = await ready(repos, ["--external"], [11]);

  assert.equal(result.list.withoutReview, 1);
  assert.deepEqual(result.items, []);
  assert.equal(result.stderr.length, 1);
  assert.match(result.stderr[0], /^warning: .*_tasks.*no review plans/i);
  assert.doesNotMatch(result.trace, /built-in: git fetch\b/);
});

test("(e) --plans reads the explicit directory without fetching _tasks", async (t) => {
  const repos = fixture(t);
  const plans = join(repos.dir, "explicit plans");
  writePlan(plans, 11);

  const result = await ready(repos, ["--external", "--plans", plans], [11]);

  assert.deepEqual(result.items, [11]);
  assert.equal(result.list.withoutReview, 0);
  assert.deepEqual(result.stderr, []);
  assert.equal(result.trace, "");
});

test("(f) ready without --external runs no Git command in _tasks", async (t) => {
  const repos = fixture(t);
  cloneTasks(repos, [11]);
  const result = await ready(repos, [], [11]);

  assert.deepEqual(result.items, [10]);
  assert.equal(result.list.withoutReview, 0);
  assert.deepEqual(result.stderr, []);
  assert.equal(result.trace, "");
});

test("a missing _tasks or missing origin/main warns once and leaves external PRs unreviewed", async (t) => {
  for (const scenario of ["missing directory", "missing ref"]) {
    await t.test(scenario, async (t) => {
      const repos = fixture(t);
      if (scenario === "missing ref") {
        git(repos.dir, "init", "--initial-branch=main", repos.tasks);
        git(repos.tasks, "remote", "add", "origin", join(repos.dir, "missing.git"));
        writePlan(join(repos.tasks, PLAN_DIR), 11);
      }

      const result = await ready(repos, ["--external"], [11]);

      assert.equal(result.list.withoutReview, 1);
      assert.deepEqual(result.items, []);
      assert.equal(result.stderr.length, 1);
      assert.match(result.stderr[0], /^warning: .*_tasks.*no review plans/i);
    });
  }
});

test("an unreadable plan blob warns by filename and leaves its PR unreviewed", async (t) => {
  const repos = fixture(t);
  cloneTasks(repos, [11, 12]);
  const name = "11-review.plan.md";
  const blob = git(repos.tasks, "rev-parse", `origin/main:${PLAN_DIR}/${name}`);
  rmSync(join(repos.tasks, ".git", "objects", blob.slice(0, 2), blob.slice(2)));
  git(repos.tasks, "remote", "set-url", "origin", join(repos.dir, "missing.git"));

  const result = await ready(repos, ["--external"]);

  assert.deepEqual(result.items, [12]);
  assert.equal(result.list.withoutReview, 1);
  assert.equal(result.stderr.length, 2);
  assert.match(result.stderr[1], /^warning: #11: could not read review plan "11-review\.plan\.md"/);
});

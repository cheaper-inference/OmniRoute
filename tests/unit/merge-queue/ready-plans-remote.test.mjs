import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { runCli } from "../../../scripts/merge-queue/cli.mjs";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import { sha } from "./helpers/fake-github.mjs";

const BASE = "release/v3.8.56";
const NOW = "2026-12-06T15:00:00.000Z";
const PLAN_DIR = "pipeline/prs/1-analyzed";
const ORIGIN_MAIN = "refs/remotes/origin/main";
const config = { ...loadConfig(), protectedSurfaceFromBase: false };
const head = (n) => sha(`head-${n}`);
const localGitEnv = execFileSync("git", ["rev-parse", "--local-env-vars"], { encoding: "utf8" })
  .trim()
  .split("\n");
const isolatedGitEnv = {
  ...Object.fromEntries(localGitEnv.map((key) => [key, undefined])),
  GIT_CONFIG_GLOBAL: "/dev/null",
  GIT_CONFIG_NOSYSTEM: "1",
  GIT_AUTHOR_NAME: "Queue Test",
  GIT_AUTHOR_EMAIL: "queue-test@example.com",
  GIT_COMMITTER_NAME: "Queue Test",
  GIT_COMMITTER_EMAIL: "queue-test@example.com",
  GIT_COMMITTER_DATE: NOW,
};

function git(cwd, ...args) {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, ...isolatedGitEnv },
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

function writePlan(plans, n, verdict = "merge-ready") {
  mkdirSync(plans, { recursive: true });
  writeFileSync(
    join(plans, `${n}-review.plan.md`),
    `---\nverdict: ${verdict}\nstars: 4\nhead: ${head(n)}\n---\n# Review\n`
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
  git(publisher, "push", "origin", "refs/heads/main");
  git(dir, "clone", origin, tasks);
  return publisher;
}

function publishPlan(publisher, n) {
  writePlan(join(publisher, PLAN_DIR), n);
  git(publisher, "add", PLAN_DIR);
  git(publisher, "commit", "-m", "Publish merge-ready plan");
  git(publisher, "push", "origin", "refs/heads/main");
  return git(publisher, "rev-parse", "HEAD");
}

function refs(repo) {
  // A symbolic ref's target name stays the same when the target's OID changes.
  const lines = git(
    repo,
    "for-each-ref",
    "--format=%(refname)%09%(if)%(symref)%(then)%(symref)%(else)%(objectname)%(end)"
  );
  return Object.fromEntries(lines.split("\n").map((line) => line.split("\t")));
}

/** A green PR page through the CLI's injected GitHub and SonarCloud boundaries. */
async function ready({ dir, common }, args, numbers = [11, 12], env = {}) {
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
  const gitEnv = { ...isolatedGitEnv, GIT_TRACE: gitTrace, ...env };
  const previousEnv = Object.entries(gitEnv).map(([key, value]) => {
    const previous = process.env[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
    return [key, previous];
  });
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
    for (const [key, value] of previousEnv) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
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
  const publisher = cloneTasks(repos, [99]);
  const oldHead = git(repos.tasks, "rev-parse", "HEAD");
  const indexPath = join(repos.tasks, ".git", "index");
  const fetchHead = join(repos.tasks, ".git", "FETCH_HEAD");
  const beforeIndex = readFileSync(indexPath);
  const beforeRefs = refs(repos.tasks);
  assert.equal(existsSync(fetchHead), false);
  const published = publishPlan(publisher, 11);
  git(publisher, "tag", "published-plan");
  git(publisher, "push", "origin", "refs/tags/published-plan");

  const result = await ready(repos, ["--external"]);

  assert.deepEqual(result.items, [11]);
  assert.equal(result.list.withoutReview, 1);
  assert.equal(result.list.items[0].review.reviewedHead, head(11));
  assert.deepEqual(result.stderr, []);
  assert.equal([...result.trace.matchAll(/built-in: git fetch\b/g)].length, 1);
  assert.equal(git(repos.tasks, "rev-parse", "origin/main"), published);
  assert.equal(git(repos.tasks, "rev-parse", "HEAD"), oldHead);
  assert.deepEqual(readFileSync(indexPath), beforeIndex);
  assert.equal(existsSync(fetchHead), false);
  assert.deepEqual(refs(repos.tasks), { ...beforeRefs, [ORIGIN_MAIN]: published });
  assert.equal(existsSync(join(repos.tasks, PLAN_DIR, "11-review.plan.md")), false);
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
  writePlan(join(repos.tasks, PLAN_DIR), 11, "fix-in-place");
  const short = git(repos.tasks, "rev-parse", "origin/main").slice(0, 12);
  git(repos.tasks, "remote", "set-url", "origin", join(repos.dir, "missing.git"));

  const result = await ready(repos, ["--external"], [11]);

  assert.deepEqual(result.items, [11]);
  assert.equal(result.list.items[0].review.verdict, "merge-ready");
  assert.equal(result.stderr.length, 1);
  assert.match(result.stderr[0], new RegExp(`^warning: .*fetch.*origin/main ${short}.*2026-12-06`));
});

test("fetch skips configured bundles and commit-graph writes", async (t) => {
  const repos = fixture(t);
  const publisher = cloneTasks(repos);
  const beforeRefs = refs(repos.tasks);
  const published = publishPlan(publisher, 11);
  const bundle = join(repos.dir, "plans.bundle");
  git(publisher, "bundle", "create", bundle, "refs/heads/main");
  git(repos.tasks, "config", "fetch.bundleURI", bundle);
  git(repos.tasks, "config", "fetch.writeCommitGraph", "true");
  const objects = join(repos.tasks, ".git", "objects");

  const result = await ready(repos, ["--external"], [11]);

  assert.deepEqual(result.items, [11]);
  assert.deepEqual(result.stderr, []);
  assert.deepEqual(
    {
      refs: refs(repos.tasks),
      commitGraph: existsSync(join(objects, "info", "commit-graph")),
      splitCommitGraph: existsSync(join(objects, "info", "commit-graphs")),
    },
    {
      refs: { ...beforeRefs, [ORIGIN_MAIN]: published },
      commitGraph: false,
      splitCommitGraph: false,
    }
  );
});

test("fetch keeps caller command-line configuration and overrides an inherited bundle URI", async (t) => {
  const repos = fixture(t);
  const publisher = cloneTasks(repos);
  const beforeRefs = refs(repos.tasks);
  const published = publishPlan(publisher, 11);
  const bundle = join(repos.dir, "plans.bundle");
  git(publisher, "bundle", "create", bundle, "refs/heads/main");
  const tracePath = join(repos.dir, "git-trace2.json");
  const header = "http.https://queue.example/.extraheader";
  const result = await ready(repos, ["--external"], [11], {
    GIT_CONFIG_COUNT: "1",
    GIT_CONFIG_KEY_0: header,
    GIT_CONFIG_VALUE_0: "X-Queue-Test: synthetic",
    GIT_CONFIG_PARAMETERS: `'queue.caller=synthetic' 'fetch.bundleURI=${bundle.replaceAll("'", "'\\''")}'`,
    GIT_TRACE2_CONFIG_PARAMS: `${header},queue.caller,fetch.bundleuri`,
    GIT_TRACE2_EVENT: tracePath,
  });

  assert.deepEqual(result.items, [11]);
  assert.deepEqual(result.stderr, []);
  const events = readFileSync(tracePath, "utf8").trim().split("\n").map(JSON.parse);
  const fetch = events.find((event) => event.event === "cmd_name" && event.hierarchy === "fetch");
  assert.ok(fetch, "expected a local Git fetch in the trace");
  const commandConfig = events.filter(
    (event) => event.sid === fetch.sid && event.event === "def_param" && event.scope === "command"
  );
  assert.deepEqual(Object.fromEntries(commandConfig.map(({ param, value }) => [param, value])), {
    [header]: "X-Queue-Test: synthetic",
    "queue.caller": "synthetic",
    "fetch.bundleuri": "",
  });
  assert.deepEqual(refs(repos.tasks), { ...beforeRefs, [ORIGIN_MAIN]: published });
});

test("signed origin/main plans and fallback metadata are readable with inherited log.showSignature", async (t) => {
  const repos = fixture(t);
  const publisher = cloneTasks(repos);
  const key = join(repos.dir, "signing-key");
  execFileSync("ssh-keygen", ["-q", "-t", "ed25519", "-N", "", "-f", key]);
  const allowedSigners = join(repos.dir, "allowed-signers");
  writeFileSync(allowedSigners, `queue-test@example.com ${readFileSync(`${key}.pub`, "utf8")}`);
  git(publisher, "config", "gpg.format", "ssh");
  git(publisher, "config", "user.signingKey", key);
  git(publisher, "config", "commit.gpgSign", "true");
  const published = publishPlan(publisher, 11);
  assert.match(
    git(publisher, "cat-file", "commit", published),
    /^gpgsig -----BEGIN SSH SIGNATURE-----$/m
  );
  git(repos.tasks, "config", "gpg.ssh.allowedSignersFile", allowedSigners);

  const env = {
    GIT_CONFIG_COUNT: "1",
    GIT_CONFIG_KEY_0: "log.showSignature",
    GIT_CONFIG_VALUE_0: "true",
  };
  const result = await ready(repos, ["--external"], [11], env);

  assert.deepEqual(result.items, [11]);
  assert.deepEqual(result.stderr, []);

  git(repos.tasks, "remote", "set-url", "origin", join(repos.dir, "missing.git"));
  const cached = await ready(repos, ["--external"], [11], env);

  assert.deepEqual(cached.items, [11]);
  assert.deepEqual(cached.stderr, [
    `warning: could not fetch _tasks origin main; reading plans from origin/main ${published.slice(0, 12)} (2026-12-06)`,
  ]);
});

test("local replacement blobs cannot change a published plan's verdict", async (t) => {
  const repos = fixture(t);
  cloneTasks(repos, [11]);
  const path = `${PLAN_DIR}/11-review.plan.md`;
  const published = git(repos.tasks, "rev-parse", `${ORIGIN_MAIN}:${path}`);
  writePlan(join(repos.tasks, PLAN_DIR), 11, "fix-in-place");
  const replacement = git(repos.tasks, "hash-object", "-w", path);
  git(repos.tasks, "replace", published, replacement);
  assert.match(git(repos.tasks, "cat-file", "blob", published), /verdict: fix-in-place/);

  const result = await ready(repos, ["--external"], [11]);

  assert.deepEqual(result.items, [11]);
  assert.equal(result.list.items[0].review.verdict, "merge-ready");
  assert.deepEqual(result.stderr, []);
});

test("a symbolic origin/main warns once and leaves its local target untouched", async (t) => {
  const repos = fixture(t);
  const publisher = cloneTasks(repos, [11]);
  git(repos.tasks, "branch", "draft");
  git(repos.tasks, "symbolic-ref", ORIGIN_MAIN, "refs/heads/draft");
  const beforeRefs = refs(repos.tasks);
  publishPlan(publisher, 12);

  const result = await ready(repos, ["--external"]);

  assert.deepEqual(refs(repos.tasks), beforeRefs);
  assert.doesNotMatch(result.trace, /built-in: git fetch\b/);
  assert.deepEqual(result.items, []);
  assert.equal(result.list.withoutReview, 2);
  assert.deepEqual(result.stderr, [
    "warning: _tasks origin/main is a symbolic ref; no review plans read",
  ]);
});

test("an error inspecting origin/main warns once and skips the fetch", async (t) => {
  const repos = fixture(t);
  cloneTasks(repos, [11]);
  // A malformed loose ref makes symbolic-ref fail even with --no-recurse.
  const refPath = join(repos.tasks, ".git", ORIGIN_MAIN);
  mkdirSync(join(repos.tasks, ".git", "refs", "remotes", "origin"), { recursive: true });
  writeFileSync(refPath, "malformed\n");
  assert.throws(() => git(repos.tasks, "symbolic-ref", "-q", "--no-recurse", ORIGIN_MAIN), {
    status: 128,
  });

  const result = await ready(repos, ["--external"], [11]);

  assert.match(
    result.trace,
    /built-in: git symbolic-ref -q --no-recurse refs\/remotes\/origin\/main/
  );
  assert.doesNotMatch(result.trace, /built-in: git fetch\b/);
  assert.deepEqual(result.items, []);
  assert.equal(result.list.withoutReview, 1);
  assert.deepEqual(result.stderr, [
    "warning: _tasks could not inspect origin/main; no review plans read",
  ]);
});

test("an older tag named main does not shadow the published branch", async (t) => {
  const repos = fixture(t);
  const publisher = cloneTasks(repos);
  git(publisher, "tag", "main");
  git(publisher, "push", "origin", "refs/tags/main");
  const published = publishPlan(publisher, 11);

  const result = await ready(repos, ["--external"], [11]);

  assert.deepEqual(result.items, [11]);
  assert.deepEqual(result.stderr, []);
  assert.equal(git(repos.tasks, "rev-parse", ORIGIN_MAIN), published);
});

test("fetch stores new objects in _tasks despite an inherited GIT_OBJECT_DIRECTORY", async (t) => {
  const repos = fixture(t);
  const publisher = cloneTasks(repos);
  const published = publishPlan(publisher, 11);
  const externalObjects = join(repos.common, "objects");
  const before = readdirSync(externalObjects, { recursive: true }).sort();

  const result = await ready(repos, ["--external"], [11], {
    GIT_OBJECT_DIRECTORY: externalObjects,
  });

  assert.deepEqual(readdirSync(externalObjects, { recursive: true }).sort(), before);
  assert.equal(git(repos.tasks, "rev-parse", ORIGIN_MAIN), published);
  assert.match(
    git(repos.tasks, "show", `${published}:${PLAN_DIR}/11-review.plan.md`),
    /merge-ready/
  );
  assert.deepEqual(result.items, [11]);
  assert.deepEqual(result.stderr, []);
});

test("an unreadable plan tree after a failed fetch leaves the source unavailable", async (t) => {
  const repos = fixture(t);
  cloneTasks(repos, [11]);
  const tree = git(repos.tasks, "rev-parse", `origin/main:${PLAN_DIR}`);
  rmSync(join(repos.tasks, ".git", "objects", tree.slice(0, 2), tree.slice(2)));
  git(repos.tasks, "remote", "set-url", "origin", join(repos.dir, "missing.git"));

  const result = await ready(repos, ["--external"], [11]);

  assert.deepEqual(result.items, []);
  assert.equal(result.list.withoutReview, 1);
  assert.match(result.stdout.join("\n"), /^Without a review .*: 1$/m);
  assert.deepEqual(result.stderr, [
    "warning: _tasks has an unreadable origin/main plan tree; no review plans read",
  ]);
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

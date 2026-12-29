// omni-queue block approval (scripts/merge-queue/ready.mjs): `ready` and `approve` through the
// CLI against the fake GitHub (REST), a GraphQL resolver over the fake's state and a /rate_limit
// stub (both served through the client's fetchImpl, so the client's request counter sees every
// request), with the chain checker and the SonarCloud fetch replaced by fakes; and the git chain
// check itself against real throwaway repositories.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import { runCli } from "../../../scripts/merge-queue/cli.mjs";
import { commentMarker } from "../../../scripts/merge-queue/contracts.mjs";
import { createGit } from "../../../scripts/merge-queue/gitexec.mjs";
import { createGitHubClient } from "../../../scripts/merge-queue/github.mjs";
import {
  CACHE_SCHEMA,
  RATE_FLOOR,
  READY_SCHEMA,
  checkChain,
  createChainChecker,
  createRequestCounter,
  defaultReadyDir,
  fetchBasePulls,
  fetchLabeledPulls,
  graphqlVia,
  mergeTreeProbe,
  parseHolds,
  reviewHeadState,
  reviewOf,
  touchesAgentSurface,
} from "../../../scripts/merge-queue/ready.mjs";
import { sha, startFakeGitHub } from "./helpers/fake-github.mjs";

const BASE = "release/v3.8.55";
const TIP = sha("tip");
const NOW = "2026-11-29T18:00:00.000Z";
// protectedSurfaceFromBase pinned off (protectedPaths judged on the PR's own file list) for the
// tests that are not about it; the landing-diff tests turn it on (landingConfig, the shipped rule).
const config = { ...loadConfig(), protectedSurfaceFromBase: false };
const landingConfig = { ...config, protectedSurfaceFromBase: true };
const GATES = config.prChecksRequired;
const MERGEABLE = { true: "MERGEABLE", false: "CONFLICTING" };

function tempDir(t, prefix) {
  const dir = mkdtempSync(join(tmpdir(), prefix));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

/**
 * GraphQL answers for the ready and approve queries, read from the fake's raw pulls, files and check runs;
 * `tipOf()` is the base tip the pages report.
 */
function graphqlFrom(fake, tipOf = () => TIP) {
  return ({ query, variables: v }) => {
    if (query.includes("OmniQueueMergeable")) return mergeableFrom(fake, query);
    const labeledOnly = query.includes("OmniQueueApproveLabeled");
    const labels = labeledOnly && query.includes("labels: $labels") ? v.labels : [];
    const oldestFirst = query.includes("orderBy: {field: CREATED_AT, direction: ASC}");
    const open = [...fake.pulls.values()]
      .filter((p) => p.state === "open" && p.base.ref === v.base)
      .filter((p) => labels.every((label) => p.labels.some((l) => l.name === label)))
      .sort(
        (a, b) => (oldestFirst && a.created_at.localeCompare(b.created_at)) || a.number - b.number
      );
    const start = v.after ? Number(v.after) : 0;
    const nodes = open.slice(start, start + v.first).map((p) => {
      const files = fake.files.get(p.number) ?? [];
      const paths = { nodes: files.slice(0, 100).map((f) => ({ path: f.filename })) };
      if (labeledOnly) return { number: p.number, headRefOid: p.head.sha, files: paths };
      const fileNodes = query.includes("additions deletions changeType")
        ? files.slice(0, 100).map((f) => ({
            path: f.filename,
            additions: f.additions,
            deletions: f.deletions,
            changeType: f.status?.toUpperCase(),
          }))
        : paths.nodes;
      const contexts = (fake.checkRuns.get(p.head.sha) ?? []).map((r) => ({
        __typename: "CheckRun",
        name: r.name,
        status: r.status.toUpperCase(),
        conclusion: r.conclusion ? r.conclusion.toUpperCase() : null,
      }));
      return {
        number: p.number,
        title: p.title,
        isDraft: p.draft,
        baseRefName: p.base.ref,
        headRefOid: p.head.sha,
        isCrossRepository: p.head.repo?.full_name !== fake.repository,
        mergeable: MERGEABLE[String(p.mergeable)] ?? "UNKNOWN",
        mergeStateStatus: String(p.mergeable_state).toUpperCase(),
        changedFiles: p.changed_files ?? files.length,
        author: p.user.login.endsWith("[bot]")
          ? { __typename: "Bot", login: p.user.login.slice(0, -5) }
          : { __typename: "User", login: p.user.login },
        labels: { nodes: p.labels.slice(0, 20).map((l) => ({ name: l.name })) },
        files: { nodes: fileNodes },
        commits: {
          nodes: [
            {
              commit: {
                statusCheckRollup: {
                  contexts: { pageInfo: { hasNextPage: false }, nodes: contexts },
                },
              },
            },
          ],
        },
      };
    });
    const end = start + v.first;
    return {
      data: {
        rateLimit: { cost: labeledOnly ? 2 : 3, remaining: 4900 },
        repository: {
          ref: { target: { oid: tipOf() } },
          pullRequests: {
            totalCount: open.length,
            pageInfo: { hasNextPage: end < open.length, endCursor: String(end) },
            nodes,
          },
        },
      },
    };
  };
}

/** Answers of the mergeability re-query: one alias pN per PR. */
function mergeableFrom(fake, query) {
  const repository = {};
  for (const [, n] of query.matchAll(/p(\d+): pullRequest/g)) {
    const p = fake.pulls.get(Number(n));
    repository[`p${n}`] = p && {
      number: p.number,
      headRefOid: p.head.sha,
      mergeable: MERGEABLE[String(p.mergeable)] ?? "UNKNOWN",
      mergeStateStatus: String(p.mergeable_state).toUpperCase(),
    };
  }
  return { data: { rateLimit: { cost: 1, remaining: 4900 }, repository } };
}

const jsonResponse = (body) =>
  new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });

/** A chain checker that records its calls; `verdict(input)` decides each check. */
function fakeChain(fake, verdict = () => ({ clean: true, skipped: [] })) {
  const calls = { prepare: [], check: [] };
  return {
    calls,
    prepare(input) {
      calls.prepare.push(input);
      const current = (p) => fake.pulls.get(p.n)?.head.sha === p.head;
      const heads = Object.fromEntries(input.prs.map((p) => [p.n, current(p) ? p.head : null]));
      return { tipSha: input.tipSha, heads };
    },
    check(input) {
      calls.check.push(input);
      return verdict(input);
    },
  };
}

async function setup(t, { sonar = {}, config: cliConfig = config, maxRetries, client = {} } = {}) {
  const fake = await startFakeGitHub({ token: "ready-token", now: () => NOW });
  t.after(() => fake.close());
  // A real --class run reads this file from the default branch. Seed it only when the local
  // policy is on, so those tests exercise the matching case unless they publish another file.
  if (cliConfig.approvalClasses?.enabled === true) {
    fake.commitFiles({
      branch: fake.repoInfo.default_branch,
      files: { "config/merge-queue/config.json": JSON.stringify(cliConfig) },
    });
  }
  let tip = TIP;
  fake.refs.set(`heads/${BASE}`, tip);
  const resolver = graphqlFrom(fake, () => tip);
  // Answers of GET /rate_limit, in order (the last one repeats).
  const rates = [{ core: 5000, graphql: 5000 }];
  // Overrides of the next GraphQL answers (null or nothing = answered normally), and page sizes.
  const graphqlFailures = [];
  const graphqlRequests = [];
  const pageSizes = [];
  let rateCalls = 0;
  const transport = async (url, init) => {
    const path = new URL(url).pathname;
    if (path === "/graphql") {
      const body = JSON.parse(init.body);
      graphqlRequests.push(body);
      pageSizes.push(body.variables.first);
      const failure = graphqlFailures.shift();
      if (failure instanceof Error) throw failure;
      if (typeof failure === "function") return jsonResponse(failure(resolver(body)));
      if (failure === "malformed") return jsonResponse({ data: { rateLimit: { cost: 0 } } });
      if (failure) return new Response("<html>Bad Gateway</html>", { status: failure });
      return jsonResponse(resolver(body));
    }
    if (path === "/rate_limit") {
      const r = rates[Math.min(rateCalls++, rates.length - 1)];
      return jsonResponse({
        resources: { core: { remaining: r.core }, graphql: { remaining: r.graphql } },
      });
    }
    return globalThis.fetch(url, init);
  };
  const counter = createRequestCounter();
  const gh = createGitHubClient({
    token: "ready-token",
    repository: fake.repository,
    apiUrl: fake.url,
    maxRetries,
    fetchImpl: counter.wrap(transport),
    // Options of the REST client itself, such as its clock (nowMs) and its sleep.
    ...client,
  });
  const outDir = tempDir(t, "omni-queue-ready-");
  const lines = { out: [], err: [] };
  const fetch = async (url) => {
    const n = Number(new URL(url).searchParams.get("pullRequest"));
    if (sonar[n] === "down") throw new Error("network down");
    return { ok: true, json: async () => ({ paging: { total: sonar[n] ?? 0 } }) };
  };
  const chain = fakeChain(fake);
  const run = (argv, extra = {}) => {
    lines.out.length = 0;
    lines.err.length = 0;
    return runCli(argv, {
      gh,
      config: cliConfig,
      now: () => NOW,
      out: (l) => lines.out.push(l),
      err: (l) => lines.err.push(l),
      exec: async () => ({ stdout: "" }),
      chain,
      fetch,
      outDir,
      counter,
      readyDir: outDir,
      sleep: async () => {},
      ...extra,
    });
  };
  /** Answers of the next GET /rate_limit calls, from now on (the last one repeats). */
  const setRates = (...list) => {
    rates.splice(0, rates.length, ...list);
    rateCalls = 0;
  };
  return {
    fake,
    gh,
    lines,
    run,
    outDir,
    chain,
    counter,
    setRates,
    /** The base tip the next GraphQL pages report. */
    setTip: (next) => {
      tip = next;
      fake.refs.set(`heads/${BASE}`, tip);
    },
    rateCalls: () => rateCalls,
    graphqlFailures,
    graphqlRequests,
    pageSizes,
  };
}

/** An open PR on BASE whose PR gates are green on its head (fork: true = an external fork). */
function readyPull(
  fake,
  number,
  { files = [`src/f${number}.ts`], gates = "success", fork = false, ...rest } = {}
) {
  const pull = fake.addPull({
    number,
    title: `feat: change ${number}`,
    user: { login: fork ? "KiaroSama" : "diegosouzapw" },
    base: { ref: BASE },
    head: { sha: sha(`head-${number}`), ...(fork ? { repo: { full_name: "kiaro/widget" } } : {}) },
    ...rest,
  });
  fake.files.set(
    number,
    files.map((filename) => ({ filename, status: "modified", additions: 1, deletions: 0 }))
  );
  for (const name of GATES) fake.addCheckRun(pull.head.sha, { name, conclusion: gates });
  return pull;
}

const listFile = (outDir) => {
  const names = readdirSync(outDir).filter((f) => f.startsWith("ready-") && f.endsWith(".json"));
  return names.length ? join(outDir, names.sort((a, b) => a.localeCompare(b)).at(-1)) : null;
};
const readList = (outDir) => JSON.parse(readFileSync(listFile(outDir), "utf8"));
const readMd = (outDir) => readFileSync(listFile(outDir).replace(/\.json$/, ".md"), "utf8");
const labelPosts = (fake) =>
  fake.requests
    .filter((r) => r.method === "POST" && /^\/issues\/\d+\/labels$/.test(r.path))
    .map((r) => `${r.path.split("/")[2]}:${r.body.labels.join(",")}`);
const fileReads = (fake) =>
  fake.requests.filter((r) => /^\/pulls\/\d+\/files$/.test(r.path)).map((r) => r.path);
/** The landing diffs read so far (GET /compare/<tip>...<head>), in order. */
const landingReads = (fake) =>
  fake.requests.filter((r) => r.path.startsWith("/compare/")).map((r) => r.path);
const landingPath = (n, tip = TIP) => `/compare/${tip}...${sha(`head-${n}`)}`;
/**
 * Answer the next read of PR `n`'s landing diff with `files` instead of the PR's own file list
 * (what the fake answers by default), compared against `baseSha`.
 */
function landingDiff(fake, n, files, { baseSha = TIP, tip = TIP } = {}) {
  fake.inject({
    method: "GET",
    path: landingPath(n, tip),
    status: 200,
    body: {
      base_commit: { sha: baseSha },
      merge_base_commit: { sha: baseSha },
      files: files.map((filename) => ({ filename, status: "modified" })),
    },
  });
}
/** The labels approve applied to PR `n`, in order. */
const labelsAppliedTo = (fake, n) =>
  labelPosts(fake)
    .filter((post) => post.startsWith(`${n}:`))
    .map((post) => post.slice(`${n}:`.length));

// ───────────────────────────── ready ─────────────────────────────

test("ready lists our own unlabeled PRs that could take the label, pinned to their heads", async (t) => {
  const { fake, run, lines, outDir, chain } = await setup(t, { sonar: { 14: 3 } });
  readyPull(fake, 10);
  readyPull(fake, 11, { files: ["scripts/merge-queue/tick.mjs"] });
  readyPull(fake, 12, { files: ["AGENTS.md"] });
  readyPull(fake, 13, { fork: true });
  const codeql = readyPull(fake, 14, { files: ["src/f10.ts"] });
  fake.addCheckRun(codeql.head.sha, {
    name: "CodeQL",
    conclusion: "neutral",
    output: { title: "1 new alert including 1 medium severity", summary: null, text: null },
  });
  readyPull(fake, 15, { user: { login: "dependabot[bot]" } });
  readyPull(fake, 20, { gates: "failure" });
  readyPull(fake, 21, { labels: ["hold"] });
  readyPull(fake, 22, { mergeable: false, mergeable_state: "dirty" });
  readyPull(fake, 23, { mergeable: null, mergeable_state: "unknown" });
  readyPull(fake, 30, { labels: [config.label] });
  readyPull(fake, 31, { draft: true });
  readyPull(fake, 40, { base: { ref: "main" } });

  assert.equal(await run(["ready", "--base", BASE]), 0, lines.err.join("\n"));
  const list = readList(outDir);
  assert.equal(list.schema, READY_SCHEMA);
  assert.equal(list.scope, "own");
  assert.equal(list.baseSha, TIP);
  assert.equal(list.incomplete, null);
  assert.deepEqual(
    list.items.map((i) => [i.index, i.number, i.headSha]),
    [10, 11, 12, 14].map((n, i) => [i + 1, n, sha(`head-${n}`)])
  );
  const by = Object.fromEntries(list.items.map((i) => [i.number, i]));
  assert.equal(by[10].class, "L1");
  assert.deepEqual(by[10].classReasons, ["low-risk"]);
  assert.equal(by[10].protected, false);
  assert.equal(by[11].protected, true);
  assert.equal(by[11].class, "L3");
  assert.deepEqual(by[11].classReasons, ["protected-path"]);
  assert.equal(by[12].agentSurface, true);
  assert.equal(by[15], undefined, "a bot is never ours, even on a branch of this repository");
  assert.deepEqual(by[14].sonar, { open: 3 });
  assert.deepEqual(by[14].codeql, {
    state: "neutral",
    title: "1 new alert including 1 medium severity",
  });
  assert.deepEqual(by[10].crosses, [14]);
  assert.deepEqual(list.held, [
    {
      number: 21,
      headSha: sha("head-21"),
      title: "feat: change 21",
      reasons: [],
      heldBy: "label hold",
    },
  ]);
  const why = Object.fromEntries(
    list.notReady.map((p) => [p.number, p.reasons.map((r) => r.code)])
  );
  assert.deepEqual(why, {
    20: ["pr-checks-not-green"],
    22: ["conflicting"],
    23: ["mergeable-unknown"],
  });
  // The cheap rules read only the GraphQL page: no REST file list for the PRs they turned away.
  assert.deepEqual(
    fileReads(fake).sort((a, b) => a.localeCompare(b)),
    ["/pulls/10/files", "/pulls/11/files", "/pulls/12/files", "/pulls/14/files"]
  );
  // One prepare, for the ready PRs and the labeled one.
  assert.equal(chain.calls.prepare.length, 1);
  assert.deepEqual(
    chain.calls.prepare[0].prs.map((p) => p.n).sort((a, b) => a - b),
    [10, 11, 12, 14, 30]
  );
  const md = readMd(outDir);
  assert.match(
    md,
    /^1\. #10 @ [0-9a-f]{12} feat: change 10 \(diegosouzapw\): L1; own; crosses ready #14$/m
  );
  assert.match(md, /^2\. #11 .*needs protected-approved/m);
  assert.match(md, /^3\. #12 .*AGENT SURFACE/m);
  assert.match(
    md,
    /^4\. #14 .*CodeQL neutral: 1 new alert including 1 medium severity; Sonar 3 open/m
  );
  assert.match(
    md,
    /^Read 12 of 12 open PRs of release\/v3\.8\.55 at 2026-11-29T18:00:00\.000Z: complete\.$/m
  );
  assert.match(md, /^## Held \(1\)$/m);
  assert.match(md, /^- #21 @ [0-9a-f]{12} feat: change 21: held by label hold$/m);
  assert.match(md, /^- #20 .*pr-checks-not-green/m);
  assert.ok(
    lines.out.some((l) => /^API spent: \d+ REST requests, 3 GraphQL requests \(5 points\)$/.test(l))
  );
  assert.equal(labelPosts(fake).length, 0, "ready writes nothing on GitHub");
});

test("ready classifies from REST file metadata without rereading the manifest from cache", async (t) => {
  const { fake, run, outDir, graphqlRequests } = await setup(t);
  readyPull(fake, 10, { files: ["README.md"] });
  readyPull(fake, 11);
  readyPull(fake, 12, { files: ["tests/unit/brand-new.test.ts"] });
  readyPull(fake, 13, { files: ["docs/renamed.md"] });
  Object.assign(fake.files.get(11)[0], { additions: 800, deletions: 201 });
  fake.files.get(12)[0].status = "added";
  Object.assign(fake.files.get(13)[0], {
    status: "renamed",
    previous_filename: "scripts/merge-queue/ready.mjs",
  });
  const classes = [
    ["L0", ["mechanical:docs"]],
    ["L2", ["over-1000-lines"]],
    ["L1", ["low-risk"]],
    ["L3", ["protected-path"]],
  ];
  for (let i = 0; i < 2; i += 1) {
    assert.equal(await run(["ready", "--base", BASE]), 0);
    const list = readList(outDir);
    assert.deepEqual(
      list.items.map((item) => [item.class, item.classReasons]),
      classes
    );
    assert.equal(fileReads(fake).length, 4, "one file read per head across both runs");
    for (const [index, [tier]] of classes.entries()) {
      assert.ok(readMd(outDir).includes(`(diegosouzapw): ${tier};`), `item ${index + 1}`);
    }
  }
  assert.match(
    graphqlRequests[0].query,
    /files\(first: 100\) \{ nodes \{ path additions deletions changeType \} \}/
  );
});

test("ready stays under 300 requests for 193 open PRs, and a second run reuses the file lists", async (t) => {
  const { fake, run, lines, outDir, counter, rateCalls } = await setup(t);
  let n = 1000;
  const add = (count, opts) => {
    for (let i = 0; i < count; i++) readyPull(fake, n++, opts);
  };
  add(15, {});
  add(20, { gates: "failure" });
  add(10, { draft: true });
  add(10, { labels: [config.label] });
  add(8, { mergeable: false, mergeable_state: "dirty" });
  add(30, { labels: ["hold"] });
  add(100, { fork: true });
  assert.equal(fake.pulls.size, 193);
  const before = fake.requests.length;
  assert.equal(await run(["ready", "--base", BASE]), 0, lines.err.join("\n"));
  const first = { ...counter.counts };
  const list = readList(outDir);
  assert.equal(list.items.length, 15);
  assert.equal(list.held.length, 30);
  assert.equal(list.notReady.length, 28);
  const spent = first.rest + first.graphql;
  assert.ok(spent < 300, `spent ${spent} requests`);
  assert.equal(first.graphql, 8, "eight GraphQL pages of 25");
  // The fake saw every REST request the counter counted (the stubs answer /graphql, /rate_limit).
  const served = fake.requests.length - before;
  assert.equal(
    served,
    first.rest - rateCalls(),
    "every REST request but /rate_limit reached GitHub"
  );
  assert.equal(fileReads(fake).length, 15, "file lists only for the PRs past the cheap rules");
  t.diagnostic(`first run: ${first.rest} REST + ${first.graphql} GraphQL (${first.points} points)`);

  rmSync(listFile(outDir));
  const filesBefore = fileReads(fake).length;
  assert.equal(await run(["ready", "--base", BASE]), 0);
  const second = {
    rest: counter.counts.rest - first.rest,
    graphql: counter.counts.graphql - first.graphql,
  };
  assert.equal(fileReads(fake).length, filesBefore, "unchanged heads: no file list read again");
  assert.ok(second.rest < first.rest);
  assert.equal(readList(outDir).items.length, 15);
  t.diagnostic(`second run: ${second.rest} REST + ${second.graphql} GraphQL`);
});

test("ready asks a page that times out again with fewer PRs, from the same cursor", async (t) => {
  const ctx = await setup(t);
  for (let i = 0; i < 60; i++) readyPull(ctx.fake, 100 + i, { draft: i % 20 !== 0 });
  // 502 on page 1 at 25; page 2 answers 200 with no page in it, then 504 at 15; then 10 PRs.
  ctx.graphqlFailures.push(502, null, "malformed", 504);
  assert.equal(await ctx.run(["ready", "--base", BASE]), 0, ctx.lines.err.join("\n"));
  const list = readList(ctx.outDir);
  assert.equal(list.incomplete, null);
  assert.deepEqual(
    list.items.map((i) => i.number),
    [100, 120, 140]
  );
  const pages = ctx.lines.out.filter((l) => l.startsWith("GraphQL page"));
  assert.deepEqual(pages, [
    "GraphQL page 1: POST /graphql → 502: <html>Bad Gateway</html>; asking again with 15 PRs",
    "GraphQL page 1: 15 PRs (first 15), 3 points, 15 of 60 read",
    "GraphQL page 2: the answer holds no page of pull requests; asking again with 10 PRs",
    "GraphQL page 2: POST /graphql → 504: <html>Bad Gateway</html>; asking again with 10 PRs",
    "GraphQL page 2: 10 PRs (first 10), 3 points, 25 of 60 read",
    "GraphQL page 3: 10 PRs (first 10), 3 points, 35 of 60 read",
    "GraphQL page 4: 10 PRs (first 10), 3 points, 45 of 60 read",
    "GraphQL page 5: 10 PRs (first 10), 3 points, 55 of 60 read",
    "GraphQL page 6: 5 PRs (first 10), 3 points, 60 of 60 read",
  ]);
  assert.deepEqual(ctx.pageSizes, [25, 15, 15, 10, 10, 10, 10, 10, 10]);
});

test("ready writes an incomplete list when a later page repeats a PR with a queue label", async (t) => {
  const ctx = await setup(t);
  const shared = "src/shared.ts";
  readyPull(ctx.fake, 10, { files: [shared] });
  readyPull(ctx.fake, 50, { files: [shared] });
  for (let i = 0; i < 24; i++) readyPull(ctx.fake, 100 + i, { draft: true });
  let duplicate;
  ctx.graphqlFailures.push(
    (response) => {
      duplicate = response.data.repository.pullRequests.nodes.find((pr) => pr.number === 50);
      return response;
    },
    (response) => {
      response.data.repository.pullRequests.nodes.push({
        ...duplicate,
        labels: { nodes: [{ name: config.label }] },
      });
      return response;
    }
  );
  const checks = [];
  const chain = {
    ...ctx.chain,
    check({ steps }) {
      checks.push(steps);
      return steps.length ? { clean: false, conflictWith: steps[0].n } : { clean: true };
    },
  };

  assert.equal(await ctx.run(["ready", "--base", BASE], { chain }), 0);
  const list = readList(ctx.outDir);
  const reason = "GraphQL page 2 repeated #50";
  assert.equal(list.incomplete, reason);
  assert.ok(ctx.lines.err.includes(`stopped early: ${reason}`));
  assert.match(readMd(ctx.outDir), /^Read 26 of 26 open PRs .*: INCOMPLETE\.$/m);
  assert.deepEqual(checks, [[], []]);
  assert.deepEqual(
    list.items.map(({ number }) => number),
    [10, 50]
  );
  assert.match(ctx.lines.out.at(-1), /^API spent: /);
});

test("ready keeps what it read when a page still times out, and fails only with nothing read", async (t) => {
  const ctx = await setup(t);
  for (let i = 0; i < 40; i++) readyPull(ctx.fake, 1000 + i, { draft: i >= 2 });
  ctx.graphqlFailures.push(null, 502, 502, 504);
  assert.equal(await ctx.run(["ready", "--base", BASE]), 0, ctx.lines.err.join("\n"));
  assert.deepEqual(ctx.pageSizes, [25, 25, 15, 10]);
  const list = readList(ctx.outDir);
  assert.match(list.incomplete, /^GraphQL page 2 failed: .*504/);
  assert.deepEqual(
    list.items.map((i) => i.number),
    [1000, 1001]
  );
  assert.match(readMd(ctx.outDir), /\*\*Incomplete: GraphQL page 2 failed/);
  assert.match(readMd(ctx.outDir), /^Read 25 of 40 open PRs of .*: INCOMPLETE\.$/m);
  assert.match(ctx.lines.err.join("\n"), /stopped early: GraphQL page 2 failed/);

  rmSync(listFile(ctx.outDir));
  ctx.graphqlFailures.push(502, 504, "malformed");
  assert.equal(await ctx.run(["ready", "--base", BASE]), 1);
  assert.match(ctx.lines.err[0], /^nothing read: GraphQL page 1 failed: the answer holds no page/);
  assert.equal(listFile(ctx.outDir), null, "no list without a single page");
  // approve labels nothing without every page (the chains need every labeled PR).
  assert.equal(await ctx.run(["ready", "--base", BASE]), 0);
  for (let i = 0; i < 101; i++) readyPull(ctx.fake, 2000 + i, { labels: [config.label] });
  const before = ctx.graphqlRequests.length;
  ctx.graphqlFailures.push(null, 502, 502, 502);
  assert.equal(await ctx.run(["approve", "--list", listFile(ctx.outDir)]), 1);
  assert.match(
    ctx.lines.err[0],
    /could not read every labeled open PR .*GraphQL page 2 failed: .*502.*nothing labeled/
  );
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.deepEqual(
    ctx.graphqlRequests.slice(before).map(({ variables: { first, after } }) => [first, after]),
    [
      [100, null],
      [100, "100"],
      [50, "100"],
      [25, "100"],
    ]
  );
});

test("ready reads all 766 open PRs of a base like the real one, and only ours count", async (t) => {
  const ctx = await setup(t);
  let n = 12000;
  const add = (count, opts) => {
    for (let i = 0; i < count; i++) readyPull(ctx.fake, n++, opts);
  };
  add(500, { fork: true }); // the oldest pages: external forks
  add(25, { user: { login: "dependabot[bot]" } }); // same repository, but a bot
  add(60, { labels: [config.label] });
  add(40, { draft: true });
  add(65, { fork: true, user: { login: "someone" } });
  const ours = [];
  for (let i = 0; i < 76; i++) {
    ours.push(n);
    readyPull(ctx.fake, n++, i < 15 ? {} : { gates: "failure" });
  }
  assert.equal(ctx.fake.pulls.size, 766);
  assert.equal(await ctx.run(["ready", "--base", BASE]), 0, ctx.lines.err.join("\n"));
  const list = readList(ctx.outDir);
  assert.equal(list.incomplete, null);
  assert.ok(
    ctx.lines.out.includes("GraphQL page 31: 16 PRs (first 25), 3 points, 766 of 766 read")
  );
  assert.deepEqual(
    list.items.map((i) => i.number),
    ours.slice(0, 15)
  );
  assert.deepEqual(
    list.notReady.map((p) => p.number),
    ours.slice(15),
    "the bots and the forks are out of the default scope"
  );
  const spent = ctx.counter.counts.rest + ctx.counter.counts.graphql;
  assert.ok(spent < 300, `spent ${spent}`);
  t.diagnostic(`766 PRs: ${ctx.counter.counts.rest} REST + ${ctx.counter.counts.graphql} GraphQL`);
});

test("ready marks a reading shorter than totalCount as incomplete", async (t) => {
  const ctx = await setup(t);
  for (let i = 0; i < 3; i++) readyPull(ctx.fake, 10 + i);
  const real = ctx.gh.request.bind(ctx.gh);
  ctx.gh.request = async (method, path, opts) => {
    const res = await real(method, path, opts);
    if (path === "/graphql") res.data.data.repository.pullRequests.totalCount = 5;
    return res;
  };
  assert.equal(await ctx.run(["ready", "--base", BASE]), 0);
  assert.equal(readList(ctx.outDir).incomplete, "read 3 of 5 open PRs");
});

test("ready asks GitHub again for a mergeability it had not computed yet", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10, { mergeable: null, mergeable_state: "unknown" });
  readyPull(ctx.fake, 11, { mergeable: null, mergeable_state: "unknown" });
  readyPull(ctx.fake, 12, { mergeable: null, mergeable_state: "unknown", gates: "failure" });
  let waits = 0;
  // GitHub computes #10 during the first wait, and finds #11 conflicting during the second.
  const sleep = async () => {
    waits += 1;
    if (waits === 1)
      Object.assign(ctx.fake.pulls.get(10), { mergeable: true, mergeable_state: "clean" });
    if (waits === 2)
      Object.assign(ctx.fake.pulls.get(11), { mergeable: false, mergeable_state: "dirty" });
  };
  assert.equal(await ctx.run(["ready", "--base", BASE], { sleep }), 0, ctx.lines.err.join("\n"));
  const list = readList(ctx.outDir);
  assert.deepEqual(
    list.items.map((i) => i.number),
    [10]
  );
  const why = Object.fromEntries(
    list.notReady.map((p) => [p.number, p.reasons.map((r) => r.code)])
  );
  assert.deepEqual(why, { 11: ["conflicting"], 12: ["pr-checks-not-green", "mergeable-unknown"] });
  assert.equal(waits, 2);
  assert.ok(ctx.lines.out.includes("mergeability asked again: 2 PRs, 0 still unknown"));
});

test("ready holds a PR whose CodeQL is red, and approve refuses one unless the owner allows it", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  const red = readyPull(ctx.fake, 11);
  ctx.fake.addCheckRun(red.head.sha, {
    name: "CodeQL",
    conclusion: "failure",
    output: { title: "1 new alert including 1 high severity", summary: null, text: null },
  });
  const severe = readyPull(ctx.fake, 12);
  ctx.fake.addCheckRun(severe.head.sha, {
    name: "CodeQL",
    conclusion: "neutral",
    output: { title: "1 new alert including 1 critical severity", summary: null, text: null },
  });
  const later = readyPull(ctx.fake, 13);
  assert.equal(await ctx.run(["ready", "--base", BASE]), 0, ctx.lines.err.join("\n"));
  const list = readList(ctx.outDir);
  assert.deepEqual(
    list.items.map((i) => i.number),
    [10, 13]
  );
  assert.deepEqual(
    list.held.map((p) => [p.number, p.heldBy]),
    [
      [11, "CodeQL: failure: 1 new alert including 1 high severity — needs the SecNovos session"],
      [
        12,
        "CodeQL: neutral: 1 new alert including 1 critical severity — needs the SecNovos session",
      ],
    ]
  );
  // CodeQL turns red on #13 after the list: approve stops there, unless the owner allows it.
  ctx.fake.addCheckRun(later.head.sha, { name: "CodeQL", conclusion: "failure" });
  assert.equal(await ctx.run(["approve", "--list", listFile(ctx.outDir), "--only", "2"]), 1);
  assert.match(
    ctx.lines.err[0],
    /stopped at #13: CodeQL: failure — needs the SecNovos session \(the owner's decision: --allow-codeql-red\)/
  );
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.equal(
    await ctx.run(["approve", "--list", listFile(ctx.outDir), "--only", "2", "--allow-codeql-red"]),
    0
  );
  assert.deepEqual(labelPosts(ctx.fake), [`13:${config.label}`]);
});

test("the holds file is the central's _artifacts/omni-queue/ready/holds.txt, whatever --out says", async (t) => {
  const ctx = await setup(t);
  assert.equal(defaultReadyDir("/repo"), "/repo/_artifacts/omni-queue/ready");
  readyPull(ctx.fake, 21262);
  readyPull(ctx.fake, 21263);
  writeFileSync(
    join(ctx.outDir, "holds.txt"),
    "#21262 segurada pela central até o teste kea-9624 ir de vermelho a verde\n"
  );
  const elsewhere = tempDir(t, "omni-queue-ready-out-");
  assert.equal(await ctx.run(["ready", "--base", BASE, "--out", elsewhere]), 0);
  const list = readList(elsewhere);
  assert.deepEqual(
    list.items.map((i) => i.number),
    [21263]
  );
  assert.deepEqual(
    list.held.map((p) => [p.number, p.heldBy]),
    [[21262, "segurada pela central até o teste kea-9624 ir de vermelho a verde"]]
  );
  assert.match(
    readMd(elsewhere),
    /^- #21262 .*held by segurada pela central até o teste kea-9624 ir de vermelho a verde$/m
  );
});

test("ready refuses to start below the quota floor and stops in the middle when it falls", async (t) => {
  const ctx = await setup(t);
  for (let i = 0; i < 15; i++) readyPull(ctx.fake, 100 + i);
  ctx.setRates({ core: RATE_FLOOR - 1, graphql: 5000 });
  assert.equal(await ctx.run(["ready", "--base", BASE]), 1);
  assert.match(ctx.lines.err[0], /refusing to run: API quota below 2000 remaining \(core 1999\)/);
  assert.equal(ctx.counter.counts.graphql, 0);

  ctx.setRates({ core: 5000, graphql: 5000 }, { core: 1500, graphql: 5000 });
  assert.equal(await ctx.run(["ready", "--base", BASE]), 0);
  const list = readList(ctx.outDir);
  assert.equal(list.items.length, 10);
  assert.match(list.incomplete, /core 1500/);
  assert.deepEqual([...new Set(list.notReady.map((p) => p.reasons[0].code))], ["not-assessed"]);
  assert.equal(list.notReady.length, 5);
  assert.match(ctx.lines.err.join("\n"), /stopped early: API quota below 2000/);
});

test("ready runs the chain against the labeled PRs that cross files, and never reads an error as a conflict", async (t) => {
  const { fake, run, outDir, chain } = await setup(t);
  readyPull(fake, 50, { labels: [config.label], files: ["src/shared.ts"] });
  readyPull(fake, 51, { labels: [config.label], files: ["src/other.ts"] });
  readyPull(fake, 60, { files: ["src/shared.ts", "src/x.ts"] });
  readyPull(fake, 61, { files: ["src/y.ts"] });
  readyPull(fake, 62, { files: ["src/z.ts"] });
  const verdicts = {
    [sha("head-60")]: () => ({ clean: false, conflictWith: 50, skipped: [] }),
    [sha("head-61")]: () => ({ clean: true, skipped: [] }),
    [sha("head-62")]: () => {
      throw new Error("git merge-tree failed (exit 128): fatal: bad object");
    },
  };
  chain.check = (input) => {
    chain.calls.check.push(input);
    return verdicts[input.candidate]();
  };
  assert.equal(await run(["ready", "--base", BASE]), 0);
  const list = readList(outDir);
  assert.deepEqual(
    list.items.map((i) => i.number),
    [61]
  );
  const reasons = Object.fromEntries(list.notReady.map((p) => [p.number, p.reasons[0]]));
  assert.deepEqual(reasons[60], {
    code: "chain-conflict",
    detail: "conflicts with the tip + labeled #50",
  });
  assert.equal(reasons[62].code, "chain-error");
  assert.match(reasons[62].detail, /exit 128/);
  const steps = Object.fromEntries(chain.calls.check.map((c) => [c.candidate, c.steps]));
  assert.deepEqual(steps[sha("head-60")], [{ n: 50, head: sha("head-50") }]);
  assert.deepEqual(steps[sha("head-61")], []);
});

test("ready approves nothing while a release-freeze or a base-red issue is open for the base", async (t) => {
  const { fake, run, outDir } = await setup(t);
  readyPull(fake, 10);
  fake.addIssue({
    number: 900,
    title: `🔴 Release branch not green: ${BASE}`,
    labels: ["base-red"],
  });
  fake.addIssue({
    number: 901,
    title: "🔴 Release branch not green: release/v3.8.54",
    labels: ["base-red"],
  });
  assert.equal(await run(["ready", "--base", BASE]), 0);
  let list = readList(outDir);
  assert.deepEqual(list.baseBlockers, [{ code: "base-red", issue: 900 }]);
  assert.deepEqual(list.items, []);
  assert.deepEqual(
    list.notReady[0].reasons.map((r) => r.code),
    ["base-blocked"]
  );

  fake.issues.get(900).state = "closed";
  rmSync(listFile(outDir));
  fake.addIssue({
    number: 902,
    title: "🔒 release-freeze: v3.8.55 in progress",
    labels: ["release-freeze"],
  });
  assert.equal(await run(["ready", "--base", BASE]), 0);
  list = readList(outDir);
  assert.deepEqual(list.baseBlockers, [{ code: "base-frozen", issue: 902 }]);
  assert.deepEqual(list.items, []);
});

test("ready --external lists only external PRs that have a review plan, and counts the others", async (t) => {
  const { fake, run, outDir } = await setup(t);
  const plans = tempDir(t, "omni-queue-plans-");
  readyPull(fake, 10);
  readyPull(fake, 11, { fork: true });
  readyPull(fake, 12, { fork: true });
  readyPull(fake, 13, { fork: true, user: { login: "diegosouzapw" } });
  writeFileSync(
    join(plans, "11-fix-thing.plan.md"),
    [
      "---",
      "kind: pr",
      "verdict: merge-ready",
      "stars: 4",
      `head: "${sha("older")}"`,
      `fixed_head: "${sha("head-11")}"`,
      "---",
      "# body",
    ].join("\n")
  );
  assert.equal(await run(["ready", "--base", BASE, "--external", "--plans", plans]), 0);
  const list = readList(outDir);
  assert.equal(list.scope, "external");
  assert.deepEqual(
    list.items.map((i) => i.number),
    [11]
  );
  assert.equal(list.withoutReview, 1);
  assert.deepEqual(list.items[0].review, {
    verdict: "merge-ready",
    stars: 4,
    reviewedHead: sha("head-11"),
    file: "11-fix-thing.plan.md",
  });
  const md = readMd(outDir);
  assert.match(md, /#11 .*external; review merge-ready, 4 stars$/m);
  assert.match(
    md,
    /^Without a review \(no plan, a plan not analyzed yet, or an unreadable plan; left out\): 1$/m
  );
});

/** A review plan of PR `n` in `dir` with these front matter lines. */
function writePlan(dir, n, front) {
  writeFileSync(
    join(dir, `${n}-some-change.plan.md`),
    ["---", ...front, "---", "# body"].join("\n")
  );
}

/** The REST requests that name PR `n` or its head. */
const restReadsOf = (fake, n) =>
  fake.requests
    .filter(
      (r) =>
        r.path.startsWith(`/pulls/${n}/`) ||
        r.path === `/pulls/${n}` ||
        r.path.includes(sha(`head-${n}`))
    )
    .map((r) => r.path);

test("ready --external puts in the block only the PRs whose review plan says merge-ready", async (t) => {
  const { fake, run, lines, outDir } = await setup(t);
  const plans = tempDir(t, "omni-queue-plans-");
  for (const n of [11, 12, 13]) readyPull(fake, n, { fork: true });
  writePlan(plans, 11, ["kind: pr", "verdict: merge-ready", "stars: 4"]);
  writePlan(plans, 12, ["kind: pr", "verdict: close-recommended", "stars: 2"]);
  writePlan(plans, 13, ["kind: pr", "verdict: fix-in-place", "stars: 3"]);

  assert.equal(
    await run(["ready", "--base", BASE, "--external", "--plans", plans]),
    0,
    lines.err.join("\n")
  );
  const list = readList(outDir);
  assert.deepEqual(
    list.items.map((i) => [i.number, i.review.verdict]),
    [[11, "merge-ready"]]
  );
  assert.equal(list.withoutReview, 0);
  assert.deepEqual(list.held, []);
  assert.deepEqual(
    list.notReady.map((p) => [p.number, p.headSha, p.reasons]),
    [
      [12, sha("head-12"), [{ code: "review-verdict", detail: "review close-recommended" }]],
      [13, sha("head-13"), [{ code: "review-verdict", detail: "review fix-in-place" }]],
    ]
  );
  const md = readMd(outDir);
  assert.match(md, /^## Ready \(1\)$/m);
  assert.match(md, /^1\. #11 .*external; review merge-ready, 4 stars, head not recorded$/m);
  assert.match(md, /^## Not ready \(2\)$/m);
  assert.match(
    md,
    /^- #12 @ [0-9a-f]{12} feat: change 12: review-verdict: review close-recommended$/m
  );
  assert.match(md, /^- #13 @ [0-9a-f]{12} feat: change 13: review-verdict: review fix-in-place$/m);
  // The verdict turns the PR away in the triage: no REST request names it or its head.
  assert.ok(restReadsOf(fake, 11).includes("/pulls/11/files"), "the merge-ready PR is read");
  assert.deepEqual(restReadsOf(fake, 12), []);
  assert.deepEqual(restReadsOf(fake, 13), []);
});

test("ready --external counts a plan that is unanalyzed, or has no verdict, as no review", async (t) => {
  const { fake, run, lines, outDir } = await setup(t);
  const plans = tempDir(t, "omni-queue-plans-");
  for (const n of [11, 14, 15, 16]) readyPull(fake, n, { fork: true });
  writePlan(plans, 11, ["kind: pr", "verdict: merge-ready", `head: "${sha("head-11")}"`]);
  writePlan(plans, 14, ["kind: pr", "verdict: unanalyzed"]);
  writePlan(plans, 15, ["kind: pr", "stars: 5"]);

  assert.equal(
    await run(["ready", "--base", BASE, "--external", "--plans", plans]),
    0,
    lines.err.join("\n")
  );
  const list = readList(outDir);
  assert.deepEqual(
    list.items.map((i) => i.number),
    [11]
  );
  assert.equal(list.withoutReview, 3, "#14 (unanalyzed), #15 (no verdict) and #16 (no plan)");
  assert.deepEqual(list.notReady, []);
  assert.deepEqual(list.held, []);
  for (const n of [14, 15, 16]) assert.deepEqual(restReadsOf(fake, n), []);
  const md = readMd(outDir);
  assert.match(md, /^1\. #11 .*external; review merge-ready$/m);
  assert.match(
    md,
    /^Without a review \(no plan, a plan not analyzed yet, or an unreadable plan; left out\): 3$/m
  );
});

test("ready --external reports an unreadable plan and continues with the other PRs", async (t) => {
  const { fake, run, lines, outDir } = await setup(t);
  const plans = tempDir(t, "omni-queue-plans-");
  for (const n of [11, 12]) {
    readyPull(fake, n, { fork: true });
    writePlan(plans, n, ["verdict: merge-ready"]);
  }
  mkdirSync(join(plans, "11-x.plan.md"));

  assert.equal(await run(["ready", "--base", BASE, "--external", "--plans", plans]), 0);
  const list = readList(outDir);
  assert.deepEqual(blockOf(list), [12]);
  assert.equal(list.withoutReview, 1);
  assert.deepEqual(list.notReady, []);
  assert.deepEqual(restReadsOf(fake, 11), []);
  assert.equal(lines.err.length, 1);
  assert.match(lines.err[0], /^warning: #11: .*11-x\.plan\.md.*EISDIR/);
  assert.match(
    readMd(outDir),
    /^Without a review \(no plan, a plan not analyzed yet, or an unreadable plan; left out\): 1$/m
  );
});

/**
 * `ready --external` over external PRs that each have a merge-ready, 4-star review plan:
 * `headsOf` maps a PR number to the front matter lines that name the head its plan reviewed.
 */
async function externalReady(t, headsOf) {
  const { fake, run, lines, outDir } = await setup(t);
  const plans = tempDir(t, "omni-queue-plans-");
  for (const [n, front] of Object.entries(headsOf)) {
    readyPull(fake, Number(n), { fork: true });
    writePlan(plans, n, ["kind: pr", "verdict: merge-ready", "stars: 4", ...front]);
  }
  assert.equal(
    await run(["ready", "--base", BASE, "--external", "--plans", plans]),
    0,
    lines.err.join("\n")
  );
  return { fake, list: readList(outDir), md: readMd(outDir) };
}

/** The reason that keeps out PR `n`, reviewed at `reviewed` and pushed to since. */
const olderHead = (n, reviewed) => ({
  code: "review-older-head",
  detail: `review at ${reviewed.slice(0, 12)}, head is ${sha(`head-${n}`).slice(0, 12)}`,
});
const blockOf = (list) => list.items.map((i) => i.number);
const notReadyOf = (list) => list.notReady.map((p) => [p.number, p.reasons]);
/** The line of the only item of the block ends with `flags`. */
const blockLineEnds = (md, flags) =>
  assert.match(md, new RegExp(`^1\\. #11 .*external; ${flags}$`, "m"));

test("ready --external leaves out a PR whose review plan names another head in fixed_head", async (t) => {
  const reviewed = sha("reviewed-11");
  const { fake, list, md } = await externalReady(t, { 11: [`fixed_head: "${reviewed}"`] });
  assert.deepEqual(blockOf(list), []);
  assert.deepEqual(notReadyOf(list), [[11, [olderHead(11, reviewed)]]]);
  assert.match(
    list.notReady[0].reasons[0].detail,
    /^review at [0-9a-f]{12}, head is [0-9a-f]{12}$/
  );
  assert.equal(list.notReady[0].headSha, sha("head-11"));
  assert.equal(list.withoutReview, 0);
  assert.deepEqual(list.held, []);
  assert.match(md, /^## Ready \(0\)$/m);
  assert.match(
    md,
    /^- #11 @ [0-9a-f]{12} feat: change 11: review-older-head: review at [0-9a-f]{12}, head is [0-9a-f]{12}$/m
  );
  // Turned away in the triage, as a verdict is: no REST request names the PR or its head.
  assert.deepEqual(restReadsOf(fake, 11), []);
});

test("ready --external shows both whole SHAs when they share the 12 shown characters", async (t) => {
  const head = sha("head-11");
  const flip = head[12] === "0" ? "1" : "0";
  const reviewed = `${head.slice(0, 12)}${flip}${head.slice(13)}`;
  const { fake, list } = await externalReady(t, { 11: [`head: ${reviewed}`] });
  assert.deepEqual(blockOf(list), []);
  assert.deepEqual(notReadyOf(list), [
    [11, [{ code: "review-older-head", detail: `review at ${reviewed}, head is ${head}` }]],
  ]);
  assert.notEqual(reviewed, head);
  assert.deepEqual(restReadsOf(fake, 11), []);
});

test("ready --external shows both whole SHAs when the PR head is uppercase", async (t) => {
  const { fake, run, lines, outDir } = await setup(t);
  const plans = tempDir(t, "omni-queue-plans-");
  const head = "abcdef0123456789abcdef0123456789abcdef01";
  const reviewed = "abcdef0123450789abcdef0123456789abcdef01";
  readyPull(fake, 11, {
    fork: true,
    head: { sha: head.toUpperCase(), repo: { full_name: "kiaro/widget" } },
  });
  writePlan(plans, 11, ["verdict: merge-ready", `head: ${reviewed}`]);

  assert.equal(
    await run(["ready", "--base", BASE, "--external", "--plans", plans]),
    0,
    lines.err.join("\n")
  );
  const list = readList(outDir);
  assert.deepEqual(blockOf(list), []);
  assert.deepEqual(notReadyOf(list), [
    [11, [{ code: "review-older-head", detail: `review at ${reviewed}, head is ${head}` }]],
  ]);
});

test("ready --external reports the SHA that failed the tied plan head check", async (t) => {
  const { fake, run, outDir } = await setup(t);
  const plans = tempDir(t, "omni-queue-plans-");
  const head = sha("head-11");
  const reviewed = sha("reviewed-11");
  readyPull(fake, 11, { fork: true });
  writeNamedPlan(plans, "11-a.plan.md", ["verdict: merge-ready", `head: ${head}`]);
  writeNamedPlan(plans, "11-b.plan.md", ["verdict: merge-ready", `head: ${reviewed}`]);

  assert.equal(await run(["ready", "--base", BASE, "--external", "--plans", plans]), 0);
  const list = readList(outDir);
  assert.deepEqual(blockOf(list), []);
  assert.deepEqual(notReadyOf(list), [[11, [olderHead(11, reviewed)]]]);
});

test("ready --external lists a PR whose review plan names the current head in fixed_head", async (t) => {
  const { fake, list, md } = await externalReady(t, {
    11: [`head: "${sha("first-11")}"`, `fixed_head: "${sha("head-11")}"`],
  });
  assert.deepEqual(blockOf(list), [11]);
  assert.deepEqual(list.notReady, []);
  assert.equal(list.items[0].review.reviewedHead, sha("head-11"));
  blockLineEnds(md, "review merge-ready, 4 stars");
  assert.ok(restReadsOf(fake, 11).includes("/pulls/11/files"), "the PR is read");
});

test("ready --external reads head_sha when the review plan names no other head: current", async (t) => {
  const { list, md } = await externalReady(t, { 11: [`head_sha: ${sha("head-11")}`] });
  assert.deepEqual(blockOf(list), [11]);
  assert.deepEqual(list.notReady, []);
  assert.equal(list.items[0].review.reviewedHead, sha("head-11"));
  blockLineEnds(md, "review merge-ready, 4 stars");
});

test("ready --external reads head_sha when the review plan names no other head: older", async (t) => {
  const reviewed = sha("reviewed-11");
  const { fake, list } = await externalReady(t, { 11: [`head_sha: ${reviewed}`] });
  assert.deepEqual(blockOf(list), []);
  assert.deepEqual(notReadyOf(list), [[11, [olderHead(11, reviewed)]]]);
  assert.deepEqual(restReadsOf(fake, 11), []);
});

test("ready --external: a branch name in head is no recorded head, and the PR is listed", async (t) => {
  const { list, md } = await externalReady(t, { 11: ['head: "feat/some-branch"'] });
  assert.deepEqual(blockOf(list), [11]);
  assert.deepEqual(list.notReady, []);
  assert.equal(list.items[0].review.reviewedHead, null);
  blockLineEnds(md, "review merge-ready, 4 stars, head not recorded");
});

test("ready --external: a branch name in head is skipped and head_sha decides", async (t) => {
  const reviewed = sha("reviewed-11");
  const { fake, list } = await externalReady(t, {
    11: ['head: "feat/some-branch"', `head_sha: "${reviewed}"`],
  });
  assert.deepEqual(blockOf(list), []);
  assert.deepEqual(notReadyOf(list), [[11, [olderHead(11, reviewed)]]]);
  assert.deepEqual(restReadsOf(fake, 11), []);
});

test("ready --external: an abbreviated sha is current when it starts the head, older when it does not", async (t) => {
  const other = sha("reviewed-12").slice(0, 8);
  const { fake, list, md } = await externalReady(t, {
    11: [`fixed_head: ${sha("head-11").slice(0, 9)}`],
    12: [`head: "${other}"`],
  });
  assert.deepEqual(blockOf(list), [11]);
  assert.equal(list.items[0].review.reviewedHead, sha("head-11").slice(0, 9));
  blockLineEnds(md, "review merge-ready, 4 stars");
  assert.deepEqual(notReadyOf(list), [
    [
      12,
      [
        {
          code: "review-older-head",
          detail: `review at ${other}, head is ${sha("head-12").slice(0, 12)}`,
        },
      ],
    ],
  ]);
  assert.deepEqual(restReadsOf(fake, 12), []);
});

test("ready --external lists a PR whose review plan names no head, and says so", async (t) => {
  const { list, md } = await externalReady(t, { 11: [] });
  assert.deepEqual(blockOf(list), [11]);
  assert.deepEqual(list.notReady, []);
  assert.equal(list.items[0].review.reviewedHead, null);
  blockLineEnds(md, "review merge-ready, 4 stars, head not recorded");
});

test("the head a review plan names is read for external PRs only, and only with --external", async (t) => {
  const { fake, run, lines, outDir } = await setup(t);
  const plans = tempDir(t, "omni-queue-plans-");
  readyPull(fake, 10);
  writePlan(plans, 10, ["kind: pr", "verdict: merge-ready", `fixed_head: "${sha("reviewed-10")}"`]);

  assert.equal(await run(["ready", "--base", BASE, "--plans", plans]), 0, lines.err.join("\n"));
  const own = readList(outDir);
  assert.equal(own.scope, "own");
  assert.deepEqual(
    own.items.map((i) => [i.number, "review" in i]),
    [[10, false]]
  );
  assert.deepEqual(own.notReady, []);
  assert.match(
    readMd(outDir),
    /^1\. #10 @ [0-9a-f]{12} feat: change 10 \(diegosouzapw\): L1; own$/m
  );

  // With --external our own PR is out of scope: neither listed nor turned away for its plan.
  const externalDir = tempDir(t, "omni-queue-ready-external-");
  assert.equal(
    await run(["ready", "--base", BASE, "--external", "--plans", plans, "--out", externalDir]),
    0,
    lines.err.join("\n")
  );
  const external = readList(externalDir);
  assert.equal(external.scope, "external");
  assert.deepEqual(external.items, []);
  assert.deepEqual(external.notReady, []);
  assert.equal(external.withoutReview, 0);
});

test("ready without --external does not read the review plans of our own PRs", async (t) => {
  const { fake, run, lines, outDir } = await setup(t);
  const plans = tempDir(t, "omni-queue-plans-");
  readyPull(fake, 10);
  readyPull(fake, 11, { fork: true });
  writePlan(plans, 10, ["kind: pr", "verdict: close-recommended", "stars: 1"]);
  writePlan(plans, 11, ["kind: pr", "verdict: merge-ready", "stars: 5"]);

  assert.equal(await run(["ready", "--base", BASE, "--plans", plans]), 0, lines.err.join("\n"));
  const list = readList(outDir);
  assert.equal(list.scope, "own");
  assert.deepEqual(
    list.items.map((i) => [i.number, "review" in i]),
    [[10, false]]
  );
  assert.equal(list.withoutReview, 0);
  assert.deepEqual(list.notReady, []);
  assert.match(
    readMd(outDir),
    /^1\. #10 @ [0-9a-f]{12} feat: change 10 \(diegosouzapw\): L1; own$/m
  );
});

test("ready holds the PRs of the holds file, with the reason, out of the block", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  readyPull(ctx.fake, 11);
  const holds = join(ctx.outDir, "holds.txt");
  writeFileSync(holds, "# held by the central\n#11 central: until kea-9624 goes red to green\n");
  assert.equal(await ctx.run(["ready", "--base", BASE]), 0);
  const list = readList(ctx.outDir);
  assert.deepEqual(
    list.items.map((i) => i.number),
    [10]
  );
  assert.deepEqual(
    list.held.map((p) => [p.number, p.heldBy]),
    [[11, "central: until kea-9624 goes red to green"]]
  );
  // A hold added after the list stops approve.
  writeFileSync(holds, "#10 central: wait\n");
  assert.equal(await ctx.run(["approve", "--list", listFile(ctx.outDir)]), 1);
  assert.match(ctx.lines.err[0], /stopped at #10: held: central: wait/);
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.equal(
    await ctx.run(["ready", "--base", BASE, "--holds", join(ctx.outDir, "none.txt")]),
    1
  );
});

test("ready needs --base when the open PRs target several managed bases", async (t) => {
  const { fake, run, lines } = await setup(t);
  readyPull(fake, 10);
  readyPull(fake, 11, { base: { ref: "release/v3.8.56" } });
  assert.equal(await run(["ready"]), 2);
  assert.match(
    lines.err[0],
    /ready needs --base \(open PRs target release\/v3\.8\.55, release\/v3\.8\.56\)/
  );
  assert.equal(await run(["ready", "--base", "main"]), 2);
});

test("ready marks a SonarCloud that does not answer as unknown, and still lists the PR", async (t) => {
  const { fake, run, outDir } = await setup(t, { sonar: { 10: "down" } });
  readyPull(fake, 10);
  assert.equal(await run(["ready", "--base", BASE]), 0);
  const [item] = readList(outDir).items;
  assert.equal(item.sonar.open, null);
  assert.match(item.sonar.error, /network down/);
});

// ───────────────────────────── approve ─────────────────────────────

async function readyList(ctx) {
  assert.equal(await ctx.run(["ready", "--base", BASE]), 0, ctx.lines.err.join("\n"));
  return listFile(ctx.outDir);
}

test("approve refuses an item that conflicts with a newcomer: the first assessment passes, the second names it", async (t) => {
  const ctx = await setup(t);
  const files = ["src/shared.ts"];
  readyPull(ctx.fake, 10, { files });
  readyPull(ctx.fake, 11);
  const list = await readyList(ctx);
  const crossing = readyPull(ctx.fake, 40, { files });
  const queriesBefore = ctx.graphqlRequests.length;
  const beforeChecks = ctx.chain.calls.check.length;
  const prepare = ctx.chain.prepare;
  let labeledAfterFirstRead = false;
  ctx.chain.prepare = (input) => {
    const result = prepare(input);
    if (!labeledAfterFirstRead) {
      labeledAfterFirstRead = true;
      assert.equal(ctx.graphqlRequests.length - queriesBefore, 1);
      assert.match(ctx.graphqlRequests.at(-1).query, /query OmniQueueApproveLabeled\b/);
      assert.ok(input.prs.every(({ n }) => n !== 40));
      crossing.labels.push({ name: config.label });
    }
    return result;
  };
  const check = ctx.chain.check;
  ctx.chain.check = (input) => {
    check(input);
    return input.candidate === sha("head-10") && input.steps.some(({ n }) => n === 40)
      ? { clean: false, conflictWith: 40 }
      : { clean: true };
  };

  const status = await ctx.run(["approve", "--list", list]);
  assert.deepEqual({ status, posts: labelPosts(ctx.fake) }, { status: 1, posts: [] });
  assert.equal(
    ctx.lines.err[0],
    "stopped at #10: chain-conflict: conflicts with the tip + labeled #40"
  );
  // The production set held no labeled pull request; only the second assessment counts #40.
  assert.deepEqual(probeOrders(ctx, beforeChecks, 10), [[], [40]]);
  assert.deepEqual(ctx.lines.out.slice(-3, -1), ["labeled: none", "not attempted: #11"]);
  assert.match(ctx.lines.out.at(-1), /^API spent: /);
});

test("approve reassesses once when a noncrossing PR gains the label, then labels after a stable read", async (t) => {
  const ctx = await setup(t, { config: landingConfig });
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  const other = readyPull(ctx.fake, 40);
  const before = ctx.graphqlRequests.length;
  const events = [];
  ctx.graphqlFailures.push(
    (response) => {
      events.push("initial labeled read");
      other.labels.push({ name: config.label });
      return response;
    },
    ...["changed labeled read", "stable labeled read"].map((event) => (response) => {
      events.push(event);
      assert.deepEqual(labelPosts(ctx.fake), []);
      return response;
    })
  );
  const getPull = ctx.gh.getPull.bind(ctx.gh);
  ctx.gh.getPull = (n) => {
    events.push(`GET #${n}`);
    return getPull(n);
  };
  ctx.chain.check = () => {
    events.push("chain check");
    return { clean: true };
  };
  const addLabels = ctx.gh.addLabels.bind(ctx.gh);
  ctx.gh.addLabels = (n, labels) => {
    events.push(`POST #${n}`);
    return addLabels(n, labels);
  };
  const diffsBefore = landingReads(ctx.fake).length;

  assert.equal(await ctx.run(["approve", "--list", list]), 0, ctx.lines.err.join("\n"));
  assert.deepEqual(events, [
    "initial labeled read",
    "GET #10",
    "chain check",
    "changed labeled read",
    "GET #10",
    "chain check",
    "stable labeled read",
    "GET #10",
    "POST #10",
    "GET #10",
  ]);
  assert.deepEqual(
    ctx.graphqlRequests.slice(before).map(({ variables: { first, after } }) => [first, after]),
    [
      [100, null],
      [100, null],
      [100, null],
    ]
  );
  assert.deepEqual(landingReads(ctx.fake).slice(diffsBefore), [landingPath(10), landingPath(10)]);
  assert.deepEqual(labelPosts(ctx.fake), [`10:${config.label}`]);
});

test("approve stops without a third assessment when the labeled set changes twice", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  readyPull(ctx.fake, 11);
  const list = await readyList(ctx);
  const arrivals = [readyPull(ctx.fake, 40), readyPull(ctx.fake, 41)];
  const before = ctx.graphqlRequests.length;
  const beforeChecks = ctx.chain.calls.check.length;
  ctx.graphqlFailures.push(
    ...arrivals.map((pull) => (response) => {
      pull.labels.push({ name: config.label });
      return response;
    })
  );

  const status = await ctx.run(["approve", "--list", list]);
  assert.deepEqual({ status, posts: labelPosts(ctx.fake) }, { status: 1, posts: [] });
  assert.equal(
    ctx.lines.err[0],
    `stopped at #10: the labeled pull requests of ${BASE} changed twice while #10 was checked: run approve again`
  );
  assert.equal(ctx.graphqlRequests.length - before, 3);
  assert.equal(ctx.chain.calls.check.length - beforeChecks, 2);
  assert.deepEqual(ctx.lines.out.slice(-3, -1), ["labeled: none", "not attempted: #11"]);
  assert.match(ctx.lines.out.at(-1), /^API spent: /);
});

const repeatLabeledNode = (response) => {
  const { nodes } = response.data.repository.pullRequests;
  nodes.push(nodes[0]);
  return response;
};
const unreadableLabeledNode = (response) => {
  response.data.repository.pullRequests.nodes[0] = null;
  return response;
};

test("approve stops when the second reread is incomplete after labeling an earlier item", async (t) => {
  const ctx = await setup(t);
  for (const n of [10, 11, 12]) readyPull(ctx.fake, n);
  const list = await readyList(ctx);
  const other = readyPull(ctx.fake, 40);
  const before = ctx.graphqlRequests.length;
  ctx.graphqlFailures.push(
    null,
    (response) => {
      other.labels.push({ name: config.label });
      return response;
    },
    null,
    repeatLabeledNode
  );

  const status = await ctx.run(["approve", "--list", list]);
  assert.deepEqual(
    { status, posts: labelPosts(ctx.fake) },
    { status: 1, posts: [`10:${config.label}`] }
  );
  assert.equal(
    ctx.lines.err[0],
    `stopped at #11: could not read every labeled open PR of ${BASE} again before labeling #11 (GraphQL page 1 repeated #10)`
  );
  assert.equal(ctx.graphqlRequests.length - before, 4);
  assert.deepEqual(ctx.lines.out.slice(-3, -1), ["labeled: #10", "not attempted: #12"]);
});

test("approve refuses a PR retargeted before the REST reassessment", async (t) => {
  const ctx = await setup(t);
  const item = readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  const other = readyPull(ctx.fake, 40);
  const newBase = "release/v3.8.56";
  const before = ctx.graphqlRequests.length;
  ctx.graphqlFailures.push(
    (response) => {
      other.labels.push({ name: config.label });
      return response;
    },
    (response) => {
      item.base.ref = newBase;
      return response;
    }
  );

  const status = await ctx.run(["approve", "--list", list]);
  assert.deepEqual({ status, posts: labelPosts(ctx.fake) }, { status: 1, posts: [] });
  assert.equal(
    ctx.lines.err[0],
    `stopped at #10: it now targets ${newBase}, the list was made for ${BASE}`
  );
  assert.equal(ctx.graphqlRequests.length - before, 2);
});

test("approve refuses at the pin a PR retargeted with the same head during the labeled reread", async (t) => {
  const ctx = await setup(t);
  const item = readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  const newBase = "release/v3.8.56";
  const before = ctx.fake.requests.length;
  // The assessment still reads the listed base: the retarget lands while the labeled set is reread.
  ctx.graphqlFailures.push(null, (response) => {
    item.base.ref = newBase;
    return response;
  });

  const status = await ctx.run(["approve", "--list", list]);
  assert.deepEqual(
    { status, posts: labelPosts(ctx.fake), errors: ctx.lines.err },
    {
      status: 1,
      posts: [],
      errors: [`stopped at #10: it now targets ${newBase}, the list was made for ${BASE}`],
    }
  );
  assert.equal(item.head.sha, sha("head-10"), "the head did not move");
  assert.deepEqual(
    ctx.fake.requests
      .slice(before)
      .filter(({ method, path }) => method === "GET" && path === "/pulls/10")
      .map(({ path }) => path),
    ["/pulls/10", "/pulls/10"],
    "the assessment and the pin read"
  );
  assert.deepEqual(ctx.lines.out.slice(-3, -1), ["labeled: none", "not attempted: none"]);
});

test("approve stops at the pin when the pin read carries no base ref", async (t) => {
  const ctx = await setup(t);
  const item = readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  ctx.graphqlFailures.push(null, (response) => {
    // The next read of #10 is the pin read: the listed head, without a base ref.
    ctx.fake.inject({
      method: "GET",
      path: "/pulls/10",
      status: 200,
      body: { ...item, base: { ...item.base, ref: undefined } },
    });
    return response;
  });

  const status = await ctx.run(["approve", "--list", list]);
  assert.deepEqual(
    { status, posts: labelPosts(ctx.fake), errors: ctx.lines.err },
    {
      status: 1,
      posts: [],
      errors: ["stopped at #10: the base of #10 could not be read before labeling"],
    }
  );
  assert.deepEqual(ctx.lines.out.slice(-3, -1), ["labeled: none", "not attempted: none"]);
});

test("approve refuses an item labeled by someone else before its reread", async (t) => {
  const ctx = await setup(t);
  const item = readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  ctx.chain.check = () => {
    item.labels.push({ name: config.label });
    return { clean: true };
  };

  const status = await ctx.run(["approve", "--list", list]);
  assert.deepEqual({ status, posts: labelPosts(ctx.fake) }, { status: 1, posts: [] });
  assert.equal(
    ctx.lines.err[0],
    `stopped at #10: already-labeled: label ${config.label} is applied`
  );
});

test("approve stops when the labeled reread shows the item itself before REST does", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  const item = readyPull(ctx.fake, 11);
  readyPull(ctx.fake, 12);
  const list = await readyList(ctx);
  const before = ctx.fake.requests.length;
  const showItemInstead = (response) => {
    // This view sees #11's new label and omits #10, whose label REST still sees.
    const page = response.data.repository.pullRequests;
    page.nodes = [
      { number: 11, headRefOid: item.head.sha, files: { nodes: [{ path: "src/f11.ts" }] } },
    ];
    page.totalCount = 1;
    return response;
  };
  ctx.graphqlFailures.push(null, null, showItemInstead, showItemInstead);

  const status = await ctx.run(["approve", "--list", list]);
  assert.deepEqual(
    { status, posts: labelPosts(ctx.fake), errors: ctx.lines.err },
    {
      status: 1,
      posts: [`10:${config.label}`],
      errors: [`stopped at #11: already-labeled: label ${config.label} is applied`],
    }
  );
  assert.deepEqual(
    ctx.fake.requests
      .slice(before)
      .filter(({ method, path }) => method === "GET" && /^\/pulls\/\d+$/.test(path))
      .map(({ path }) => path),
    ["/pulls/10", "/pulls/10", "/pulls/10", "/pulls/11"],
    "stop before reading the item again"
  );
  assert.deepEqual(ctx.lines.out.slice(-3, -1), ["labeled: #10", "not attempted: #12"]);
});

for (const [name, failures, reason, sizes] of [
  ["exhausted 502s", [502, 502, 502], /GraphQL page 1 failed: .*502.*/, [100, 50, 25]],
  ["a repeated number", [repeatLabeledNode], /GraphQL page 1 repeated #40/, [100]],
  [
    "an unreadable node",
    Array(3).fill(unreadableLabeledNode),
    /GraphQL page 1 failed: the answer holds an unreadable pull request/,
    [100, 50, 25],
  ],
]) {
  test(`approve stops when the labeled reread is incomplete with ${name}`, async (t) => {
    const ctx = await setup(t);
    readyPull(ctx.fake, 10);
    readyPull(ctx.fake, 11);
    const list = await readyList(ctx);
    readyPull(ctx.fake, 40, { labels: [config.label] });
    const before = ctx.pageSizes.length;
    ctx.graphqlFailures.push(null, ...failures);

    const status = await ctx.run(["approve", "--list", list]);
    assert.deepEqual({ status, posts: labelPosts(ctx.fake) }, { status: 1, posts: [] });
    assert.match(
      ctx.lines.err[0],
      new RegExp(
        `^stopped at #10: could not read every labeled open PR of ${BASE} again before labeling #10 \\(${reason.source}\\)$`
      )
    );
    assert.deepEqual(ctx.pageSizes.slice(before), [100, ...sizes]);
    assert.deepEqual(ctx.lines.out.slice(-3, -1), ["labeled: none", "not attempted: #11"]);
    assert.match(ctx.lines.out.at(-1), /^API spent: /);
  });
}

test("approve adds one labeled GraphQL request per item before the pin, and none in a dry run", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  readyPull(ctx.fake, 11);
  const list = await readyList(ctx);
  const argv = ["approve", "--list", list];
  let before = ctx.graphqlRequests.length;
  assert.equal(await ctx.run([...argv, "--dry-run"]), 0, ctx.lines.err.join("\n"));
  const dryReads = ctx.graphqlRequests.length - before;
  assert.equal(dryReads, 1);
  assert.deepEqual(labelPosts(ctx.fake), []);

  before = ctx.graphqlRequests.length;
  const beforeRest = ctx.fake.requests.length;
  const pullReads = () =>
    ctx.fake.requests
      .slice(beforeRest)
      .filter(({ method, path }) => method === "GET" && /^\/pulls\/(10|11)$/.test(path))
      .map(({ path }) => path);
  const atGraphql = [];
  const record = (response) => {
    atGraphql.push(pullReads());
    return response;
  };
  ctx.graphqlFailures.push(record, record, record);

  assert.equal(await ctx.run(argv), 0, ctx.lines.err.join("\n"));
  assert.equal(ctx.graphqlRequests.length - before, dryReads + 2);
  assert.deepEqual(atGraphql, [
    [],
    ["/pulls/10"],
    ["/pulls/10", "/pulls/10", "/pulls/10", "/pulls/11"],
  ]);
  assert.deepEqual(labelPosts(ctx.fake), [`10:${config.label}`, `11:${config.label}`]);
});

/** Leave #`number` out of a labeled GraphQL answer that would list it. */
const omitLabeledNode = (number) => (response) => {
  const page = response.data.repository.pullRequests;
  page.nodes = page.nodes.filter((node) => node.number !== number);
  page.totalCount = page.nodes.length;
  return response;
};

/**
 * A chain verdict over pull request numbers, as checkChain decides it: a step that conflicts with
 * a step merged before it is skipped, and the candidate stops at the first merged step it
 * conflicts with. `conflicts(a, b)` says whether two pull requests conflict.
 */
const verdictOf = (candidate, steps, conflicts) => {
  const merged = [];
  const skipped = [];
  for (const { n } of steps) {
    if (merged.some((m) => conflicts(m, n))) {
      skipped.push(n);
      continue;
    }
    merged.push(n);
    if (conflicts(candidate, n)) return { clean: false, conflictWith: n, skipped };
  }
  return { clean: true, skipped };
};

/** The step numbers of each chain probe of #`number` since chain check `from`. */
const probeOrders = (ctx, from, number) =>
  ctx.chain.calls.check
    .slice(from)
    .filter(({ candidate }) => candidate === sha(`head-${number}`))
    .map(({ steps }) => steps.map(({ n }) => n));

/** Run `during()` once, inside the first chain probe of #`number`. */
function duringFirstProbeOf(ctx, number, during) {
  const check = ctx.chain.check;
  let done = false;
  ctx.chain.check = (input) => {
    if (!done && input.candidate === sha(`head-${number}`)) {
      done = true;
      during();
    }
    return check(input);
  };
}

/** Record in `listed` the pull request numbers of a labeled GraphQL answer. */
const recordListed = (listed) => (response) => {
  listed.push(response.data.repository.pullRequests.nodes.map(({ number }) => number));
  return response;
};

/** GET /pulls/`number` requests since request `from`. */
const pullReadsSince = (ctx, from, number) =>
  ctx.fake.requests
    .slice(from)
    .filter(({ method, path }) => method === "GET" && path === `/pulls/${number}`).length;

/** 99 paths of pull request `n` that no other pull request changes. */
const ownPaths = (n) =>
  Array.from({ length: 99 }, (_, i) => `src/own${n}/f${String(i).padStart(3, "0")}.ts`);

// The labeled reread can only restrict. The first assessment of every item sees the production
// set: the initial labeled read, in the order read, then each pull request this run labeled.

const step = (n) => ({ n, head: sha(`head-${n}`) });

for (const [perturbation, arrange] of [
  ["omits a pull request queued before the batch", () => omitLabeledNode(40)],
  ["omits a pull request this run labeled", () => omitLabeledNode(10)],
  [
    "lists the same pull requests in another order",
    () => (response) => {
      response.data.repository.pullRequests.nodes.reverse();
      return response;
    },
  ],
  [
    "lists other file paths for the pull requests it already knows",
    () => (response) => {
      for (const node of response.data.repository.pullRequests.nodes) {
        node.files.nodes = [{ path: "src/elsewhere.ts" }];
      }
      return response;
    },
  ],
  [
    "lists a newcomer",
    (ctx, files) => {
      const newcomer = readyPull(ctx.fake, 50, { files });
      duringFirstProbeOf(ctx, 10, () => newcomer.labels.push({ name: config.label }));
      return (response) => response;
    },
  ],
]) {
  test(`approve gives the first chain probe of every item the production steps when each reread ${perturbation}`, async (t) => {
    const ctx = await setup(t, { maxRetries: 0 });
    const files = ["src/shared.ts"];
    for (const n of [10, 20, 30]) readyPull(ctx.fake, n, { files });
    const list = await readyList(ctx);
    for (const n of [40, 41]) readyPull(ctx.fake, n, { files, labels: [config.label] });
    const beforeChecks = ctx.chain.calls.check.length;
    const beforeRest = ctx.fake.requests.length;
    const reread = arrange(ctx, files);
    // The initial labeled read is answered as it is; every reread after it is perturbed.
    ctx.graphqlFailures.push(null, ...Array.from({ length: 6 }, () => reread));

    const status = await ctx.run(["approve", "--list", list]);
    assert.deepEqual(
      { status, posts: labelPosts(ctx.fake), errors: ctx.lines.err },
      { status: 0, posts: [10, 20, 30].map((n) => `${n}:${config.label}`), errors: [] }
    );
    const probes = (n) =>
      ctx.chain.calls.check
        .slice(beforeChecks)
        .filter(({ candidate }) => candidate === sha(`head-${n}`))
        .map(({ steps }) => steps);
    // The initial read in its order, then the labels of this run: nothing left, moved or updated.
    const production = { 10: [40, 41], 20: [40, 41, 10], 30: [40, 41, 10, 20] };
    const newcomer = perturbation === "lists a newcomer";
    for (const [n, numbers] of Object.entries(production)) {
      const first = numbers.map(step);
      assert.deepEqual(
        probes(Number(n)),
        newcomer ? [first, [...first, step(50)]] : [first],
        `the chain probes of #${n}`
      );
    }
    // No pull request outside the batch is read over REST, and none of the batch once more.
    assert.deepEqual(
      [40, 41, 50, 10].map((n) => pullReadsSince(ctx, beforeRest, n)),
      [0, 0, 0, newcomer ? 4 : 3],
      "REST reads of #40, #41, #50 and #10 (its assessments, pin and confirmation)"
    );
  });
}

test("approve assesses every remaining item twice once a newcomer is seen, first against the production set alone", async (t) => {
  const ctx = await setup(t);
  const files = ["src/shared.ts"];
  readyPull(ctx.fake, 10, { files });
  readyPull(ctx.fake, 20, { files });
  const list = await readyList(ctx);
  // #50 is older than every other pull request, so a labeled read lists it first.
  const newcomer = readyPull(ctx.fake, 50, { files, created_at: "2026-10-01T00:00:00Z" });
  const beforeChecks = ctx.chain.calls.check.length;
  const beforeReads = ctx.graphqlRequests.length;
  const listed = [];
  ctx.graphqlFailures.push(...Array.from({ length: 5 }, () => recordListed(listed)));
  // Someone else queues #50 while #10 is assessed. It does not conflict with the batch.
  duringFirstProbeOf(ctx, 10, () => newcomer.labels.push({ name: config.label }));

  assert.equal(await ctx.run(["approve", "--list", list]), 0, ctx.lines.err.join("\n"));
  // The initial read, then two rereads per item.
  assert.deepEqual(listed, [[], [50], [50], [50, 10], [50, 10]]);
  assert.equal(ctx.graphqlRequests.length - beforeReads, 5);
  assert.deepEqual(probeOrders(ctx, beforeChecks, 10), [[], [50]]);
  // #20 first meets the production set, [10]; the newcomer comes last in its second assessment.
  assert.deepEqual(probeOrders(ctx, beforeChecks, 20), [[10], [10, 50]]);
  assert.deepEqual(labelPosts(ctx.fake), [`10:${config.label}`, `20:${config.label}`]);
});

/**
 * The crossings of the first two sequences of the last review: #10 and #50 conflict on x, which
 * is path 101 of #50, past the 100 paths a labeled read carries; #30 conflicts with #10 on z and
 * makes on y the very edit #50 makes. A probe that integrates #50 before #10 skips #10 and
 * releases #30; the production set holds #10 and no #50, and refuses #30.
 */
async function setupMaskingNewcomer(t) {
  const ctx = await setup(t);
  const first = readyPull(ctx.fake, 10, { files: ["src/x.ts", "src/z.ts"] });
  readyPull(ctx.fake, 20);
  readyPull(ctx.fake, 30, { files: ["src/y.ts", "src/z.ts"] });
  const list = await readyList(ctx);
  const newcomer = readyPull(ctx.fake, 50, {
    files: ["src/y.ts", ...ownPaths(50), "src/x.ts"],
  });
  const beforeChecks = ctx.chain.calls.check.length;
  const numberOf = new Map([10, 20, 30, 50].map((n) => [sha(`head-${n}`), n]));
  const pairs = ["10:30", "10:50"];
  const conflicts = (a, b) => pairs.includes(`${Math.min(a, b)}:${Math.max(a, b)}`);
  const check = ctx.chain.check;
  ctx.chain.check = (input) => {
    check(input);
    return verdictOf(numberOf.get(input.candidate), input.steps, conflicts);
  };
  const queue = (pull) => pull.labels.push({ name: config.label });
  /** #30 is refused as the production assessment refuses it, after #10 and #20 were labeled. */
  const assertThirdItemRefused = (status) => {
    assert.deepEqual(
      { status, posts: labelPosts(ctx.fake), errors: ctx.lines.err },
      {
        status: 1,
        posts: [`10:${config.label}`, `20:${config.label}`],
        errors: ["stopped at #30: chain-conflict: conflicts with the tip + labeled #10"],
      }
    );
    assert.deepEqual(probeOrders(ctx, beforeChecks, 30), [[10]]);
    assert.deepEqual(ctx.lines.out.slice(-3, -1), ["labeled: #10 #20", "not attempted: none"]);
  };
  return { ctx, list, first, newcomer, beforeChecks, queue, assertThirdItemRefused };
}

test("approve refuses an item that conflicts with a PR it labeled when a newcomer seen before that label would mask it", async (t) => {
  const { ctx, list, newcomer, beforeChecks, queue, assertThirdItemRefused } =
    await setupMaskingNewcomer(t);
  // #50 joins the queue while #10 is assessed, before the POST of #10.
  duringFirstProbeOf(ctx, 10, () => queue(newcomer));

  assertThirdItemRefused(await ctx.run(["approve", "--list", list]));
  // The second assessment of #10 sees no crossing in the 100 paths the reread lists for #50.
  assert.deepEqual(probeOrders(ctx, beforeChecks, 10), [[], []]);
});

test("approve refuses an item that conflicts with a PR it labeled when that PR leaves and comes back behind a newcomer", async (t) => {
  const { ctx, list, first, newcomer, queue, assertThirdItemRefused } =
    await setupMaskingNewcomer(t);
  // While #20 is assessed, #10 loses the label this run gave it and #50 joins the queue.
  duringFirstProbeOf(ctx, 20, () => {
    first.labels.length = 0;
    queue(newcomer);
  });
  // #10 is queued again, at the same head, right after the POST of #20.
  const addLabels = ctx.gh.addLabels.bind(ctx.gh);
  ctx.gh.addLabels = async (n, labels) => {
    const applied = await addLabels(n, labels);
    if (n === 20) queue(first);
    return applied;
  };

  assertThirdItemRefused(await ctx.run(["approve", "--list", list]));
});

for (const which of ["first", "second"]) {
  test(`approve stops before any label when only the ${which} assessment judges the item protected`, async (t) => {
    const ctx = await setup(t, { config: landingConfig });
    readyPull(ctx.fake, 10, { files: [".github/workflows/ci.yml"] });
    const list = await readyList(ctx);
    assert.deepEqual(
      readList(ctx.outDir).items.map((i) => i.protected),
      [true]
    );
    const newcomer = readyPull(ctx.fake, 40);
    // In one of the two assessments, landing #10 changes no protected file.
    const unprotectedLanding = () => landingDiff(ctx.fake, 10, ["README.md"]);
    if (which === "second") unprotectedLanding();
    const labeledReads = [];
    ctx.graphqlFailures.push(
      (response) => {
        // #40 gains the label after the initial labeled read: the first reread lists a newcomer.
        labeledReads.push("initial read");
        newcomer.labels.push({ name: config.label });
        return response;
      },
      (response) => {
        labeledReads.push("first reread");
        if (which === "first") unprotectedLanding();
        return response;
      }
    );
    const from = ctx.fake.requests.length;
    const graphqlBefore = ctx.graphqlRequests.length;
    const diffsBefore = landingReads(ctx.fake).length;

    assert.equal(await ctx.run(["approve", "--list", list]), 1);
    assert.deepEqual(ctx.lines.err, [
      "stopped at #10: #10 needs protected-approved in one assessment and not in the other: run approve again",
    ]);
    assert.deepEqual(labelPosts(ctx.fake), []);
    assert.deepEqual(landingReads(ctx.fake).slice(diffsBefore), [landingPath(10), landingPath(10)]);
    // Two assessments, then the stop: no second reread and no pin read.
    assert.deepEqual(labeledReads, ["initial read", "first reread"]);
    assert.equal(ctx.graphqlRequests.length - graphqlBefore, 2);
    assert.equal(pullReadsSince(ctx, from, 10), 2);
    assert.deepEqual(ctx.lines.out.slice(-3, -1), ["labeled: none", "not attempted: none"]);
  });
}

test("approve gives the first probe of the next item the heads of the first preparation when a second preparation returns another head", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 40, { files: ["src/shared.ts"], labels: [config.label] });
  readyPull(ctx.fake, 10, { files: ["src/a.ts"] });
  readyPull(ctx.fake, 11, { files: ["src/shared.ts"] });
  const list = await readyList(ctx);
  const newcomer = readyPull(ctx.fake, 50, { files: ["src/b.ts"] });
  // #50 joins the queue while #10 is assessed: #10 gets a second assessment and preparation.
  duringFirstProbeOf(ctx, 10, () => newcomer.labels.push({ name: config.label }));
  // Every preparation after the first one of the run returns another head for #40.
  const prepare = ctx.chain.prepare;
  const prepared = [];
  ctx.chain.prepare = (input) => {
    const res = prepare(input);
    prepared.push(input.prs.map(({ n }) => n));
    if (prepared.length > 1) res.heads[40] = sha("another-head-40");
    return res;
  };
  const beforeChecks = ctx.chain.calls.check.length;

  assert.equal(await ctx.run(["approve", "--list", list]), 0, ctx.lines.err.join("\n"));
  assert.deepEqual(prepared, [
    [10, 11, 40],
    [10, 40, 50],
    [11, 40, 10, 50],
  ]);
  const probes = ctx.chain.calls.check
    .slice(beforeChecks)
    .filter(({ candidate }) => candidate === sha("head-11"))
    .map(({ steps }) => steps);
  assert.deepEqual(probes, [[step(40)], [{ n: 40, head: sha("another-head-40") }]]);
  assert.deepEqual(labelPosts(ctx.fake), [`10:${config.label}`, `11:${config.label}`]);
});

for (const [departure, leave] of [
  [
    "loses the label",
    (pull) => {
      pull.labels.length = 0;
    },
  ],
  [
    "is closed",
    (pull) => {
      pull.state = "closed";
    },
  ],
  [
    "is retargeted",
    (pull) => {
      pull.base.ref = "release/v3.8.56";
    },
  ],
  [
    "is left out by every reread while REST would show it without the label",
    (pull, ctx) => {
      ctx.graphqlFailures.push(...Array.from({ length: 4 }, () => omitLabeledNode(pull.number)));
      ctx.fake.inject({
        method: "GET",
        path: `/pulls/${pull.number}`,
        status: 200,
        body: { ...pull, labels: [] },
        times: Infinity,
      });
    },
  ],
]) {
  test(`approve keeps counting a conflicting PR that ${departure} during the batch`, async (t) => {
    const ctx = await setup(t, { maxRetries: 0 });
    readyPull(ctx.fake, 20);
    readyPull(ctx.fake, 30, { files: ["src/y.ts"] });
    const list = await readyList(ctx);
    // #40 is queued before the batch and conflicts with #30 at the head of the initial read.
    const other = readyPull(ctx.fake, 40, { files: ["src/y.ts"], labels: [config.label] });
    const beforeChecks = ctx.chain.calls.check.length;
    const beforeRest = ctx.fake.requests.length;
    const check = ctx.chain.check;
    ctx.chain.check = (input) => {
      check(input);
      return input.candidate === sha("head-30") && input.steps.some(({ n }) => n === 40)
        ? { clean: false, conflictWith: 40 }
        : { clean: true };
    };
    duringFirstProbeOf(ctx, 20, () => leave(other, ctx));

    const status = await ctx.run(["approve", "--list", list]);
    assert.deepEqual(
      { status, posts: labelPosts(ctx.fake), errors: ctx.lines.err },
      {
        status: 1,
        posts: [`20:${config.label}`],
        errors: ["stopped at #30: chain-conflict: conflicts with the tip + labeled #40"],
      }
    );
    // The entry of the initial read stays, at its head, and nothing reads #40 over REST.
    assert.deepEqual(
      ctx.chain.calls.check
        .slice(beforeChecks)
        .filter(({ candidate }) => candidate === sha("head-30"))
        .map(({ steps }) => steps),
      [[step(40)]]
    );
    assert.equal(pullReadsSince(ctx, beforeRest, 40), 0);
    assert.deepEqual(ctx.lines.out.slice(-3, -1), ["labeled: #20", "not attempted: none"]);
  });
}

for (const [known, number] of [
  ["queued before the batch", 40],
  ["this run labeled", 10],
  ["first seen in an earlier reread", 50],
]) {
  test(`approve stops when a PR ${known} changes head while an item is checked`, async (t) => {
    const ctx = await setup(t);
    const files = ["src/shared.ts"];
    for (const n of [10, 20, 30]) readyPull(ctx.fake, n, { files });
    const list = await readyList(ctx);
    readyPull(ctx.fake, 40, { files, labels: [config.label] });
    const newcomer = readyPull(ctx.fake, 50, { files });
    const beforeChecks = ctx.chain.calls.check.length;
    if (number === 50) {
      duringFirstProbeOf(ctx, 10, () => newcomer.labels.push({ name: config.label }));
    }
    // The push lands while #20 is assessed: the next labeled read lists the new head.
    duringFirstProbeOf(ctx, 20, () => {
      ctx.fake.pulls.get(number).head.sha = sha(`pushed-${number}`);
    });

    const status = await ctx.run(["approve", "--list", list]);
    assert.deepEqual(
      { status, posts: labelPosts(ctx.fake), errors: ctx.lines.err },
      {
        status: 1,
        posts: [`10:${config.label}`],
        errors: [
          `stopped at #20: #${number} changed head while #20 was checked: run approve again`,
        ],
      }
    );
    // One assessment of #20, against the heads the production set holds: no entry was updated.
    assert.deepEqual(
      ctx.chain.calls.check
        .slice(beforeChecks)
        .filter(({ candidate }) => candidate === sha("head-20"))
        .map(({ steps }) => steps),
      [[step(40), step(10)]]
    );
    assert.deepEqual(ctx.lines.out.slice(-3, -1), ["labeled: #10", "not attempted: #30"]);
  });
}

test("approve labels each listed head, protected-approved first, and skips agent surfaces by default", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  readyPull(ctx.fake, 11, { files: [".github/workflows/ci.yml"] });
  readyPull(ctx.fake, 12, { files: ["skills/x/SKILL.md"] });
  const list = await readyList(ctx);
  assert.equal(await ctx.run(["approve", "--list", list]), 0, ctx.lines.err.join("\n"));
  assert.deepEqual(labelPosts(ctx.fake), [
    `10:${config.label}`,
    `11:${config.protectedApprovalLabel}`,
    `11:${config.label}`,
  ]);
  assert.ok(ctx.lines.out.some((l) => l.startsWith("#12: agent surface, left out")));
  assert.ok(ctx.lines.out.some((l) => l.startsWith("API spent: ")));
});

const classConfig = (maxPerRun = 10, classes = ["L0", "L1"]) => ({
  ...landingConfig,
  approvalClasses: { enabled: true, classes, maxPerRun },
});
const auditPath = (ctx) => join(ctx.outDir, "class-approvals.jsonl");
const tokenFor = (number, head) => `omni-queue-class-${number}-${String(head).slice(0, 12)}`;
const legacyToken = (head) => `omni-queue-class-${String(head).slice(0, 12)}`;
const classPost = (n) => `${n}:omni-queue,${tokenFor(n, sha(`head-${n}`))}`;
const classWrites = (fake) =>
  fake.requests.filter(
    (r) =>
      r.method === "POST" &&
      (r.path === "/labels" || /^\/issues\/\d+\/(comments|labels)$/.test(r.path))
  );
const approveClass = (list, ...args) => ["approve", "--list", list, "--class", ...args];
const classAudit = (ctx) => readFileSync(auditPath(ctx), "utf8").trim().split("\n").map(JSON.parse);
const POLICY_PATH = "/contents/config/merge-queue/config.json";
const policyReads = (fake, from = 0) =>
  fake.requests.slice(from).filter((r) => r.method === "GET" && r.path === POLICY_PATH);
const publishDefaultPolicy = (fake, cfg) =>
  fake.commitFiles({
    branch: fake.repoInfo.default_branch,
    files: { "config/merge-queue/config.json": JSON.stringify(cfg) },
  });
const differsLine = (classes, maxPerRun) =>
  `approval by class: using the default branch policy (classes ${classes.join(", ")}; maxPerRun ${maxPerRun}); the local file differs`;

test("approve --class: disabled and absent policy refuse writes, and dry-run previews without writes", async (t) => {
  const { approvalClasses, ...oldConfig } = config;
  const offConfig = { ...oldConfig, approvalClasses: { ...approvalClasses, enabled: false } };
  for (const [cfg, expectedL1] of [
    [offConfig, /#11: left for the owner.*L1 \(low-risk\)/],
    [oldConfig, /#11 .*would apply omni-queue.*L1/],
  ]) {
    const ctx = await setup(t, { config: cfg });
    readyPull(ctx.fake, 10, { files: ["README.md"] });
    readyPull(ctx.fake, 11);
    const list = await readyList(ctx);
    assert.equal(await ctx.run(approveClass(list)), 1);
    assert.match(ctx.lines.err.join("\n"), /approval by class is off.*nothing labeled/);
    assert.equal(await ctx.run(approveClass(list, "--dry-run")), 0);
    const out = ctx.lines.out.join("\n");
    assert.match(out, /if class approval were on/);
    assert.match(out, /#10 .*would apply omni-queue.*L0/);
    assert.match(out, expectedL1);
    assert.deepEqual(classWrites(ctx.fake), []);
    assert.throws(() => readFileSync(auditPath(ctx)), { code: "ENOENT" });
  }
});

test("approve --class rejects the agent-surface and CodeQL overrides", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  for (const flag of ["--include-agent-surface", "--allow-codeql-red"]) {
    assert.equal(await ctx.run(approveClass(list, "--only", "1", flag)), 2);
    assert.ok(ctx.lines.err[0].includes(`--class cannot be combined with ${flag}`));
  }
  assert.deepEqual(classWrites(ctx.fake), []);
});

test("approve --class refuses a full read when a later page repeats a PR", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  const before = ctx.graphqlRequests.length;
  let repeated;
  ctx.graphqlFailures.push(
    (response) => {
      const page = response.data.repository.pullRequests;
      [repeated] = page.nodes;
      page.pageInfo.hasNextPage = true;
      return response;
    },
    (response) => {
      response.data.repository.pullRequests.nodes = [repeated];
      return response;
    }
  );

  assert.equal(await ctx.run(approveClass(list)), 1);
  assert.deepEqual(ctx.lines.err, [
    `could not read every open PR of ${BASE} (GraphQL page 2 repeated #10): nothing labeled`,
  ]);
  const reads = ctx.graphqlRequests.slice(before);
  assert.deepEqual(
    reads.map(({ variables }) => variables.after),
    [null, "25"]
  );
  for (const { query } of reads) assert.match(query, /query OmniQueueReady\b/);
  assert.deepEqual(classWrites(ctx.fake), []);
});

test("approve --class refuses an item when a crossing labeled PR has an unfetched head", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  const files = ["src/shared.ts"];
  readyPull(ctx.fake, 10, { files });
  const list = await readyList(ctx);
  readyPull(ctx.fake, 50, { files, labels: [config.label] });
  const prepare = ctx.chain.prepare;
  ctx.chain.prepare = (input) => {
    const result = prepare(input);
    result.heads[50] = null;
    return result;
  };

  assert.equal(await ctx.run(approveClass(list)), 0);
  assert.ok(
    ctx.lines.out.includes(
      "#10: left for the owner — chain-error: the head of labeled #50 could not be fetched"
    ),
    ctx.lines.out.join("\n")
  );
  assert.deepEqual(classWrites(ctx.fake), []);
});

test("approve --class reports a usage error for a non-array items field", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  writeFileSync(list, JSON.stringify({ ...readList(ctx.outDir), items: {} }));

  assert.equal(await ctx.run(approveClass(list)), 2);
  assert.equal(ctx.lines.err[0], `error: items in ${list} must be an array`);
  assert.deepEqual(
    ctx.fake.requests.filter(({ method }) => method !== "GET"),
    []
  );
});

test("approve --class: fresh readiness, class and ownership decide, with a per-run cap", async (t) => {
  const ctx = await setup(t, {
    config: classConfig(2),
    sonar: { 21: 2, 27: "down" },
  });
  const { fake } = ctx;
  const paths = {
    10: "README.md",
    12: "tests/unit/existing.test.ts",
    13: "src/lib/auth/login.ts",
    16: "README.md",
    17: "src/llm.txt",
  };
  for (let n = 10; n <= 28; n += 1) {
    readyPull(fake, n, paths[n] ? { files: [paths[n]] } : {});
  }
  const list = await readyList(ctx);
  // Exercise current reads: a listed head moved, the base-side diff and files changed, and
  // current GitHub/Sonar state can disagree with the ready snapshot.
  fake.pulls.get(14).head.repo.full_name = "fork/widget";
  fake.pulls.get(14).user.login = "contributor";
  fake.pulls.get(15).head.repo.full_name = "owner/widget";
  landingDiff(fake, 16, ["README.md", "scripts/merge-queue/tick.mjs"]);
  fake.pulls.get(18).head.sha = sha("new-head");
  fake.files.get(19)[0].filename = "docs/changed.md";
  fake.files.get(20)[0].additions = 1001;
  fake.pulls.get(22).labels.push({ name: "hold" });
  fake.pulls.get(23).draft = true;
  fake.addCheckRun(sha("head-24"), { name: "CodeQL", conclusion: "failure" });
  fake.checkRuns.get(sha("head-25"))[0].conclusion = "failure";
  readyPull(fake, 99);
  const holds = join(ctx.outDir, "holds.txt");
  writeFileSync(holds, "#26 final review pending\n");
  assert.equal(await ctx.run(approveClass(list)), 0, ctx.lines.err.join("\n"));
  assert.deepEqual(labelPosts(fake), [classPost(10), classPost(11)]);
  assert.deepEqual(
    classWrites(fake).map((r) => r.path),
    [
      "/issues/10/comments",
      "/labels",
      "/issues/10/labels",
      "/issues/11/comments",
      "/labels",
      "/issues/11/labels",
    ]
  );
  for (const [n, reason] of [
    [12, "L2 (existing-test-changed)"],
    [13, "L3 (auth)"],
    [14, "fork"],
    [15, "fork"],
    [16, "protected landing surface"],
    [17, "agent surface"],
    [18, "the list approved"],
    [19, "class changed from L1 to L0 (mechanical:docs)"],
    [20, "class changed from L1 to L2 (over-1000-lines)"],
    [21, "Sonar has 2 open"],
    [22, "label hold"],
    [23, "draft"],
    [24, "CodeQL"],
    [25, "pr-checks-not-green"],
    [26, "final review pending"],
    [27, "Sonar could not be verified"],
    [28, "maxPerRun (2)"],
  ]) {
    assert.ok(
      ctx.lines.out.some(
        (line) => line.startsWith(`#${n}: left for the owner`) && line.includes(reason)
      ),
      `#${n}: ${reason}\n${ctx.lines.out.join("\n")}`
    );
  }
});

test("approve --class honors shipped classes and --only on a list without class metadata", async (t) => {
  const ctx = await setup(t, {
    config: { ...landingConfig, approvalClasses: config.approvalClasses },
  });
  readyPull(ctx.fake, 10);
  readyPull(ctx.fake, 11, { files: ["README.md"] });
  readyPull(ctx.fake, 12, { files: ["README.md"] });
  const list = await readyList(ctx);
  const saved = readList(ctx.outDir);
  for (const item of saved.items) {
    delete item.class;
    delete item.classReasons;
  }
  writeFileSync(list, JSON.stringify(saved));
  assert.equal(await ctx.run(approveClass(list, "--only", "1,2")), 0);
  assert.deepEqual(labelPosts(ctx.fake), [classPost(11)]);
  assert.match(ctx.lines.out.join("\n"), /#10: left for the owner.*L1 \(low-risk\)/);
});

test("approve --class writes the exact fresh comment before each label and audits both events", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  const pull = readyPull(ctx.fake, 10, { files: ["README.md"] });
  const list = await readyList(ctx);
  const head = pull.head.sha;
  const short = head.slice(0, 12);
  const body =
    "Queued under approval class L0 (mechanical:docs): a pull request of this repository with green gates, " +
    "no CodeQL hold, no open Sonar issue, no protected path and no agent surface, " +
    `at head ${short}. Rule: docs/ops/OMNI_QUEUE.md, "Approval by class". ` +
    "To take it out of the queue, remove the `omni-queue` label.";
  const key = (time) => `class-approved:${short}:${time}`;
  const comment = (time) => `${body}\n\n${commentMarker(key(time))}`;
  const createToken = [
    "/labels",
    {
      name: tokenFor(10, head),
      color: "ededed",
      description: "omni-queue class approval token",
    },
  ];
  const attach = ["/issues/10/labels", { labels: ["omni-queue", tokenFor(10, head)] }];
  ctx.fake.comments.set(10, [
    { id: 1, user: { login: "contributor" }, body: comment("20261129T175959Z") },
  ]);
  const beforeApproval = ctx.graphqlRequests.length;
  assert.equal(await ctx.run(approveClass(list)), 0, ctx.lines.err.join("\n"));
  const approvalReads = ctx.graphqlRequests.slice(beforeApproval);
  assert.equal(approvalReads.length, 2, "the initial batch and the reassessment");
  for (const { query, variables } of approvalReads) {
    assert.match(query, /query OmniQueueReady\b/);
    assert.match(query, /files\(first: 100\) \{ nodes \{ path \} \}/);
    assert.equal(variables.labels, undefined);
    assert.equal(variables.first, 25);
  }
  assert.deepEqual(
    classWrites(ctx.fake).map((r) => [r.path, r.body]),
    [["/issues/10/comments", { body: comment("20261129T180000Z") }], createToken, attach]
  );
  const startCreate = ctx.fake.requests.findIndex(
    (r) => r.method === "POST" && r.path === "/labels"
  );
  assert.deepEqual(
    ctx.fake.requests.slice(startCreate - 2, startCreate).map(({ method, path }) => [method, path]),
    [
      ["GET", `/git/ref/heads/${BASE}`],
      ["GET", landingPath(10)],
    ]
  );
  const record = {
    time: NOW,
    pr: 10,
    head,
    class: "L0",
    reasons: ["mechanical:docs"],
    listFile: list,
    actor: "diegosouzapw",
  };
  const records = (time, stamp) => {
    const entry = { ...record, time, commentKey: key(stamp) };
    return [
      { ...entry, event: "attempt" },
      { ...entry, event: "outcome", outcome: "labeled" },
    ];
  };
  assert.deepEqual(classAudit(ctx), records(NOW, "20261129T180000Z"));
  assert.equal(await ctx.run(approveClass(list)), 0);
  assert.equal(classWrites(ctx.fake).length, 3, "an already labeled PR is left alone");
  pull.labels.length = 0;
  assert.ok(
    ctx.fake.repoLabels.has(tokenFor(10, head)),
    "the second creation receives 422 already_exists"
  );
  const later = "2026-11-29T18:00:01.000Z";
  ctx.fake.now = () => later;
  assert.equal(await ctx.run(approveClass(list), { now: () => later }), 0);
  assert.deepEqual(
    classWrites(ctx.fake).map((r) => [r.path, r.body]),
    [
      ["/issues/10/comments", { body: comment("20261129T180000Z") }],
      createToken,
      attach,
      ["/issues/10/comments", { body: comment("20261129T180001Z") }],
      createToken,
      attach,
    ]
  );
  assert.deepEqual(classAudit(ctx), [
    ...records(NOW, "20261129T180000Z"),
    ...records(later, "20261129T180001Z"),
  ]);
});

test("approve --class stops when commentOnce finds the same marker", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  const pull = readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  const existing = {
    id: 1,
    user: { login: "contributor" },
    body: `unrelated text\n\n${commentMarker(`class-approved:${pull.head.sha.slice(0, 12)}:20261129T180000Z`)}`,
  };
  ctx.fake.comments.set(10, [existing]);
  assert.equal(await ctx.run(approveClass(list)), 1);
  assert.match(ctx.lines.out.join("\n"), /left for the owner.*comment marker already exists/);
  assert.deepEqual(classWrites(ctx.fake), []);
  assert.deepEqual(ctx.fake.comments.get(10), [existing]);
  assert.throws(() => readFileSync(auditPath(ctx)), { code: "ENOENT" });
});

test("approve --class refuses a PR when its comment or local audit cannot be written", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  ctx.fake.inject({ method: "POST", path: "/issues/10/comments", status: 403 });
  assert.equal(await ctx.run(approveClass(list)), 1);
  assert.match(ctx.lines.out.join("\n"), /#10: left for the owner.*comment failed/);
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.throws(() => readFileSync(auditPath(ctx)), { code: "ENOENT" });

  mkdirSync(auditPath(ctx));
  assert.equal(await ctx.run(approveClass(list)), 1);
  assert.match(ctx.lines.out.join("\n"), /#10: left for the owner.*audit failed/);
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.deepEqual(ctx.fake.comments.get(10), []);
});

test("approve --class pins the head again after recording the comment", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  const pull = readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  const comment = ctx.gh.commentOnce;
  ctx.gh.commentOnce = async (...args) => {
    const posted = await comment(...args);
    pull.head.sha = sha("pushed-during-comment");
    return posted;
  };
  assert.equal(await ctx.run(approveClass(list)), 1);
  assert.match(ctx.lines.out.join("\n"), /#10: left for the owner.*head moved/);
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.deepEqual(ctx.fake.comments.get(10), []);
  assert.deepEqual(
    classAudit(ctx).map((record) => [record.event, record.outcome]),
    [
      ["attempt", undefined],
      ["outcome", "not-labeled"],
    ]
  );
});

for (const [name, change, reason] of [
  [
    "a gate turns red",
    ({ fake }) => {
      fake.checkRuns.get(sha("head-10"))[0].conclusion = "failure";
    },
    /pr-checks-not-green/,
  ],
  [
    "CodeQL fails",
    ({ fake }) => {
      fake.addCheckRun(sha("head-10"), { name: "CodeQL", conclusion: "failure" });
    },
    /CodeQL/,
  ],
  [
    "base-red opens",
    ({ fake }) => {
      fake.addIssue({ title: `🔴 Release branch not green: ${BASE}`, labels: ["base-red"] });
    },
    /base-red/,
  ],
  [
    "a freeze opens",
    ({ fake }) => {
      fake.addIssue({
        title: "🔒 release-freeze: v3.8.55 in progress",
        labels: ["release-freeze"],
      });
    },
    /base-frozen/,
  ],
  [
    "a hold is added",
    ({ outDir }) => {
      writeFileSync(join(outDir, "holds.txt"), "#10 hold added during comment\n");
    },
    /held: hold added during comment/,
  ],
  [
    "Sonar gains an open issue",
    (_ctx, sonar) => {
      sonar[10] = 1;
    },
    /Sonar has 1 open/,
  ],
  [
    "the class changes",
    ({ fake }) => {
      fake.files.get(10)[0].filename = "README.md";
    },
    /class changed from L1 to L0/,
  ],
  [
    "the PR becomes a draft",
    ({ fake }) => {
      fake.pulls.get(10).draft = true;
    },
    /draft/,
  ],
  [
    "mergeability changes",
    ({ fake }) => {
      fake.pulls.get(10).mergeable = false;
    },
    /mergeable|conflict/,
  ],
  [
    "a blocking label is added",
    ({ fake }) => {
      fake.pulls.get(10).labels.push({ name: "hold" });
    },
    /label hold/,
  ],
  ...[
    ["scripts/merge-queue/tick.mjs", /protected landing surface/],
    ["src/llm.txt", /agent surface/],
  ].map(([path, reason]) => [
    `the base advances and adds ${path} to the landing diff`,
    ({ fake, setTip }) => {
      const tip = sha("advanced-base-tip");
      setTip(tip);
      landingDiff(fake, 10, [path], { baseSha: tip, tip });
    },
    reason,
  ]),
]) {
  test(`approve --class deletes its comment and refuses to label when ${name} during the comment`, async (t) => {
    const sonar = {};
    const ctx = await setup(t, { config: classConfig(), sonar });
    readyPull(ctx.fake, 10);
    const list = await readyList(ctx);
    const comment = ctx.gh.commentOnce;
    ctx.gh.commentOnce = async (...args) => {
      const result = await comment(...args);
      change(ctx, sonar);
      return result;
    };
    assert.equal(await ctx.run(approveClass(list)), 1, ctx.lines.out.join("\n"));
    assert.match(ctx.lines.out.join("\n"), reason);
    assert.deepEqual(labelPosts(ctx.fake), []);
    assert.deepEqual(ctx.fake.comments.get(10), []);
    const [attempt, outcome] = classAudit(ctx);
    assert.equal(attempt.event, "attempt");
    assert.equal(outcome.event, "outcome");
    assert.equal(outcome.outcome, "not-labeled");
    assert.match(outcome.reason, reason);
  });
}

for (const [name, change, reason] of [
  [
    "a hold is added",
    ({ outDir }) => writeFileSync(join(outDir, "holds.txt"), "#10 hold during Sonar\n"),
    /held: hold during Sonar/,
  ],
  [
    "the base advances",
    ({ fake, setTip }) => {
      const tip = sha("advanced-during-sonar");
      setTip(tip);
      landingDiff(fake, 10, ["scripts/merge-queue/tick.mjs"], { baseSha: tip, tip });
    },
    /protected landing surface/,
  ],
  [
    "the PR becomes a draft",
    ({ fake }) => {
      fake.pulls.get(10).draft = true;
    },
    /draft/,
  ],
]) {
  test(`approve --class stops when ${name} during the second Sonar read`, async (t) => {
    const ctx = await setup(t, { config: classConfig() });
    readyPull(ctx.fake, 10);
    const list = await readyList(ctx);
    let reads = 0;
    const fetch = async () => {
      if (++reads === 2) {
        assert.equal(classAudit(ctx).at(-1).event, "attempt");
        change(ctx);
      }
      return { ok: true, json: async () => ({ paging: { total: 0 } }) };
    };
    assert.equal(await ctx.run(approveClass(list), { fetch }), 1);
    assert.match(ctx.lines.out.join("\n"), reason);
    assert.deepEqual(labelPosts(ctx.fake), []);
    assert.deepEqual(ctx.fake.comments.get(10), []);
    assert.equal(classAudit(ctx).at(-1).outcome, "not-labeled");
  });
}

test("approve --class leaves a stale token for the owner before writing a comment", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  const pull = readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  const stale = tokenFor(10, sha("old-head"));
  pull.labels.push({ name: stale });
  assert.equal(await ctx.run(approveClass(list)), 0);
  assert.ok(ctx.lines.out.some((line) => line.includes(`stale class token ${stale}: remove it`)));
  assert.deepEqual(classWrites(ctx.fake), []);
  assert.throws(() => readFileSync(auditPath(ctx)), { code: "ENOENT" });
});

test("approve --class leaves an old-shape class token for the owner", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  const pull = readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  const stale = legacyToken(pull.head.sha);
  pull.labels.push({ name: stale });
  assert.equal(await ctx.run(approveClass(list)), 0);
  assert.ok(ctx.lines.out.some((line) => line.includes(`stale class token ${stale}: remove it`)));
  assert.deepEqual(classWrites(ctx.fake), []);
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.throws(() => readFileSync(auditPath(ctx)), { code: "ENOENT" });
});

test("approve --class gives two pull requests with the same head different tokens", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  const head = sha("shared-class-head");
  readyPull(ctx.fake, 10, { head: { sha: head } });
  readyPull(ctx.fake, 11, { head: { sha: head } });
  const list = await readyList(ctx);
  assert.equal(await ctx.run(approveClass(list)), 0, ctx.lines.err.join("\n"));
  const first = tokenFor(10, head);
  const second = tokenFor(11, head);
  assert.notEqual(first, second);
  assert.deepEqual(labelPosts(ctx.fake), [`10:omni-queue,${first}`, `11:omni-queue,${second}`]);
});

test("approve --class refuses when the default branch has approval by class off", async (t) => {
  const local = classConfig();
  const ctx = await setup(t, { config: local });
  readyPull(ctx.fake, 10, { files: ["README.md"] });
  const list = await readyList(ctx);
  publishDefaultPolicy(ctx.fake, {
    ...local,
    approvalClasses: { ...local.approvalClasses, enabled: false },
  });
  const before = ctx.fake.requests.length;
  assert.equal(await ctx.run(approveClass(list)), 1);
  assert.match(
    ctx.lines.err.join("\n"),
    /approval by class is off on the default branch: nothing labeled/
  );
  assert.deepEqual(classWrites(ctx.fake), []);
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.deepEqual(
    ctx.fake.requests.slice(before).filter((r) => r.method !== "GET"),
    []
  );
  assert.throws(() => readFileSync(auditPath(ctx)), { code: "ENOENT" });
});

test("approve --class refuses when the default branch policy cannot be read", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  readyPull(ctx.fake, 10, { files: ["README.md"] });
  const list = await readyList(ctx);
  ctx.fake.inject({ method: "GET", path: POLICY_PATH, status: 403, times: 2 });
  const before = ctx.fake.requests.length;
  assert.equal(await ctx.run(approveClass(list)), 1);
  assert.match(
    ctx.lines.err.join("\n"),
    /approval by class could not read the default branch policy:.*nothing labeled/
  );
  assert.deepEqual(classWrites(ctx.fake), []);
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.deepEqual(
    ctx.fake.requests.slice(before).filter((r) => r.method !== "GET"),
    []
  );
  assert.throws(() => readFileSync(auditPath(ctx)), { code: "ENOENT" });
  assert.equal(await ctx.run(approveClass(list)), 1);
  assert.match(ctx.lines.err.join("\n"), /could not read the default branch policy/);
});

test("approve --class uses the default branch classes and maxPerRun when the local file differs", async (t) => {
  const ctx = await setup(t, { config: classConfig(10, ["L0"]) });
  readyPull(ctx.fake, 10);
  readyPull(ctx.fake, 11, { files: ["README.md"] });
  const list = await readyList(ctx);
  publishDefaultPolicy(ctx.fake, classConfig(10, ["L0", "L1"]));
  assert.equal(await ctx.run(approveClass(list)), 0, ctx.lines.err.join("\n"));
  assert.deepEqual(labelPosts(ctx.fake), [classPost(10), classPost(11)]);
  assert.deepEqual(
    ctx.lines.out.filter((line) => line.includes("using the default branch policy")),
    [differsLine(["L0", "L1"], 10)]
  );
  assert.equal(policyReads(ctx.fake).length, 1);
  assert.equal(policyReads(ctx.fake)[0].query.ref, undefined);

  const capped = await setup(t, { config: classConfig(10) });
  readyPull(capped.fake, 10);
  readyPull(capped.fake, 11, { files: ["README.md"] });
  const cappedList = await readyList(capped);
  publishDefaultPolicy(capped.fake, classConfig(1));
  assert.equal(await capped.run(approveClass(cappedList)), 0, capped.lines.err.join("\n"));
  assert.deepEqual(labelPosts(capped.fake), [classPost(10)]);
  assert.ok(capped.lines.out.some((line) => line.includes("maxPerRun (1)")));
  assert.deepEqual(
    capped.lines.out.filter((line) => line.includes("using the default branch policy")),
    [differsLine(["L0", "L1"], 1)]
  );
  assert.equal(policyReads(capped.fake).length, 1);
});

test("approve --class reads the matching default branch policy once and does not say it differs", async (t) => {
  const local = classConfig();
  const ctx = await setup(t, { config: local });
  readyPull(ctx.fake, 10, { files: ["README.md"] });
  const list = await readyList(ctx);
  publishDefaultPolicy(ctx.fake, local);
  assert.equal(await ctx.run(approveClass(list)), 0, ctx.lines.err.join("\n"));
  assert.deepEqual(labelPosts(ctx.fake), [classPost(10)]);
  assert.equal(policyReads(ctx.fake).length, 1);
  assert.equal(policyReads(ctx.fake)[0].query.ref, undefined);
  assert.equal(
    ctx.lines.out.some((line) => line.includes("using the default branch policy")),
    false
  );
});

test("approve --class preview stays on the local policy and does not read the default branch", async (t) => {
  const ctx = await setup(t, { config: classConfig(10, ["L0"]) });
  readyPull(ctx.fake, 10);
  readyPull(ctx.fake, 11, { files: ["README.md"] });
  const list = await readyList(ctx);
  publishDefaultPolicy(ctx.fake, classConfig(1, ["L1"]));
  const before = ctx.fake.requests.length;
  assert.equal(await ctx.run(approveClass(list, "--dry-run")), 0);
  const during = ctx.fake.requests.slice(before);
  assert.deepEqual(
    during.filter((r) => r.method !== "GET"),
    []
  );
  assert.deepEqual(policyReads(ctx.fake, before), []);
  const out = ctx.lines.out.join("\n");
  assert.match(out, /#11 .*would apply omni-queue.*L0/);
  assert.match(out, /#10: left for the owner.*L1 \(low-risk\)/);
  assert.equal(out.includes("using the default branch policy"), false);
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.throws(() => readFileSync(auditPath(ctx)), { code: "ENOENT" });
});

test("approve --class leaves the item for the owner when repository label creation fails", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  const pull = readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  ctx.fake.inject({
    method: "POST",
    path: "/labels",
    status: 422,
    body: { errors: [{ field: "color", code: "invalid" }] },
  });
  assert.equal(await ctx.run(approveClass(list)), 1);
  assert.match(ctx.lines.out.join("\n"), /left for the owner.*token.*422/);
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.deepEqual(pull.labels, []);
  assert.deepEqual(ctx.fake.comments.get(10), []);
  assert.equal(classAudit(ctx).at(-1).outcome, "not-labeled");
});

test("approve --class cleans up its comment when commentOnce cannot confirm the POST", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  ctx.fake.inject({ method: "GET", path: "/issues/10/comments", status: 200, body: [] });
  ctx.fake.inject({ method: "GET", path: "/issues/10/comments", status: 403 });
  assert.equal(await ctx.run(approveClass(list)), 1);
  assert.match(ctx.lines.out.join("\n"), /comment failed/);
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.deepEqual(ctx.fake.comments.get(10), []);
  assert.throws(() => readFileSync(auditPath(ctx)), { code: "ENOENT" });
});

for (const timeout of [false, true]) {
  test(`approve --class retains the record and reports an unknown label state after ${timeout ? "a timeout and 404" : "failed removal"}`, async (t) => {
    const ctx = await setup(t, { config: classConfig() });
    const pull = readyPull(ctx.fake, 10);
    const list = await readyList(ctx);
    const evaluated = pull.head.sha;
    const request = ctx.gh.request;
    let deliverPost;
    ctx.gh.request = async (method, path, opts) => {
      if (method !== "POST" || !path.endsWith("/issues/10/labels")) {
        return request(method, path, opts);
      }
      assert.equal(opts.retry, false);
      pull.head.sha = sha("head-at-label-post");
      if (!timeout) return request(method, path, opts);
      deliverPost = () => request(method, path, opts);
      throw new Error("network: timed out");
    };
    if (!timeout) {
      ctx.fake.inject({ method: "DELETE", path: "/issues/10/labels/omni-queue", status: 403 });
    }
    assert.equal(await ctx.run(approveClass(list)), 1);
    assert.equal(classAudit(ctx).at(-1).outcome, "label-state-unknown");
    assert.match(
      ctx.lines.out.join("\n"),
      /label-state-unknown.*approval job decides by the token/
    );
    assert.equal(ctx.fake.comments.get(10).length, 1);
    assert.ok(
      ctx.fake.requests.some(
        (r) => r.method === "DELETE" && r.path === "/issues/10/labels/omni-queue"
      )
    );
    if (timeout) {
      assert.deepEqual(pull.labels, []);
      await deliverPost();
    }
    assert.deepEqual(
      pull.labels.map(({ name }) => name),
      ["omni-queue", tokenFor(10, evaluated)]
    );
  });
}

for (const failReads of [false, true]) {
  test(`approve --class removes the label when ${failReads ? "all three verification reads fail" : "the POST is processed on a different head"}`, async (t) => {
    const ctx = await setup(t, { config: classConfig(1) });
    const pull = readyPull(ctx.fake, 10);
    readyPull(ctx.fake, 11);
    const list = await readyList(ctx);
    const request = ctx.gh.request;
    const addLabels = ctx.gh.addLabels;
    const beforePost = () => {
      if (failReads) {
        for (let read = 0; read < 3; read += 1) {
          ctx.fake.inject({ method: "GET", path: "/pulls/10", status: 403 });
        }
      } else {
        pull.head.sha = sha("head-at-label-post");
      }
    };
    ctx.gh.request = async (method, path, opts) => {
      if (method === "POST" && path.endsWith("/issues/10/labels")) beforePost();
      return request(method, path, opts);
    };
    ctx.gh.addLabels = async (n, labels) => {
      if (n === 10) beforePost();
      return addLabels(n, labels);
    };
    assert.equal(await ctx.run(approveClass(list)), 1);
    const requests = ctx.fake.requests;
    const post = requests.findIndex((r) => r.method === "POST" && r.path === "/issues/10/labels");
    assert.ok(post >= 0, "the fake received the label POST");
    assert.equal(
      requests.slice(post + 1).filter((r) => r.path === "/pulls/10").length,
      failReads ? 3 : 1
    );
    assert.ok(
      requests
        .slice(post + 1)
        .some((r) => r.method === "DELETE" && r.path === "/issues/10/labels/omni-queue")
    );
    assert.ok(
      requests
        .slice(post + 1)
        .some(
          (r) =>
            r.method === "DELETE" && r.path === `/issues/10/labels/${tokenFor(10, sha("head-10"))}`
        )
    );
    assert.deepEqual(pull.labels, []);
    assert.equal(ctx.fake.comments.get(10).length, 1);
    assert.deepEqual(labelPosts(ctx.fake), [classPost(10)], "a rolled-back POST consumes the cap");
    const [attempt, outcome] = classAudit(ctx);
    assert.equal(attempt.event, "attempt");
    assert.equal(outcome.outcome, "not-labeled");
    const reason = failReads ? /could not verify the head after 3 attempts/ : /head moved/;
    assert.match(outcome.reason, reason);
    assert.match(ctx.lines.out.join("\n"), reason);
  });
}

test("approve --class still labels after an attempt takes more than 60 seconds", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  const comment = ctx.gh.commentOnce;
  let now = NOW;
  ctx.gh.commentOnce = async (...args) => {
    const result = await comment(...args);
    ctx.fake.comments.get(10)[0].created_at = "2026-11-29T18:00:50.000Z";
    now = "2026-11-29T18:01:05.000Z";
    return result;
  };
  assert.equal(await ctx.run(approveClass(list), { now: () => now }), 0);
  assert.match(ctx.lines.out.join("\n"), /applied omni-queue/);
  assert.deepEqual(labelPosts(ctx.fake), [classPost(10)]);
  assert.equal(ctx.fake.comments.get(10).length, 1);
  assert.equal(classAudit(ctx).at(-1).outcome, "labeled");
});

for (const [name, override, reason] of [
  [
    "protectedSurfaceFromBase is false",
    { protectedSurfaceFromBase: false },
    /protectedSurfaceFromBase/,
  ],
  ["landingProtectedCheck is false", { landingProtectedCheck: false }, /landingProtectedCheck/],
  ["the login is not an approver", { approvers: ["another-login"] }, /diegosouzapw.*not.*approver/],
]) {
  test(`approve --class refuses to run when ${name}`, async (t) => {
    const ctx = await setup(t, { config: classConfig() });
    readyPull(ctx.fake, 10);
    const list = await readyList(ctx);
    assert.equal(
      await ctx.run(approveClass(list), { config: { ...classConfig(), ...override } }),
      1
    );
    assert.match(ctx.lines.err.join("\n"), reason);
    assert.deepEqual(classWrites(ctx.fake), []);
    assert.throws(() => readFileSync(auditPath(ctx)), { code: "ENOENT" });
  });
}

test("approve --class writes nothing during freeze, base-red or shadow mode", async (t) => {
  const ctx = await setup(t, { config: classConfig() });
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  for (const [label, title, reason] of [
    ["release-freeze", "🔒 release-freeze: v3.8.55 in progress", /base-frozen/],
    ["base-red", `🔴 Release branch not green: ${BASE}`, /base-red/],
  ]) {
    const issue = ctx.fake.addIssue({ title, labels: [label] });
    assert.equal(await ctx.run(approveClass(list)), 1);
    assert.match(ctx.lines.err.join("\n"), reason);
    issue.state = "closed";
  }
  assert.equal(
    await ctx.run(approveClass(list), { config: { ...classConfig(), mode: "shadow" } }),
    1
  );
  assert.match(ctx.lines.err.join("\n"), /mode.*live.*nothing labeled/);
  assert.deepEqual(classWrites(ctx.fake), []);
  assert.throws(() => readFileSync(auditPath(ctx)), { code: "ENOENT" });
});

test("approve refuses an agent-surface item named without --include-agent-surface", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  readyPull(ctx.fake, 12, { files: ["src/llm.txt"] });
  const list = await readyList(ctx);
  assert.equal(await ctx.run(["approve", "--list", list, "--only", "1,2"]), 2);
  assert.match(ctx.lines.err[0], /item 2 \(#12\) touches an agent surface/);
  assert.deepEqual(labelPosts(ctx.fake), [], "nothing labeled before the refusal");
  assert.equal(
    await ctx.run(["approve", "--list", list, "--only", "2", "--include-agent-surface"]),
    0
  );
  assert.deepEqual(labelPosts(ctx.fake), [
    `12:${config.protectedApprovalLabel}`,
    `12:${config.label}`,
  ]);
});

test("approve stops at the first head that moved and says what it did", async (t) => {
  const ctx = await setup(t);
  for (const n of [10, 11, 12]) readyPull(ctx.fake, n);
  const list = await readyList(ctx);
  ctx.fake.pulls.get(11).head.sha = sha("pushed-after-the-list");
  assert.equal(await ctx.run(["approve", "--list", list]), 1);
  assert.deepEqual(labelPosts(ctx.fake), [`10:${config.label}`]);
  assert.match(ctx.lines.err.join("\n"), /stopped at #11: head is [0-9a-f]{12}, the list approved/);
  assert.ok(ctx.lines.out.includes("labeled: #10"));
  assert.ok(ctx.lines.out.includes("not attempted: #12"));
});

test("approve reports the batch when REST assessment fails after labeling an earlier PR", async (t) => {
  const ctx = await setup(t, { maxRetries: 0 });
  for (const n of [10, 11, 12]) readyPull(ctx.fake, n);
  const list = await readyList(ctx);
  ctx.fake.inject({
    method: "GET",
    path: "/pulls/11",
    status: 500,
    body: { message: "Internal server error\n[unexpected line]" },
  });

  assert.equal(await ctx.run(["approve", "--list", list]), 1);
  assert.deepEqual(labelPosts(ctx.fake), [`10:${config.label}`]);
  assert.match(ctx.lines.err[0], /^stopped at #11: .*500.*Internal server error/);
  assert.doesNotMatch(ctx.lines.err[0], /[\r\n]/);
  assert.ok(ctx.lines.out.includes("labeled: #10"));
  assert.ok(ctx.lines.out.includes("not attempted: #12"));
  assert.match(ctx.lines.out.at(-1), /^API spent: /);
});

for (const phase of ["before labeling", "after labeling"]) {
  test(`approve reports a failed pull read ${phase}`, async (t) => {
    const ctx = await setup(t);
    const pull = readyPull(ctx.fake, 10, { changed_files: 1 });
    readyPull(ctx.fake, 11);
    const list = await readyList(ctx);
    const afterLabeling = phase === "after labeling";
    ctx.fake.inject({
      method: "GET",
      path: "/pulls/10",
      status: 200,
      body: pull,
      times: afterLabeling ? 2 : 1,
    });
    ctx.fake.inject({
      method: "GET",
      path: "/pulls/10",
      status: 404,
      times: afterLabeling ? 2 : 1,
    });

    assert.equal(await ctx.run(["approve", "--list", list]), 1);
    assert.deepEqual(labelPosts(ctx.fake), afterLabeling ? [`10:${config.label}`] : []);
    assert.match(ctx.lines.err[0], /^stopped at #10: .*404/);
    const uncertain = ctx.lines.out.filter((line) => line.startsWith("may be on "));
    assert.deepEqual(uncertain, afterLabeling ? [`may be on #10: ${config.label}`] : []);
    assert.deepEqual(pull.labels, []);
    assert.ok(ctx.lines.out.includes("labeled: none"));
    assert.ok(ctx.lines.out.includes("not attempted: #11"));
    assert.match(ctx.lines.out.at(-1), /^API spent: /);
    assert.ok(!ctx.lines.out.some((line) => line.includes(": applied ")));
  });
}

// Fail closed: without head confirmation, remove every sent label, whoever applied it first.
test("approve removes every sent label after a failed final read, even if it was already present", async (t) => {
  const ctx = await setup(t, { maxRetries: 0 });
  const unrelated = "unrelated";
  const pull = readyPull(ctx.fake, 10, {
    files: [".github/workflows/ci.yml"],
    changed_files: 1,
    labels: [config.protectedApprovalLabel, unrelated],
  });
  readyPull(ctx.fake, 11);
  const list = await readyList(ctx);
  const before = ctx.fake.requests.length;
  ctx.fake.inject({ method: "GET", path: "/pulls/10", status: 200, body: pull, times: 2 });
  ctx.fake.inject({ method: "GET", path: "/pulls/10", status: 404, times: 2 });

  assert.equal(await ctx.run(["approve", "--list", list]), 1);
  assert.deepEqual(labelPosts(ctx.fake), [
    `10:${config.protectedApprovalLabel}`,
    `10:${config.label}`,
  ]);
  assert.deepEqual(
    ctx.fake.requests
      .slice(before)
      .filter(
        ({ method, path }) =>
          method === "DELETE" || path === "/pulls/10" || path === "/issues/10/labels"
      )
      .map(({ method, path }) => `${method} ${path}`),
    [
      "GET /pulls/10",
      "GET /pulls/10",
      "POST /issues/10/labels",
      "POST /issues/10/labels",
      "GET /pulls/10",
      `DELETE /issues/10/labels/${config.label}`,
      `DELETE /issues/10/labels/${config.protectedApprovalLabel}`,
      "GET /pulls/10",
    ]
  );
  assert.deepEqual(pull.labels, [{ name: unrelated }]);
  assert.match(ctx.lines.err[0], /^stopped at #10: GET .*\/pulls\/10 → 404\b/);
  assert.deepEqual(
    ctx.lines.out.filter((line) => /^(?:left|may be) on /.test(line)),
    [`may be on #10: ${config.protectedApprovalLabel}, ${config.label}`]
  );
  assert.ok(ctx.lines.out.includes("labeled: none"));
  assert.ok(ctx.lines.out.includes("not attempted: #11"));
  assert.match(ctx.lines.out.at(-1), /^API spent: /);
  assert.ok(!ctx.lines.out.some((line) => line.includes(": applied ")));
});

const cleanupLines = ({ out }) =>
  out.filter((line) => /^(?:removal attempted|on #|left on|may be on)/.test(line));

for (const cause of ["a moved head", "an unreadable head", "a failed final GET"]) {
  test(`approve reports cleanup attempts and pin labels after ${cause}`, async (t) => {
    const ctx = await setup(t, { maxRetries: 0 });
    const protectedLabel = config.protectedApprovalLabel;
    const queueLabel = config.label;
    const pull = readyPull(ctx.fake, 10, {
      files: [".github/workflows/ci.yml"],
      changed_files: 1,
      labels: [protectedLabel, "unrelated"],
    });
    const list = await readyList(ctx);
    const path = "/pulls/10";
    const movedHead = sha("pushed-during-approve");
    const pinListsLabels = cause !== "an unreadable head";
    ctx.fake.inject({ method: "GET", path, status: 200, body: pull });
    ctx.fake.inject({
      method: "GET",
      path,
      status: 200,
      body: pinListsLabels ? pull : { ...pull, labels: undefined },
    });
    if (cause === "a failed final GET") {
      ctx.fake.inject({ method: "GET", path, status: 404 });
    } else {
      ctx.fake.inject({
        method: "GET",
        path,
        status: 200,
        body: { ...pull, head: { ...pull.head, sha: pinListsLabels ? movedHead : null } },
      });
      if (pinListsLabels) {
        ctx.fake.inject({ method: "GET", path, status: 404 });
      } else {
        ctx.fake.inject({
          method: "DELETE",
          path: `/issues/10/labels/${protectedLabel}`,
          status: 502,
        });
      }
    }

    assert.equal(await ctx.run(["approve", "--list", list]), 1);
    const attempted = `removal attempted on #10: ${queueLabel}, ${protectedLabel}`;
    const preexisting = `on #10 before the POSTs: ${protectedLabel}`;
    if (cause === "a moved head") {
      assert.deepEqual(cleanupLines(ctx.lines), [
        attempted,
        preexisting,
        `may be on #10: ${protectedLabel}, ${queueLabel}`,
      ]);
      assert.equal(
        ctx.lines.err[0],
        `stopped at #10: head moved to ${movedHead.slice(0, 12)} while labeling (listed ${pull.head.sha.slice(0, 12)})`
      );
    } else if (cause === "an unreadable head") {
      assert.deepEqual(
        ctx.lines.out.filter((line) =>
          /^(?:removal attempted|on #|left on|may be on|#10 may still carry )/.test(line)
        ),
        [attempted, `left on #10: ${protectedLabel}`]
      );
      assert.equal(
        ctx.lines.err[0],
        "stopped at #10: the head of #10 could not be read after labeling"
      );
    } else {
      assert.deepEqual(cleanupLines(ctx.lines), [attempted, preexisting]);
      assert.match(ctx.lines.err[0], /^stopped at #10: GET .*\/pulls\/10 → 404\b/);
      assert.deepEqual(pull.labels, [{ name: "unrelated" }]);
    }
  });
}

test("approve confirms a label that was applied when its POST fails", async (t) => {
  const ctx = await setup(t, { maxRetries: 0 });
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  ctx.fake.inject({ method: "POST", path: "/issues/10/labels", status: 502, apply: true });

  assert.equal(await ctx.run(["approve", "--list", list]), 1);
  assert.deepEqual(ctx.fake.pulls.get(10).labels, [{ name: config.label }]);
  assert.match(ctx.lines.err[0], /^stopped at #10: labeling failed: .*502/);
  assert.ok(ctx.lines.out.includes(`left on #10: ${config.label}`));
  assert.deepEqual(cleanupLines(ctx.lines), [`left on #10: ${config.label}`]);
  assert.equal(
    ctx.fake.requests.some(({ method }) => method === "DELETE"),
    false
  );
  assert.ok(!ctx.lines.out.some((line) => line.startsWith("may be on ")));
  assert.ok(ctx.lines.out.includes("labeled: none"));
  assert.ok(ctx.lines.out.includes("not attempted: none"));
  assert.match(ctx.lines.out.at(-1), /^API spent: /);
});

// After a POST that throws, approve reads the pull request once and reports what that read shows:
// it compares no head and removes no label.
const stopReport = ({ out }) =>
  out.filter((line) =>
    /^(?:removal attempted|on #|left on|may be on|#10 may still carry )/.test(line)
  );

for (const failing of ["first", "second"]) {
  for (const readAfter of [
    "lists the labels on the listed head",
    "has unreadable labels on the listed head",
    "shows another head",
    "throws",
  ]) {
    test(`approve removes nothing when the POST of the ${failing} label throws and the read after it ${readAfter}`, async (t) => {
      const ctx = await setup(t, { maxRetries: 0 });
      const queueLabel = config.label;
      const protectedLabel = config.protectedApprovalLabel;
      const pull = readyPull(ctx.fake, 10, { files: [".github/workflows/ci.yml"] });
      readyPull(ctx.fake, 11);
      const list = await readyList(ctx);
      const sent = failing === "first" ? [protectedLabel] : [protectedLabel, queueLabel];
      const post = "/issues/10/labels";
      if (failing === "second") {
        ctx.fake.inject({ method: "POST", path: post, status: 200, apply: true });
      }
      ctx.fake.inject({ method: "POST", path: post, status: 502, apply: true });
      const addLabels = ctx.gh.addLabels.bind(ctx.gh);
      ctx.gh.addLabels = (n, labels) => {
        // The pin read is behind: what follows is the read after the POST that throws.
        if (labels.includes(sent.at(-1))) {
          if (readAfter === "shows another head") pull.head.sha = sha("pushed-before-failed-post");
          if (readAfter === "throws") {
            ctx.fake.inject({ method: "GET", path: "/pulls/10", status: 404 });
          }
          if (readAfter === "has unreadable labels on the listed head") {
            ctx.fake.inject({
              method: "GET",
              path: "/pulls/10",
              status: 200,
              body: { ...pull, labels: undefined },
            });
          }
        }
        return addLabels(n, labels);
      };
      const before = ctx.fake.requests.length;

      assert.equal(await ctx.run(["approve", "--list", list]), 1);
      assert.match(ctx.lines.err[0], /^stopped at #10: labeling failed: .*502/);
      assert.doesNotMatch(ctx.lines.err[0], /while labeling|could not be read/);
      assert.deepEqual(
        ctx.fake.requests
          .slice(before)
          .filter(
            ({ method, path }) => method === "DELETE" || path === "/pulls/10" || path === post
          )
          .map(({ method, path }) => `${method} ${path}`),
        ["GET /pulls/10", "GET /pulls/10", ...sent.map(() => `POST ${post}`), "GET /pulls/10"]
      );
      const listed =
        readAfter === "lists the labels on the listed head" || readAfter === "shows another head";
      assert.deepEqual(stopReport(ctx.lines), [
        `${listed ? "left" : "may be"} on #10: ${sent.join(", ")}`,
      ]);
      assert.deepEqual(
        pull.labels.map(({ name }) => name),
        sent
      );
      assert.ok(ctx.lines.out.includes("labeled: none"));
      assert.ok(ctx.lines.out.includes("not attempted: #11"));
      assert.match(ctx.lines.out.at(-1), /^API spent: /);
    });
  }
}

test("approve keeps an approval that was on the pull request when the queue label POST and the read after it fail", async (t) => {
  const ctx = await setup(t, { maxRetries: 0 });
  const queueLabel = config.label;
  const protectedLabel = config.protectedApprovalLabel;
  const pull = readyPull(ctx.fake, 10, {
    files: [".github/workflows/ci.yml"],
    labels: [protectedLabel],
  });
  const list = await readyList(ctx);
  const post = "/issues/10/labels";
  ctx.fake.inject({ method: "POST", path: post, status: 200, apply: true });
  // The POST of the queue label is rejected and has no effect; the read after it is unavailable.
  ctx.fake.inject({ method: "POST", path: post, status: 502 });
  const addLabels = ctx.gh.addLabels.bind(ctx.gh);
  ctx.gh.addLabels = (n, labels) => {
    if (labels.includes(queueLabel)) {
      ctx.fake.inject({ method: "GET", path: "/pulls/10", status: 404 });
    }
    return addLabels(n, labels);
  };
  const before = ctx.fake.requests.length;

  assert.equal(await ctx.run(["approve", "--list", list]), 1);
  assert.match(ctx.lines.err[0], /^stopped at #10: labeling failed: .*502/);
  assert.deepEqual(
    ctx.fake.requests
      .slice(before)
      .filter(({ method, path }) => method === "DELETE" || path === "/pulls/10" || path === post)
      .map(({ method, path }) => `${method} ${path}`),
    ["GET /pulls/10", "GET /pulls/10", `POST ${post}`, `POST ${post}`, "GET /pulls/10"]
  );
  assert.deepEqual(stopReport(ctx.lines), [`may be on #10: ${protectedLabel}, ${queueLabel}`]);
  assert.deepEqual(
    pull.labels,
    [{ name: protectedLabel }],
    "the approval stays on the pull request"
  );
  assert.ok(ctx.lines.out.includes("labeled: none"));
});

// The REST client decides from the clock whether it retries a rate-limited response: the reset
// time is absolute, and a wait above the client's 120 s cap is given up on. The time the labeled
// rereads take can therefore move one same 403 from one side of that cap to the other.
for (const [timing, waitMs] of [
  ["the reset is beyond the retry cap when the 403 arrives", 121_000],
  ["the reset is within the retry cap when the 403 arrives", 119_000],
]) {
  test(`approve follows the client's retry of a rate-limited label POST, which depends on the clock (${timing})`, async (t) => {
    // The reset is absolute, in seconds; the client waits until one second past it.
    const resetAt = 1_800_000_000;
    const clock = { ms: resetAt * 1000 + 1000 - waitMs };
    const sleeps = [];
    const ctx = await setup(t, {
      client: {
        nowMs: () => clock.ms,
        sleep: async (ms) => {
          sleeps.push(ms);
          clock.ms += ms;
        },
      },
    });
    const queueLabel = config.label;
    const protectedLabel = config.protectedApprovalLabel;
    const pull = readyPull(ctx.fake, 10, {
      files: [".github/workflows/ci.yml"],
      labels: [protectedLabel],
    });
    const listedHead = pull.head.sha;
    const movedHead = sha("pushed-during-rate-limit");
    const list = await readyList(ctx);
    const post = "/issues/10/labels";
    ctx.fake.inject({ method: "POST", path: post, status: 200, apply: true });
    ctx.fake.inject({
      method: "POST",
      path: post,
      status: 403,
      headers: { "x-ratelimit-remaining": "0", "x-ratelimit-reset": String(resetAt) },
      body: { message: "API rate limit exceeded" },
    });
    // The head moves while the queue label is sent: the read after labeling shows another head.
    const addLabels = ctx.gh.addLabels.bind(ctx.gh);
    ctx.gh.addLabels = (n, labels) => {
      if (labels.includes(queueLabel)) pull.head.sha = movedHead;
      return addLabels(n, labels);
    };
    const before = ctx.fake.requests.length;

    assert.equal(await ctx.run(["approve", "--list", list]), 1);
    const requests = ctx.fake.requests
      .slice(before)
      .filter(({ method, path }) => method === "DELETE" || path === "/pulls/10" || path === post)
      .map(({ method, path }) => `${method} ${path}`);
    const get = "GET /pulls/10";
    if (waitMs > 120_000) {
      // The client gives up: the POST throws, and a POST that throws removes nothing.
      assert.deepEqual(sleeps, []);
      assert.match(
        ctx.lines.err[0],
        /^stopped at #10: labeling failed: .*403.*retry after 121 s \(over the 120000 ms retry cap\)/
      );
      assert.deepEqual(requests, [get, get, `POST ${post}`, `POST ${post}`, get]);
      assert.deepEqual(stopReport(ctx.lines), [`left on #10: ${protectedLabel}`]);
      assert.deepEqual(
        pull.labels,
        [{ name: protectedLabel }],
        "the approval stays on the pull request"
      );
    } else {
      // The client waits and sends the POST again; it succeeds, on the head that moved.
      assert.deepEqual(sleeps, [waitMs]);
      assert.equal(
        ctx.lines.err[0],
        `stopped at #10: head moved to ${movedHead.slice(0, 12)} while labeling (listed ${listedHead.slice(0, 12)})`
      );
      assert.deepEqual(requests, [
        get,
        get,
        `POST ${post}`,
        `POST ${post}`,
        `POST ${post}`,
        get,
        `DELETE ${post}/${queueLabel}`,
        `DELETE ${post}/${protectedLabel}`,
        get,
      ]);
      assert.deepEqual(stopReport(ctx.lines), [
        `removal attempted on #10: ${queueLabel}, ${protectedLabel}`,
        `on #10 before the POSTs: ${protectedLabel}`,
      ]);
      assert.deepEqual(pull.labels, [], "the approval that was on the pull request is gone");
    }
    assert.ok(ctx.lines.out.includes("labeled: none"));
  });
}

for (const [phase, reason, labels] of [
  ["failed POST with effect", /^stopped at #10: labeling failed: .*502/, undefined],
  [
    "successful POSTs",
    /^stopped at #10: the labels of #10 could not be read after labeling$/,
    undefined,
  ],
  [
    "successful POSTs with malformed labels",
    /^stopped at #10: the labels of #10 could not be read after labeling$/,
    [{ name: 7 }],
  ],
  [
    "DELETE attempts on a moved head",
    new RegExp(
      `^stopped at #10: head moved to ${sha("pushed-during-approve").slice(0, 12)} while labeling \\(listed ${sha("head-10").slice(0, 12)}\\)$`
    ),
    undefined,
  ],
]) {
  test(`approve reports all sent labels when the confirmation is unreadable after ${phase}`, async (t) => {
    const ctx = await setup(t, { maxRetries: 0 });
    const pull = readyPull(ctx.fake, 10, {
      files: [".github/workflows/ci.yml"],
      changed_files: 1,
    });
    readyPull(ctx.fake, 11);
    const list = await readyList(ctx);
    const sent = [config.protectedApprovalLabel, config.label];
    ctx.fake.inject({ method: "GET", path: "/pulls/10", status: 200, body: pull, times: 2 });
    if (phase === "failed POST with effect") {
      ctx.fake.inject({ method: "POST", path: "/issues/10/labels", status: 200, apply: true });
      ctx.fake.inject({ method: "POST", path: "/issues/10/labels", status: 502, apply: true });
    }
    const moved = phase === "DELETE attempts on a moved head";
    if (moved) {
      ctx.fake.inject({
        method: "GET",
        path: "/pulls/10",
        status: 200,
        body: { ...pull, head: { ...pull.head, sha: sha("pushed-during-approve") } },
      });
    }
    ctx.fake.inject({ method: "GET", path: "/pulls/10", status: 200, body: { ...pull, labels } });

    assert.equal(await ctx.run(["approve", "--list", list]), 1);
    assert.deepEqual(labelsAppliedTo(ctx.fake, 10), sent);
    assert.deepEqual(
      pull.labels.map(({ name }) => name),
      moved ? [] : sent
    );
    assert.match(ctx.lines.err[0], reason);
    if (moved) {
      assert.ok(
        ctx.lines.out.includes(
          `removal attempted on #10: ${config.label}, ${config.protectedApprovalLabel}`
        )
      );
    }
    assert.deepEqual(
      ctx.lines.out.filter((line) => /^(?:left|may be) on /.test(line)),
      [`may be on #10: ${sent.join(", ")}`]
    );
    assert.ok(ctx.lines.out.includes("labeled: none"));
    assert.ok(ctx.lines.out.includes("not attempted: #11"));
    assert.match(ctx.lines.out.at(-1), /^API spent: /);
    assert.ok(!ctx.lines.out.some((line) => line.includes(": applied ")));
  });
}

for (const after of [false, true]) {
  test(`approve rejects an unreadable head ${after ? "after" : "before"} labeling without claiming movement`, async (t) => {
    const ctx = await setup(t, { maxRetries: 0 });
    const pull = readyPull(ctx.fake, 10, { changed_files: 1 });
    const list = await readyList(ctx);
    if (after) {
      ctx.fake.inject({ method: "DELETE", path: `/issues/10/labels/${config.label}`, status: 502 });
    }
    ctx.fake.inject({
      method: "GET",
      path: "/pulls/10",
      status: 200,
      body: pull,
      times: after ? 2 : 1,
    });
    ctx.fake.inject({
      method: "GET",
      path: "/pulls/10",
      status: 200,
      body: {
        ...pull,
        head: { ...pull.head, sha: [pull.head.sha] },
        labels: [{ name: config.label }],
      },
    });

    assert.equal(await ctx.run(["approve", "--list", list]), 1);
    assert.equal(
      ctx.lines.err[0],
      `stopped at #10: the head of #10 could not be read ${after ? "after" : "before"} labeling`
    );
    assert.deepEqual(labelPosts(ctx.fake), after ? [`10:${config.label}`] : []);
    assert.deepEqual(
      ctx.fake.requests.filter(({ method }) => method === "DELETE").map(({ path }) => path),
      after ? [`/issues/10/labels/${config.label}`] : []
    );
    assert.deepEqual(
      ctx.lines.out.filter((line) => line.startsWith("left on ")),
      after ? [`left on #10: ${config.label}`] : []
    );
    assert.ok(ctx.lines.out.includes("labeled: none"));
    assert.match(ctx.lines.out.at(-1), /^API spent: /);
  });
}

for (const malformedLabels of [false, true]) {
  test(`approve removes sent labels after a push and a null confirmation head (malformed labels: ${malformedLabels})`, async (t) => {
    const ctx = await setup(t);
    const pull = readyPull(ctx.fake, 10, {
      files: [".github/workflows/ci.yml"],
      changed_files: 1,
    });
    readyPull(ctx.fake, 11);
    const list = await readyList(ctx);
    const pushedHead = sha("pushed-before-label-post");
    ctx.fake.inject({ method: "GET", path: "/pulls/10", status: 200, body: pull, times: 2 });
    ctx.fake.inject({
      method: "GET",
      path: "/pulls/10",
      status: 200,
      body: { ...pull, head: null, labels: malformedLabels ? {} : [{ name: config.label }] },
    });
    const addLabels = ctx.gh.addLabels.bind(ctx.gh);
    ctx.gh.addLabels = (number, labels) => {
      pull.head.sha = pushedHead;
      return addLabels(number, labels);
    };

    assert.equal(await ctx.run(["approve", "--list", list]), 1);
    assert.deepEqual(labelPosts(ctx.fake), [
      `10:${config.protectedApprovalLabel}`,
      `10:${config.label}`,
    ]);
    assert.equal(pull.head.sha, pushedHead);
    assert.deepEqual(
      ctx.fake.requests.filter(({ method }) => method === "DELETE").map(({ path }) => path),
      [`/issues/10/labels/${config.label}`, `/issues/10/labels/${config.protectedApprovalLabel}`]
    );
    assert.deepEqual(pull.labels, []);
    assert.match(
      ctx.lines.err[0],
      malformedLabels
        ? /^stopped at #10: .*\.map is not a function$/
        : /^stopped at #10: the head of #10 could not be read after labeling$/
    );
    assert.ok(!ctx.lines.out.some((line) => /^(?:left|may be) on /.test(line)));
    assert.ok(ctx.lines.out.includes("labeled: none"));
    assert.ok(ctx.lines.out.includes("not attempted: #11"));
    assert.match(ctx.lines.out.at(-1), /^API spent: /);
  });
}

for (const [protectedApplied, readFails] of [
  [false, false],
  [true, false],
  [true, true],
]) {
  test(`approve reads sent labels after the second POST fails (first applied: ${protectedApplied}, read fails: ${readFails})`, async (t) => {
    const ctx = await setup(t, { maxRetries: 0 });
    const pull = readyPull(ctx.fake, 10, {
      files: [".github/workflows/ci.yml"],
      changed_files: 1,
    });
    readyPull(ctx.fake, 11);
    const list = await readyList(ctx);
    const before = ctx.fake.requests.length;
    ctx.fake.inject({
      method: "POST",
      path: "/issues/10/labels",
      status: 200,
      body: [],
      apply: protectedApplied,
    });
    ctx.fake.inject({ method: "POST", path: "/issues/10/labels", status: 502 });
    if (readFails) {
      ctx.fake.inject({ method: "GET", path: "/pulls/10", status: 200, body: pull, times: 2 });
      ctx.fake.inject({ method: "GET", path: "/pulls/10", status: 404 });
    }

    assert.equal(await ctx.run(["approve", "--list", list]), 1);
    assert.match(ctx.lines.err[0], /^stopped at #10: labeling failed: .*502/);
    assert.deepEqual(labelsAppliedTo(ctx.fake, 10), [config.protectedApprovalLabel, config.label]);
    assert.deepEqual(
      pull.labels.map(({ name }) => name),
      protectedApplied ? [config.protectedApprovalLabel] : []
    );
    const reported = ctx.lines.out.filter(
      (line) => line.startsWith("left on ") || line.startsWith("may be on ")
    );
    const expected = protectedApplied ? [`left on #10: ${config.protectedApprovalLabel}`] : [];
    assert.deepEqual(
      reported,
      readFails ? [`may be on #10: ${config.protectedApprovalLabel}, ${config.label}`] : expected
    );
    assert.deepEqual(
      ctx.fake.requests
        .slice(before)
        .filter(({ path }) => path === "/pulls/10" || path === "/issues/10/labels")
        .map(({ method }) => method),
      ["GET", "GET", "POST", "POST", "GET"]
    );
    assert.ok(ctx.lines.out.includes("labeled: none"));
    assert.ok(ctx.lines.out.includes("not attempted: #11"));
    assert.match(ctx.lines.out.at(-1), /^API spent: /);
  });
}

for (const [labels, missing] of [
  [[config.label], config.label],
  [[config.protectedApprovalLabel, config.label], config.label],
  [[config.protectedApprovalLabel, config.label], config.protectedApprovalLabel],
]) {
  const protectedItem = labels.length > 1;
  test(`approve refuses a missing ${missing} after POST 200 (protected: ${protectedItem})`, async (t) => {
    const ctx = await setup(t);
    readyPull(ctx.fake, 10, protectedItem ? { files: [".github/workflows/ci.yml"] } : {});
    readyPull(ctx.fake, 11);
    const list = await readyList(ctx);
    if (protectedItem && missing === config.label) {
      ctx.fake.inject({ method: "POST", path: "/issues/10/labels", status: 200, apply: true });
    }
    ctx.fake.inject({ method: "POST", path: "/issues/10/labels", status: 200, body: [] });

    assert.equal(await ctx.run(["approve", "--list", list]), 1);
    const kept = labels.filter((label) => label !== missing);
    assert.deepEqual(labelsAppliedTo(ctx.fake, 10), labels);
    assert.deepEqual(
      ctx.fake.pulls.get(10).labels.map((label) => label.name),
      kept
    );
    assert.equal(
      ctx.lines.err[0],
      `stopped at #10: label ${missing} is not on the pull request after labeling`
    );
    assert.deepEqual(
      ctx.lines.out.filter((line) => line.startsWith("left on ")),
      kept.map((label) => `left on #10: ${label}`)
    );
    assert.ok(ctx.lines.out.includes("labeled: none"));
    assert.ok(ctx.lines.out.includes("not attempted: #11"));
    assert.match(ctx.lines.out.at(-1), /^API spent: /);
    assert.ok(!ctx.lines.out.some((line) => line.includes(": applied ")));
  });
}

/** Run approve with a push of PR `n` landing just before its `read`-th GET /pulls/`n`. */
async function approveWithPushAt(ctx, list, n, read) {
  const realGetPull = ctx.gh.getPull.bind(ctx.gh);
  let reads = 0;
  ctx.gh.getPull = async (m) => {
    if (m === n && ++reads === read) ctx.fake.pulls.get(n).head.sha = sha("pushed-during-approve");
    return realGetPull(m);
  };
  return ctx.run(["approve", "--list", list]);
}

test("approve removes the labels again when the head moves while it labels", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10, { files: [".github/workflows/ci.yml"] });
  const list = await readyList(ctx);
  // Reads of #10: the assessment, just before the labels, after the labels.
  assert.equal(await approveWithPushAt(ctx, list, 10, 3), 1);
  assert.deepEqual(labelPosts(ctx.fake), [
    `10:${config.protectedApprovalLabel}`,
    `10:${config.label}`,
  ]);
  const removed = ctx.fake.requests
    .filter((r) => r.method === "DELETE" && r.path.startsWith("/issues/10/labels/"))
    .map((r) => decodeURIComponent(r.path.split("/").pop()));
  assert.deepEqual(removed, [config.label, config.protectedApprovalLabel]);
  assert.deepEqual(ctx.fake.pulls.get(10).labels, []);
  assert.equal(
    ctx.lines.err[0],
    `stopped at #10: head moved to ${sha("pushed-during-approve").slice(0, 12)} while labeling (listed ${sha("head-10").slice(0, 12)})`
  );
  assert.deepEqual(cleanupLines(ctx.lines), [
    `removal attempted on #10: ${config.label}, ${config.protectedApprovalLabel}`,
  ]);
  assert.ok(ctx.lines.out.includes("labeled: none"));
});

for (const kept of [
  "an approver puts it back after its DELETE",
  "its DELETE answers 404 without effect",
]) {
  test(`approve removes each sent label once on a moved head and reports a label left on because ${kept}`, async (t) => {
    const ctx = await setup(t, { maxRetries: 0 });
    const pull = readyPull(ctx.fake, 10, { files: [".github/workflows/ci.yml"] });
    const list = await readyList(ctx);
    const queue = config.label;
    const protectedLabel = config.protectedApprovalLabel;
    const putBack = kept === "an approver puts it back after its DELETE";
    // The client accepts a 404 from the label DELETE as "already absent"; here the label stays on.
    if (!putBack) {
      ctx.fake.inject({ method: "DELETE", path: `/issues/10/labels/${queue}`, status: 404 });
    }
    const getPull = ctx.gh.getPull.bind(ctx.gh);
    let reads = 0;
    ctx.gh.getPull = (n) => {
      // Reads of #10: the assessment, the pin read, after the labels, after the removal.
      if (n === 10 && ++reads === 4 && putBack) {
        assert.deepEqual(pull.labels, [], "the DELETEs removed both labels");
        pull.labels.push({ name: protectedLabel });
      }
      return getPull(n);
    };
    const stays = putBack ? protectedLabel : queue;

    const status = await approveWithPushAt(ctx, list, 10, 3);
    const deletes = ctx.fake.requests
      .filter(({ method }) => method === "DELETE")
      .map(({ path }) => decodeURIComponent(path.split("/").pop()));
    assert.deepEqual(
      { status, deletes, reads },
      { status: 1, deletes: [queue, protectedLabel], reads: 4 }
    );
    assert.deepEqual(pull.labels, [{ name: stays }]);
    assert.match(ctx.lines.err[0], /^stopped at #10: head moved to /);
    assert.deepEqual(stopReport(ctx.lines), [
      `removal attempted on #10: ${queue}, ${protectedLabel}`,
      `left on #10: ${stays}`,
    ]);
  });
}

test("approve reads the labels remaining after a DELETE fails on a moved head", async (t) => {
  const ctx = await setup(t, { maxRetries: 0 });
  const pull = readyPull(ctx.fake, 10, { files: [".github/workflows/ci.yml"] });
  readyPull(ctx.fake, 11);
  const list = await readyList(ctx);
  const before = ctx.fake.requests.length;
  ctx.fake.inject({
    method: "DELETE",
    path: `/issues/10/labels/${config.label}`,
    status: 502,
    apply: true,
  });
  ctx.fake.inject({
    method: "DELETE",
    path: `/issues/10/labels/${config.protectedApprovalLabel}`,
    status: 502,
  });

  assert.equal(await approveWithPushAt(ctx, list, 10, 3), 1);
  assert.match(ctx.lines.err[0], /^stopped at #10: head moved to /);
  assert.deepEqual(pull.labels, [{ name: config.protectedApprovalLabel }]);
  assert.deepEqual(
    ctx.lines.out.filter((line) => line.startsWith("left on ") || line.startsWith("may be on ")),
    [`left on #10: ${config.protectedApprovalLabel}`]
  );
  assert.deepEqual(
    ctx.fake.requests
      .slice(before)
      .filter(({ path }) => path === "/pulls/10" || path.startsWith("/issues/10/labels"))
      .map(({ method }) => method),
    ["GET", "GET", "POST", "POST", "GET", "DELETE", "DELETE", "GET"]
  );
  assert.ok(ctx.lines.out.includes("labeled: none"));
  assert.ok(ctx.lines.out.includes("not attempted: #11"));
  assert.match(ctx.lines.out.at(-1), /^API spent: /);
});

test("approve does not label a head that moved after its assessment", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  assert.equal(await approveWithPushAt(ctx, list, 10, 2), 1);
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.match(ctx.lines.err[0], /stopped at #10: head moved to/);
});

test("approve refuses a PR retargeted to another base after the list", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  ctx.fake.pulls.get(10).base.ref = "release/v3.8.56";
  assert.equal(await ctx.run(["approve", "--list", list]), 1);
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.match(
    ctx.lines.err[0],
    /now targets release\/v3\.8\.56, the list was made for release\/v3\.8\.55/
  );
});

test("approve says which labels stayed when the second label fails", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 11, { files: [".github/workflows/ci.yml"] });
  const list = await readyList(ctx);
  const real = ctx.gh.addLabels.bind(ctx.gh);
  ctx.gh.addLabels = async (n, labels) => {
    if (labels[0] === config.label) throw new Error("HTTP 502");
    return real(n, labels);
  };
  assert.equal(await ctx.run(["approve", "--list", list]), 1);
  assert.deepEqual(labelPosts(ctx.fake), [`11:${config.protectedApprovalLabel}`]);
  assert.ok(ctx.lines.out.includes(`left on #11: ${config.protectedApprovalLabel}`));
  assert.match(ctx.lines.err[0], /stopped at #11: labeling failed: HTTP 502/);
});

test("approve re-checks readiness: a gate that turned red or a new protected file stops it", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  readyPull(ctx.fake, 11);
  const list = await readyList(ctx);
  ctx.fake.addCheckRun(sha("head-10"), { name: GATES[0], conclusion: "failure" });
  assert.equal(await ctx.run(["approve", "--list", list, "--only", "1"]), 1);
  assert.match(ctx.lines.err[0], /stopped at #10: pr-checks-not-green/);
  ctx.fake.files.set(11, [{ filename: "config/merge-queue/config.json", status: "modified" }]);
  assert.equal(await ctx.run(["approve", "--list", list, "--only", "2"]), 1);
  assert.match(ctx.lines.err[0], /needs protected-approved now/);
  assert.deepEqual(labelPosts(ctx.fake), []);
});

test("ready and approve take no positional arguments; --dry-run sends no write at all", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  readyPull(ctx.fake, 11, { files: [".github/workflows/ci.yml"] });
  assert.equal(await ctx.run(["ready", "10"]), 2);
  assert.match(ctx.lines.err[0], /ready takes no positional arguments/);
  const list = await readyList(ctx);
  assert.equal(await ctx.run(["approve", "10", "--list", list]), 2);
  const before = ctx.fake.requests.length;
  assert.equal(await ctx.run(["approve", "--list", list, "--dry-run"]), 0);
  assert.ok(ctx.lines.out.some((l) => /^#10 @ [0-9a-f]{12}: would apply omni-queue$/.test(l)));
  const writes = ctx.fake.requests.slice(before).filter((r) => r.method !== "GET");
  assert.deepEqual(writes, []);
});

for (const [items, error] of [
  [{}, /error: .*items.*array/],
  [[null], /error: malformed item .*: null/],
  [[], null],
]) {
  test(`approve validates list items before any network reads: ${JSON.stringify(items)}`, async (t) => {
    const ctx = await setup(t);
    const path = join(ctx.outDir, "approval.json");
    writeFileSync(
      path,
      JSON.stringify({ schema: READY_SCHEMA, repository: ctx.fake.repository, base: BASE, items })
    );

    assert.equal(await ctx.run(["approve", "--list", path]), error ? 2 : 0);
    assert.deepEqual(ctx.counter.counts, { rest: 0, graphql: 0, points: 0 });
    if (error) {
      assert.match(ctx.lines.err[0], error);
      assert.match(ctx.lines.err[1], /Usage:/i);
      assert.deepEqual(ctx.lines.out, []);
    } else {
      assert.deepEqual(ctx.lines.err, []);
      assert.deepEqual(ctx.lines.out, ["nothing to approve"]);
    }
  });
}

test("approve refuses a foreign list, an unknown item, a blocked base and a low quota", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  const foreign = join(ctx.outDir, "foreign.json");
  writeFileSync(foreign, JSON.stringify({ ...readList(ctx.outDir), repository: "other/repo" }));
  assert.equal(await ctx.run(["approve", "--list", foreign]), 2);
  assert.match(ctx.lines.err[0], /the list is for other\/repo/);
  assert.equal(await ctx.run(["approve", "--list", list, "--only", "7"]), 2);
  assert.match(ctx.lines.err[0], /the list has no item 7/);
  assert.equal(await ctx.run(["approve"]), 2);

  ctx.setRates({ core: 5000, graphql: 100 });
  assert.equal(await ctx.run(["approve", "--list", list]), 1);
  assert.match(ctx.lines.err[0], /refusing to run: .*graphql 100/);
  ctx.setRates({ core: 5000, graphql: 5000 });

  ctx.fake.addIssue({
    number: 900,
    title: `🔴 Release branch not green: ${BASE}`,
    labels: ["base-red"],
  });
  assert.equal(await ctx.run(["approve", "--list", list]), 1);
  assert.match(ctx.lines.err[0], /is blocked \(base-red #900\): nothing labeled/);
  assert.deepEqual(labelPosts(ctx.fake), []);
});

function addLargeApprovalFixture(fake, label) {
  const shared = "src/shared.ts";
  readyPull(fake, 10, { files: [shared] });
  readyPull(fake, 11, { files: [shared] }); // unlabeled, crosses #10
  readyPull(fake, 50, { labels: [label], files: [shared] });
  readyPull(fake, 51, { labels: [label] }); // labeled, no crossing
  readyPull(fake, 52, {
    labels: [label],
    files: [...Array.from({ length: 100 }, (_, i) => `src/extra${i}.ts`), shared],
  }); // labeled, crossing is beyond the first 100 files
  readyPull(fake, 53, { labels: [label], created_at: "2020-01-01T00:00:00Z" });
  for (let i = 0; i < 760; i++) readyPull(fake, 1000 + i, { draft: true });
}

test("the full scan and the labeled read return the same chain inputs in creation order", async (t) => {
  const label = "custom-queue";
  const { fake, gh } = await setup(t);
  addLargeApprovalFixture(fake, label);
  const ctx = { gh, config: { ...config, label }, graphql: graphqlVia(gh), out: () => {} };
  const full = await fetchBasePulls(ctx, BASE);
  const labeled = await fetchLabeledPulls(ctx, BASE);

  assert.equal(full.stopped, null);
  assert.equal(labeled.stopped, null);
  assert.equal(full.pulls.length, 766);
  assert.equal(labeled.tipSha, full.tipSha);
  assert.deepEqual(
    labeled.pulls,
    full.pulls
      .filter((pr) => pr.labels.includes(label))
      .map(({ number, headSha, files }) => ({ number, head: headSha, files }))
  );
  assert.deepEqual(
    labeled.pulls.map((pr) => pr.number),
    [53, 50, 51, 52]
  );
  assert.equal(labeled.pulls.at(-1).files.length, 100);
});

test("approve --only reads one labeled page for 766 open PRs and keeps the full scan's chain", async (t) => {
  const label = "custom-queue";
  const ctx = await setup(t, { config: { ...config, label } });
  addLargeApprovalFixture(ctx.fake, label);
  assert.equal(ctx.fake.pulls.size, 766);
  const list = await readyList(ctx);
  const fullScan = ctx.chain.calls.check.find((c) => c.candidate === sha("head-10"));
  assert.deepEqual(fullScan.steps, [{ n: 50, head: sha("head-50") }]);
  const before = ctx.graphqlRequests.length;
  ctx.chain.calls.check.length = 0;

  assert.equal(
    await ctx.run(["approve", "--list", list, "--only", "1"]),
    0,
    ctx.lines.err.join("\n")
  );
  assert.deepEqual(ctx.chain.calls.check, [fullScan]);
  assert.deepEqual(labelPosts(ctx.fake), [`10:${label}`]);
  const requests = ctx.graphqlRequests.slice(before);
  assert.equal(requests.filter(({ query }) => query.includes("OmniQueueReady")).length, 0);
  assert.equal(requests.length, 2);
  const [{ query, variables }] = requests;
  assert.match(query, /query OmniQueueApproveLabeled\b/);
  assert.match(query, /ref\(qualifiedName: \$baseRef\) \{ target \{ oid \} \}/);
  assert.match(query, /pullRequests\(states: OPEN, baseRefName: \$base, labels: \$labels,/);
  assert.match(query, /files\(first: 100\) \{ nodes \{ path \} \}/);
  assert.doesNotMatch(query, /statusCheckRollup|labels\(first:/);
  assert.deepEqual(variables, {
    owner: ctx.gh.owner,
    repo: ctx.gh.repo,
    base: BASE,
    baseRef: `refs/heads/${BASE}`,
    labels: [label],
    after: null,
    first: 100,
  });
});

test("approve and ready refuse a crossing labeled PR whose head could not be fetched", async (t) => {
  const ctx = await setup(t);
  const files = ["src/shared.ts"];
  readyPull(ctx.fake, 10, { files });
  const list = await readyList(ctx);
  readyPull(ctx.fake, 40, { labels: [config.label] }); // no crossing
  readyPull(ctx.fake, 60, { files, labels: [config.label], created_at: "2020-01-01T00:00:00Z" });
  readyPull(ctx.fake, 50, { files, labels: [config.label] });
  const prepare = ctx.chain.prepare;
  ctx.chain.prepare = (input) => {
    const result = prepare(input);
    Object.assign(result.heads, { 40: null, 60: null, 50: null });
    return result;
  };
  ctx.chain.calls.check.length = 0;

  assert.equal(await ctx.run(["approve", "--list", list]), 1);
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.deepEqual(ctx.chain.calls.check, []);
  const reason = { code: "chain-error", detail: "the head of labeled #50 could not be fetched" };
  assert.equal(ctx.lines.err[0], `stopped at #10: ${reason.code}: ${reason.detail}`);
  assert.match(ctx.lines.out.at(-1), /^API spent: /);

  await readyList(ctx);
  assert.deepEqual(readList(ctx.outDir).notReady[0].reasons, [reason]);
});

test("approve can label when the only labeled page leaves GraphQL below the quota floor", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  readyPull(ctx.fake, 50, { labels: [config.label] });
  ctx.setRates({ core: 2000, graphql: 2000 });
  const belowFloor = (response) => {
    response.data.rateLimit.remaining = 1999;
    return response;
  };
  ctx.graphqlFailures.push(belowFloor, belowFloor);
  const before = ctx.graphqlRequests.length;

  assert.equal(await ctx.run(["approve", "--list", list]), 0);
  assert.deepEqual(labelPosts(ctx.fake), [`10:${config.label}`]);
  assert.equal(ctx.graphqlRequests.length - before, 2);
  assert.match(ctx.lines.out.at(-1), /^API spent: /);
});

test("approve refuses when the only labeled page returns a null base ref", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  ctx.graphqlFailures.push((response) => {
    response.data.repository.ref = null;
    return response;
  });
  const before = ctx.graphqlRequests.length;

  assert.equal(await ctx.run(["approve", "--list", list]), 1);
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.equal(ctx.graphqlRequests.length - before, 1);
  assert.equal(ctx.lines.err[0], "stopped at #10: chain-error: the base tip could not be fetched");
  assert.match(ctx.lines.out.at(-1), /^API spent: /);
});

function assertLabeledReadStopped(ctx, reason) {
  assert.deepEqual(labelPosts(ctx.fake), []);
  assert.match(ctx.lines.err[0], /^could not read every labeled open PR .*: nothing labeled$/);
  assert.match(ctx.lines.err[0], reason);
  assert.match(ctx.lines.out.at(-1), /^API spent: /);
}

for (const [name, failures, reason, sizes] of [
  ["exhausted 502s", [502, 502, 502], /GraphQL page 1 failed: .*502/, [100, 50, 25]],
  [
    "a transport rejection",
    [new Error("read ECONNRESET")],
    /GraphQL page 1 failed: .*ECONNRESET/,
    [100],
  ],
  [
    "HTTP 200 with GraphQL errors",
    [() => ({ errors: [{ message: "query timed out" }] })],
    /GraphQL page 1 failed: GraphQL: query timed out/,
    [100],
  ],
  [
    "fewer PRs than totalCount",
    [
      (response) => {
        response.data.repository.pullRequests.totalCount = 2;
        return response;
      },
    ],
    /read 1 of 2 open PRs/,
    [100],
  ],
]) {
  test(`approve reports an incomplete labeled read after ${name}`, async (t) => {
    const ctx = await setup(t);
    readyPull(ctx.fake, 10);
    const list = await readyList(ctx);
    readyPull(ctx.fake, 50, { labels: [config.label] });
    const before = ctx.pageSizes.length;
    ctx.graphqlFailures.push(...failures);

    assert.equal(await ctx.run(["approve", "--list", list]), 1);
    assertLabeledReadStopped(ctx, reason);
    assert.deepEqual(ctx.pageSizes.slice(before), sizes);
  });
}

test("approve counts distinct PRs when the same labeled PR appears on two pages", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  readyPull(ctx.fake, 50, { labels: [config.label] });
  let node;
  ctx.graphqlFailures.push(
    (response) => {
      const page = response.data.repository.pullRequests;
      [node] = page.nodes;
      page.totalCount = 2;
      page.pageInfo.hasNextPage = true;
      return response;
    },
    (response) => {
      const page = response.data.repository.pullRequests;
      page.totalCount = 2;
      page.nodes = [node];
      return response;
    }
  );

  assert.equal(await ctx.run(["approve", "--list", list]), 1);
  assertLabeledReadStopped(ctx, /GraphQL page 2 repeated #50/);
});

for (const variant of ["identical", "null files", "another unreadable PR"]) {
  test(`approve stops on a repeated PR even with enough distinct PRs (${variant})`, async (t) => {
    const ctx = await setup(t);
    const files = ["src/shared.ts"];
    readyPull(ctx.fake, 10, { files });
    const list = await readyList(ctx);
    for (let n = 50; n <= 150; n++) readyPull(ctx.fake, n, { files, labels: [config.label] });
    let duplicates;
    const before = ctx.graphqlRequests.length;
    ctx.chain.calls.check.length = 0;
    ctx.graphqlFailures.push(
      (response) => {
        duplicates = response.data.repository.pullRequests.nodes.slice(0, 2).reverse();
        return response;
      },
      (response) => {
        response.data.repository.pullRequests.nodes.push(
          ...duplicates.map((node) => (variant === "null files" ? { ...node, files: null } : node))
        );
        if (variant === "another unreadable PR")
          response.data.repository.pullRequests.nodes.push(null);
        return response;
      }
    );

    assert.equal(await ctx.run(["approve", "--list", list]), 1);
    assertLabeledReadStopped(ctx, /GraphQL page 2 repeated #50/);
    assert.deepEqual(ctx.chain.calls.check, []);
    assert.deepEqual(
      ctx.graphqlRequests.slice(before).map(({ variables }) => variables.after),
      [null, "100"]
    );
  });
}

for (const [name, breakPage] of [
  ["totalCount: -1", (page) => (page.totalCount = -1)],
  ["hasNextPage: null", (page) => (page.pageInfo.hasNextPage = null)],
]) {
  test(`approve stops on a repeated PR before retrying page 2 with ${name}`, async (t) => {
    const ctx = await setup(t);
    readyPull(ctx.fake, 10);
    const list = await readyList(ctx);
    for (let n = 50; n <= 150; n++) readyPull(ctx.fake, n, { labels: [config.label] });
    let duplicate;
    const before = ctx.graphqlRequests.length;
    ctx.graphqlFailures.push(
      (response) => {
        [duplicate] = response.data.repository.pullRequests.nodes;
        return response;
      },
      (response) => {
        const page = response.data.repository.pullRequests;
        page.nodes.push(duplicate);
        breakPage(page);
        return response;
      }
    );

    const result = await ctx.run(["approve", "--list", list]);
    assert.deepEqual(
      ctx.graphqlRequests.slice(before).map(({ variables }) => variables.after),
      [null, "100"]
    );
    assert.equal(result, 1);
    assertLabeledReadStopped(ctx, /GraphQL page 2 repeated #50/);
  });
}

for (const [name, breakNode] of [
  ["null PR node", () => null],
  ["noninteger number", (node) => ({ ...node, number: "50" })],
  ["non-SHA head", (node) => ({ ...node, headRefOid: [node.headRefOid] })],
  ["null files", (node) => ({ ...node, files: null })],
  ["missing files", (node) => ({ ...node, files: undefined })],
  ["non-array files.nodes", (node) => ({ ...node, files: { nodes: {} } })],
  ["null file node", (node) => ({ ...node, files: { nodes: [null] } })],
  ["non-string file path", (node) => ({ ...node, files: { nodes: [{ path: 42 }] } })],
]) {
  test(`approve retries and stops on a labeled PR with ${name}`, async (t) => {
    const ctx = await setup(t);
    const files = ["src/shared.ts"];
    readyPull(ctx.fake, 10, { files });
    const list = await readyList(ctx);
    readyPull(ctx.fake, 50, { files, labels: [config.label] });
    const before = ctx.graphqlRequests.length;
    const malformed = (response) => {
      const page = response.data.repository.pullRequests;
      page.nodes[0] = breakNode(page.nodes[0]);
      return response;
    };
    ctx.graphqlFailures.push(malformed, malformed, malformed);

    assert.equal(await ctx.run(["approve", "--list", list]), 1);
    assertLabeledReadStopped(
      ctx,
      /GraphQL page 1 failed: the answer holds an unreadable pull request/
    );
    assert.deepEqual(
      ctx.graphqlRequests.slice(before).map(({ variables: { first, after } }) => [first, after]),
      [
        [100, null],
        [50, null],
        [25, null],
      ]
    );
  });
}

test("approve retries an unreadable labeled PR at the same cursor and uses the recovered files", async (t) => {
  const ctx = await setup(t);
  const files = ["src/shared.ts"];
  readyPull(ctx.fake, 10, { files });
  const list = await readyList(ctx);
  for (let n = 100; n < 200; n++) readyPull(ctx.fake, n, { labels: [config.label] });
  readyPull(ctx.fake, 200, { files, labels: [config.label] });
  const before = ctx.graphqlRequests.length;
  ctx.chain.calls.check.length = 0;
  ctx.graphqlFailures.push(null, (response) => {
    response.data.repository.pullRequests.nodes[0].files = null;
    return response;
  });

  assert.equal(await ctx.run(["approve", "--list", list]), 0, ctx.lines.err.join("\n"));
  assert.deepEqual(ctx.chain.calls.check[0].steps, [{ n: 200, head: sha("head-200") }]);
  assert.deepEqual(labelPosts(ctx.fake), [`10:${config.label}`]);
  assert.ok(
    ctx.lines.out.includes(
      "GraphQL page 2: the answer holds an unreadable pull request; asking again with 50 PRs"
    )
  );
  assert.deepEqual(
    ctx.graphqlRequests.slice(before).map(({ variables: { first, after } }) => [first, after]),
    [
      [100, null],
      [100, "100"],
      [50, "100"],
      [100, null],
      [100, "100"],
    ]
  );
});

for (const [name, damage, message] of [
  [
    "missing rateLimit",
    (data) => {
      delete data.rateLimit;
    },
    "the answer holds no readable rate limit",
  ],
  [
    "null cost",
    (data) => {
      data.rateLimit.cost = null;
    },
    "the answer holds no readable rate limit",
  ],
  [
    "noninteger remaining",
    (data) => {
      data.rateLimit.remaining = "1999";
    },
    "the answer holds no readable rate limit",
  ],
  [
    "missing ref",
    (data) => {
      delete data.repository.ref;
    },
    "the answer holds no readable base tip",
  ],
  [
    "null target",
    (data) => {
      data.repository.ref.target = null;
    },
    "the answer holds no readable base tip",
  ],
  [
    "non-SHA oid",
    (data) => {
      data.repository.ref.target.oid = [TIP];
    },
    "the answer holds no readable base tip",
  ],
  [
    "negative totalCount",
    (data) => {
      data.repository.pullRequests.totalCount = -1;
    },
    "the answer holds no page of pull requests",
  ],
  [
    "null repository",
    (data) => {
      data.repository = null;
    },
    "the answer holds no page of pull requests",
  ],
  [
    "null hasNextPage",
    (data) => {
      data.repository.pullRequests.pageInfo.hasNextPage = null;
    },
    "the answer holds no page of pull requests",
  ],
  [
    "missing nodes",
    (data) => {
      delete data.repository.pullRequests.nodes;
    },
    "the answer holds no page of pull requests",
  ],
]) {
  test(`approve refuses a labeled page with ${name}`, async (t) => {
    const ctx = await setup(t);
    readyPull(ctx.fake, 10);
    const list = await readyList(ctx);
    const before = ctx.pageSizes.length;
    const malformed = (response) => {
      damage(response.data);
      return response;
    };
    ctx.graphqlFailures.push(malformed, malformed, malformed);

    assert.equal(await ctx.run(["approve", "--list", list]), 1);
    assertLabeledReadStopped(ctx, new RegExp(`GraphQL page 1 failed: ${message}`));
    assert.deepEqual(ctx.pageSizes.slice(before), [100, 50, 25]);
  });
}

test("approve refuses to use a non-string GraphQL cursor for another labeled page", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  const before = ctx.pageSizes.length;
  ctx.graphqlFailures.push((response) => {
    response.data.repository.pullRequests.pageInfo = { hasNextPage: true, endCursor: 100 };
    return response;
  });

  assert.equal(await ctx.run(["approve", "--list", list]), 1);
  assertLabeledReadStopped(ctx, /GraphQL page 1 did not advance the cursor/);
  assert.deepEqual(ctx.pageSizes.slice(before), [100]);
});

for (const endCursor of ["100", null]) {
  test(`approve stops when the next cursor is ${endCursor === null ? "null" : "repeated"}`, async (t) => {
    const ctx = await setup(t);
    readyPull(ctx.fake, 10);
    const list = await readyList(ctx);
    const before = ctx.graphqlRequests.length;
    ctx.graphqlFailures.push(
      (response) => {
        response.data.repository.pullRequests.pageInfo.hasNextPage = true;
        return response;
      },
      (response) => {
        response.data.repository.pullRequests.pageInfo = { hasNextPage: true, endCursor };
        return response;
      },
      429 // A third call would otherwise leave the old paginator looping.
    );

    assert.equal(await ctx.run(["approve", "--list", list]), 1);
    assertLabeledReadStopped(ctx, /GraphQL page 2 did not advance the cursor/);
    assert.deepEqual(
      ctx.graphqlRequests.slice(before).map(({ variables }) => variables.after),
      [null, "100"]
    );
  });
}

test("approve stops when the next cursor cycles back to an earlier page", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  const before = ctx.graphqlRequests.length;
  ctx.graphqlFailures.push(
    ...["100", "200", "100"].map((endCursor) => (response) => {
      response.data.repository.pullRequests.pageInfo = { hasNextPage: true, endCursor };
      return response;
    }),
    429 // Bound the old paginator if it requests the first cursor again.
  );

  assert.equal(await ctx.run(["approve", "--list", list]), 1);
  assertLabeledReadStopped(ctx, /GraphQL page 3 did not advance the cursor/);
  assert.deepEqual(
    ctx.graphqlRequests.slice(before).map(({ variables }) => variables.after),
    [null, "100", "200"]
  );
});

test("approve retries a 502 and a missing page at smaller sizes, keeping the cursor and size", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10, { files: ["src/shared.ts"] });
  const list = await readyList(ctx);
  for (let i = 0; i < 100; i++) readyPull(ctx.fake, 1000 + i, { labels: [config.label] });
  readyPull(ctx.fake, 1100, { labels: [config.label], files: ["src/shared.ts"] });
  const before = ctx.graphqlRequests.length;
  ctx.chain.calls.check.length = 0;
  ctx.graphqlFailures.push(502, null, "malformed");

  assert.equal(await ctx.run(["approve", "--list", list]), 0, ctx.lines.err.join("\n"));
  assert.deepEqual(ctx.chain.calls.check[0].steps, [{ n: 1100, head: sha("head-1100") }]);
  assert.deepEqual(labelPosts(ctx.fake), [`10:${config.label}`]);
  assert.deepEqual(
    ctx.graphqlRequests.slice(before).map(({ variables: { first, after } }) => [first, after]),
    [
      [100, null],
      [50, null],
      [50, "50"],
      [25, "50"],
      [25, "75"],
      [25, "100"],
      [100, null],
      [100, "100"],
    ]
  );
});

test("approve includes a PR whose queue label is past the first 20 labels", async (t) => {
  const ctx = await setup(t);
  const files = ["src/shared.ts"];
  readyPull(ctx.fake, 10, { files });
  readyPull(ctx.fake, 20, {
    draft: true,
    files,
    labels: [...Array.from({ length: 20 }, (_, i) => `label-${i}`), config.label],
  });
  const list = await readyList(ctx);
  assert.deepEqual(ctx.chain.calls.check[0].steps, []);
  ctx.chain.calls.check.length = 0;
  ctx.chain.check = (input) => {
    ctx.chain.calls.check.push(input);
    return input.steps.length ? { clean: false, conflictWith: input.steps[0].n } : { clean: true };
  };

  assert.equal(await ctx.run(["approve", "--list", list, "--dry-run"]), 1);
  assert.match(ctx.lines.err[0], /chain-conflict: conflicts with the tip \+ labeled #20/);
  assert.deepEqual(ctx.chain.calls.check[0].steps, [{ n: 20, head: sha("head-20") }]);
  assert.deepEqual(labelPosts(ctx.fake), []);
});

test("approve counts the PRs it just labeled in the chain of the next items", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10, { files: ["src/shared.ts"] });
  readyPull(ctx.fake, 11, { files: ["src/shared.ts"] });
  const list = await readyList(ctx);
  ctx.chain.calls.check.length = 0;
  assert.equal(await ctx.run(["approve", "--list", list]), 0);
  const second = ctx.chain.calls.check.find((c) => c.candidate === sha("head-11"));
  assert.deepEqual(second.steps, [{ n: 10, head: sha("head-10") }]);
});

test("approve: an item with protected false gets only the queue label", async (t) => {
  const ctx = await setup(t, { config: landingConfig });
  readyPull(ctx.fake, 22078, { files: ["README.md"] });
  readyPull(ctx.fake, 22079, { files: [".github/workflows/ci.yml"] });
  // Stacked on a landed PR: its own list still holds the queue's config, landing it does not.
  readyPull(ctx.fake, 22080, { files: ["config/merge-queue/config.json", "src/a.ts"] });
  landingDiff(ctx.fake, 22080, ["src/a.ts"]);
  const list = await readyList(ctx);
  assert.deepEqual(
    readList(ctx.outDir).items.map((i) => i.protected),
    [false, true, false]
  );
  const read = landingReads(ctx.fake).length;
  landingDiff(ctx.fake, 22080, ["src/a.ts"]);
  assert.equal(await ctx.run(["approve", "--list", list]), 0, ctx.lines.err.join("\n"));
  assert.deepEqual(labelsAppliedTo(ctx.fake, 22078), ["omni-queue"]);
  assert.deepEqual(labelsAppliedTo(ctx.fake, 22079), ["protected-approved", "omni-queue"]);
  assert.deepEqual(labelsAppliedTo(ctx.fake, 22080), ["omni-queue"]);
  // approve reads each landing diff again, never from the cache of the list.
  assert.deepEqual(
    landingReads(ctx.fake).slice(read),
    [22078, 22079, 22080].map((n) => landingPath(n))
  );
});

test("approve: a list written before the fix (protected true) gets only the queue label when the landing diff is unprotected", async (t) => {
  const ctx = await setup(t, { config: landingConfig });
  readyPull(ctx.fake, 10, { files: ["README.md"] });
  readyPull(ctx.fake, 11, { files: [".github/workflows/ci.yml"] });
  const listPath = await readyList(ctx);
  // Before the fix ready wrote every item as protected, with no landingUnread.
  const list = readList(ctx.outDir);
  assert.deepEqual(
    list.items.map((i) => i.protected),
    [false, true]
  );
  const preFix = { ...list, items: list.items.map((i) => ({ ...i, protected: true })) };
  writeFileSync(listPath, `${JSON.stringify(preFix, null, 2)}\n`);
  assert.equal(await ctx.run(["approve", "--list", listPath]), 0, ctx.lines.err.join("\n"));
  assert.deepEqual(labelsAppliedTo(ctx.fake, 10), [config.label]);
  assert.deepEqual(labelsAppliedTo(ctx.fake, 11), [config.protectedApprovalLabel, config.label]);
  assert.ok(
    ctx.lines.out.some((l) => /^#10 @ [0-9a-f]{12}: applied omni-queue$/.test(l)),
    ctx.lines.out.join("\n")
  );
});

test("approve: a landing diff it cannot read, or one that turned protected, stops the item (fail closed)", async (t) => {
  const ctx = await setup(t, { config: landingConfig });
  readyPull(ctx.fake, 10, { files: ["README.md"] });
  readyPull(ctx.fake, 11, { files: ["README.md"] });
  const list = await readyList(ctx);
  assert.deepEqual(
    readList(ctx.outDir).items.map((i) => i.protected),
    [false, false]
  );
  ctx.fake.inject({
    method: "GET",
    path: landingPath(10),
    status: 404,
    body: { message: "Not Found" },
  });
  assert.equal(await ctx.run(["approve", "--list", list, "--only", "1"]), 1);
  assert.match(
    ctx.lines.err[0],
    /stopped at #10: needs protected-approved now, and the list did not say so \(landing diff not read: .*404/
  );
  // The base moved since the list: landing #11 now changes a protected file.
  landingDiff(ctx.fake, 11, ["README.md", "scripts/merge-queue/ready.mjs"]);
  assert.equal(await ctx.run(["approve", "--list", list, "--only", "2"]), 1);
  assert.match(
    ctx.lines.err[0],
    /stopped at #11: needs protected-approved now, and the list did not say so$/
  );
  assert.deepEqual(labelPosts(ctx.fake), []);
});

// ───────────────────────────── protected surface: the landing diff ─────────────────────────────

test("ready: a PR that changes only README.md is not protected", async (t) => {
  const { fake, run, lines, outDir } = await setup(t, { config: landingConfig });
  readyPull(fake, 22078, { files: ["README.md"] });
  assert.equal(await run(["ready", "--base", BASE]), 0, lines.err.join("\n"));
  const list = readList(outDir);
  assert.deepEqual(
    list.items.map((i) => i.number),
    [22078]
  );
  assert.equal(list.items[0].protected, false);
  assert.equal(Object.hasOwn(list.items[0], "landingUnread"), false);
  assert.doesNotMatch(readMd(outDir), /needs protected-approved/);
  assert.deepEqual(landingReads(fake), [landingPath(22078)], "judged on the diff from the tip");
});

test("ready: a PR whose landing diff touches scripts/merge-queue is protected", async (t) => {
  const { fake, run, lines, outDir } = await setup(t, { config: landingConfig });
  readyPull(fake, 10, { files: ["scripts/merge-queue/tick.mjs"] });
  // Stacked on a PR that landed: its own list holds only src/a.ts, yet landing it changes the
  // protected file back.
  readyPull(fake, 11, { files: ["src/a.ts"] });
  landingDiff(fake, 11, ["config/merge-queue/config.json", "src/a.ts"]);
  assert.equal(await run(["ready", "--base", BASE]), 0, lines.err.join("\n"));
  const list = readList(outDir);
  assert.deepEqual(
    list.items.map((i) => [i.number, i.protected]),
    [
      [10, true],
      [11, true],
    ]
  );
  assert.deepEqual(landingReads(fake), [landingPath(10), landingPath(11)]);
  const md = readMd(outDir);
  assert.match(md, /^1\. #10 .*: L3; own; needs protected-approved$/m);
  assert.match(md, /^2\. #11 .*: L3; own; needs protected-approved$/m);
});

test("ready: a stacked PR is judged on what landing changes, not on its own file list", async (t) => {
  const { fake, run, lines, outDir } = await setup(t, { config: landingConfig });
  // The PR below changed the workflow and landed; GitHub still lists that file for this PR.
  readyPull(fake, 10, { files: [".github/workflows/ci.yml", "src/a.ts"] });
  landingDiff(fake, 10, ["src/a.ts"]);
  assert.equal(await run(["ready", "--base", BASE]), 0, lines.err.join("\n"));
  assert.equal(readList(outDir).items[0].protected, false);
  assert.doesNotMatch(readMd(outDir), /needs protected-approved/);
});

test("ready: an unreadable landing diff keeps the PR protected (fail closed)", async (t) => {
  const { fake, run, lines, outDir } = await setup(t, { config: landingConfig });
  // The read fails.
  readyPull(fake, 31, { files: ["docs/a.md"] });
  fake.inject({
    method: "GET",
    path: landingPath(31),
    status: 404,
    body: { message: "Not Found" },
  });
  // GitHub cuts the comparison short at its cap of 300 files.
  readyPull(fake, 32, { files: Array.from({ length: 300 }, (_, i) => `docs/page-${i}.md`) });
  // The comparison was made against another tip than the one the pages reported.
  readyPull(fake, 33, { files: ["docs/b.md"] });
  landingDiff(fake, 33, ["docs/b.md"], { baseSha: sha("tip-that-moved") });
  // A diff that was read: the only PR the list calls unprotected.
  readyPull(fake, 34, { files: ["README.md"] });
  assert.equal(await run(["ready", "--base", BASE]), 0, lines.err.join("\n"));
  const list = readList(outDir);
  assert.deepEqual(
    list.items.map((i) => [i.number, i.protected]),
    [
      [31, true],
      [32, true],
      [33, true],
      [34, false],
    ]
  );
  const unread = Object.fromEntries(list.items.map((i) => [i.number, i.landingUnread]));
  assert.match(unread[31], /404/);
  assert.equal(unread[32], "GitHub listed 300 files, its cap");
  assert.match(unread[33], /^compared against [0-9a-f]{12}, not the tip [0-9a-f]{12}$/);
  assert.equal(unread[34], undefined);
  const md = readMd(outDir);
  assert.match(
    md,
    /^2\. #32 .*needs protected-approved \(landing diff not read: GitHub listed 300 files, its cap\)/m
  );
  assert.match(md, /^3\. #33 .*needs protected-approved \(landing diff not read: /m);
  assert.match(md, /^4\. #34 @ [0-9a-f]{12} feat: change 34 \(diegosouzapw\): L0; own$/m);
  // A diff that was not read is not kept: the next run asks again.
  const cache = JSON.parse(readFileSync(join(outDir, "cache.json"), "utf8"));
  assert.deepEqual(Object.keys(cache.landing), ["34"]);
});

test("ready: without the base tip no landing diff is read, and the PR is not listed", async (t) => {
  const { fake, run, lines, outDir, setTip } = await setup(t, { config: landingConfig });
  readyPull(fake, 10, { files: ["README.md"] });
  setTip(null);
  assert.equal(await run(["ready", "--base", BASE]), 0, lines.err.join("\n"));
  // Nothing is compared against a guessed tip, and without a tip the chain cannot be checked.
  assert.deepEqual(landingReads(fake), []);
  const list = readList(outDir);
  assert.deepEqual(list.items, []);
  assert.deepEqual(
    list.notReady.map((p) => [p.number, p.reasons.map((r) => r.code)]),
    [[10, ["chain-error"]]]
  );
});

for (const [name, offConfig] of [
  ["false", config],
  ["left out", (({ protectedSurfaceFromBase: _dropped, ...rest }) => rest)(config)],
]) {
  test(`ready and approve with protectedSurfaceFromBase ${name}: the PR's own file list, no landing diff`, async (t) => {
    const ctx = await setup(t, { config: offConfig });
    readyPull(ctx.fake, 10, { files: ["README.md"] });
    readyPull(ctx.fake, 11, { files: ["scripts/merge-queue/tick.mjs"] });
    const listPath = await readyList(ctx);
    const list = readList(ctx.outDir);
    assert.deepEqual(
      list.items.map((i) => [i.number, i.protected]),
      [
        [10, false],
        [11, true],
      ]
    );
    const cache = JSON.parse(readFileSync(join(ctx.outDir, "cache.json"), "utf8"));
    assert.deepEqual(cache.landing ?? {}, {}, "no landing diff is kept either");
    assert.equal(await ctx.run(["approve", "--list", listPath]), 0, ctx.lines.err.join("\n"));
    assert.deepEqual(labelsAppliedTo(ctx.fake, 10), [config.label]);
    assert.deepEqual(labelsAppliedTo(ctx.fake, 11), [config.protectedApprovalLabel, config.label]);
    assert.deepEqual(landingReads(ctx.fake), [], "no comparison is read with the option off");
  });
}

test("ready reads one landing diff per PR past the cheap rules, kept per head and base tip", async (t) => {
  const { fake, run, lines, outDir, counter, setTip } = await setup(t, { config: landingConfig });
  for (const n of [10, 11, 12]) readyPull(fake, n);
  readyPull(fake, 20, { gates: "failure" });
  readyPull(fake, 21, { labels: ["hold"] });
  readyPull(fake, 22, { mergeable: false, mergeable_state: "dirty" });
  readyPull(fake, 30, { labels: [config.label] });
  readyPull(fake, 31, { draft: true });
  const runReady = async () => {
    const before = { rest: counter.counts.rest, landing: landingReads(fake).length };
    assert.equal(await run(["ready", "--base", BASE]), 0, lines.err.join("\n"));
    assert.equal(readList(outDir).items.length, 3);
    return {
      rest: counter.counts.rest - before.rest,
      landing: landingReads(fake).slice(before.landing),
    };
  };
  const first = await runReady();
  assert.deepEqual(
    first.landing,
    [10, 11, 12].map((n) => landingPath(n))
  );
  const cache = JSON.parse(readFileSync(join(outDir, "cache.json"), "utf8"));
  assert.deepEqual(cache.landing["10"], { head: sha("head-10"), tip: TIP, files: ["src/f10.ts"] });

  const second = await runReady();
  assert.deepEqual(second.landing, [], "same heads on the same tip: nothing compared again");
  assert.equal(first.rest - second.rest, 6, "3 file lists and 3 landing diffs came from the cache");

  // A push to one PR: only its diff is read again.
  const pushed = sha("head-10-pushed");
  fake.pulls.get(10).head.sha = pushed;
  for (const name of GATES) fake.addCheckRun(pushed, { name, conclusion: "success" });
  const third = await runReady();
  assert.deepEqual(third.landing, [`/compare/${TIP}...${pushed}`]);

  // The base moved (a landing): every diff is read again, against the new tip.
  const moved = sha("tip-after-a-landing");
  setTip(moved);
  const fourth = await runReady();
  assert.deepEqual(fourth.landing, [
    `/compare/${moved}...${pushed}`,
    landingPath(11, moved),
    landingPath(12, moved),
  ]);
  t.diagnostic(
    `REST requests per run, 3 PRs past the cheap rules: ${first.rest} cold, ${second.rest} cached`
  );
});

test("ready: a cache.json written before the landing diff was read is reused and gains the diff", async (t) => {
  const { fake, run, lines, outDir } = await setup(t, { config: landingConfig });
  readyPull(fake, 10, { files: ["README.md"] });
  // What the release before this one wrote: the schema and the file lists, no `landing` key.
  const cachePath = join(outDir, "cache.json");
  const old = {
    schema: CACHE_SCHEMA,
    files: { 10: { head: sha("head-10"), files: ["README.md"], listed: 1 } },
  };
  writeFileSync(cachePath, `${JSON.stringify(old)}\n`);
  assert.equal(await run(["ready", "--base", BASE]), 0, lines.err.join("\n"));
  const list = readList(outDir);
  assert.deepEqual(
    list.items.map((i) => [i.number, i.protected]),
    [[10, false]]
  );
  assert.equal(Object.hasOwn(list.items[0], "landingUnread"), false);
  assert.equal(list.items[0].class, "L0");
  assert.deepEqual(fileReads(fake), [], "the file list of the old cache is still used");
  assert.deepEqual(landingReads(fake), [landingPath(10)], "the landing diff is read");
  assert.deepEqual(JSON.parse(readFileSync(cachePath, "utf8")), {
    ...old,
    landing: { 10: { head: sha("head-10"), tip: TIP, files: ["README.md"] } },
  });
});

// ───────────────────────────── helpers ─────────────────────────────

test("touchesAgentSurface, reviewOf and parseHolds", (t) => {
  assert.equal(touchesAgentSurface(["docs/AGENTS.md"]), true);
  assert.equal(touchesAgentSurface(["CLAUDE.md"]), true);
  assert.equal(touchesAgentSurface(["skills/a/b/SKILL.md"]), true);
  assert.equal(touchesAgentSurface(["x\ny/AGENTS.md"]), true, "control characters fail closed");
  assert.equal(touchesAgentSurface(["src/agents.ts", "docs/SKILL.md"]), false);
  assert.equal(reviewOf(null, 1), null);
  assert.equal(reviewOf(tempDir(t, "omni-queue-plans-"), 1), null);
  assert.deepEqual(
    [...parseHolds("# comment\n#21262 until kea-9624 is green\n  42  \nnot a hold\n#7x no\n")],
    [
      [21262, "until kea-9624 is green"],
      [42, "held"],
    ]
  );
});

test("reviewHeadState and the head reviewOf reads from a plan", (t) => {
  const head = sha("head-1");
  assert.equal(reviewHeadState({ reviewedHead: null }, head), "unrecorded");
  assert.equal(reviewHeadState({ reviewedHead: head }, head), "current");
  assert.equal(reviewHeadState({ reviewedHead: head.slice(0, 7) }, head), "current");
  assert.equal(reviewHeadState({ reviewedHead: head }, head.toUpperCase()), "current");
  assert.equal(reviewHeadState({ reviewedHead: sha("other") }, head), "older");
  assert.equal(reviewHeadState({ reviewedHead: sha("other").slice(0, 7) }, head), "older");
  assert.equal(reviewHeadState({ reviewedHead: head }, head.slice(0, 12)), "older");

  const plans = tempDir(t, "omni-queue-plans-");
  // Lowercased: a plan that records the sha in upper case still compares with the head.
  writePlan(plans, 1, ["verdict: merge-ready", `fixed_head: ${head.toUpperCase()}`]);
  assert.equal(reviewOf(plans, 1).reviewedHead, head);
  assert.equal(reviewHeadState(reviewOf(plans, 1), head), "current");
  // The first field whose value is a sha, in the order fixed_head, head, head_sha.
  writePlan(plans, 2, [
    "fixed_head: after the rebase",
    'head: "feat/some-branch"',
    `head_sha: "${head.slice(0, 9)}"`,
  ]);
  assert.equal(reviewOf(plans, 2).reviewedHead, head.slice(0, 9));
  writePlan(plans, 3, [`head_sha: ${sha("c")}`, `head: ${sha("b")}`, `fixed_head: ${sha("a")}`]);
  assert.equal(reviewOf(plans, 3).reviewedHead, sha("a"));
  writePlan(plans, 4, [`head_sha: ${sha("c")}`, `head: ${sha("b")}`]);
  assert.equal(reviewOf(plans, 4).reviewedHead, sha("b"));
  // Not a sha: six hex digits, 41 of them, a sha with text around it.
  writePlan(plans, 5, ["fixed_head: abc123", `head: ${head}0`, `head_sha: "fork:fix/x @ ${head}"`]);
  assert.equal(reviewOf(plans, 5).reviewedHead, null);
  assert.equal(reviewHeadState(reviewOf(plans, 5), head), "unrecorded");
});

/** A review plan file named `name` with these front matter lines (several plans of one PR). */
function writeNamedPlan(dir, name, front) {
  writeFileSync(join(dir, name), ["---", ...front, "---", "# body"].join("\n"));
}

test("reviewOf picks a newer defer plan over an older merge-ready plan", (t) => {
  const plans = tempDir(t, "omni-queue-plans-");
  writeNamedPlan(plans, "1-a.plan.md", [
    "verdict: merge-ready",
    "stars: 5",
    "analyzed_at: 2026-11-01",
  ]);
  writeNamedPlan(plans, "1-b.plan.md", ["verdict: defer", "stars: 2", "analyzed_at: 2026-12-01"]);
  assert.deepEqual(reviewOf(plans, 1), {
    verdict: "defer",
    stars: 2,
    reviewedHead: null,
    file: "1-b.plan.md",
  });
});

test("reviewHeadState uses the current head recorded by a newer plan", (t) => {
  const plans = tempDir(t, "omni-queue-plans-");
  const head = sha("head-now");
  writeNamedPlan(plans, "1-a.plan.md", [
    "verdict: merge-ready",
    "analyzed_at: 2026-11-01",
    `head: ${sha("head-before")}`,
  ]);
  writeNamedPlan(plans, "1-b.plan.md", [
    "verdict: merge-ready",
    "analyzed_at: 2026-12-01",
    `head: ${head}`,
  ]);
  const review = reviewOf(plans, 1);
  assert.equal(review.reviewedHead, head);
  assert.equal(reviewHeadState(review, head), "current");
});

for (const [label, fields] of [
  ["a missing date", []],
  ["an unreadable date", ["analyzed_at: soon"]],
  ["an impossible date", ["analyzed_at: 2026-02-30"]],
  ["a date in a different format", ["analyzed_at: 2026/02/28"]],
]) {
  test(`reviewOf prefers a dated plan to one with ${label}`, (t) => {
    const plans = tempDir(t, "omni-queue-plans-");
    writeNamedPlan(plans, "1-a.plan.md", ["verdict: defer", ...fields]);
    writeNamedPlan(plans, "1-b.plan.md", ["verdict: merge-ready", "analyzed_at: 2026-01-01"]);
    assert.equal(reviewOf(plans, 1).verdict, "merge-ready");
    assert.equal(reviewOf(plans, 1).file, "1-b.plan.md");
  });
}

for (const [label, fields] of [
  ["the same date", ["analyzed_at: 2026-12-01"]],
  ["no dates", []],
]) {
  for (const deferFile of ["a", "b"]) {
    test(`reviewOf picks defer from ${deferFile} among plans with ${label}`, (t) => {
      const plans = tempDir(t, "omni-queue-plans-");
      for (const name of ["a", "b"]) {
        const verdict = name === deferFile ? "defer" : "merge-ready";
        writeNamedPlan(plans, `1-${name}.plan.md`, [`verdict: ${verdict}`, ...fields]);
      }
      assert.equal(reviewOf(plans, 1).verdict, "defer");
      assert.equal(reviewOf(plans, 1).file, `1-${deferFile}.plan.md`);
    });
  }
}

for (const closeFile of ["a", "b"]) {
  test(`reviewOf picks a 1-star close-recommended from ${closeFile} over a tied 5-star merge-ready`, (t) => {
    const plans = tempDir(t, "omni-queue-plans-");
    for (const name of ["a", "b"]) {
      const front =
        name === closeFile
          ? ["verdict: close-recommended", "stars: 1"]
          : ["verdict: merge-ready", "stars: 5"];
      writeNamedPlan(plans, `1-${name}.plan.md`, [...front, "analyzed_at: 2026-12-01"]);
    }
    const review = reviewOf(plans, 1);
    assert.equal(review.file, `1-${closeFile}.plan.md`);
    assert.equal(review.verdict, "close-recommended");
    assert.equal(review.stars, 1);
  });
}

for (const olderFile of ["a", "b"]) {
  test(`reviewHeadState detects an older SHA from tied plan ${olderFile}`, (t) => {
    const plans = tempDir(t, "omni-queue-plans-");
    const head = sha("head-now");
    for (const name of ["a", "b"]) {
      const reviewed = name === olderFile ? sha("head-before") : head;
      writeNamedPlan(plans, `1-${name}.plan.md`, [
        "verdict: merge-ready",
        "analyzed_at: 2026-12-01",
        `head: ${reviewed}`,
      ]);
    }
    assert.equal(reviewHeadState(reviewOf(plans, 1), head), "older");
  });
}

test("reviewHeadState detects a tied older SHA with the same prefix as the chosen plan", (t) => {
  const plans = tempDir(t, "omni-queue-plans-");
  const head = "abcdef01".padEnd(40, "0");
  const older = "abcdef02".padEnd(40, "0");
  writeNamedPlan(plans, "1-a.plan.md", ["verdict: merge-ready", `head: ${head.slice(0, 7)}`]);
  writeNamedPlan(plans, "1-b.plan.md", ["verdict: merge-ready", `head: ${older}`]);
  const review = reviewOf(plans, 1);
  assert.equal(review.reviewedHead, head.slice(0, 7));
  assert.equal(reviewHeadState(review, head), "older");
});

test("reviewHeadState accepts tied whole and abbreviated SHAs of the current head", (t) => {
  const plans = tempDir(t, "omni-queue-plans-");
  const head = sha("head-now");
  writeNamedPlan(plans, "1-a.plan.md", ["verdict: merge-ready", `head: ${head}`]);
  writeNamedPlan(plans, "1-b.plan.md", ["verdict: merge-ready", `head: ${head.slice(0, 9)}`]);
  assert.equal(reviewHeadState(reviewOf(plans, 1), head), "current");
});

test("reviewHeadState detects a tied older SHA when the chosen plan has no SHA", (t) => {
  const plans = tempDir(t, "omni-queue-plans-");
  writeNamedPlan(plans, "1-a.plan.md", ["verdict: merge-ready"]);
  writeNamedPlan(plans, "1-b.plan.md", ["verdict: merge-ready", `head: ${sha("head-before")}`]);
  assert.equal(reviewHeadState(reviewOf(plans, 1), sha("head-now")), "older");
});

test("reviewHeadState leaves the chosen head unrecorded when a tied plan has the current SHA", (t) => {
  const plans = tempDir(t, "omni-queue-plans-");
  const head = sha("head-now");
  writeNamedPlan(plans, "1-a.plan.md", ["verdict: merge-ready"]);
  writeNamedPlan(plans, "1-b.plan.md", ["verdict: merge-ready", `head: ${head}`]);
  const review = reviewOf(plans, 1);
  assert.equal(review.reviewedHead, null);
  assert.equal(reviewHeadState(review, head), "unrecorded");
});

for (const timezone of ["UTC", "America/Sao_Paulo"]) {
  test(`reviewOf uses only the analyzed_at date in ${timezone}`, (t) => {
    const plans = tempDir(t, "omni-queue-plans-");
    const day = "2026-12-01";
    const utc = "2026-12-01T23:30:00Z";
    const local = "2026-12-01T23:30";
    const nextDay = "2026-12-02T00:30:00-03:00";
    for (const [n, left, right] of [
      [1, day, local],
      [2, day, utc],
      [3, utc, nextDay],
      [4, local, nextDay],
    ]) {
      writeNamedPlan(plans, `${n}-a.plan.md`, ["verdict: defer", `analyzed_at: "${left}"`]);
      writeNamedPlan(plans, `${n}-b.plan.md`, ["verdict: merge-ready", `analyzed_at: "${right}"`]);
    }

    const moduleUrl = new URL("../../../scripts/merge-queue/ready.mjs", import.meta.url);
    const script = `
      const [url, plans] = process.argv.slice(1);
      const { reviewOf } = await import(url);
      const verdicts = [1, 2, 3, 4].map((n) => reviewOf(plans, n).verdict);
      console.log(JSON.stringify(verdicts));
    `;
    const child = spawnSync(
      process.execPath,
      ["--input-type=module", "--eval", script, moduleUrl.href, plans],
      { encoding: "utf8", env: { ...process.env, TZ: timezone }, timeout: 10_000 }
    );
    assert.ifError(child.error);
    assert.equal(child.status, 0, child.stderr);
    assert.deepEqual(JSON.parse(child.stdout), ["defer", "defer", "merge-ready", "merge-ready"]);
  });
}

test("reviewOf keeps conflict data out of the review object and its JSON", (t) => {
  const plans = tempDir(t, "omni-queue-plans-");
  const head = sha("head-now");
  writeNamedPlan(plans, "1-a.plan.md", ["verdict: merge-ready", "stars: 4", `head: ${head}`]);
  writeNamedPlan(plans, "1-b.plan.md", ["verdict: merge-ready", `head: ${sha("head-before")}`]);
  const review = reviewOf(plans, 1);
  assert.equal(reviewHeadState(review, head), "older");
  assert.deepEqual(Object.keys(review).sort(), ["file", "reviewedHead", "stars", "verdict"]);
  assert.deepEqual(JSON.parse(JSON.stringify(review)), {
    verdict: "merge-ready",
    stars: 4,
    reviewedHead: head,
    file: "1-a.plan.md",
  });
});

for (const [marker, fields] of [
  ["unanalyzed", ["verdict: unanalyzed"]],
  ["missing verdict", []],
]) {
  for (const deferFile of ["a", "b"]) {
    test(`reviewOf picks defer from ${deferFile} over a tied plan with ${marker}`, (t) => {
      const plans = tempDir(t, "omni-queue-plans-");
      for (const name of ["a", "b"]) {
        const front = name === deferFile ? ["verdict: defer"] : fields;
        writeNamedPlan(plans, `1-${name}.plan.md`, ["analyzed_at: 2026-12-01", ...front]);
      }
      assert.equal(reviewOf(plans, 1).verdict, "defer");
      assert.equal(reviewOf(plans, 1).file, `1-${deferFile}.plan.md`);
    });
  }
}

test("reviewOf picks a newer unanalyzed plan over an older defer plan", (t) => {
  const plans = tempDir(t, "omni-queue-plans-");
  writeNamedPlan(plans, "1-a.plan.md", ["verdict: defer", "analyzed_at: 2026-11-01"]);
  writeNamedPlan(plans, "1-b.plan.md", ["verdict: unanalyzed", "analyzed_at: 2026-12-01"]);
  assert.equal(reviewOf(plans, 1).verdict, "unanalyzed");
  assert.equal(reviewOf(plans, 1).file, "1-b.plan.md");
});

test("reviewOf keeps the four review fields when there is only one plan", (t) => {
  const plans = tempDir(t, "omni-queue-plans-");
  const head = sha("head-now");
  writeNamedPlan(plans, "1-only.plan.md", [
    "verdict: merge-ready",
    "stars: 4",
    `fixed_head: ${head}`,
  ]);
  assert.deepEqual(reviewOf(plans, 1), {
    verdict: "merge-ready",
    stars: 4,
    reviewedHead: head,
    file: "1-only.plan.md",
  });
});

// ───────────────────────────── git chain ─────────────────────────────

const git = (cwd, ...args) =>
  execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    env: {
      ...process.env,
      GIT_DIR: undefined,
      GIT_WORK_TREE: undefined,
      GIT_INDEX_FILE: undefined,
      GIT_AUTHOR_NAME: "t",
      GIT_AUTHOR_EMAIL: "t@example.invalid",
      GIT_COMMITTER_NAME: "t",
      GIT_COMMITTER_EMAIL: "t@example.invalid",
      GIT_CONFIG_NOSYSTEM: "1",
    },
  }).trim();

/** A repository with base B and branches a, b, c: a and b change the same line, c another file. */
function chainRepo(t) {
  const dir = tempDir(t, "omni-queue-chain-");
  git(dir, "init", "--quiet", "-b", "main");
  writeFileSync(join(dir, "f.txt"), "one\ntwo\nthree\n");
  writeFileSync(join(dir, "g.txt"), "g\n");
  git(dir, "add", ".");
  git(dir, "commit", "--quiet", "-m", "base");
  const base = git(dir, "rev-parse", "HEAD");
  const branch = (name, file, content) => {
    git(dir, "checkout", "--quiet", "-b", name, base);
    writeFileSync(join(dir, file), content);
    git(dir, "commit", "--quiet", "-am", name);
    return git(dir, "rev-parse", "HEAD");
  };
  const a = branch("a", "f.txt", "one\nTWO-A\nthree\n");
  const b = branch("b", "f.txt", "one\nTWO-B\nthree\n");
  const c = branch("c", "g.txt", "g-c\n");
  return { dir, base, a, b, c, branch };
}

test("approve reports the first conflict by creation date after skipping an unmergeable step", async (t) => {
  const ctx = await setup(t);
  const repo = chainRepo(t);
  const mine = repo.branch("mine", "g.txt", "g-mine\n");
  const later = repo.branch("later", "g.txt", "g-later\n");
  const files = ["f.txt", "g.txt"];
  readyPull(ctx.fake, 10, { files, head: { sha: mine } });
  ctx.setTip(repo.a);
  const list = await readyList(ctx);
  for (const [n, head, date] of [
    [20, later, "03"],
    [60, repo.c, "02"],
    [80, repo.b, "01"],
  ]) {
    readyPull(ctx.fake, n, {
      files,
      head: { sha: head },
      labels: [config.label],
      created_at: `2026-11-${date}T00:00:00Z`,
    });
  }
  const g = createGit({ cwd: repo.dir, identity: { name: "p", email: "p@example.invalid" } });
  let verdict;
  ctx.chain.check = (input) => (verdict = checkChain(g, input));

  assert.equal(await ctx.run(["approve", "--list", list, "--dry-run"]), 1);
  assert.deepEqual(verdict, { clean: false, conflictWith: 60, skipped: [80] });
  assert.match(ctx.lines.err[0], /chain-conflict: conflicts with the tip \+ labeled #60/);
  assert.deepEqual(labelPosts(ctx.fake), []);
});

test("checkChain: clean, conflict with a labeled step, conflict with the tip, and errors", (t) => {
  const repo = chainRepo(t);
  const g = createGit({ cwd: repo.dir, identity: { name: "p", email: "p@example.invalid" } });
  assert.deepEqual(
    checkChain(g, { tipSha: repo.base, steps: [{ n: 1, head: repo.c }], candidate: repo.a }),
    {
      clean: true,
      skipped: [],
    }
  );
  assert.deepEqual(
    checkChain(g, {
      tipSha: repo.base,
      steps: [
        { n: 1, head: repo.c },
        { n: 2, head: repo.a },
      ],
      candidate: repo.b,
    }),
    { clean: false, conflictWith: 2, skipped: [] }
  );
  // Against a tip that already holds a, b conflicts with the tip itself.
  assert.deepEqual(checkChain(g, { tipSha: repo.a, steps: [], candidate: repo.b }), {
    clean: false,
    conflictWith: "tip",
    skipped: [],
  });
  // A step that conflicts with the chain is skipped (it would not land either).
  assert.deepEqual(
    checkChain(g, { tipSha: repo.a, steps: [{ n: 3, head: repo.b }], candidate: repo.c }),
    { clean: true, skipped: [3] }
  );
  assert.equal(mergeTreeProbe(g, repo.base, repo.c).clean, true);
  // git exits 1 for an unknown commit as for a conflict: no tree written, so it is an error.
  assert.throws(
    () => mergeTreeProbe(g, repo.base, sha("no-such-commit")),
    /git merge-tree failed \(exit 1\): .*not something we can merge/
  );
  assert.throws(
    () => checkChain(g, { tipSha: repo.base, steps: [], candidate: sha("gone") }),
    /failed/
  );
});

test("createChainChecker fetches only the missing objects, writes no ref, and drops old ready refs", (t) => {
  const repo = chainRepo(t);
  git(repo.dir, "update-ref", `refs/heads/${BASE}`, repo.base);
  git(repo.dir, "update-ref", "refs/pull/7/head", repo.a);
  git(repo.dir, "update-ref", "refs/pull/8/head", repo.b);
  const local = tempDir(t, "omni-queue-chain-local-");
  git(local, "init", "--quiet", "-b", "main");
  git(local, "remote", "add", "origin", repo.dir);
  // A ref an earlier version wrote: removed, and never read as a head.
  git(local, "fetch", "--quiet", "origin", "+refs/pull/7/head:refs/omni-queue-ready/pr/9");
  const checker = createChainChecker({ createGit, cwd: local });
  const { tipSha, heads } = checker.prepare({
    base: BASE,
    tipSha: repo.base,
    prs: [
      { n: 7, head: repo.a },
      { n: 8, head: repo.b },
      { n: 9, head: sha("never-pushed") },
    ],
  });
  assert.equal(tipSha, repo.base);
  assert.deepEqual(heads, { 7: repo.a, 8: repo.b, 9: null });
  assert.equal(git(local, "for-each-ref", "--format=%(refname)"), "", "no ref written or left");
  assert.deepEqual(
    checker.check({ tipSha, steps: [{ n: 7, head: heads[7] }], candidate: heads[8] }),
    { clean: false, conflictWith: 7, skipped: [] }
  );
});

test("createChainChecker never starts Git maintenance in the operator's checkout", (t) => {
  const repo = chainRepo(t);
  git(repo.dir, "update-ref", "refs/pull/7/head", repo.a);
  const local = tempDir(t, "omni-queue-chain-local-");
  git(local, "init", "--quiet", "-b", "main");
  git(local, "remote", "add", "origin", repo.dir);
  const commands = [];
  const log = (line) => commands.push(line);
  const checker = createChainChecker({
    createGit: (options) => createGit({ ...options, log }),
    cwd: local,
  });
  // The head that was never pushed fails the joint fetch, so every ref is also fetched alone.
  checker.prepare({
    base: BASE,
    tipSha: repo.a,
    prs: [
      { n: 7, head: repo.a },
      { n: 9, head: sha("never-pushed") },
    ],
  });
  const fetches = commands.filter((line) => line.startsWith("git fetch "));
  assert.ok(fetches.length > 1, commands.join("\n"));
  for (const line of fetches) assert.match(line, / --no-auto-maintenance /);
});

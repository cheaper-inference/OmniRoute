// omni-queue block approval (scripts/merge-queue/ready.mjs): `ready` and `approve` through the
// CLI against the fake GitHub, with the chain checker and the SonarCloud fetch replaced by fakes,
// and the git chain check itself against real throwaway repositories.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import { runCli } from "../../../scripts/merge-queue/cli.mjs";
import { createGit } from "../../../scripts/merge-queue/gitexec.mjs";
import { createGitHubClient } from "../../../scripts/merge-queue/github.mjs";
import {
  READY_SCHEMA,
  checkChain,
  createChainChecker,
  mergeTreeProbe,
  reviewOf,
  touchesAgentSurface,
} from "../../../scripts/merge-queue/ready.mjs";
import { sha, startFakeGitHub } from "./helpers/fake-github.mjs";

const BASE = "release/v3.8.55";
const TIP = sha("tip");
const NOW = "2026-11-29T18:00:00.000Z";
const config = loadConfig();
const GATES = config.prChecksRequired;

function tempDir(t, prefix) {
  const dir = mkdtempSync(join(tmpdir(), prefix));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

/** A chain checker that records its calls; `verdict(input)` decides each check. */
function fakeChain(fake, verdict = () => ({ clean: true, skipped: [] })) {
  const calls = { prepare: [], check: [] };
  return {
    calls,
    prepare(base, numbers) {
      calls.prepare.push({ base, numbers: [...numbers] });
      const heads = Object.fromEntries(
        numbers.map((n) => [n, fake.pulls.get(n)?.head.sha ?? null])
      );
      return { tipSha: TIP, heads };
    },
    check(input) {
      calls.check.push(input);
      return verdict(input);
    },
  };
}

async function setup(t, { sonar = {} } = {}) {
  const fake = await startFakeGitHub({ token: "ready-token" });
  t.after(() => fake.close());
  const gh = createGitHubClient({
    token: "ready-token",
    repository: fake.repository,
    apiUrl: fake.url,
  });
  const outDir = tempDir(t, "omni-queue-ready-");
  const lines = { out: [], err: [] };
  const sonarCalls = [];
  const fetch = async (url) => {
    const n = Number(new URL(url).searchParams.get("pullRequest"));
    sonarCalls.push(url);
    if (sonar[n] === "down") throw new Error("network down");
    return { ok: true, json: async () => ({ paging: { total: sonar[n] ?? 0 } }) };
  };
  const chain = fakeChain(fake);
  const run = (argv, extra = {}) => {
    lines.out.length = 0;
    lines.err.length = 0;
    return runCli(argv, {
      gh,
      config,
      now: () => NOW,
      out: (l) => lines.out.push(l),
      err: (l) => lines.err.push(l),
      exec: async () => ({ stdout: "" }),
      chain,
      fetch,
      outDir,
      ...extra,
    });
  };
  return { fake, gh, lines, run, outDir, chain, sonarCalls };
}

/** An open PR on BASE whose PR gates are green on its head. */
function readyPull(
  fake,
  number,
  { files = [`src/f${number}.ts`], gates = "success", ...rest } = {}
) {
  const pull = fake.addPull({
    number,
    title: `feat: change ${number}`,
    user: { login: "diegosouzapw" },
    base: { ref: BASE },
    head: { sha: sha(`head-${number}`) },
    ...rest,
  });
  fake.files.set(
    number,
    files.map((filename) => ({ filename, status: "modified" }))
  );
  for (const name of GATES) fake.addCheckRun(pull.head.sha, { name, conclusion: gates });
  return pull;
}

const listFile = (outDir) => {
  const name = readdirSync(outDir).find((f) => f.endsWith(".json"));
  return name ? join(outDir, name) : null;
};
const readList = (outDir) => JSON.parse(readFileSync(listFile(outDir), "utf8"));
const labelPosts = (fake) =>
  fake.requests
    .filter((r) => r.method === "POST" && /^\/issues\/\d+\/labels$/.test(r.path))
    .map((r) => `${r.path.split("/")[2]}:${r.body.labels.join(",")}`);

// ───────────────────────────── ready ─────────────────────────────

test("ready lists the unlabeled PRs that could take the label, pinned to their heads", async (t) => {
  const { fake, run, lines, outDir, chain } = await setup(t, { sonar: { 13: 3 } });
  readyPull(fake, 10);
  readyPull(fake, 11, { files: ["scripts/merge-queue/tick.mjs"] });
  readyPull(fake, 12, { files: ["AGENTS.md"] });
  readyPull(fake, 13, { user: { login: "KiaroSama" }, files: ["src/f10.ts"] });
  const codeql = readyPull(fake, 14);
  fake.addCheckRun(codeql.head.sha, {
    name: "CodeQL",
    conclusion: "failure",
    output: { title: "2 new alerts", summary: null, text: null },
  });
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
  assert.equal(list.base, BASE);
  assert.equal(list.baseSha, TIP);
  assert.deepEqual(list.baseBlockers, []);
  assert.deepEqual(
    list.items.map((i) => [i.index, i.number, i.headSha]),
    [10, 11, 12, 13, 14].map((n, i) => [i + 1, n, sha(`head-${n}`)])
  );
  const by = Object.fromEntries(list.items.map((i) => [i.number, i]));
  assert.equal(by[10].protected, false);
  assert.equal(by[11].protected, true);
  assert.equal(by[12].agentSurface, true);
  assert.equal(by[12].protected, true, "agent surfaces are protected paths too");
  assert.equal(by[13].external, true);
  assert.equal(by[10].external, false);
  assert.deepEqual(by[13].sonar, { open: 3 });
  assert.deepEqual(by[14].codeql, { state: "failure", title: "2 new alerts" });
  assert.deepEqual(by[10].crosses, [13]);
  assert.deepEqual(by[13].crosses, [10]);
  const why = Object.fromEntries(
    list.notReady.map((p) => [p.number, p.reasons.map((r) => r.code)])
  );
  assert.deepEqual(why, {
    20: ["pr-checks-not-green"],
    21: ["blocked-label"],
    22: ["conflicting"],
    23: ["mergeable-unknown"],
  });
  // Labeled, draft and other-base PRs are not candidates at all; the chain reads the labeled one.
  assert.deepEqual(chain.calls.prepare, [
    { base: BASE, numbers: [30, 10, 11, 12, 13, 14, 20, 21, 22, 23] },
  ]);
  const md = readFileSync(listFile(outDir).replace(/\.json$/, ".md"), "utf8");
  assert.match(
    md,
    /^1\. #10 @ [0-9a-f]{12} feat: change 10 \(diegosouzapw\): own; crosses ready #13$/m
  );
  assert.match(md, /^2\. #11 .*needs protected-approved/m);
  assert.match(md, /^3\. #12 .*AGENT SURFACE/m);
  assert.match(md, /^4\. #13 .*external; Sonar 3 open; no review plan; crosses ready #10$/m);
  assert.match(md, /^5\. #14 .*CodeQL failure: 2 new alerts/m);
  assert.match(md, /Agent surface items \(3\) stay out of the block/);
  assert.match(md, /^- #20 .*pr-checks-not-green/m);
  assert.ok(lines.out.some((l) => l.startsWith("list: ") && l.endsWith(".json")));
  assert.equal(labelPosts(fake).length, 0, "ready writes nothing on GitHub");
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
  assert.ok(chain.calls.check.every((c) => c.tipSha === TIP));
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

test("ready --external lists only external authors, with their review plan", async (t) => {
  const { fake, run, outDir } = await setup(t);
  const plans = tempDir(t, "omni-queue-plans-");
  readyPull(fake, 10);
  readyPull(fake, 11, { user: { login: "KiaroSama" } });
  readyPull(fake, 12, { user: { login: "someone" } });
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
    [11, 12]
  );
  assert.deepEqual(list.items[0].review, {
    verdict: "merge-ready",
    stars: 4,
    reviewedHead: sha("head-11"),
    file: "11-fix-thing.plan.md",
  });
  assert.equal(list.items[1].review, null);
  const md = readFileSync(listFile(outDir).replace(/\.json$/, ".md"), "utf8");
  assert.match(md, /#11 .*review merge-ready, 4 stars$/m);
  assert.match(md, /#12 .*no review plan$/m);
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

test("approve --dry-run labels nothing; a blocked base or a foreign list is refused", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  assert.equal(await ctx.run(["approve", "--list", list, "--dry-run"]), 0);
  assert.ok(ctx.lines.out.some((l) => /^#10 @ [0-9a-f]{12}: would apply omni-queue$/.test(l)));
  assert.deepEqual(labelPosts(ctx.fake), []);

  const foreign = join(ctx.outDir, "foreign.json");
  writeFileSync(foreign, JSON.stringify({ ...readList(ctx.outDir), repository: "other/repo" }));
  assert.equal(await ctx.run(["approve", "--list", foreign]), 2);
  assert.match(ctx.lines.err[0], /the list is for other\/repo/);
  assert.equal(await ctx.run(["approve", "--list", list, "--only", "7"]), 2);
  assert.match(ctx.lines.err[0], /the list has no item 7/);
  assert.equal(await ctx.run(["approve"]), 2);

  ctx.fake.addIssue({
    number: 900,
    title: `🔴 Release branch not green: ${BASE}`,
    labels: ["base-red"],
  });
  assert.equal(await ctx.run(["approve", "--list", list]), 1);
  assert.match(ctx.lines.err[0], /is blocked \(base-red #900\): nothing labeled/);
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

test("approve removes the labels again when the head moves while it labels", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10, { files: [".github/workflows/ci.yml"] });
  const list = await readyList(ctx);
  const pushed = sha("pushed-during-approve");
  // The Sonar read is the last await before the labels: an author push lands there.
  const fetch = async () => {
    ctx.fake.pulls.get(10).head.sha = pushed;
    return { ok: true, json: async () => ({ paging: { total: 0 } }) };
  };
  // The fresh assessment sees the old head; the push arrives after it.
  const realGetPull = ctx.gh.getPull.bind(ctx.gh);
  let reads = 0;
  ctx.gh.getPull = async (n) => {
    reads += 1;
    const pull = await realGetPull(n);
    // 1st read: the assessment (before Sonar); 2nd: just before the labels (still the old head
    // in this race: the push lands during labeling); 3rd: after the labels.
    return reads === 2 ? { ...pull, headSha: sha("head-10") } : pull;
  };
  assert.equal(await ctx.run(["approve", "--list", list], { fetch }), 1);
  assert.deepEqual(labelPosts(ctx.fake), [
    `10:${config.protectedApprovalLabel}`,
    `10:${config.label}`,
  ]);
  const removed = ctx.fake.requests
    .filter((r) => r.method === "DELETE" && r.path.startsWith("/issues/10/labels/"))
    .map((r) => decodeURIComponent(r.path.split("/").pop()));
  assert.deepEqual(removed, [config.label, config.protectedApprovalLabel]);
  assert.deepEqual(ctx.fake.pulls.get(10).labels, []);
  assert.match(
    ctx.lines.err[0],
    /head moved to [0-9a-f]{12} while labeling .*labels were removed again/
  );
  assert.ok(ctx.lines.out.includes("labeled: none"));
});

test("approve does not label a head that moved before its labels, once the assessment is done", async (t) => {
  const ctx = await setup(t);
  readyPull(ctx.fake, 10);
  const list = await readyList(ctx);
  const fetch = async () => {
    ctx.fake.pulls.get(10).head.sha = sha("pushed-before-labels");
    return { ok: true, json: async () => ({ paging: { total: 0 } }) };
  };
  assert.equal(await ctx.run(["approve", "--list", list], { fetch }), 1);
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
  const writes = ctx.fake.requests.slice(before).filter((r) => r.method !== "GET");
  assert.deepEqual(writes, []);
});

// ───────────────────────────── helpers ─────────────────────────────

test("touchesAgentSurface and reviewOf", (t) => {
  assert.equal(touchesAgentSurface(["docs/AGENTS.md"]), true);
  assert.equal(touchesAgentSurface(["CLAUDE.md"]), true);
  assert.equal(touchesAgentSurface(["skills/a/b/SKILL.md"]), true);
  assert.equal(touchesAgentSurface(["x\ny/AGENTS.md"]), true, "control characters fail closed");
  assert.equal(touchesAgentSurface(["src/agents.ts", "docs/SKILL.md"]), false);
  assert.equal(reviewOf(null, 1), null);
  assert.equal(reviewOf(tempDir(t, "omni-queue-plans-"), 1), null);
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
  return { dir, base, a, b, c };
}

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

test("createChainChecker fetches the tip and refs/pull/N/head from the remote", (t) => {
  const repo = chainRepo(t);
  git(repo.dir, "update-ref", `refs/heads/${BASE}`, repo.base);
  git(repo.dir, "update-ref", "refs/pull/7/head", repo.a);
  git(repo.dir, "update-ref", "refs/pull/8/head", repo.b);
  const local = tempDir(t, "omni-queue-chain-local-");
  git(local, "init", "--quiet", "-b", "main");
  git(local, "remote", "add", "origin", repo.dir);
  mkdirSync(join(local, "_unused"), { recursive: true });
  // A copy left by an earlier run must not stand in for a head that no longer fetches.
  git(local, "fetch", "--quiet", "origin", `+refs/pull/7/head:refs/omni-queue-ready/pr/9`);
  const checker = createChainChecker({ createGit, cwd: local });
  const { tipSha, heads } = checker.prepare(BASE, [7, 8, 9]);
  assert.equal(tipSha, repo.base);
  assert.deepEqual(heads, { 7: repo.a, 8: repo.b, 9: null });
  assert.deepEqual(
    checker.check({ tipSha, steps: [{ n: 7, head: heads[7] }], candidate: heads[8] }),
    {
      clean: false,
      conflictWith: 7,
      skipped: [],
    }
  );
});

// tests/unit/build/check-codeql-ratchet-pr-scope.test.ts
// PR scope of scripts/check/check-codeql-ratchet.mjs: on a pull request the gate judges the alerts
// the PR introduces (its own analysis vs the base), not the open count of the whole release.
// Every GitHub API answer here is a fake: no network.
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
// @ts-expect-error — .mjs helper has no type declarations; runtime shape is known.
import * as ratchet from "../../../scripts/check/check-codeql-ratchet.mjs";

type Alert = {
  number: number;
  state: string;
  tool: { name: string };
  rule: { id: string };
  most_recent_instance?: { location: { path: string; start_line: number } };
};
type Analysis = { tool: { name: string }; category: string; commit_sha: string };
type Api = (endpoint: string) => unknown;
type Verdict = {
  verdict: "pass" | "fail" | "fallback";
  reason?: string;
  introduced?: Alert[];
  baseOpen?: number;
  projected?: number;
};

const runPrScopeGate = ratchet.runPrScopeGate as (
  input: Record<string, unknown>
) => Promise<Verdict>;
const introducedAlerts = ratchet.introducedAlerts as (pr: unknown, base: unknown) => Alert[];
const evaluatePrScope = ratchet.evaluatePrScope as (input: {
  introduced: number;
  baseOpen: number;
  ceiling: number | null;
}) => { regressed: boolean; projected: number };
const resolveScope = ratchet.resolveScope as (
  flag: string | undefined,
  env: Record<string, string | undefined>
) => string;
const readPrContext = ratchet.readPrContext as (
  flags: Record<string, string | undefined>,
  env: Record<string, string | undefined>,
  readFile: (path: string) => string
) => { number: number; headSha: string; baseRef: string } | null;
const missingCategories = ratchet.missingCategories as (
  base: unknown,
  pr: unknown,
  sha: string
) => string[];

const resolveWaitMs = ratchet.resolveWaitMs as (
  flag: string | undefined,
  env: Record<string, string | undefined>
) => number;
const ceilingWarning = ratchet.ceilingWarning as (
  baseOpen: number,
  ceiling: number | null,
  baseRef: string
) => string | null;

const HEAD = "a".repeat(40);
const OLD_HEAD = "b".repeat(40);
const PR = { number: 42, headSha: HEAD, baseRef: "release/v3.8.55" };
const REPO = "owner/repo";
const CATEGORIES = ["/language:actions", "/language:javascript-typescript"];

function alert(number: number, state = "open", tool = "CodeQL"): Alert {
  return {
    number,
    state,
    tool: { name: tool },
    rule: { id: "js/resource-exhaustion" },
    most_recent_instance: { location: { path: "open-sse/utils/sleep.ts", start_line: 18 } },
  };
}

function analyses(sha: string, categories = CATEGORIES): Analysis[] {
  return categories.map((category) => ({ tool: { name: "CodeQL" }, category, commit_sha: sha }));
}

/** The release had 7 open alerts (#1441–#1446, #1450) when every PR's ratchet went red. */
const RELEASE_AT_7 = [1441, 1442, 1443, 1444, 1445, 1446, 1450].map((n) => alert(n));

/**
 * A fake `gh api`: routes by endpoint. `prAnalyses` may be a list of answers, one per poll
 * (the last one repeats), to model an analysis that lands while the gate waits.
 */
function fakeApi({
  baseAlerts = RELEASE_AT_7 as unknown,
  prAlerts = [] as unknown,
  baseAnalyses = analyses("c".repeat(40)) as unknown,
  prAnalyses = [analyses(HEAD)] as unknown[],
} = {}) {
  const calls: string[] = [];
  let poll = 0;
  const api: Api = (endpoint) => {
    calls.push(endpoint);
    const url = new URL(endpoint, "https://api.github.test");
    const ref = url.searchParams.get("ref");
    if (url.pathname.endsWith("/code-scanning/analyses")) {
      if (ref === "refs/heads/release/v3.8.55") return baseAnalyses;
      const answer = prAnalyses[Math.min(poll, prAnalyses.length - 1)];
      poll += 1;
      return answer;
    }
    if (url.pathname.endsWith("/code-scanning/alerts")) {
      if (url.searchParams.get("page") !== "1") return [];
      if (ref === "refs/pull/42/head") return prAlerts;
      if (ref === "refs/heads/release/v3.8.55") return baseAlerts;
    }
    return { error: "api-error:404", message: `unexpected ${endpoint}` };
  };
  return { api, calls };
}

const noSleep = async () => {};

test("PR that introduces an alert fails (release at its ceiling, 6 + 1 > 6)", async () => {
  const atCeiling = RELEASE_AT_7.slice(0, 6);
  const { api } = fakeApi({ baseAlerts: atCeiling, prAlerts: [alert(1443), alert(1500)] });
  const r = await runPrScopeGate({ api, repo: REPO, pr: PR, ceiling: 6, sleep: noSleep });
  assert.equal(r.verdict, "fail");
  assert.deepEqual(
    r.introduced?.map((a) => a.number),
    [1500],
    "#1443 is open on the base: pre-existing, not introduced"
  );
  assert.equal(r.projected, 7);
});

test("clean PR passes while the release is over the ceiling (7 > 6)", async () => {
  const { api } = fakeApi({ prAlerts: [] });
  const r = await runPrScopeGate({ api, repo: REPO, pr: PR, ceiling: 6, sleep: noSleep });
  assert.equal(r.verdict, "pass");
  assert.equal(r.baseOpen, 7);
  assert.deepEqual(r.introduced, []);
});

test("PR that fixes an alert passes: its analysis no longer reports #1450", async () => {
  const prAlerts = RELEASE_AT_7.filter((a) => a.number !== 1450).concat(alert(1450, "fixed"));
  const { api } = fakeApi({ prAlerts });
  const r = await runPrScopeGate({ api, repo: REPO, pr: PR, ceiling: 6, sleep: noSleep });
  assert.equal(r.verdict, "pass");
  assert.deepEqual(r.introduced, []);
});

test("a full PR analysis that re-reports every release alert introduces nothing", async () => {
  const { api } = fakeApi({ prAlerts: RELEASE_AT_7 });
  const r = await runPrScopeGate({ api, repo: REPO, pr: PR, ceiling: 6, sleep: noSleep });
  assert.equal(r.verdict, "pass");
});

test("PR that introduces an alert within the ceiling passes (the ratchet budget is unchanged)", async () => {
  const { api } = fakeApi({ baseAlerts: RELEASE_AT_7.slice(0, 4), prAlerts: [alert(1500)] });
  const r = await runPrScopeGate({ api, repo: REPO, pr: PR, ceiling: 6, sleep: noSleep });
  assert.equal(r.verdict, "pass");
  assert.equal(r.projected, 5);
  assert.deepEqual(
    r.introduced?.map((a) => a.number),
    [1500]
  );
});

test("PR that introduces an alert on a release already over the ceiling fails", async () => {
  const { api } = fakeApi({ prAlerts: [alert(1500)] });
  const r = await runPrScopeGate({ api, repo: REPO, pr: PR, ceiling: 6, sleep: noSleep });
  assert.equal(r.verdict, "fail");
  assert.equal(r.projected, 8);
});

test("API error on the PR alerts falls back to the release scope (never a pass)", async () => {
  const { api } = fakeApi({ prAlerts: { error: "api-error:403", message: "rate limit" } });
  const r = await runPrScopeGate({ api, repo: REPO, pr: PR, ceiling: 6, sleep: noSleep });
  assert.equal(r.verdict, "fallback");
  assert.match(r.reason ?? "", /PR alerts: api-error:403/);
});

test("API error on the analyses or the base falls back to the release scope", async () => {
  const errorAnswer = { error: "no-auth", message: "401" };
  for (const fake of [
    fakeApi({ baseAnalyses: errorAnswer }),
    fakeApi({ prAnalyses: [errorAnswer] }),
    fakeApi({ baseAlerts: errorAnswer }),
  ]) {
    const r = await runPrScopeGate({
      api: fake.api,
      repo: REPO,
      pr: PR,
      ceiling: 6,
      sleep: noSleep,
    });
    assert.equal(r.verdict, "fallback");
  }
});

test("base without any CodeQL analysis falls back (pre-existing alerts unknowable)", async () => {
  const { api } = fakeApi({ baseAnalyses: [] });
  const r = await runPrScopeGate({ api, repo: REPO, pr: PR, ceiling: 6, sleep: noSleep });
  assert.equal(r.verdict, "fallback");
  assert.match(r.reason ?? "", /no CodeQL analysis on refs\/heads\/release\/v3\.8\.55/);
});

test("waits for the head's analysis, then judges it", async () => {
  // Poll 1: only the previous head is analyzed; poll 2: actions done; poll 3: everything.
  const { api } = fakeApi({
    prAnalyses: [
      analyses(OLD_HEAD),
      analyses(HEAD, ["/language:actions"]),
      [...analyses(OLD_HEAD), ...analyses(HEAD)],
    ],
    prAlerts: [alert(1500)],
  });
  let clock = 0;
  const slept: number[] = [];
  const r = await runPrScopeGate({
    api,
    repo: REPO,
    pr: PR,
    ceiling: 6,
    waitMs: 600_000,
    pollMs: 30_000,
    now: () => clock,
    sleep: async (ms: number) => {
      slept.push(ms);
      clock += ms;
    },
  });
  assert.deepEqual(slept, [30_000, 30_000]);
  assert.equal(r.verdict, "fail", "the alert of the head's own analysis is judged, not skipped");
});

test("head never analyzed within the wait budget: falls back, naming the missing category", async () => {
  const { api, calls } = fakeApi({ prAnalyses: [analyses(OLD_HEAD)] });
  let clock = 0;
  const r = await runPrScopeGate({
    api,
    repo: REPO,
    pr: PR,
    ceiling: 6,
    waitMs: 90_000,
    pollMs: 30_000,
    now: () => clock,
    sleep: async (ms: number) => {
      clock += ms;
    },
  });
  assert.equal(r.verdict, "fallback");
  assert.match(r.reason ?? "", /javascript-typescript/);
  assert.equal(
    calls.filter((c) => c.includes("/alerts")).length,
    0,
    "no alert is read for an unanalyzed head"
  );
});

test("only a PR into the default branch waits for the analysis of its head", async () => {
  const waitedMs = async (defaultBranch: string) => {
    const { api } = fakeApi({ prAnalyses: [analyses(OLD_HEAD)] });
    let clock = 0;
    const r = await runPrScopeGate({
      api,
      repo: REPO,
      pr: { ...PR, defaultBranch },
      ceiling: 6,
      waitMs: 900_000,
      now: () => clock,
      sleep: async (ms: number) => {
        clock += ms;
      },
    });
    assert.equal(r.verdict, "fallback", "a head without analysis never passes the PR scope");
    return clock;
  };
  assert.equal(await waitedMs(PR.baseRef), 900_000);
  assert.equal(await waitedMs("release/v3.8.56"), 0);
});

test("no wait budget (local run): a missing analysis falls back at once", async () => {
  const { api } = fakeApi({ prAnalyses: [[]] });
  const r = await runPrScopeGate({ api, repo: REPO, pr: PR, ceiling: 6, sleep: noSleep });
  assert.equal(r.verdict, "fallback");
});

test("introducedAlerts: dismissed, fixed and non-CodeQL alerts never count (Hard Rule #14)", () => {
  const pr = [alert(1), alert(2, "dismissed"), alert(3, "fixed"), alert(4, "open", "Semgrep")];
  assert.deepEqual(
    introducedAlerts(pr, []).map((a) => a.number),
    [1]
  );
  assert.deepEqual(introducedAlerts(null, null), []);
});

test("introducedAlerts: an alert fixed on the base but still reported by the PR counts", () => {
  assert.deepEqual(
    introducedAlerts([alert(7)], [alert(7, "fixed")]).map((a) => a.number),
    [7]
  );
});

test("evaluatePrScope: fails only when something is introduced and the total passes the ceiling", () => {
  assert.equal(evaluatePrScope({ introduced: 0, baseOpen: 9, ceiling: 6 }).regressed, false);
  assert.equal(evaluatePrScope({ introduced: 1, baseOpen: 6, ceiling: 6 }).regressed, true);
  assert.equal(evaluatePrScope({ introduced: 1, baseOpen: 5, ceiling: 6 }).regressed, false);
  assert.equal(evaluatePrScope({ introduced: 3, baseOpen: 0, ceiling: null }).regressed, false);
});

test("missingCategories: only CodeQL categories of the base, at the head commit", () => {
  const base = [
    ...analyses("c".repeat(40)),
    { tool: { name: "Trivy" }, category: "trivy", commit_sha: "x" },
  ];
  assert.deepEqual(missingCategories(base, analyses(HEAD), HEAD), []);
  assert.deepEqual(missingCategories(base, analyses(OLD_HEAD), HEAD), CATEGORIES);
});

test("resolveScope: release by default; auto is pr only on a pull_request event", () => {
  assert.equal(resolveScope(undefined, {}), "release");
  assert.equal(resolveScope(undefined, { CODEQL_RATCHET_SCOPE: "bogus" }), "release");
  assert.equal(resolveScope("pr", {}), "pr");
  const auto = { CODEQL_RATCHET_SCOPE: "auto" };
  assert.equal(resolveScope(undefined, { ...auto, GITHUB_EVENT_NAME: "pull_request" }), "pr");
  assert.equal(resolveScope(undefined, { ...auto, GITHUB_EVENT_NAME: "push" }), "release");
  assert.equal(resolveScope(undefined, { ...auto, GITHUB_EVENT_NAME: "merge_group" }), "release");
  assert.equal(resolveScope(undefined, { ...auto, GITHUB_EVENT_NAME: "schedule" }), "release");
});

test("readPrContext: reads the event payload; flags win; incomplete context is null", () => {
  const payload = JSON.stringify({
    pull_request: { number: 42, head: { sha: HEAD }, base: { ref: "release/v3.8.55" } },
  });
  const env = { GITHUB_EVENT_PATH: "/event.json" };
  assert.deepEqual(
    readPrContext({}, env, () => payload),
    PR
  );
  const withDefaultBranch = JSON.stringify({
    ...JSON.parse(payload),
    repository: { default_branch: "release/v3.8.56" },
  });
  assert.deepEqual(
    readPrContext({}, env, () => withDefaultBranch),
    { ...PR, defaultBranch: "release/v3.8.56" }
  );
  assert.deepEqual(
    readPrContext({ pr: "7", head: OLD_HEAD, base: "refs/heads/main" }, {}, () => ""),
    {
      number: 7,
      headSha: OLD_HEAD,
      baseRef: "main",
    }
  );
  assert.equal(
    readPrContext({}, {}, () => ""),
    null
  );
  assert.equal(
    readPrContext({}, env, () => "not json"),
    null
  );
  assert.equal(
    readPrContext({ pr: "7", head: "short", base: "main" }, {}, () => ""),
    null
  );
});

test("a 5xx on a poll is retried once before the PR scope gives up", async () => {
  const transient = { error: "api-error:502", message: "HTTP 502" };
  const slept: number[] = [];
  const sleep = async (ms: number) => {
    slept.push(ms);
  };
  const once = fakeApi({ prAnalyses: [transient, analyses(HEAD)] });
  const r1 = await runPrScopeGate({ api: once.api, repo: REPO, pr: PR, ceiling: 6, sleep });
  assert.equal(r1.verdict, "pass", "one 5xx is cleared by the retry");
  assert.deepEqual(slept, [5_000]);

  const twice = fakeApi({ prAnalyses: [transient, transient, analyses(HEAD)] });
  const r2 = await runPrScopeGate({ api: twice.api, repo: REPO, pr: PR, ceiling: 6, sleep });
  assert.equal(r2.verdict, "fallback", "a second 5xx in a row falls back");
  assert.match(r2.reason ?? "", /api-error:502/);

  const forbidden = fakeApi({ prAnalyses: [{ error: "api-error:403", message: "HTTP 403" }] });
  slept.length = 0;
  const r3 = await runPrScopeGate({ api: forbidden.api, repo: REPO, pr: PR, ceiling: 6, sleep });
  assert.equal(r3.verdict, "fallback");
  assert.deepEqual(slept, [], "a 4xx is not retried");
});

test("PR alerts are read across pages: an alert on page 2 is judged", async () => {
  const page1 = Array.from({ length: 100 }, (_, i) => alert(1441 + (i % 6)));
  const base = fakeApi({ baseAlerts: RELEASE_AT_7.slice(0, 6) });
  const api: Api = (endpoint) => {
    const url = new URL(endpoint, "https://api.github.test");
    if (url.pathname.endsWith("/alerts") && url.searchParams.get("ref") === "refs/pull/42/head") {
      const page = url.searchParams.get("page");
      if (page === "1") return page1;
      if (page === "2") return [alert(1600)];
      return [];
    }
    return base.api(endpoint);
  };
  const r = await runPrScopeGate({ api, repo: REPO, pr: PR, ceiling: 6, sleep: noSleep });
  assert.equal(r.verdict, "fail");
  assert.deepEqual(
    r.introduced?.map((a) => a.number),
    [1600]
  );
});

test("resolveWaitMs: --wait wins over the env; junk and negatives are 0", () => {
  assert.equal(resolveWaitMs(undefined, {}), 0);
  assert.equal(resolveWaitMs(undefined, { CODEQL_RATCHET_WAIT_SECONDS: "900" }), 900_000);
  assert.equal(resolveWaitMs("30", { CODEQL_RATCHET_WAIT_SECONDS: "900" }), 30_000);
  assert.equal(resolveWaitMs("0", { CODEQL_RATCHET_WAIT_SECONDS: "900" }), 0);
  assert.equal(resolveWaitMs(undefined, { CODEQL_RATCHET_WAIT_SECONDS: "abc" }), 0);
  assert.equal(resolveWaitMs("-5", {}), 0);
});

test("ceilingWarning: only when the base is over the ceiling", () => {
  assert.equal(ceilingWarning(6, 6, "release/v3.8.55"), null);
  assert.equal(ceilingWarning(9, null, "release/v3.8.55"), null);
  assert.match(
    ceilingWarning(7, 6, "release/v3.8.55") ?? "",
    /^::warning title=CodeQL ceiling::release over the CodeQL ceiling: 7 > 6 on release\/v3\.8\.55/
  );
});

// ---------------------------------------------------------------------------
// main(): the real script against a fake `gh` on PATH (no network)
// ---------------------------------------------------------------------------

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const SCRIPT = path.join(ROOT, "scripts/check/check-codeql-ratchet.mjs");
const FAKE_GH = `#!/usr/bin/env node
const fs = require("fs");
const fx = JSON.parse(fs.readFileSync(process.env.FAKE_GH_FIXTURE, "utf8"));
const args = process.argv.slice(2);
if (args[0] === "--version") { console.log("gh version 0.0.0-fake"); process.exit(0); }
if (args[0] === "repo") { console.log(fx.repo); process.exit(0); }
const url = new URL(args[1], "https://api.github.test");
const kind = url.pathname.endsWith("/analyses") ? "analyses" : "alerts";
const key = kind + ":" + (url.searchParams.get("ref") || "DEFAULT");
if (fx.errors && fx.errors[key]) { console.error("HTTP " + fx.errors[key]); process.exit(1); }
const page = Number(url.searchParams.get("page") || "1");
console.log(JSON.stringify(page > 1 ? [] : (fx.answers[key] || [])));
`;

function runMain(fixture: Record<string, unknown>, args: string[] = []) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "codeql-ratchet-"));
  try {
    fs.writeFileSync(path.join(dir, "gh"), FAKE_GH, { mode: 0o755 });
    fs.writeFileSync(path.join(dir, "fixture.json"), JSON.stringify({ repo: REPO, ...fixture }));
    fs.writeFileSync(
      path.join(dir, "baseline.json"),
      JSON.stringify({ metrics: { codeqlAlerts: { value: 6, direction: "down" } } })
    );
    fs.writeFileSync(
      path.join(dir, "event.json"),
      JSON.stringify({
        pull_request: { number: 42, head: { sha: HEAD }, base: { ref: "release/v3.8.55" } },
      })
    );
    const result = spawnSync(
      process.execPath,
      [SCRIPT, "--baseline", path.join(dir, "baseline.json"), ...args],
      {
        cwd: ROOT,
        encoding: "utf8",
        env: {
          PATH: `${dir}${path.delimiter}${process.env.PATH ?? ""}`,
          FAKE_GH_FIXTURE: path.join(dir, "fixture.json"),
          GITHUB_EVENT_NAME: "pull_request",
          GITHUB_EVENT_PATH: path.join(dir, "event.json"),
          CODEQL_RATCHET_SCOPE: "auto",
          CODEQL_RATCHET_WAIT_SECONDS: "0",
        },
      }
    );
    return { code: result.status, stdout: result.stdout, stderr: result.stderr };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

const BASE_KEY = "refs/heads/release/v3.8.55";
const PR_KEY = "refs/pull/42/head";

test("main(): an unanalyzed head falls back to the release scope, which exits 1 at 7 > 6", () => {
  const r = runMain({
    answers: {
      "alerts:DEFAULT": RELEASE_AT_7,
      [`alerts:${BASE_KEY}`]: RELEASE_AT_7,
      [`analyses:${BASE_KEY}`]: analyses("c".repeat(40)),
      [`analyses:${PR_KEY}`]: analyses(OLD_HEAD),
    },
  });
  assert.equal(r.code, 1, r.stderr);
  assert.match(r.stderr, /PR scope unavailable/);
  assert.match(r.stderr, /REGRESSÃO — 7 alertas CodeQL abertos > baseline 6/);
  assert.match(r.stdout, /^codeqlAlerts=7$/m);
});

test("main(): a clean PR passes on a release at 7 and prints the ceiling ::warning", () => {
  const r = runMain({
    answers: {
      [`alerts:${BASE_KEY}`]: RELEASE_AT_7,
      [`alerts:${PR_KEY}`]: [],
      [`analyses:${BASE_KEY}`]: analyses("c".repeat(40)),
      [`analyses:${PR_KEY}`]: analyses(HEAD),
    },
  });
  assert.equal(r.code, 0, r.stderr);
  assert.match(
    r.stdout,
    /^::warning title=CodeQL ceiling::release over the CodeQL ceiling: 7 > 6/m
  );
  assert.match(r.stderr, /OK \(PR scope\)/);
});

test("main(): --advisory reports a PR-scope regression as ADVISORY and exits 0", () => {
  const fixture = {
    answers: {
      [`alerts:${BASE_KEY}`]: RELEASE_AT_7,
      [`alerts:${PR_KEY}`]: [alert(1500)],
      [`analyses:${BASE_KEY}`]: analyses("c".repeat(40)),
      [`analyses:${PR_KEY}`]: analyses(HEAD),
    },
  };
  const blocking = runMain(fixture);
  assert.equal(blocking.code, 1);
  assert.match(blocking.stderr, /REGRESSÃO — PR #42 introduces 1 CodeQL alert/);
  const advisory = runMain(fixture, ["--advisory"]);
  assert.equal(advisory.code, 0, advisory.stderr);
  assert.match(advisory.stderr, /ADVISORY — regressão ignorada \(--advisory\) \(PR scope\)/);
  assert.doesNotMatch(advisory.stderr, /OK \(PR scope\)/);
});

test("Release-Green: the CodeQL item is DRIFT by default, HARD with --codeql-hard", async () => {
  // @ts-expect-error — .mjs helper has no type declarations; runtime shape is known.
  const { codeqlRatchetRecord } =
    await import("../../../scripts/quality/validate-release-green.mjs");
  const over = { code: 1, out: "codeqlAlerts=7\n[codeql-ratchet] REGRESSÃO — 7 > baseline 6" };
  const within = { code: 0, out: "codeqlAlerts=4" };
  const skipped = { code: 0, out: "codeqlAlerts=SKIP reason=no-repo" };
  assert.deepEqual(
    [codeqlRatchetRecord(over, false).kind, codeqlRatchetRecord(over, false).ok],
    ["drift", false]
  );
  assert.deepEqual(
    [codeqlRatchetRecord(over, true).kind, codeqlRatchetRecord(over, true).ok],
    ["hard", false]
  );
  assert.deepEqual(
    [codeqlRatchetRecord(within, true).kind, codeqlRatchetRecord(within, true).ok],
    ["hard", true]
  );
  const unmeasured = codeqlRatchetRecord(skipped, true);
  assert.equal(unmeasured.kind, "drift", "a skipped measurement never opens a base-red");
  assert.equal(unmeasured.ok, false);
  assert.match(unmeasured.detail, /not measured \(no-repo\)/);
});

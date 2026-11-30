// tests/unit/build/check-codeql-ratchet-pr-scope.test.ts
// PR scope of scripts/check/check-codeql-ratchet.mjs: on a pull request the gate judges the alerts
// the PR introduces (its own analysis vs the base), not the open count of the whole release.
// Every GitHub API answer here is a fake: no network.
import test from "node:test";
import assert from "node:assert/strict";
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

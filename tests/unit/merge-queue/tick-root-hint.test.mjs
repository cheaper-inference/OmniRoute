import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import {
  appendEvent,
  candidateRef,
  DASHBOARD_LABEL,
  dashboardTitle,
  HISTORY_LIMIT,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import * as dashboardModule from "../../../scripts/merge-queue/dashboard.mjs";
import { createGitHubClient } from "../../../scripts/merge-queue/github.mjs";
import { summarizeBisections } from "../../../scripts/merge-queue/history-archive.mjs";
import { STATE_HEARTBEAT_MINUTES } from "../../../scripts/merge-queue/tick.mjs";
import {
  greenBase,
  harness as preflightHarness,
  report as reportPreflight,
  store as seedPreflight,
  testing as testingPreflight,
} from "./helpers/preflight-fakes.mjs";
import { BASE, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const STATIC = "Candidate Pre-flight (static)";
const BOUNDARY_PATHS = {
  21696: "open-sse/services/openRouterRouting.ts",
  21700: "open-sse/services/tokenRefresh.ts",
  20739: "open-sse/services/browserPool.ts",
};
const fileOf = (n) =>
  n === 21610 ? "docs/diagrams/provider-numbers.svg" : (BOUNDARY_PATHS[n] ?? `src/lib/pr-${n}.ts`);
const boundary = (path, to = "src/shared/target.ts") => ({
  path,
  title: "Boundary ratchet: new edge",
  message: `${path} → ${to}`,
  level: "failure",
});
const nums = (prs) => prs.map((pr) => pr.n);
const events = (state, type) => state.history.filter((e) => e.type === type);
const digest = (value) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const useRealDashboard = (h) => Object.assign(h.modules.dashboard, dashboardModule);

async function queued(mode, { prs, culprits, elimination = true, dependsOn = false, hangs = [] }) {
  const h = createHarness({ mode: "live", infraRetries: 0 });
  h.config.batch = { ...h.config.batch, startSize: prs.length, maxSize: prs.length };
  h.config.parallel = { prefixes: 3, elimination };
  if (mode !== undefined) h.config.parallel.rootHint = mode;
  h.config.dependsOn = dependsOn;
  h.config.deterministicChecks = [STATIC];
  const { state, version } = await h.store.load(BASE);
  const baseSha = fakeSha("base-0");
  state.baseChecks = [
    {
      baseSha,
      ref: candidateRef(BASE, "b0", baseSha),
      status: "green",
      startedAt: "2026-11-13T10:30:00.000Z",
      signatures: [],
    },
  ];
  assert.ok((await h.store.save(BASE, state, version, "seed: base green")).ok);
  for (const n of culprits) {
    h.world.culprits.add(n);
    h.world.culpritChecks.set(n, STATIC);
  }
  prs.forEach((n, i) => {
    h.addPr(n, { minute: i + 1 });
    h.gh.files.set(n, [fileOf(n)]);
  });
  if (dependsOn) h.gh.pulls.get(prs[1]).body = `Depends-On: #${prs[0]}`;
  for (const n of hangs) h.world.hangs.add(n);
  if (hangs.length) {
    h.world.hangRuns = [
      {
        name: "Unit Tests (3/8)",
        conclusion: "timed_out",
        annotations: [{ ...boundary(fileOf(hangs[0])), level: "notice" }],
      },
    ];
  }
  return h;
}

/** Capture GitHub calls in invocation order, including reads and the full state saves. */
function record(h) {
  const calls = [];
  const states = [];
  for (const [name, method] of Object.entries(h.gh)) {
    if (typeof method !== "function") continue;
    h.gh[name] = (...args) => {
      if (name === "putFileContent") states.push(JSON.parse(args[1].content));
      // The suspect reader computes this remaining deadline from real wall time.
      const traced =
        name === "readJobLogTail"
          ? [args[0], { ...args[1], timeoutMs: "<remaining deadline>" }]
          : args;
      calls.push([name, structuredClone(traced)]);
      return method(...args);
    };
  }
  return { calls, states };
}

function report(h, candidate, annotations) {
  h.runCi(candidate.candidateSha, { kind: candidate.kind, headBranch: candidate.candidateRef });
  if (!annotations) return;
  const runs = h.gh.checkRuns.get(candidate.candidateSha);
  const check = runs.findLast((r) => r.name === STATIC && r.conclusion === "failure");
  if (check) h.gh.annotations.set(check.id, annotations);
}

async function scenario(mode, options, beforeTick = () => {}) {
  const h = await queued(mode, options);
  options.configure?.(h);
  const trace = record(h);
  await h.tick();
  let state = await h.state();
  assert.deepEqual(nums(state.inFlight.prs), options.prs);
  const ran = new Set();
  for (let i = 0; i < 40 && (state.inFlight || state.round); i++) {
    for (const c of [state.inFlight, ...(state.round?.probes ?? [])].filter(Boolean)) {
      if (ran.has(c.candidateRef)) continue;
      ran.add(c.candidateRef);
      report(h, c, options.annotations);
    }
    await beforeTick(h, state, i);
    await h.tick();
    state = await h.state();
    assert.deepEqual(validateState(state), []);
    for (const land of h.world.lands) {
      const composition = h.world.compositions.get(land.candidateSha);
      assert.ok(!composition.prs.some((n) => h.world.culprits.has(n)));
    }
  }
  assert.equal(state.inFlight, null);
  assert.ok(!state.round, "the bisection settled");
  const candidates = h.world.pushes.map(({ sha }) => h.world.compositions.get(sha).prs);
  return { h, state, candidates, ...trace };
}

const BASELINE = {
  prs: [1, 2, 3, 4],
  culprits: [2],
  annotations: [boundary(fileOf(2))],
};
const B127 = {
  prs: [21501, 21502, 21503, 21610, 20885, 21696, 21702, 21700, 21704, 21705],
  culprits: [21610, 21696, 21700],
  elimination: false,
  annotations: [
    {
      path: "docs/diagrams/provider-numbers.svg",
      title: "check:generated-artifacts: stale",
      message: "stale",
      level: "failure",
    },
    boundary(fileOf(21696), "src/lib/db/readCache.ts"),
    boundary(fileOf(21700), "src/lib/webhookDispatcher.ts"),
  ],
};

// Captured on fix/omni-queue-elimination-order at a3f1ea83214e with this scenario and the fake client.
// The digests cover every argument in invocation order and every state document in full.
const BEFORE_ROOT_HINT = {
  calls: [187, "3634eac791302e7a5da1c0157f4d291d3bda1136a255552a36e9a63cba93739f"],
  candidates: [[1, 2, 3, 4], [1], [1, 2], [1, 2, 3], [3, 4]],
  states: [6, "8c1d8d4999f35d971326b7668d154be20d4ce9c78593f51caf7727bbd9f3c96f"],
  finalState: "86df356e484b97e3dc4e94592b66bb462e71c3458cbd05a32722272dee1e8df3",
};

test("off and absent: the GitHub calls, candidates and saved state match the base engine", async () => {
  for (const mode of [false, undefined]) {
    const run = await scenario(mode, BASELINE);
    assert.deepEqual(
      {
        calls: [run.calls.length, digest(run.calls)],
        candidates: run.candidates,
        states: [run.states.length, digest(run.states)],
        finalState: digest(run.state),
      },
      BEFORE_ROOT_HINT
    );
    assert.ok(!run.h.logs.some((line) => /root hint/i.test(line)));
  }
});

const B198 = {
  prs: [21767, 21754, 21684, 19877, 20342, 20739, 21271, 21321, 21737, 21711],
  culprits: [20739],
  annotations: [
    boundary(fileOf(20739), "src/lib/db/proxies/guards.ts"),
    boundary(fileOf(20739), "src/lib/db/settings.ts"),
  ],
};

const culpritsOf = (state) => events(state, "culprit-found").flatMap((e) => e.prs);
const landed = (h, n) => h.gh.pulls.get(n).merged;

function assertProof(run) {
  for (const event of events(run.state, "culprit-found")) {
    if (event.detail.includes("by elimination:")) {
      assert.match(event.detail, /deterministic.*every other PR landed green on that chain/);
    } else {
      const sha = run.h.world.pushes.find(({ ref }) => ref.includes(`/${event.batchId}-`))?.sha;
      assert.deepEqual(run.h.world.compositions.get(sha)?.prs, event.prs);
      assert.ok(run.h.gh.checkRuns.get(sha)?.some((check) => check.conclusion === "failure"));
    }
  }
}

test("shadow: the candidates composed are the same as with off", async () => {
  const off = await scenario(false, BASELINE);
  const shadow = await scenario("shadow", BASELINE);
  const withoutStateContent = (calls) =>
    calls.map(([name, args]) =>
      name === "putFileContent"
        ? [name, [args[0], { branch: args[1].branch, message: args[1].message }]]
        : [name, args]
    );
  assert.deepEqual(shadow.candidates, off.candidates);
  assert.deepEqual(withoutStateContent(shadow.calls), withoutStateContent(off.calls));
  const shadowBisections = shadow.states
    .map((state) => state.round?.bisect ?? state.inFlight?.bisect)
    .filter(Boolean);
  assert.ok(shadow.states.some((state) => state.round?.bisect));
  for (const bisect of shadowBisections) {
    assert.deepEqual(bisect.rootHint, { named: [2], checks: [STATIC], applied: false });
  }
  assert.deepEqual(shadow.h.world.lands, off.h.world.lands);
  assert.deepEqual(shadow.h.gh.comments, off.h.gh.comments);
  assert.deepEqual(shadow.h.gh.pulls, off.h.gh.pulls);
  assert.deepEqual(
    shadow.states.map(({ rootHintStats, ...state }) => {
      const bisect = state.round?.bisect ?? state.inFlight?.bisect;
      const copy = structuredClone(state);
      if (bisect) delete (copy.round?.bisect ?? copy.inFlight.bisect).rootHint;
      return {
        ...copy,
        history: state.history.filter((e) => e.type !== "root-hint"),
      };
    }),
    off.states
  );
  const [{ batchId, prs, named, checks, paths, detail }] = events(shadow.state, "root-hint");
  assert.deepEqual(
    { batchId, prs, named, checks, paths, detail },
    {
      batchId: "b1",
      prs: BASELINE.prs,
      named: [2],
      checks: [STATIC],
      paths: [fileOf(2)],
      detail: `shadow, order unchanged: #2 named by ${STATIC}`,
    }
  );
  assert.equal(shadow.state.rootHintStats.culpritNamed, 1);
});

test("a named PR that is green alone lands", async () => {
  const run = await scenario(true, {
    ...BASELINE,
    annotations: [boundary(fileOf(2)), boundary(fileOf(3))],
  });
  assert.deepEqual(run.candidates, [[1, 2, 3, 4], [1, 4], [2], [3]]);
  assert.ok(landed(run.h, 3));
  assert.deepEqual(culpritsOf(run.state), [2]);
  assertProof(run);
});

test("a named PR is never dequeued without its own red or the elimination proof", async () => {
  const withoutProof = await scenario(true, { ...BASELINE, elimination: false });
  assert.deepEqual(withoutProof.candidates, [[1, 2, 3, 4], [1, 3, 4], [2]]);
  assertProof(withoutProof);
  const withProof = await scenario(true, {
    ...BASELINE,
    prs: [1, 3, 4, 2],
  });
  assert.deepEqual(withProof.candidates, [
    [1, 3, 4, 2],
    [1, 3, 4],
  ]);
  assert.deepEqual(culpritsOf(withProof.state), [2]);
  assert.match(events(withProof.state, "culprit-found")[0].detail, /by elimination:/);
  assertProof(withProof);
});

const WRONG_HINT = {
  prs: [1, 2, 3, 4, 5, 6],
  culprits: [2],
  annotations: [boundary(fileOf(5)), boundary(fileOf(6))],
};
test("a red rest is bisected, the named PRs keep their own runs", async () => {
  const run = await scenario(true, WRONG_HINT);
  assert.deepEqual(run.candidates.slice(0, 5), [
    [1, 2, 3, 4, 5, 6],
    [1, 2, 3, 4],
    [1],
    [1, 2],
    [1, 2, 3],
  ]);
  assert.deepEqual(run.candidates.slice(-2), [[5], [6]]);
  assert.deepEqual(culpritsOf(run.state), [2]);
  assertProof(run);
});

test("a culprit outside the named set is counted", async () => {
  const { state } = await scenario(true, WRONG_HINT);
  assert.equal(state.rootHintStats.culpritUnnamed, 1);
  assert.equal(state.rootHintStats.culpritNamed, 0);
});

test("a named PR that lands is counted, not blamed", async () => {
  const run = await scenario(true, WRONG_HINT);
  assert.equal(run.state.rootHintStats.namedLanded, 2);
  assert.deepEqual(culpritsOf(run.state), [2]);
  assert.ok(landed(run.h, 5) && landed(run.h, 6));
});

test("the hint does not apply when a PR is withdrawn at the re-read", async () => {
  const withdraw = (h, _state, i) => {
    if (i === 0) h.gh.pulls.get(2).labels = [];
  };
  const off = await scenario(false, BASELINE, withdraw);
  const on = await scenario(true, BASELINE, withdraw);
  assert.deepEqual(on.candidates, off.candidates);
  assert.deepEqual(events(on.state, "root-hint"), []);
  assert.deepEqual(culpritsOf(on.state), []);
});

test("the hint does not apply when there is a hang", async () => {
  const fixture = { ...BASELINE, culprits: [], hangs: [2] };
  const off = await scenario(false, fixture);
  const on = await scenario(true, fixture);
  assert.deepEqual(on.candidates, off.candidates);
  assert.deepEqual(culpritsOf(on.state), [2]);
  assert.deepEqual(events(on.state, "root-hint"), []);
  assert.ok(events(on.state, "hang-suspected").length);
  assert.ok(on.states.some((state) => state.inFlight?.bisect?.hang));
  const mixed = { ...BASELINE, hangs: [3] };
  const [mixedOff, mixedOn] = [await scenario(false, mixed), await scenario(true, mixed)];
  assert.deepEqual(mixedOn.candidates, mixedOff.candidates);
  assert.deepEqual(events(mixedOn.state, "root-hint"), []);
});

test("the hint does not apply when there is a dependsOn order", async () => {
  const fixture = { ...BASELINE, dependsOn: true, annotations: [boundary(fileOf(1))] };
  const off = await scenario(false, fixture);
  const on = await scenario(true, fixture);
  assert.deepEqual(on.candidates, off.candidates);
  assert.deepEqual(events(on.state, "root-hint"), []);
});

test("a forged annotation changes order only", async () => {
  const off = await scenario(false, WRONG_HINT);
  const on = await scenario(true, WRONG_HINT);
  assert.notDeepEqual(on.candidates, off.candidates);
  assert.deepEqual(culpritsOf(on.state), culpritsOf(off.state));
  for (const n of WRONG_HINT.prs) {
    assert.equal(landed(on.h, n), landed(off.h, n));
    assert.deepEqual(on.h.gh.pulls.get(n).labels, off.h.gh.pulls.get(n).labels);
  }
  assertProof(on);
});

test("a preflight red writes no root-hint", async () => {
  const h = preflightHarness(true);
  h.config.parallel = { prefixes: 3, rootHint: true };
  await greenBase(h);
  h.addPr(1);
  h.gh.files.set(1, [fileOf(1)]);
  const entry = testingPreflight(h, 1);
  await seedPreflight(h, { 1: entry });
  const { ids } = reportPreflight(h, entry, { Lint: "failure", [STATIC]: "failure" });
  h.gh.annotations.set(ids[STATIC], [boundary(fileOf(1))]);
  await h.tick();
  const state = await h.state();
  assert.equal(events(state, "preflight-red").length, 1);
  assert.deepEqual(events(state, "root-hint"), []);
  assert.equal(state.rootHintStats?.reds ?? 0, 0);
});

test("b127 replay: 17 candidates off and in shadow, 5 with the hint on", async () => {
  for (const mode of [false, "shadow", true]) {
    const run = await scenario(mode, B127);
    assert.equal(run.candidates.length, mode === true ? 5 : 17, String(mode));
    assert.deepEqual(culpritsOf(run.state), B127.culprits);
    assertProof(run);
    if (mode !== true) continue;
    const [hint] = events(run.state, "root-hint");
    assert.deepEqual(hint.named, B127.culprits);
    assert.ok(
      events(run.state, "bisect-split").some(
        ({ detail }) =>
          detail === "batch of 10 red: #21610, #21696, #21700 named; testing the other 7 first"
      )
    );
    assert.deepEqual(run.candidates.slice(1), [
      B127.prs.filter((n) => !B127.culprits.includes(n)),
      [21610],
      [21696],
      [21700],
    ]);
  }
});

test("b198 replay: 5 candidates off and in shadow, 3 with the hint on", async () => {
  for (const mode of [false, "shadow", true]) {
    const run = await scenario(mode, B198, (h, state) => {
      // The operator withdrew #20739 after the round narrowed the range.
      if (state.round) h.gh.pulls.get(20739).labels = [];
    });
    assert.equal(run.candidates.length, mode === true ? 3 : 5, String(mode));
    if (mode === true) {
      assert.deepEqual(culpritsOf(run.state), [20739]);
      assert.deepEqual(
        run.candidates[1],
        B198.prs.filter((n) => n !== 20739)
      );
      assert.deepEqual(run.candidates[2], [20739]);
      assertProof(run);
    } else {
      assert.deepEqual(culpritsOf(run.state), []);
      assert.ok(events(run.state, "pr-dequeued").some((e) => e.prs.includes(20739)));
    }
  }
});

test("root hint statistics restart when the setting changes", async () => {
  const { h } = await scenario("shadow", BASELINE);
  assert.equal((await h.state()).rootHintStats.reds, 1);
  h.config.parallel.rootHint = true;
  await h.tick();
  const switched = await h.state();
  assert.equal(switched.rootHintStats?.reds ?? 0, 0);
  h.config.parallel.rootHint = false;
  await h.tick();
  assert.equal((await h.state()).rootHintStats, undefined);
});

for (const mode of ["shadow", true]) {
  test(`rootHint ${mode}: dashboard rate limiting starts after the green candidate lands`, async () => {
    const { h, state } = await scenario(mode, { ...BASELINE, configure: useRealDashboard });
    assert.equal(state.rootHintStats.reds, 1);
    h.addPr(5);
    await h.tick();
    report(h, (await h.state()).inFlight);
    const previousLandings = h.world.lands.length;
    const landingsAtLookup = [];
    const client = createGitHubClient({
      token: "test-token",
      repository: h.deps.repository,
      sharedRateLimitPause: true,
      nowMs: () => Date.parse(h.clock.now()),
      async fetchImpl(url) {
        const { pathname } = new URL(url);
        if (pathname.endsWith("/issues")) {
          landingsAtLookup.push(h.world.lands.length - previousLandings);
          return Response.json(
            { message: "dashboard rate limited" },
            { status: 429, headers: { "Retry-After": "300" } }
          );
        }
        assert.ok(pathname.endsWith(`/git/ref/heads/${BASE}`), pathname);
        return Response.json({ object: { sha: h.gh.branches.get(BASE) } });
      },
    });
    const { listIssues } = h.gh;
    h.gh.listIssues = (options) =>
      options?.labels?.includes(DASHBOARD_LABEL) ? client.listIssues(options) : listIssues(options);
    h.gh.getBranchSha = client.getBranchSha;

    await h.tick();

    assert.equal(h.world.lands.length - previousLandings, 1);
    assert.ok(landed(h, 5));
    assert.deepEqual(landingsAtLookup, [1]);
    assert.ok(h.logs.some((line) => /dashboard update failed:.*429/.test(line)));
  });
}

test("shadow keeps the first counted red when the dashboard publication fails", async () => {
  const h = await queued("shadow", BASELINE);
  useRealDashboard(h);
  await h.tick();
  const dashboard = h.gh.issues.find(({ title }) => title === dashboardTitle(BASE));
  const previousBody = dashboard.body;
  report(h, (await h.state()).inFlight, BASELINE.annotations);
  const { updateIssue } = h.gh;
  h.gh.updateIssue = async () => {
    throw new Error("dashboard publication refused");
  };
  await h.tick();
  h.gh.updateIssue = updateIssue;
  const previous = (await h.state()).rootHintStats;
  assert.equal(previous.reds, 1);
  assert.equal(dashboard.body, previousBody);
  assert.ok(h.logs.some((line) => line.includes("dashboard publication refused")));

  await h.tick();

  assert.deepEqual((await h.state()).rootHintStats, previous);
  assert.match(dashboard.body, /^Root hint \(shadow\) since .*: 1 red/m);
});

test("a setup failure cannot supply paths for another run of the same check", async () => {
  const addSetupFailure = (h, state, i) => {
    if (i !== 0) return;
    const runs = h.gh.checkRuns.get(state.inFlight.candidateSha);
    const original = runs.find((run) => run.name === STATIC);
    const id = h.world.runSeq++;
    runs.push({
      ...original,
      id,
      name: `${STATIC} (1/2)`,
      htmlUrl: original.htmlUrl.replace(/\d+$/, String(id)),
    });
    h.gh.failedSteps.set(id, ["Set up job"]);
    h.gh.annotations.set(id, [boundary(fileOf(4))]);
  };
  const run = await scenario(true, BASELINE, addSetupFailure);
  const [hint] = events(run.state, "root-hint");
  assert.deepEqual(hint.named, [2]);
  assert.deepEqual(hint.paths, [fileOf(2)]);
  assert.deepEqual(run.candidates, [[1, 2, 3, 4], [1, 3, 4], [2]]);
});

test("a single named PR before the end gets its own run when CI depends on composition order", async () => {
  const run = await scenario(true, {
    prs: [1, 2, 3],
    culprits: [],
    annotations: [boundary(fileOf(2))],
    configure(h) {
      h.world.culpritChecks.set(2, STATIC);
      const runCi = h.runCi;
      h.runCi = (sha, options) => {
        const order = [];
        for (let link = h.world.compositions.get(sha); link;) {
          order.unshift(...link.prs);
          link = h.world.compositions.get(link.baseSha);
        }
        // #2 passed if it was applied after #3, even when the same PRs are all present.
        if (order.indexOf(2) !== -1 && order.indexOf(2) < order.indexOf(3)) {
          h.world.culprits.add(2);
        }
        runCi(sha, options);
        h.world.culprits.delete(2);
      };
    },
  });
  assert.deepEqual(run.candidates, [[1, 2, 3], [1, 3], [2]]);
  assert.ok(landed(run.h, 2));
  assert.deepEqual(culpritsOf(run.state), []);
});

test("shared slack only spends the elimination proof when the second named PR was last", async () => {
  for (const last of [true, false]) {
    const run = await scenario(true, {
      prs: last ? [1, 2, 3] : [2, 3, 1],
      culprits: [],
      elimination: true,
      annotations: [boundary(fileOf(2)), boundary(fileOf(3))],
      configure(h) {
        h.world.culpritChecks.set(3, STATIC);
        const runCi = h.runCi;
        h.runCi = (sha, options) => {
          const composition = h.world.compositions.get(sha);
          // #2 and #3 each consume the same one remaining slot. #2's green landing spends it.
          if (composition?.prs.includes(3) && (composition.prs.includes(2) || landed(h, 2))) {
            h.world.culprits.add(3);
          }
          runCi(sha, options);
          h.world.culprits.delete(3);
        };
      },
    });
    assert.deepEqual(run.candidates, last ? [[1, 2, 3], [1], [2]] : [[2, 3, 1], [1], [2], [3]]);
    assert.ok(landed(run.h, 2));
    assert.deepEqual(culpritsOf(run.state), [3]);
    assert.equal(events(run.state, "culprit-found")[0].detail.includes("by elimination:"), last);
    assertProof(run);
  }
});

const unmatchedAnnotations = (count) =>
  Array.from({ length: count }, (_, i) => boundary(`src/unmatched-${i}.ts`));

async function parkRootRed(mode, fixture) {
  const h = await queued(mode, fixture);
  fixture.configure?.(h);
  const { state, version } = await h.store.load(BASE);
  state.baseChecks = [];
  assert.ok((await h.store.save(BASE, state, version, "seed: no base verdict")).ok);
  await h.tick();
  report(h, (await h.state()).inFlight, fixture.annotations);
  await h.tick();
  return h;
}

test("an immediate root hint can use the 51st annotation", async () => {
  const { state } = await scenario(true, {
    ...BASELINE,
    annotations: [...unmatchedAnnotations(50), boundary(fileOf(2))],
  });
  assert.deepEqual(
    events(state, "root-hint").map(({ named }) => named),
    [[2]]
  );
});

test("an immediate root hint matches the full path when another PR owns its prefix", async () => {
  const prefix = "a".repeat(200);
  const path = `${prefix}b`;
  const { state } = await scenario(true, {
    ...BASELINE,
    annotations: [boundary(path)],
    configure(h) {
      h.gh.files.set(1, [prefix]);
      h.gh.files.set(2, [path]);
    },
  });
  const [hint] = events(state, "root-hint");
  assert.deepEqual(hint.named, [2]);
  assert.deepEqual(hint.paths, [path]);
});

test("a green base check resumes the same root attribution and order with 50 long paths", async () => {
  const path = "a".repeat(1024);
  const annotations = Array.from({ length: 50 }, (_, i) => boundary(`${i}`.padStart(1024, "a")));
  annotations[49] = boundary(path);
  const fixture = {
    ...BASELINE,
    annotations,
    configure(h) {
      h.gh.files.set(2, [path]);
    },
  };
  for (const mode of [true, "shadow", false]) {
    const h = await parkRootRed(mode, fixture);
    const parked = await h.state();
    assert.equal(parked.inFlight.kind, "base-check");
    assert.deepEqual(
      parked.inFlight.pendingRed.rootHintEvidence,
      mode === false
        ? undefined
        : {
            checks: [STATIC],
            annotations: annotations.map(({ path }) => ({ check: STATIC, path })),
          }
    );
    assert.equal(parked.rootHintStats?.reds ?? 0, 0);
    report(h, parked.inFlight);
    await h.tick();

    const resumed = await h.state();
    const immediate = (await scenario(mode, fixture)).states.find(
      (state) => events(state, "bisect-split").length
    );
    assert.deepEqual(
      events(resumed, "root-hint").map(({ named }) => named),
      mode ? [[2]] : []
    );
    const withoutSince = ({ since, ...stats } = {}) => stats;
    assert.deepEqual(withoutSince(resumed.rootHintStats), withoutSince(immediate.rootHintStats));
    for (const type of ["root-hint", "bisect-split"]) {
      assert.deepEqual(
        events(resumed, type).map(({ at, ...event }) => event),
        events(immediate, type).map(({ at, ...event }) => event)
      );
    }
    assert.deepEqual(
      resumed.inFlight?.bisect.segments ?? resumed.round.bisect.segments,
      immediate.inFlight?.bisect.segments ?? immediate.round.bisect.segments
    );
  }
});

for (const [reason, annotations] of [
  ["51 pairs", [boundary(fileOf(2)), ...unmatchedAnnotations(50)]],
  ["a 1025-character path", [boundary(fileOf(2)), boundary("x".repeat(1025))]],
]) {
  test(`parked evidence with ${reason} keeps only the overflow marker and still counts the red`, async () => {
    const h = await parkRootRed(true, { ...BASELINE, annotations });
    const parked = (await h.state()).inFlight;
    assert.equal(parked.kind, "base-check");
    assert.deepEqual(parked.pendingRed.rootHintEvidence, { overflow: true });
    report(h, parked);
    await h.tick();
    const resumed = await h.state();
    assert.equal(resumed.rootHintStats.reds, 1);
    assert.equal(resumed.rootHintStats.hinted, 0);
    assert.deepEqual(events(resumed, "root-hint"), []);
    assert.ok(resumed.round);
  });
}

test("off keeps parked evidence until the pending red is resolved without using it", async () => {
  const h = await parkRootRed("shadow", BASELINE);
  const parked = (await h.state()).inFlight;
  assert.ok(parked.pendingRed.rootHintEvidence);
  const trace = record(h);
  h.config.parallel.rootHint = false;
  await h.tick();
  assert.deepEqual(trace.states, []);
  assert.deepEqual(
    (await h.state()).inFlight.pendingRed.rootHintEvidence,
    parked.pendingRed.rootHintEvidence
  );

  report(h, parked);
  await h.tick();
  const resumed = await h.state();
  assert.ok(resumed.round);
  assert.equal(resumed.inFlight?.pendingRed, undefined);
  assert.equal(resumed.rootHintStats, undefined);
  assert.deepEqual(events(resumed, "root-hint"), []);
});

const THREE_NAMED = {
  prs: [1, 2, 3, 4, 5],
  culprits: [2],
  annotations: [2, 3, 4].map((n) => boundary(fileOf(n))),
};

test("withdrawing the first named PR after the split keeps both other named runs separate", async () => {
  const run = await scenario(true, THREE_NAMED, (h, _state, i) => {
    if (i === 1) h.gh.pulls.get(2).labels = [];
  });
  assert.deepEqual(run.candidates, [[1, 2, 3, 4, 5], [1, 5], [3], [4]]);
  assert.deepEqual(culpritsOf(run.state), []);
  const segments = events(run.state, "batch-started").filter(({ kind }) => kind === "segment");
  assert.ok(segments.every(({ mergedAfter }) => mergedAfter === undefined));
  assert.ok(segments.every(({ detail }) => !detail.includes("merged leftover")));
  assert.equal(summarizeBisections(run.state.history)[0].merges, 0);
});

test("a withdrawal records the merge of unnamed segments while keeping the named runs separate", async () => {
  const run = await scenario(
    true,
    {
      ...WRONG_HINT,
      elimination: false,
      configure(h) {
        h.config.parallel.prefixes = 2;
      },
    },
    (h, state) => {
      if (state.round) h.gh.pulls.get(2).labels = [];
    }
  );
  assert.deepEqual(run.candidates, [
    [1, 2, 3, 4, 5, 6],
    [1, 2, 3, 4],
    [1],
    [1, 2, 3],
    [3, 4],
    [5],
    [6],
  ]);
  const merged = events(run.state, "batch-started").filter(({ mergedAfter }) => mergedAfter);
  assert.equal(merged.length, 1);
  assert.deepEqual(merged[0].prs, [3, 4]);
  assert.deepEqual(merged[0].mergedAfter, [2]);
  assert.match(merged[0].detail, /merged leftover/);
  assert.equal(summarizeBisections(run.state.history)[0].merges, 1);
});

test("off ignores a stored hint when merging what is left after a withdrawal", async () => {
  const run = await scenario(true, THREE_NAMED, (h, state, i) => {
    if (i !== 1) return;
    assert.deepEqual(state.inFlight.bisect.rootHint.named, [2, 3, 4]);
    h.config.parallel.rootHint = false;
    h.gh.pulls.get(2).labels = [];
  });
  assert.deepEqual(run.candidates, [
    [1, 2, 3, 4, 5],
    [1, 5],
    [3, 4],
  ]);
  assert.equal(run.state.rootHintStats, undefined);
  const merged = events(run.state, "batch-started").find(({ mergedAfter }) => mergedAfter);
  assert.deepEqual(merged.mergedAfter, [2]);
  assert.match(merged.detail, /merged leftover/);
  assert.equal(summarizeBisections(run.state.history)[0].merges, 1);
});

test("stored hint counts culprits and landings after the event has aged out", async () => {
  const run = await scenario(true, WRONG_HINT, async (h, _state, i) => {
    if (i !== 2) return;
    const { state, version } = await h.store.load(BASE);
    assert.ok(state.round?.bisect.rootHint?.applied);
    assert.equal(events(state, "root-hint").length, 1);
    for (let j = 0; j < HISTORY_LIMIT; j++) {
      state.history = appendEvent(state, {
        type: "pr-dequeued",
        prs: [999],
        at: h.clock.now(),
      }).history;
    }
    assert.equal(events(state, "root-hint").length, 0);
    assert.ok((await h.store.save(BASE, state, version, "seed: event aged out")).ok);
  });
  assert.equal(run.state.rootHintStats.culpritUnnamed, 1);
  assert.equal(run.state.rootHintStats.namedLanded, 2);
});

test("after a heartbeat in off, resuming keeps existing segments and excludes earlier outcomes", async () => {
  const h = await queued(true, WRONG_HINT);
  useRealDashboard(h);
  await h.tick();
  report(h, (await h.state()).inFlight, WRONG_HINT.annotations);
  await h.tick();
  const started = await h.state();
  const segments = started.inFlight.bisect.segments.map(nums);
  assert.deepEqual(segments, [[1, 2, 3, 4], [5], [6]]);
  h.config.parallel.rootHint = false;
  await h.tick();
  const off = await h.state();
  assert.deepEqual(off.rootHintStats, started.rootHintStats);
  assert.deepEqual(off.inFlight.bisect.rootHint, started.inFlight.bisect.rootHint);
  assert.deepEqual(off.inFlight.bisect.segments.map(nums), segments);
  h.clock.advance(STATE_HEARTBEAT_MINUTES);
  await h.tick();
  const savedOff = await h.state();
  assert.equal(savedOff.rootHintStats, undefined);
  assert.deepEqual(savedOff.inFlight.bisect, off.inFlight.bisect);
  h.config.parallel.rootHint = true;
  await h.tick();
  const resumed = await h.state();
  assert.deepEqual(resumed.inFlight.bisect.segments.map(nums), segments);
  for (let i = 0; i < 20; i++) {
    const state = await h.state();
    if (!state.inFlight && !state.round) break;
    for (const c of state.inFlight ? [state.inFlight] : state.round.probes) report(h, c);
    await h.tick();
  }
  const final = await h.state();
  assert.equal(final.inFlight, null);
  assert.ok(!final.round);
  assert.deepEqual(culpritsOf(final), [2]);
  assert.ok(landed(h, 5) && landed(h, 6));
  for (const key of ["reds", "hinted", "culpritNamed", "culpritUnnamed", "namedLanded"]) {
    assert.equal(final.rootHintStats?.[key] ?? 0, 0, key);
  }
});

test("the real dashboard adds only its changed body write on shadow transitions", async () => {
  const h = createHarness({ mode: "live", infraRetries: 0 });
  useRealDashboard(h);
  h.config.parallel = { prefixes: 3, rootHint: false };
  await h.tick(); // Creates the dashboard issue.
  const dashboard = h.gh.issues.find(({ title }) => title === dashboardTitle(BASE));
  assert.ok(dashboard);
  const trace = record(h);
  const callsFor = async (rootHint) => {
    trace.calls.length = 0;
    h.config.parallel.rootHint = rootHint;
    await h.tick();
    return [...trace.calls];
  };
  const steadyOff = await callsFor(false);
  const bodyOff = dashboard.body;
  const entering = await callsFor("shadow");
  const bodyShadow = dashboard.body;
  const metrics =
    /^Root hint \(shadow\): 0 red · 0 hinted · 0 culprits named · 0 not named · 0 named landed\n\n/m;
  assert.match(bodyShadow, metrics);
  const dashboardWrites = (calls) => calls.filter(([name]) => name === "updateIssue");
  const withoutMetrics = (body) => body.replace(metrics, "");
  assert.equal(withoutMetrics(bodyShadow), bodyOff);
  assert.deepEqual(dashboardWrites(entering), [
    ["updateIssue", [dashboard.number, { body: bodyShadow }]],
  ]);
  const otherCalls = (calls) => calls.filter(([name]) => name !== "updateIssue");
  assert.deepEqual(dashboardWrites(steadyOff), []);
  assert.deepEqual(otherCalls(entering), otherCalls(steadyOff));
  const steadyShadow = await callsFor("shadow");
  assert.deepEqual(dashboardWrites(steadyShadow), []);
  assert.deepEqual(otherCalls(steadyShadow), otherCalls(steadyOff));
  const leaving = await callsFor(false);
  assert.deepEqual(dashboardWrites(leaving), [
    ["updateIssue", [dashboard.number, { body: bodyOff }]],
  ]);
  assert.deepEqual(otherCalls(leaving), otherCalls(steadyOff));
});

for (const off of [false, undefined]) {
  test(`rootHint ${off}: idle off only updates the dashboard and the heartbeat ends the period`, async () => {
    const { h, state } = await scenario("shadow", { ...BASELINE, configure: useRealDashboard });
    const previous = state.rootHintStats;
    const dashboard = h.gh.issues.find(({ title }) => title === dashboardTitle(BASE));
    assert.equal(previous.reds, 1);
    assert.match(dashboard.body, /^Root hint \(shadow\) since .*: 1 red/m);
    const trace = record(h);

    if (off === undefined) delete h.config.parallel.rootHint;
    else h.config.parallel.rootHint = off;
    await h.tick();
    const writes = trace.calls.filter(([name]) => ["updateIssue", "putFileContent"].includes(name));
    assert.deepEqual(
      writes.map(([name]) => name),
      ["updateIssue"]
    );
    assert.equal(writes[0][1][0], dashboard.number);
    assert.doesNotMatch(dashboard.body, /^Root hint/m);
    assert.deepEqual((await h.state()).rootHintStats, previous);

    trace.calls.length = 0;
    h.config.parallel.rootHint = "shadow";
    await h.tick();
    assert.equal(trace.calls.filter(([name]) => name === "listIssues").length, 1);
    assert.match(dashboard.body, /^Root hint \(shadow\) since .*: 1 red/m);
    assert.deepEqual((await h.state()).rootHintStats, previous);

    if (off === undefined) delete h.config.parallel.rootHint;
    else h.config.parallel.rootHint = off;
    h.clock.advance(STATE_HEARTBEAT_MINUTES);
    trace.states.length = 0;
    await h.tick();
    assert.equal(trace.states.length, 1);
    assert.equal(trace.states[0].rootHintStats, undefined);
    assert.equal(trace.states[0].inFlight, null);
    assert.equal(trace.states[0].round, undefined);

    h.config.parallel.rootHint = "shadow";
    await h.tick();
    assert.match(dashboard.body, /^Root hint \(shadow\): 0 red/m);
    assert.equal((await h.state()).rootHintStats, undefined);

    for (const n of [5, 6]) {
      h.addPr(n, { minute: n });
      h.gh.files.set(n, [fileOf(n)]);
    }
    h.world.culprits.add(6);
    h.world.culpritChecks.set(6, STATIC);
    await h.tick();
    report(h, (await h.state()).inFlight, [boundary(fileOf(6))]);
    await h.tick();
    const current = (await h.state()).rootHintStats;
    assert.ok(Date.parse(current.since) > Date.parse(previous.since));
    assert.equal(current.reds, 1);
    assert.equal(current.hinted, 1);
    assert.equal(current.culpritNamed, 0);
  });
}

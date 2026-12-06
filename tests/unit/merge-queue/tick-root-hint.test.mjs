import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { candidateRef, validateState } from "../../../scripts/merge-queue/contracts.mjs";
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
    beforeTick(h, state, i);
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

// Captured on cf1b11b2783d with this scenario and the fake GitHub client.
// The digests cover every argument in invocation order and every state document in full.
const BEFORE_ROOT_HINT = {
  calls: [187, "50ecf0a5f63f3138a1b50f33429463c284db582f31110cafc4f42f28bf624877"],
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
  assert.deepEqual(
    shadow.states.map(({ rootHintStats, ...state }) => ({
      ...state,
      history: state.history.filter((e) => e.type !== "root-hint"),
    })),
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
  const withProof = await scenario(true, B198);
  assert.deepEqual(withProof.candidates, [B198.prs, B198.prs.filter((n) => n !== 20739)]);
  assert.deepEqual(culpritsOf(withProof.state), [20739]);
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

test("b198 replay: 5 candidates off and in shadow, 2 with the hint on", async () => {
  for (const mode of [false, "shadow", true]) {
    const run = await scenario(mode, B198, (h, state) => {
      // The operator withdrew #20739 after the round narrowed the range.
      if (state.round) h.gh.pulls.get(20739).labels = [];
    });
    assert.equal(run.candidates.length, mode === true ? 2 : 5, String(mode));
    if (mode === true) {
      assert.deepEqual(culpritsOf(run.state), [20739]);
      assert.deepEqual(
        run.candidates[1],
        B198.prs.filter((n) => n !== 20739)
      );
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
  assert.deepEqual(run.candidates, [
    [1, 2, 3, 4],
    [1, 3, 4],
  ]);
});

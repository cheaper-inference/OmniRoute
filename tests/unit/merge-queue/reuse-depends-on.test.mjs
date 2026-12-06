// Validation reuse (M9) and declared dependencies (X.1): the pure rules of reuse.mjs and
// depends-on.mjs, the config keys that turn them on, and the state fields they store.
import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig, validateConfig } from "../../../scripts/merge-queue/config.mjs";
import { CANDIDATE_PREFIX, validateState } from "../../../scripts/merge-queue/contracts.mjs";
import {
  orderChains,
  parseDependsOn,
  recheckChains,
  recordChains,
} from "../../../scripts/merge-queue/depends-on.mjs";
import {
  VALIDATED_LIMIT,
  findReusable,
  jobsOf,
  proveReuse,
  validatedEntry,
  validatedRefs,
  withValidated,
} from "../../../scripts/merge-queue/reuse.mjs";

const sha = (c) => c.repeat(40);
const NOW = "2026-11-29T12:00:00.000Z";
const config = { ...loadConfig(), reuse: { enabled: true, maxAgeMinutes: 120 } };
const run = (id, name, conclusion = "success") => ({
  id,
  name,
  status: "completed",
  conclusion,
  startedAt: "2026-11-29T10:00:00.000Z",
  completedAt: "2026-11-29T10:40:00.000Z",
  appSlug: "github-actions",
  checkSuiteId: 1,
});
const RUNS = config.requiredChecks.map((name, i) => run(i + 1, name));
const inFlight = {
  batchId: "b7",
  kind: "batch",
  candidateRef: `${CANDIDATE_PREFIX}release-v9.9.9/b7-${sha("c").slice(0, 12)}`,
  candidateSha: sha("c"),
  baseSha: sha("b"),
  treeSha: sha("e"),
  prs: [
    { n: 1, head: sha("1"), title: "one", author: "dev1", labeledAt: NOW },
    { n: 2, head: sha("2"), title: "two", author: "dev2", labeledAt: NOW },
  ],
  startedAt: "2026-11-29T10:00:00.000Z",
};
const entry = validatedEntry(inFlight, RUNS, { config, now: "2026-11-29T11:00:00.000Z" });
const composed = { baseSha: sha("b"), treeSha: sha("e"), prs: inFlight.prs };

test("M9 jobsOf: newest run per name with its conclusion, ordered by name", () => {
  const rerun = { ...run(9, "Lint"), startedAt: "2026-11-29T10:41:00.000Z" };
  const jobs = jobsOf([run(3, "Lint", "failure"), run(2, "Build"), rerun]);
  assert.deepEqual(jobs, [
    { name: "Build", conclusion: "success" },
    { name: "Lint", conclusion: "success" },
  ]);
});

test("M9 findReusable: same base, same heads in order, same tree, young enough, same required checks", () => {
  const list = [entry];
  assert.equal(findReusable(list, composed, { config, now: NOW }).entry, entry);
  const none = (patch, cfg = config, now = NOW) =>
    findReusable(list, { ...composed, ...patch }, { config: cfg, now });
  assert.deepEqual(none({ baseSha: sha("d") }), { entry: null, reason: null }, "another base");
  assert.equal(none({ prs: [...inFlight.prs].reverse() }).entry, null, "another order");
  assert.equal(
    none({ prs: [{ ...inFlight.prs[0], head: sha("9") }, inFlight.prs[1]] }).entry,
    null
  );
  assert.match(none({ treeSha: sha("f") }).reason, /tree differs/);
  assert.match(none({ treeSha: null }).reason, /tree differs/);
  assert.match(none({}, config, "2026-11-29T13:01:00.000Z").reason, /older than 120 min/);
  const fewer = { ...config, requiredChecks: config.requiredChecks.slice(1) };
  assert.match(none({}, fewer).reason, /required checks changed/);
  assert.equal(findReusable(undefined, composed, { config, now: NOW }).entry, null);
});

test("M9 proveReuse: the ref, the commit's tree, push runs re-read green with the recorded jobs", () => {
  const green = { verdict: "green" };
  const ok = { refSha: entry.candidateSha, commitTree: entry.treeSha, runs: RUNS, verdict: green };
  assert.deepEqual(proveReuse(entry, ok), { ok: true, reason: null });
  const fails = (patch) => proveReuse(entry, { ...ok, ...patch });
  assert.match(fails({ refSha: null }).reason, /no longer names the candidate/);
  assert.match(fails({ refSha: sha("9") }).reason, /no longer names the candidate/);
  assert.match(fails({ commitTree: sha("9") }).reason, /does not carry the stored tree/);
  assert.match(fails({ runs: [] }).reason, /no push run/);
  assert.match(fails({ verdict: { verdict: "pending" } }).reason, /pending, not green/);
  const extra = [...RUNS, run(50, "E2E shard 1")];
  assert.match(fails({ runs: extra }).reason, /job list changed/);
});

test("M9 withValidated: newest first, one entry per candidate, old ones out, bounded", () => {
  const at = (i) => new Date(Date.parse(NOW) - i * 60_000).toISOString();
  let list = [];
  for (let i = 0; i < VALIDATED_LIMIT + 3; i++) {
    const e = { ...entry, candidateSha: sha(String(i % 10)), greenAt: at(10 - i) };
    list = withValidated(list, e, { now: NOW, maxAgeMinutes: 120 });
  }
  assert.equal(list.length, VALIDATED_LIMIT);
  assert.equal(new Set(list.map((e) => e.candidateSha)).size, list.length);
  const old = { ...entry, candidateSha: sha("a"), greenAt: "2026-11-29T08:00:00.000Z" };
  const kept = withValidated([old], entry, { now: NOW, maxAgeMinutes: 120 });
  assert.deepEqual(kept, [entry]);
  assert.deepEqual(validatedRefs({ validated: kept }), [entry.candidateRef]);
  assert.deepEqual(validatedRefs({}), []);
});

test("M9/X.1 state: validated and inFlight.dependsOn are validated when present", () => {
  const state = {
    version: 1,
    base: "release/v9.9.9",
    paused: null,
    inFlight: null,
    baseChecks: [],
    shadow: { processed: {} },
    counters: {
      batchSeq: 0,
      ciRuns: 0,
      landedPrs: 0,
      landedBatches: 0,
      redBatches: 0,
      bisections: 0,
      culprits: 0,
    },
    history: [],
    updatedAt: NOW,
  };
  assert.deepEqual(validateState({ ...state, validated: [entry] }), []);
  assert.deepEqual(validateState({ ...state, validated: [{ ...entry, treeSha: "x" }] }), [
    "validated",
  ]);
  const f = { ...inFlight, stage: "testing", attempts: 0, bisect: null };
  assert.deepEqual(validateState({ ...state, inFlight: f }), []);
  const chained = {
    ...f,
    dependsOn: {
      1: [
        { n: 2, head: sha("2") },
        { n: 3, head: null },
      ],
    },
  };
  assert.deepEqual(validateState({ ...state, inFlight: chained }), []);
  const bad = { ...f, dependsOn: { 1: [{ n: 0, head: null }] } };
  assert.deepEqual(validateState({ ...state, inFlight: bad }), ["inFlight.dependsOn"]);
  assert.deepEqual(validateState({ ...state, inFlight: { ...f, reusedFrom: "b 1" } }), [
    "inFlight.reusedFrom",
  ]);
});

test("M9/X.1 config: reuse and dependsOn are optional, validated, and shipped off", () => {
  const shipped = loadConfig();
  assert.equal(shipped.reuse.enabled, false, "shipped: no validation reused");
  assert.equal(shipped.dependsOn, false, "shipped: no dependency rule");
  const raw = { ...shipped };
  delete raw.reuse;
  delete raw.dependsOn;
  assert.equal(validateConfig(raw).ok, true, "both may be left out");
  const on = {
    ...raw,
    preflight: { ...raw.preflight, enabled: false },
    reuse: { enabled: true, maxAgeMinutes: 90 },
    dependsOn: true,
  };
  assert.equal(validateConfig(on).ok, true);
  const errors = (patch) => validateConfig({ ...raw, ...patch }).errors;
  assert.deepEqual(errors({ reuse: true }), ["reuse: expected object"]);
  assert.deepEqual(errors({ reuse: { enabled: true, maxAgeMinutes: 0 } }), [
    "reuse.maxAgeMinutes: expected integer in [1, 1440]",
  ]);
  assert.deepEqual(errors({ reuse: { enabled: "yes", maxAgeMinutes: 5 } }), [
    "reuse.enabled: expected boolean",
  ]);
  assert.deepEqual(errors({ reuse: { enabled: true, maxAgeMinutes: 5, jobs: [] } }), [
    "reuse.jobs: unknown key",
  ]);
  assert.deepEqual(errors({ dependsOn: "yes" }), ["dependsOn: expected boolean"]);
});

test("X.1 parseDependsOn: one #N per Depends-On line, unique and ascending, nothing else", () => {
  const body = [
    "Stacked on the parser change.",
    "Depends-On: #20",
    "  depends-on:   #7  ",
    "DEPENDS-ON: #20",
    "Depends-On: #8 and #9",
    "Depends-On: 11",
    "Depends-On: #12345678",
    "See Depends-On: #13 in the text",
  ].join("\n");
  assert.deepEqual(parseDependsOn(body), [7, 20]);
  assert.deepEqual(parseDependsOn(""), []);
  assert.deepEqual(parseDependsOn(null), []);
  assert.deepEqual(parseDependsOn("Depends-On: #3\r\nDepends-On: #4\r\n"), [3, 4]);
});

const pr = (n) => ({ n, head: sha(String(n % 10)) });

test("X.1 orderChains: dependencies first, a dependent without them held, transitively", () => {
  const deps = { 1: [2], 4: [9], 5: [4], 6: [7], 7: [6], 8: [3] };
  const rules = {
    dependsOn: (n) => deps[n] ?? [],
    isMerged: (n) => n === 3,
  };
  const { ordered, held } = orderChains([1, 2, 4, 5, 6, 7, 8].map(pr), rules);
  assert.deepEqual(
    ordered.map((p) => p.n),
    [2, 8, 1],
    "#2 before #1; #8 depends on merged #3"
  );
  assert.deepEqual(
    held.map((h) => [h.pr.n, h.waitsOn]),
    [
      [4, [9]],
      [5, [4]],
      [6, [7]],
      [7, [6]],
    ]
  );
  const self = orderChains([pr(1)], { dependsOn: () => [1], isMerged: () => false });
  assert.deepEqual(self.ordered, [], "a PR depending on itself is held");
  const none = orderChains([pr(1), pr(2)], { dependsOn: () => [], isMerged: () => false });
  assert.deepEqual(
    none.ordered.map((p) => p.n),
    [1, 2],
    "no declaration: order unchanged"
  );
});

test("X.1 recordChains: the head of each dependency in the batch, null when merged", () => {
  const deps = { 1: [2, 3] };
  const chains = recordChains([pr(2), pr(1)], (n) => deps[n] ?? []);
  assert.deepEqual(chains, {
    1: [
      { n: 2, head: sha("2") },
      { n: 3, head: null },
    ],
  });
  assert.equal(
    recordChains([pr(2)], () => []),
    null
  );
});

test("X.1 recheckChains: a moved head, a dependency gone or a changed list takes the chain out", () => {
  const deps = { 1: [2], 5: [1] };
  const stored = { 1: [{ n: 2, head: sha("2") }], 2: [], 5: [{ n: 1, head: sha("1") }] };
  const rules = (patch = {}) => ({
    stored,
    dependsOn: (n) => deps[n] ?? [],
    isMerged: () => false,
    ...patch,
  });
  const whole = recheckChains([pr(2), pr(1), pr(5)], rules());
  assert.deepEqual(
    whole.kept.map((p) => p.n),
    [2, 1, 5]
  );
  assert.deepEqual(whole.left, []);

  const moved = recheckChains([{ n: 2, head: sha("9") }, pr(1), pr(5)], rules());
  assert.deepEqual(
    moved.kept.map((p) => p.n),
    [2]
  );
  assert.deepEqual(
    moved.left.map((l) => [l.pr.n, l.code, l.why]),
    [
      [1, "dependency-left", "dependency #2 head moved"],
      [5, "dependency-left", "dependency #1 left the batch"],
    ]
  );

  const gone = recheckChains([pr(1), pr(5)], rules());
  assert.deepEqual(gone.kept, []);
  assert.equal(gone.left[0].why, "dependency #2 left the batch");

  const landed = recheckChains(
    [pr(1)],
    rules({ stored: { 1: stored[1] }, isMerged: (n) => n === 2 })
  );
  assert.deepEqual(
    landed.kept.map((p) => p.n),
    [1],
    "merged meanwhile: the chain holds"
  );

  const edited = recheckChains(
    [pr(2), pr(1)],
    rules({ dependsOn: (n) => (n === 1 ? [2, 3] : []) })
  );
  assert.deepEqual(
    edited.left.map((l) => [l.pr.n, l.code]),
    [[1, "depends-on-changed"]]
  );

  const added = recheckChains([pr(2), pr(1)], rules({ stored: { 1: [], 2: [] } }));
  assert.deepEqual(
    added.left.map((l) => l.code),
    ["depends-on-changed"],
    "a line added after"
  );

  const unrecorded = recheckChains([pr(1)], rules({ stored: {} }));
  assert.equal(unrecorded.left[0].why, "dependency #2 is not in the batch before it");
  const ordered = recheckChains([pr(2), pr(1)], rules({ stored: null }));
  assert.deepEqual(
    ordered.kept.map((p) => p.n),
    [2, 1],
    "no record: only the order counts"
  );
  const reversed = recheckChains([pr(1), pr(2)], rules({ stored: null }));
  assert.deepEqual(
    reversed.left.map((l) => [l.pr.n, l.why]),
    [[1, "dependency #2 is not in the batch before it"]],
    "no record: a dependency after its dependent breaks the chain"
  );
});

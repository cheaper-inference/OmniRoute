// omni-queue red classification (scripts/merge-queue/classify.mjs): plan §3.5 — infra vs
// base-red vs PR-red, with base-red decided only from a base check on the SAME base SHA.
import assert from "node:assert/strict";
import test from "node:test";
import {
  classifyRed,
  extractSignatures,
  hangSignatures,
  isHangShaped,
  isInfraFailure,
  normalizeCheckName,
  normalizeKeyPart,
} from "../../../scripts/merge-queue/classify.mjs";
import { RED_KINDS } from "../../../scripts/merge-queue/contracts.mjs";

const BASE_SHA = "a".repeat(40);
const OTHER_BASE_SHA = "b".repeat(40);

let nextId = 1;
function run(name, conclusion = "failure", output = {}) {
  return {
    id: nextId++,
    name,
    status: "completed",
    conclusion,
    startedAt: null,
    completedAt: null,
    htmlUrl: null,
    appSlug: "github-actions",
    output: { title: null, summary: null, text: null, ...output },
  };
}

const ann = (message, extra = {}) => ({
  path: ".github",
  title: null,
  message,
  level: "failure",
  ...extra,
});
const testFailure = (path, title) => ({
  path,
  title,
  message: "AssertionError: expected",
  level: "failure",
});

const sig = (check, key = "", infra = false) => ({ check, key, infra });
const baseCheck = (status, signatures = [], baseSha = BASE_SHA) => ({
  baseSha,
  ref: `omni-queue/release-v3.8.54/basecheck-${baseSha.slice(0, 12)}`,
  status,
  startedAt: "2026-11-13T10:00:00.000Z",
  signatures,
});

test("infra evidence: runner loss, shutdown, CreateArtifact 404, disk full", () => {
  const messages = [
    "The hosted runner: GitHub Actions 12 lost communication with the server.",
    "The runner has received a shutdown signal. This can happen when the runner service is stopped.",
    "Failed to CreateArtifact: Unable to make request: 404",
    "Error: ENOSPC: No space left on device, write",
  ];
  for (const message of messages) {
    assert.equal(isInfraFailure(run("Unit Tests (1/8)"), [ann(message)]), true, message);
  }
  assert.equal(isInfraFailure(run("E2E", "startup_failure"), []), true);
  assert.equal(isInfraFailure(run("E2E", "timed_out"), []), true);
  // evidence found in the run output instead of an annotation
  const outputOnly = run("E2E", "failure", {
    summary: "The runner has received a shutdown signal",
  });
  assert.equal(isInfraFailure(outputOnly, []), true);
});

test("cancelled without a test failure is infra; cancelled with one is not", () => {
  assert.equal(isInfraFailure(run("Unit Tests", "cancelled"), []), true);
  assert.equal(
    isInfraFailure(run("Unit Tests", "cancelled"), [ann("The operation was canceled.")]),
    true
  );
  assert.equal(
    isInfraFailure(run("Unit Tests", "cancelled"), [
      testFailure("tests/unit/a.test.ts", "a fails"),
    ]),
    false
  );
});

test("a plain test failure is not infra, even next to an infra message", () => {
  assert.equal(isInfraFailure(run("Lint"), [ann("Process completed with exit code 1.")]), false);
  assert.equal(isInfraFailure(run("Lint"), []), false);
  const mixed = [
    ann("lost communication with the server"),
    testFailure("tests/unit/b.test.ts", "b"),
  ];
  assert.equal(isInfraFailure(run("Unit Tests"), mixed), false);
  // warnings are not failures
  const warn = { path: "x.ts", title: "t", message: "m", level: "warning" };
  assert.equal(isInfraFailure(run("E2E", "cancelled"), [warn]), true);
});

// The annotation GitHub writes on a job that hit its `timeout-minutes` (conclusion "cancelled").
const MAX_TIME = "The job has exceeded the maximum execution time of 25m0s";

test("classifyRed: hang evidence on the base never excuses an ordinary failure of the candidate", () => {
  const baseHang = { check: "Unit Tests", key: "", infra: false, hang: true };
  const candidateHang = { check: "Unit Tests", key: "", infra: false, hang: true };
  const onlyHang = baseCheck("red", [sig("Gate / Quality", "lint"), baseHang]);
  // an ordinary keyless failure of the same check: not explained by the base hanging
  const keyless = classifyRed({
    signatures: [sig("Unit Tests")],
    baseSha: BASE_SHA,
    baseCheck: onlyHang,
  });
  assert.equal(keyless.kind, "pr-red");
  assert.deepEqual(keyless.unmatched, [sig("Unit Tests")]);
  const keyed = classifyRed({
    signatures: [sig("Unit Tests", "tests/unit/a.test.ts")],
    baseSha: BASE_SHA,
    baseCheck: onlyHang,
  });
  assert.equal(keyed.kind, "pr-red");
  // a hang of the candidate on that job is explained by it
  const hang = classifyRed({ signatures: [candidateHang], baseSha: BASE_SHA, baseCheck: onlyHang });
  assert.equal(hang.kind, "base-red");
  assert.deepEqual(hang.matched, [candidateHang]);
  // ordinary evidence on the base still counts as before, for both kinds of candidate failure
  const ordinary = baseCheck("red", [sig("Unit Tests"), baseHang]);
  for (const s of [sig("Unit Tests"), candidateHang]) {
    assert.equal(
      classifyRed({ signatures: [s], baseSha: BASE_SHA, baseCheck: ordinary }).kind,
      "base-red"
    );
  }
  assert.equal(
    classifyRed({
      signatures: [candidateHang],
      baseSha: BASE_SHA,
      baseCheck: baseCheck("red", [sig("Unit Tests")]),
    }).kind,
    "base-red",
    "a candidate hang still matches a keyless base failure by name"
  );
});

test("isHangShaped: job timeout yes; runner lost, startup failure and plain cancel no", () => {
  assert.equal(isHangShaped(run("Unit Tests (3/8)", "timed_out"), []), true);
  assert.equal(isHangShaped(run("Unit Tests (3/8)", "cancelled"), [ann(MAX_TIME)]), true);
  assert.equal(
    isHangShaped(run("E2E", "cancelled"), [ann(`${MAX_TIME.replace("25m0s", "1h30m0s")}`)]),
    true,
    "any duration"
  );
  // a plain cancel: a superseded run or a manual cancel
  assert.equal(isHangShaped(run("Unit Tests", "cancelled"), []), false);
  assert.equal(
    isHangShaped(run("Unit Tests", "cancelled"), [ann("The operation was canceled.")]),
    false
  );
  // the machine, not the code
  assert.equal(isHangShaped(run("E2E", "startup_failure"), []), false);
  const lost = ann("The runner has received a shutdown signal.");
  assert.equal(isHangShaped(run("Unit Tests", "cancelled"), [lost]), false);
  assert.equal(isHangShaped(run("Unit Tests", "timed_out"), [lost]), false);
  assert.equal(isHangShaped(run("Unit Tests", "cancelled"), [ann(MAX_TIME), lost]), false);
  const lostInOutput = run("Unit Tests", "timed_out", {
    summary: "The hosted runner encountered an error",
  });
  assert.equal(isHangShaped(lostInOutput, []), false);
  // not a timeout at all
  assert.equal(isHangShaped(run("Unit Tests", "failure"), [ann(MAX_TIME)]), false);
  assert.equal(isHangShaped(run("Unit Tests", "success"), []), false);
  // isInfraFailure is unchanged: the first job timeout is still retried as infrastructure
  assert.equal(isInfraFailure(run("Unit Tests (3/8)", "timed_out"), []), true);
  assert.equal(isInfraFailure(run("Unit Tests (3/8)", "cancelled"), [ann(MAX_TIME)]), true);
});

test("hangSignatures: one name-only, non-infra signature per hang-shaped run", () => {
  const timedOut = run("Unit Tests (3/8)", "timed_out");
  const capped = run("E2E Tests", "cancelled");
  const plainCancel = run("Build", "cancelled");
  const lost = run("Lint", "timed_out");
  const failed = run("Gate / CI", "failure");
  const annotations = {
    [capped.id]: [ann(MAX_TIME)],
    [lost.id]: [ann("lost communication with the server")],
  };
  assert.deepEqual(hangSignatures([timedOut, capped, plainCancel, lost, failed], annotations), [
    { check: "Unit Tests", key: "", infra: false, hang: true },
    { check: "E2E Tests", key: "", infra: false, hang: true },
  ]);
  assert.deepEqual(hangSignatures([], {}), []);
  assert.deepEqual(hangSignatures([timedOut], undefined), [
    { check: "Unit Tests", key: "", infra: false, hang: true },
  ]);
});

test("classifyRed: a hang matches a base that hangs on the same job by name only", () => {
  const hang = { check: "Unit Tests", key: "", infra: false, hang: true };
  const onBase = baseCheck("red", [{ check: "Unit Tests", key: "", infra: false, hang: true }]);
  const red = classifyRed({ signatures: [hang], baseSha: BASE_SHA, baseCheck: onBase });
  assert.equal(red.kind, "base-red");
  assert.equal(red.nameOnly, 1);
  assert.equal(
    classifyRed({ signatures: [hang], baseSha: BASE_SHA, baseCheck: baseCheck("green") }).kind,
    "pr-red"
  );
  assert.equal(
    classifyRed({ signatures: [hang], baseSha: BASE_SHA, baseCheck: baseCheck("timeout") }).kind,
    "pr-red"
  );
  assert.equal(
    classifyRed({ signatures: [hang], baseSha: BASE_SHA, baseCheck: null }).kind,
    "needs-base-check"
  );
});

test("check names lose their matrix shard suffix only", () => {
  assert.equal(normalizeCheckName("Unit Tests (3/8)"), "Unit Tests");
  assert.equal(normalizeCheckName("Unit Tests ( 3 / 8 )"), "Unit Tests");
  assert.equal(normalizeCheckName("Build (advisory)"), "Build (advisory)");
  assert.equal(normalizeCheckName("Gate / CI"), "Gate / CI");
});

test("key parts drop ANSI codes, reporter durations and case", () => {
  assert.equal(
    normalizeKeyPart("\u001b[31mTests/Unit/A.test.ts\u001b[0m  Retries Once (12ms)"),
    "tests/unit/a.test.ts retries once"
  );
  assert.equal(normalizeKeyPart("suite x (1.5s)"), "suite x");
  assert.equal(normalizeKeyPart("✓ suite x 1.5s"), "suite x");
  assert.equal(normalizeKeyPart("✖ suite x (31.2ms)\nnext line (2s)"), "suite x next line");
  assert.equal(normalizeKeyPart(null), "");
});

test("numbers inside a test title stay part of its identity", () => {
  const five = normalizeKeyPart("tests/unit/t.test.ts times out after 5s (12ms)");
  const ten = normalizeKeyPart("tests/unit/t.test.ts times out after 10s (9ms)");
  assert.equal(five, "tests/unit/t.test.ts times out after 5s");
  assert.equal(ten, "tests/unit/t.test.ts times out after 10s");
  assert.notEqual(five, ten);
  // a bare trailing duration without a reporter mark is part of the title
  assert.equal(normalizeKeyPart("waits 2 min"), "waits 2 min");
  assert.equal(normalizeKeyPart("suite x 1.5s"), "suite x 1.5s");
  // so two failures that differ only by such a number are different failures
  const result = classifyRed({
    signatures: [sig("Unit Tests", ten)],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", [sig("Unit Tests", five)]),
  });
  assert.equal(result.kind, "pr-red");
});

test("extractSignatures: annotations → key; output.title fallback; empty when unknown", () => {
  const a = run("Unit Tests (3/8)");
  const b = run("Lint", "failure", { title: "ESLint found 2 errors" });
  const c = run("Typecheck");
  const d = run("Unit Tests (1/8)", "cancelled");
  const sigs = extractSignatures([a, b, c, d], {
    [a.id]: [
      testFailure("tests/unit/zeta.test.ts", "Zeta (5ms)"),
      testFailure("tests/unit/alpha.test.ts", "Alpha"),
      ann("Process completed with exit code 1."),
    ],
    [c.id]: [ann("Process completed with exit code 2.")],
  });
  assert.deepEqual(sigs, [
    {
      check: "Unit Tests",
      key: "tests/unit/alpha.test.ts alpha | tests/unit/zeta.test.ts zeta",
      infra: false,
    },
    { check: "Lint", key: "eslint found 2 errors", infra: false },
    { check: "Typecheck", key: "", infra: false },
    { check: "Unit Tests", key: "", infra: true },
  ]);
});

test("extractSignatures uses the first message line when an annotation has no title", () => {
  const r = run("Unit Tests (2/8)");
  const [s] = extractSignatures([r], {
    [r.id]: [
      {
        path: "tests/unit/x.test.ts",
        title: null,
        message: "x breaks\nstack...",
        level: "failure",
      },
    ],
  });
  assert.equal(s.key, "tests/unit/x.test.ts x breaks");
});

test("same failing test on different shards produces equal signatures", () => {
  const cand = run("Unit Tests (3/8)");
  const base = run("Unit Tests (5/8)");
  const [s1] = extractSignatures([cand], {
    [cand.id]: [testFailure("tests/unit/a.test.ts", "a (10ms)")],
  });
  const [s2] = extractSignatures([base], {
    [base.id]: [testFailure("tests/unit/a.test.ts", "a (95ms)")],
  });
  assert.deepEqual(s1, s2);
});

test("classifyRed: only infra signatures → infra", () => {
  const result = classifyRed({
    signatures: [sig("Unit Tests", "", true), sig("E2E", "", true)],
    baseSha: BASE_SHA,
    baseCheck: null,
  });
  assert.equal(result.kind, "infra");
  assert.ok(RED_KINDS.includes(result.kind));
});

test("classifyRed: no signatures is never infra", () => {
  // no verdict for the base: the bare base is tested first, as for any other red batch
  const result = classifyRed({
    signatures: [],
    baseSha: BASE_SHA,
    baseCheck: null,
  });
  assert.equal(result.kind, "needs-base-check");
  // a base green on the same profile: the batch is to blame
  const greenBase = classifyRed({
    signatures: [],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("green"),
  });
  assert.equal(greenBase.kind, "pr-red");
});

test("classifyRed: base red with the same failures on other shards → base-red", () => {
  const candidate = [sig("Unit Tests", "tests/unit/a.test.ts a"), sig("Lint", "")];
  const base = baseCheck("red", [sig("Unit Tests", "tests/unit/a.test.ts a"), sig("Lint", "")]);
  const result = classifyRed({
    signatures: candidate,
    baseSha: BASE_SHA,
    baseCheck: base,
  });
  assert.equal(result.kind, "base-red");
  assert.deepEqual(result.matched, candidate);
  assert.deepEqual(result.unmatched, []);
  assert.equal(result.nameOnly, 1, "Lint matched on the check name alone");
  assert.match(result.detail, /1 matched by check name only/);
  assert.equal(result.baseCheckPending, false);
});

test("classifyRed: base green on the same SHA → pr-red", () => {
  const candidate = [sig("Unit Tests", "tests/unit/a.test.ts a")];
  const result = classifyRed({
    signatures: candidate,
    baseSha: BASE_SHA,
    baseCheck: baseCheck("green"),
  });
  assert.equal(result.kind, "pr-red");
  assert.deepEqual(result.unmatched, candidate);
});

test("classifyRed: a failure the base does not have → pr-red (mix of matched and new)", () => {
  const known = sig("Unit Tests", "tests/unit/a.test.ts a");
  const fresh = sig("Unit Tests", "tests/unit/new.test.ts new");
  const result = classifyRed({
    signatures: [known, fresh, sig("E2E", "", true)],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", [known]),
  });
  assert.equal(result.kind, "pr-red");
  assert.deepEqual(result.matched, [known]);
  assert.deepEqual(result.unmatched, [fresh]);
  assert.match(result.detail, /new\.test\.ts/);
});

test("classifyRed: infra signatures are ignored when matching against the base", () => {
  const known = sig("Unit Tests", "tests/unit/a.test.ts a");
  const result = classifyRed({
    signatures: [known, sig("E2E", "", true)],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", [known]),
  });
  assert.equal(result.kind, "base-red");
  // and an infra-only base failure is not evidence that the base is red
  const infraBase = classifyRed({
    signatures: [known],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", [sig("Unit Tests", "", true)]),
  });
  assert.equal(infraBase.kind, "pr-red");
});

test("classifyRed: different check name never matches; both-empty keys match by name only", () => {
  const result = classifyRed({
    signatures: [sig("Typecheck", "")],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", [sig("Lint", "")]),
  });
  assert.equal(result.kind, "pr-red");
  // degraded mode (no failure annotations on either side): same check name is the evidence
  const bothEmpty = classifyRed({
    signatures: [sig("Unit Tests", "")],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", [sig("Unit Tests", "")]),
  });
  assert.equal(bothEmpty.kind, "base-red");
  assert.equal(bothEmpty.nameOnly, 1);
});

test("classifyRed: a key on only one side is unknown, never a base-red match", () => {
  // candidate failed somewhere in Lint, base fails a specific known gate: not provably the same
  const candidateEmpty = classifyRed({
    signatures: [sig("Lint", "")],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", [sig("Lint", "eslint found 2 errors")]),
  });
  assert.equal(candidateEmpty.kind, "pr-red");
  assert.deepEqual(candidateEmpty.unmatched, [sig("Lint", "")]);
  // the other way round: the candidate names a test the base check cannot be shown to fail
  const baseEmpty = classifyRed({
    signatures: [sig("Unit Tests", "tests/unit/new.test.ts breaks")],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", [sig("Unit Tests", "")]),
  });
  assert.equal(baseEmpty.kind, "pr-red");
  // equal non-empty keys still match
  const same = classifyRed({
    signatures: [sig("Lint", "eslint found 2 errors")],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", [sig("Lint", "eslint found 2 errors")]),
  });
  assert.equal(same.kind, "base-red");
  assert.equal(same.nameOnly, 0);
});

test("no verdict for this base SHA: needs-base-check, with or without a base-red issue", () => {
  // classifyRed no longer reads the base-red issue: an unverified base is always tested first
  const v = classifyRed({
    signatures: [sig("Gate / CI", "t1")],
    baseSha: BASE_SHA,
    baseCheck: null,
  });
  assert.equal(v.kind, "needs-base-check");
  assert.equal(v.baseCheckPending, false);
  assert.deepEqual(v.unmatched, [sig("Gate / CI", "t1")]);
  assert.match(v.detail, /no verdict/);
  // a verdict for ANOTHER base SHA, whatever its status, is no evidence for this one
  const signatures = [sig("Unit Tests", "tests/unit/a.test.ts a")];
  for (const bc of [
    null,
    baseCheck("green", [], OTHER_BASE_SHA),
    baseCheck("red", signatures, OTHER_BASE_SHA),
    baseCheck("timeout", [], OTHER_BASE_SHA),
    baseCheck("pending", [], OTHER_BASE_SHA),
  ]) {
    const result = classifyRed({ signatures, baseSha: BASE_SHA, baseCheck: bc });
    assert.equal(result.kind, "needs-base-check", JSON.stringify(bc));
    assert.equal(result.baseCheckPending, false, JSON.stringify(bc));
  }
});

test("a pending base check for the same SHA is awaited, never duplicated", () => {
  const result = classifyRed({
    signatures: [sig("Unit Tests", "tests/unit/a.test.ts a")],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("pending"),
  });
  assert.equal(result.kind, "needs-base-check");
  assert.equal(result.baseCheckPending, true);
  assert.match(result.detail, /base check in progress/);
  assert.deepEqual(result.unmatched, [sig("Unit Tests", "tests/unit/a.test.ts a")]);
});

test("a base check that timed out is not redone: pr-red", () => {
  // baseCheckRef is deterministic per SHA and the queue never force-pushes: asking for another
  // base check on this SHA would loop forever. This rule comes before the no-verdict rule.
  const result = classifyRed({
    signatures: [sig("Unit Tests", "tests/unit/a.test.ts a")],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("timeout"),
  });
  assert.equal(result.kind, "pr-red");
  assert.equal(result.baseCheckPending, false);
  assert.match(result.detail, /timed out/);
  assert.deepEqual(result.unmatched, [sig("Unit Tests", "tests/unit/a.test.ts a")]);
  // the verdict says it rests on no base evidence (the tick keeps the adaptive window)
  assert.equal(result.baseTimedOut, true);
  // every other verdict has baseTimedOut false, a pr-red on a green base included
  for (const status of ["green", "red", "pending"]) {
    const other = classifyRed({
      signatures: [sig("Unit Tests", "tests/unit/a.test.ts a")],
      baseSha: BASE_SHA,
      baseCheck: baseCheck(status),
    });
    assert.equal(other.baseTimedOut, false, status);
  }
  assert.equal(
    classifyRed({ signatures: [], baseSha: BASE_SHA, baseCheck: null }).baseTimedOut,
    false
  );
});

test("end to end: candidate and base runs on different shards classify as base-red", () => {
  const candRun = run("Unit Tests (3/8)");
  const baseRun = run("Unit Tests (6/8)");
  const candSigs = extractSignatures([candRun], {
    [candRun.id]: [testFailure("tests/unit/flaky-base.test.ts", "breaks on base (31ms)")],
  });
  const baseSigs = extractSignatures([baseRun], {
    [baseRun.id]: [testFailure("tests/unit/flaky-base.test.ts", "breaks on base (2.1s)")],
  });
  const result = classifyRed({
    signatures: candSigs,
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", baseSigs),
  });
  assert.equal(result.kind, "base-red");
});

test("classifyRed: failing tests are compared one by one across shards, not per shard", () => {
  const a = "tests/unit/a.test.ts a";
  const b = "tests/unit/b.test.ts b";
  // base fails A and B in one shard, the candidate fails them in two shards
  const split = classifyRed({
    signatures: [sig("Unit Tests", a), sig("Unit Tests", b)],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", [sig("Unit Tests", `${a} | ${b}`)]),
  });
  assert.equal(split.kind, "base-red", split.detail);
  // the other way round: split on the base, combined on the candidate
  const combined = classifyRed({
    signatures: [sig("Unit Tests", `${a} | ${b}`)],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", [sig("Unit Tests", a), sig("Unit Tests", b)]),
  });
  assert.equal(combined.kind, "base-red", combined.detail);
  assert.equal(combined.nameOnly, 0);
  // a subset of the base failures is not new either
  const subset = classifyRed({
    signatures: [sig("Unit Tests", a)],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", [sig("Unit Tests", `${a} | ${b}`)]),
  });
  assert.equal(subset.kind, "base-red", subset.detail);
});

test("classifyRed: a new test next to known ones in the same shard stays pr-red", () => {
  const a = "tests/unit/a.test.ts a";
  const fresh = sig("Unit Tests", `${a} | tests/unit/c.test.ts c`);
  const result = classifyRed({
    signatures: [fresh],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", [sig("Unit Tests", `${a} | tests/unit/b.test.ts b`)]),
  });
  assert.equal(result.kind, "pr-red");
  assert.deepEqual(result.unmatched, [fresh]);
  assert.match(result.detail, /c\.test\.ts/);
  // the per-test union never crosses check names, and an empty key still needs an empty base key
  const otherCheck = classifyRed({
    signatures: [sig("Unit Tests", a)],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", [sig("Lint", a), sig("Unit Tests", "")]),
  });
  assert.equal(otherCheck.kind, "pr-red");
});

test("end to end: failures split over two candidate shards match one base shard", () => {
  const cand2 = run("Unit Tests (2/8)");
  const cand5 = run("Unit Tests (5/8)");
  const base3 = run("Unit Tests (3/8)");
  const candSigs = extractSignatures([cand2, cand5], {
    [cand2.id]: [testFailure("tests/unit/a.test.ts", "a (4ms)")],
    [cand5.id]: [testFailure("tests/unit/b.test.ts", "b (9ms)")],
  });
  const baseSigs = extractSignatures([base3], {
    [base3.id]: [
      testFailure("tests/unit/b.test.ts", "b (12ms)"),
      testFailure("tests/unit/a.test.ts", "a (30ms)"),
    ],
  });
  const result = classifyRed({
    signatures: candSigs,
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", baseSigs),
  });
  assert.equal(result.kind, "base-red", result.detail);
});

test("classifyRed: an aggregate gate that only reflects an infra failure → infra", () => {
  const result = classifyRed({
    signatures: [sig("E2E", "", true), sig("Gate / CI", "")],
    aggregateChecks: ["Gate / CI", "Gate / Quality"],
    baseSha: BASE_SHA,
    baseCheck: null,
  });
  assert.equal(result.kind, "infra", result.detail);
});

test("classifyRed: an aggregate gate failing alone, or next to a real failure, still blocks", () => {
  const aggregateChecks = ["Gate / CI", "Gate / Quality"];
  // the base is green on the same profile, so a real blocker is blamed on the batch
  const greenBase = baseCheck("green");
  const alone = classifyRed({
    signatures: [sig("Gate / CI", "")],
    aggregateChecks,
    baseSha: BASE_SHA,
    baseCheck: greenBase,
  });
  assert.equal(alone.kind, "pr-red");
  assert.deepEqual(alone.unmatched, [sig("Gate / CI", "")]);
  const real = sig("Unit Tests", "tests/unit/a.test.ts a");
  const withReal = classifyRed({
    signatures: [real, sig("Gate / CI", ""), sig("E2E", "", true)],
    aggregateChecks,
    baseSha: BASE_SHA,
    baseCheck: greenBase,
  });
  assert.equal(withReal.kind, "pr-red");
  assert.deepEqual(withReal.unmatched, [real]);
  // a gate that names its own failure (non-empty key) is never treated as a mere aggregate
  const named = classifyRed({
    signatures: [sig("E2E", "", true), sig("Gate / CI", "admission verdict fail")],
    aggregateChecks,
    baseSha: BASE_SHA,
    baseCheck: greenBase,
  });
  assert.equal(named.kind, "pr-red");
  // without aggregateChecks the gate keeps counting (the pre-existing default)
  const noConfig = classifyRed({
    signatures: [sig("E2E", "", true), sig("Gate / CI", "")],
    baseSha: BASE_SHA,
    baseCheck: greenBase,
  });
  assert.equal(noConfig.kind, "pr-red");
});

test("classifyRed: aggregate gates do not have to match the base check to be base-red", () => {
  const known = sig("Unit Tests", "tests/unit/a.test.ts a");
  const result = classifyRed({
    signatures: [known, sig("Gate / CI", "")],
    aggregateChecks: ["Gate / CI"],
    baseSha: BASE_SHA,
    baseCheck: baseCheck("red", [known]),
  });
  assert.equal(result.kind, "base-red", result.detail);
  assert.deepEqual(result.matched, [known]);
  assert.equal(result.nameOnly, 0);
});

// ─────────── the Coverage job's evidence gap (V8_EVIDENCE_INCOMPLETE, b177/b178) ───────────

const EVIDENCE_GAP = ann("V8_EVIDENCE_INCOMPLETE:producer-step-unfinished", {
  title: "Coverage producer evidence",
});
const EXIT_1 = ann("Process completed with exit code 1.");

test("Coverage failing only on its evidence marker is infra, with no test key", () => {
  const coverage = run("Coverage");
  const [signature] = extractSignatures([coverage], { [coverage.id]: [EVIDENCE_GAP, EXIT_1] });
  assert.deepEqual(signature, { check: "Coverage", key: "", infra: true });
  assert.equal(isInfraFailure(coverage, [EVIDENCE_GAP]), true);
  // Next to the aggregate gate that only reflects it (b178: Coverage + Gate / CI): infra.
  const verdict = classifyRed({
    signatures: [signature, { check: "Gate / CI", key: "", infra: false }],
    baseSha: BASE_SHA,
    baseCheck: { baseSha: BASE_SHA, status: "green", signatures: [] },
    aggregateChecks: ["Gate / CI", "Gate / Quality"],
  });
  assert.equal(verdict.kind, "infra");
});

test("the evidence marker is infra only on the Coverage check and only as the whole message", () => {
  // On another check: a real failure, keyed by the marker.
  const unit = run("Unit Tests (3/8)");
  const [onUnit] = extractSignatures([unit], { [unit.id]: [EVIDENCE_GAP, EXIT_1] });
  assert.equal(onUnit.infra, false);
  assert.notEqual(onUnit.key, "");
  // Not the whole message: a line that only mentions the marker is no evidence gap.
  for (const message of [
    "error: V8_EVIDENCE_INCOMPLETE:producer-step-unfinished",
    "V8_EVIDENCE_INCOMPLETE:producer-step-unfinished and a failed test",
    "V8_EVIDENCE_INCOMPLETE:producer-step-unfinished-x",
    "V8_EVIDENCE_INCOMPLETE:",
  ]) {
    const coverage = run("Coverage");
    assert.equal(isInfraFailure(coverage, [ann(message), EXIT_1]), false, message);
  }
  // A warning, not a failure annotation: nothing.
  const coverage = run("Coverage");
  assert.equal(isInfraFailure(coverage, [{ ...EVIDENCE_GAP, level: "warning" }, EXIT_1]), false);
  // Only the log line, no annotation (the old selector): unchanged, a keyless failure.
  const [logOnly] = extractSignatures([coverage], { [coverage.id]: [EXIT_1] });
  assert.deepEqual(logOnly, { check: "Coverage", key: "", infra: false });
});

test("a coverage drop or a failure named next to the marker keeps Coverage a PR failure", () => {
  const drop = ann("statements 66.10% is below the baseline 67.33%", {
    path: "coverage/coverage-summary.json",
    title: "Coverage ratchet",
  });
  for (const annotations of [
    [drop, EXIT_1],
    [EVIDENCE_GAP, drop, EXIT_1],
  ]) {
    const coverage = run("Coverage");
    const [signature] = extractSignatures([coverage], { [coverage.id]: annotations });
    assert.equal(signature.infra, false);
    assert.match(signature.key, /coverage ratchet/);
  }
});

test("every other V8_EVIDENCE_INCOMPLETE reason is a Coverage failure on the blame path", () => {
  // A selector the change under test broke (a step or artifact renamed, the matrix changed, a
  // permission removed, an exception) must be blamed, not retried as infrastructure forever.
  for (const reason of [
    "producer-upload-incomplete",
    "producer-artifact-missing-or-ambiguous",
    "producer-matrix-mismatch",
    "producer-matrix-incomplete",
    "latest-producer-not-successful",
    "github-api-unavailable",
    "github-api-status",
    "local-evidence-unavailable",
  ]) {
    const coverage = run("Coverage");
    const marker = ann("V8_EVIDENCE_INCOMPLETE:" + reason, { title: "Coverage producer evidence" });
    const [signature] = extractSignatures([coverage], { [coverage.id]: [marker, EXIT_1] });
    assert.equal(signature.infra, false, reason);
    assert.notEqual(signature.key, "", reason); // keyed by its annotation, like any named failure
  }
});

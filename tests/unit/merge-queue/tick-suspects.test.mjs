// M14 in the tick: a candidate classified red because of its PRs (after the re-run) gets
// suspects in its checks-red event, read from the failed jobs' logs within a fixed budget. A hint
// only: no read for a green batch, an infrastructure red or a base red; an error or a budget rule
// leaves no field and changes nothing else.
import assert from "node:assert/strict";
import test from "node:test";
import {
  candidateRef,
  initialState,
  validEventFields,
  validateState,
} from "../../../scripts/merge-queue/contracts.mjs";
import { REPOSITORY, STATE_BRANCH, createHarness, fakeSha } from "./helpers/tick-fakes.mjs";

const BASE0 = fakeSha("base-0");
const JOB = "Unit Tests (3/8)";
const ofType = (state, type) => state.history.filter((e) => e.type === type);

/** The reads only the suspects make: job logs, the src/app tree, contents at a candidate SHA. */
const suspectReads = (h) =>
  h.gh.reads.filter(
    (r) =>
      r.method === "readJobLogTail" ||
      r.method === "listTreeFiles" ||
      (r.method === "getFileContent" && r.args[1] !== STATE_BRANCH)
  );

/** A node:test log whose failing test is `file`. */
const nodeLog = (file, extra = "") =>
  [
    `✖ ${file} (12ms)`,
    "  AssertionError [ERR_ASSERTION]: expected",
    extra,
    "",
    "✖ failing tests:",
    "",
    `test at ${file}:1:1`,
    `✖ ${file} (12ms)`,
    "  'test failed'",
    "##[error]Process completed with exit code 1.",
  ].join("\n");

async function greenBase(h) {
  const { state, version } = await h.store.load("release/v9.9.9");
  state.baseChecks = [
    {
      baseSha: BASE0,
      ref: candidateRef("release/v9.9.9", "b0", BASE0),
      status: "green",
      startedAt: "2026-11-13T10:30:00.000Z",
      signatures: [],
    },
  ];
  assert.equal((await h.store.save("release/v9.9.9", state, version, "seed")).ok, true);
}

/** PRs 1 and 2 with their files, queued; returns the batch in flight after one tick. */
async function startBatch(h, files = { 1: ["docs/a.md"], 2: ["src/lib/widget.ts"] }) {
  for (const [n, list] of Object.entries(files)) {
    h.addPr(Number(n));
    h.gh.files.set(Number(n), list);
  }
  await h.tick();
  const state = await h.state();
  assert.ok(state.inFlight, "a batch is in flight");
  return state.inFlight;
}

/** A failed job of the newest push run on `sha` (a real job, not an aggregate gate). */
function failJob(h, sha, { name = JOB, log, annotations, conclusion = "failure" } = {}) {
  const run = h.gh.workflowRuns.filter((r) => r.headSha === sha && r.event === "push").at(-1);
  const id = h.world.runSeq++; // the harness's own id sequence: a later run has a higher id
  const at = h.clock.now();
  h.gh.checkRuns.get(sha).push({
    id,
    name,
    status: "completed",
    conclusion,
    startedAt: at,
    completedAt: at,
    htmlUrl: `https://github.com/${REPOSITORY}/actions/runs/1/job/${id}`,
    appSlug: "github-actions",
    output: { title: null, summary: null, text: null },
    checkSuiteId: run.checkSuiteId,
  });
  if (log !== undefined) h.gh.jobLogs.set(id, log);
  if (annotations) h.gh.annotations.set(id, annotations);
  return id;
}

/** A batch [1, 2] on a green base, red by culprit 2, with one failed job logging `log`. */
async function redByPr(h, { log, files, setup } = {}) {
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h, files);
  h.runCi(f.candidateSha);
  const jobId = failJob(h, f.candidateSha, { log });
  setup?.(f, jobId);
  const before = suspectReads(h).length;
  const result = await h.tick();
  const state = await h.state();
  return { f, jobId, state, result, reads: suspectReads(h).slice(before) };
}

test("a batch red because of a PR: its checks-red names the suspect, from one log read", async () => {
  const h = createHarness({ mode: "live" });
  const { state, jobId, reads, result } = await redByPr(h, {
    log: nodeLog("tests/unit/widget.test.ts"),
    files: { 1: ["docs/a.md"], 2: ["src/lib/widget.ts", "tests/unit/widget.test.ts"] },
  });
  const red = ofType(state, "checks-red").at(-1);
  assert.deepEqual(red.suspects, [
    {
      job: JOB,
      rule: "R2",
      prs: [2],
      evidence: "changes the test: tests/unit/widget.test.ts",
    },
  ]);
  assert.deepEqual(
    reads.map((r) => [r.method, r.args[0]]),
    [["readJobLogTail", jobId]]
  );
  assert.ok(
    result.decisions.some((line) =>
      /suspects \(hint only\): #2 \(R2\) in Unit Tests \(3\/8\)/.test(line)
    ),
    result.decisions.join("\n")
  );
  assert.ok(state.inFlight.bisect, "the bisection starts as before");
  assert.deepEqual(validateState(state), []);
});

test("R3s reads the failing test's source at the candidate SHA; R4 reads the src/app tree once", async () => {
  const h = createHarness({ mode: "live" });
  const { f, state, reads } = await redByPr(h, {
    log: nodeLog("tests/unit/widget.test.ts"),
    setup: (batch) => {
      h.gh.contents.set(`${batch.candidateSha}:tests/unit/widget.test.ts`, {
        content: 'import { widget } from "../../src/lib/widget.ts";\ntest("w", () => {});\n',
        sha: fakeSha("src"),
      });
    },
  });
  assert.deepEqual(ofType(state, "checks-red").at(-1).suspects, [
    {
      job: JOB,
      rule: "R3s",
      prs: [2],
      evidence: "tests/unit/widget.test.ts names src/lib/widget.ts",
    },
  ]);
  assert.deepEqual(reads.map((r) => [r.method, r.args[0], r.args[1]]).slice(1), [
    ["getFileContent", "tests/unit/widget.test.ts", f.candidateSha],
  ]);

  const e2e = createHarness({ mode: "live" });
  const spec = "tests/e2e/keys.spec.ts";
  const playwright = [
    `  1) [chromium] › ${spec}:5:3 › keys › opens the modal `,
    "    Error: expect(locator).toBeVisible() failed",
    "  1 failed",
  ].join("\n");
  const run = await redByPr(e2e, {
    log: playwright,
    files: { 1: ["docs/a.md"], 2: ["src/app/(dashboard)/dashboard/keys/KeyModal.tsx"] },
    setup: (batch) => {
      e2e.gh.contents.set(`${batch.candidateSha}:${spec}`, {
        content:
          'test("opens the modal", async ({ page }) => {\n  await page.goto("/dashboard/keys");\n});\n',
        sha: fakeSha("spec"),
      });
      e2e.gh.treeFiles.set(`${batch.candidateSha}:src/app`, [
        "src/app/(dashboard)/dashboard/keys/page.tsx",
        "src/app/(dashboard)/dashboard/keys/KeyModal.tsx",
      ]);
    },
  });
  assert.equal(ofType(run.state, "checks-red").at(-1).suspects[0].rule, "R4");
  assert.deepEqual(ofType(run.state, "checks-red").at(-1).suspects[0].prs, [2]);
  assert.deepEqual(
    run.reads.map((r) => r.method),
    ["readJobLogTail", "getFileContent", "listTreeFiles"]
  );
});

test("nobody named: the checks-red carries suspects: [] (computed, silent)", async () => {
  const h = createHarness({ mode: "live" });
  const { state } = await redByPr(h, { log: nodeLog("tests/unit/elsewhere.test.ts") });
  assert.deepEqual(ofType(state, "checks-red").at(-1).suspects, []);
  assert.deepEqual(validateState(state), []);
});

test("a green batch, a red of aggregate gates only, an infrastructure red and a base red read nothing for suspects", async () => {
  // green
  const green = createHarness({ mode: "live" });
  const f = await startBatch(green);
  green.runCi(f.candidateSha);
  await green.tick();
  assert.ok(ofType(await green.state(), "landed").length);
  assert.deepEqual(suspectReads(green), []);

  // red, but only "Gate / CI" failed (an aggregate gate: no job log of a test to read)
  const gate = createHarness({ mode: "live" });
  await greenBase(gate);
  gate.world.culprits.add(2);
  const g = await startBatch(gate);
  gate.runCi(g.candidateSha);
  await gate.tick();
  assert.ok(ofType(await gate.state(), "checks-red").length);
  assert.equal("suspects" in ofType(await gate.state(), "checks-red").at(-1), false);
  assert.deepEqual(suspectReads(gate), []);

  // infrastructure: the job's runner was lost
  const infra = createHarness({ mode: "live" });
  const i = await startBatch(infra);
  infra.runCi(i.candidateSha, { infra: true });
  failJob(infra, i.candidateSha, {
    log: nodeLog("tests/unit/widget.test.ts"),
    annotations: [
      {
        path: ".github",
        title: null,
        message: "The runner has received a shutdown signal.",
        level: "failure",
      },
    ],
  });
  await infra.tick();
  assert.equal(ofType(await infra.state(), "infra-retry").length, 1, "classified infrastructure");
  assert.deepEqual(suspectReads(infra), []);

  // base red: the bare base fails the same job
  const based = createHarness({ mode: "live" });
  based.world.brokenBases.add(BASE0);
  const b = await startBatch(based);
  based.runCi(b.candidateSha);
  failJob(based, b.candidateSha, { log: nodeLog("tests/unit/widget.test.ts") });
  await based.tick();
  let state = await based.state();
  assert.equal(state.inFlight.kind, "base-check");
  based.runCi(state.inFlight.candidateSha, { kind: "base-check" });
  failJob(based, state.inFlight.candidateSha, { log: nodeLog("tests/unit/widget.test.ts") });
  await based.tick();
  state = await based.state();
  assert.equal(state.paused?.reason, "base-red");
  assert.deepEqual(suspectReads(based), []);
  assert.ok(ofType(state, "checks-red").every((e) => !("suspects" in e)));
});

/** The state of a tick without its suspects field and its clock-free decisions. */
const withoutSuspects = (state) => ({
  ...state,
  history: state.history.map(({ suspects, ...event }) => event),
});

test("a log that cannot be read: no suspects field, one note, and the tick does exactly what it does without suspects", async () => {
  const files = { 1: ["docs/a.md"], 2: ["src/lib/widget.ts", "tests/unit/widget.test.ts"] };
  const failed = createHarness({ mode: "live" });
  const broken = await redByPr(failed, { log: undefined, files }); // no log: 404
  const worked = createHarness({ mode: "live" });
  const fine = await redByPr(worked, { log: nodeLog("tests/unit/widget.test.ts"), files });
  const red = ofType(broken.state, "checks-red").at(-1);
  assert.equal("suspects" in red, false);
  assert.ok(
    broken.result.decisions.some((line) =>
      /suspects not computed \(hint only\): GET \/actions\/jobs\/\d+\/logs → 404/.test(line)
    ),
    broken.result.decisions.join("\n")
  );
  assert.equal(ofType(fine.state, "checks-red").at(-1).suspects.length, 1);
  // Everything else is the same: in flight, counters, every other event and field.
  assert.deepEqual(withoutSuspects(broken.state), withoutSuspects(fine.state));
  assert.deepEqual(failed.gh.writes, worked.gh.writes);
});

test("the budget: more failed jobs than allowed read nothing; a read past the time limit leaves no field", async () => {
  const h = createHarness({ mode: "live" });
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h);
  h.runCi(f.candidateSha);
  for (let k = 1; k <= 5; k++) {
    failJob(h, f.candidateSha, {
      name: `Unit Tests (${k}/8)`,
      log: nodeLog("tests/unit/w.test.ts"),
    });
  }
  const result = await h.tick();
  assert.deepEqual(suspectReads(h), []);
  assert.equal("suspects" in ofType(await h.state(), "checks-red").at(-1), false);
  assert.ok(result.decisions.some((line) => /5 failed jobs, more than 4/.test(line)));

  const slow = createHarness({ mode: "live" });
  slow.deps.suspectBudget = { timeoutMs: 30 };
  const run = await redByPr(slow, { log: () => new Promise(() => {}) });
  assert.equal("suspects" in ofType(run.state, "checks-red").at(-1), false);
  assert.ok(run.result.decisions.some((line) => /no answer within 30 ms/.test(line)));
  assert.ok(run.state.inFlight.bisect, "the tick went on");
});

test("with a re-run due: nothing is read on the red that asks for it, the suspects come with the red after it", async () => {
  const h = createHarness({ mode: "live", flakyReruns: 1 });
  await greenBase(h);
  h.world.culprits.add(2);
  h.gh.files.set(1, ["docs/a.md"]);
  h.gh.files.set(2, ["tests/unit/widget.test.ts"]);
  h.addPr(1);
  h.addPr(2);
  await h.tick();
  const f = (await h.state()).inFlight;
  h.runCi(f.candidateSha);
  failJob(h, f.candidateSha, { log: nodeLog("tests/unit/widget.test.ts") });
  await h.tick();
  let state = await h.state();
  assert.equal(ofType(state, "checks-red").at(-1).rerun, "requested");
  assert.equal("suspects" in ofType(state, "checks-red").at(-1), false);
  assert.deepEqual(suspectReads(h), []);

  h.startRerun(f.candidateSha);
  h.rerunCi(f.candidateSha, { pass: false });
  const again = h.gh.checkRuns
    .get(f.candidateSha)
    .filter((run) => run.name === JOB)
    .at(-1);
  h.gh.jobLogs.set(again.id, nodeLog("tests/unit/widget.test.ts"));
  await h.tick();
  state = await h.state();
  const red = ofType(state, "checks-red").at(-1);
  assert.equal(red.afterRerun, true);
  assert.deepEqual(red.suspects, [
    { job: JOB, rule: "R2", prs: [2], evidence: "changes the test: tests/unit/widget.test.ts" },
  ]);
  assert.deepEqual(
    suspectReads(h).map((r) => [r.method, r.args[0]]),
    [["readJobLogTail", again.id]]
  );
});

test("past the time limit no read of the suspects starts, and none still runs or ends after the tick returned", async () => {
  const h = createHarness({ mode: "live" });
  h.deps.suspectBudget = { timeoutMs: 30 };
  await greenBase(h);
  h.world.culprits.add(2);
  const f = await startBatch(h);
  h.runCi(f.candidateSha);
  const events = [];
  const slow = (id) => (opts) =>
    new Promise((resolve, reject) => {
      events.push(`start ${id}`);
      const timer = setTimeout(() => {
        events.push(`end ${id}`);
        resolve(nodeLog("tests/unit/a.test.ts"));
      }, 120);
      opts.signal.addEventListener("abort", () => {
        clearTimeout(timer);
        events.push(`aborted ${id}`);
        reject(opts.signal.reason);
      });
    });
  failJob(h, f.candidateSha, { name: "Unit Tests (1/8)", log: slow(1) });
  failJob(h, f.candidateSha, { name: "Unit Tests (2/8)", log: slow(2) });
  // the review's case: a reader that ignores the abort is waited for, not left running
  failJob(h, f.candidateSha, {
    name: "Unit Tests (3/8)",
    log: () => new Promise((resolve) => setTimeout(() => resolve(""), 50)),
  });
  const result = await h.tick();
  const atReturn = { events: [...events], reads: suspectReads(h).length };
  await new Promise((resolve) => setTimeout(resolve, 400));
  assert.deepEqual(atReturn.events, ["start 1", "aborted 1"]);
  assert.deepEqual(events, atReturn.events, "nothing started or ended after the tick returned");
  assert.equal(suspectReads(h).length, atReturn.reads);
  assert.equal(atReturn.reads, 1, "the second job's log was never asked for");
  assert.ok(result.decisions.some((line) => /no answer within 30 ms/.test(line)));
  assert.equal("suspects" in ofType(await h.state(), "checks-red").at(-1), false);
});

test("every read of the suspects is tried once, with the time left and the deadline's abort", async () => {
  const h = createHarness({ mode: "live" });
  const spec = "tests/e2e/keys.spec.ts";
  const { reads } = await redByPr(h, {
    log: [`  1) [chromium] › ${spec}:5:3 › keys › opens `, "  1 failed"].join("\n"),
    files: { 1: ["docs/a.md"], 2: ["src/app/(dashboard)/dashboard/keys/KeyModal.tsx"] },
    setup: (batch) => {
      h.gh.contents.set(`${batch.candidateSha}:${spec}`, {
        content:
          'test("opens", async ({ page }) => {\n  await page.goto("/dashboard/keys");\n});\n',
        sha: fakeSha("spec"),
      });
      h.gh.treeFiles.set(`${batch.candidateSha}:src/app`, [
        "src/app/(dashboard)/dashboard/keys/page.tsx",
      ]);
    },
  });
  assert.deepEqual(
    reads.map((r) => r.method),
    ["readJobLogTail", "getFileContent", "listTreeFiles"]
  );
  const options = reads.map((r) => r.args.at(-1));
  for (const opts of options) {
    assert.ok(opts.signal instanceof AbortSignal);
    assert.ok(opts.timeoutMs > 0 && opts.timeoutMs <= 60_000, String(opts.timeoutMs));
  }
  assert.equal(options[1].retry, false, "getFileContent: one attempt");
  assert.equal(options[2].retry, false, "listTreeFiles: one attempt");
});

test("a candidate of one PR never gets suspects: nothing is read and no misleading note", async () => {
  const h = createHarness({ mode: "live" });
  await greenBase(h);
  h.world.culprits.add(1);
  h.addPr(1);
  h.gh.files.set(1, ["tests/unit/widget.test.ts"]);
  await h.tick();
  const f = (await h.state()).inFlight;
  h.runCi(f.candidateSha);
  failJob(h, f.candidateSha, { log: nodeLog("tests/unit/widget.test.ts") });
  const before = suspectReads(h).length;
  const result = await h.tick();
  assert.equal(suspectReads(h).length, before);
  assert.equal("suspects" in ofType(await h.state(), "checks-red").at(-1), false);
  assert.ok(!result.decisions.some((line) => /suspects/.test(line)), result.decisions.join("\n"));
});

// ───────────────────────────── the field in the state ─────────────────────────────

const NOW = "2026-11-13T12:00:00.000Z";
const withEvent = (event) => ({
  ...initialState("release/v3.8.55", NOW),
  history: [{ at: NOW, type: "checks-red", batchId: "b1", ...event }],
});
const SUSPECT = { job: JOB, rule: "R1", prs: [2], evidence: "cited: AGENTS.md" };

test("validateState accepts suspects of the documented shape, and any rule name (a later rule loads)", () => {
  for (const suspects of [
    [],
    [SUSPECT],
    [{ job: JOB, rule: "R2", prs: [2, 3] }],
    [{ ...SUSPECT, rule: "R9-of-a-later-version" }],
  ]) {
    assert.deepEqual(validateState(withEvent({ suspects })), [], JSON.stringify(suspects));
  }
});

test("validateState refuses suspects of the wrong shape; validEventFields drops them before they are written", () => {
  for (const suspects of [
    "R1",
    [null],
    [{ ...SUSPECT, job: "" }],
    [{ ...SUSPECT, rule: 1 }],
    [{ ...SUSPECT, prs: "2" }],
    [{ ...SUSPECT, prs: [0] }],
    [{ ...SUSPECT, evidence: 7 }],
  ]) {
    assert.deepEqual(
      validateState(withEvent({ suspects })),
      ["history[]"],
      JSON.stringify(suspects)
    );
    assert.equal("suspects" in validEventFields({ type: "checks-red", suspects }), false);
  }
});

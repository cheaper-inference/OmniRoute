// Time limits of the "Fast Quality Gates" job (quality.yml → fast-gates).
//
// On 2026-11-20 (run 44821771451, an omni-queue candidate) `npm run check:cycles -- --ratchet`
// printed "RATCHET OK" and its node process never exited: the gates step sat for 118 min until the
// run was cancelled by hand. Without a job limit a stuck step holds a hosted runner for GitHub's
// 360-minute default, and a stuck candidate costs the merge queue its whole checksTimeoutMinutes.
//
// Two guarantees are pinned here:
//   1. the job has a `timeout-minutes` that leaves room for its longest legitimate run. On an
//      omni-queue candidate the limit is short (the job's measured max with headroom) and stays
//      below the queue's own per-candidate limit, checksTimeoutMinutes: a candidate whose job
//      hangs then ends as a red job the queue can classify, not as a queue-level timeout. On
//      every other event it keeps the size it had for a TIA subset of nearly the whole unit
//      suite (92.5 min on a pull request; that subset runs in the tia-shadow job since C4);
//   2. every `npm run` of the gates step goes through `run_gate` (a per-gate wall-clock limit,
//      one retry after a timeout), and the step still counts failures the way it did: the step is
//      EXECUTED with a fake npm and the limits shortened, not string-matched.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { load } from "js-yaml";

const ROOT = new URL("../../../", import.meta.url);
const workflow = load(readFileSync(new URL(".github/workflows/quality.yml", ROOT), "utf8"));
const queueConfig = JSON.parse(
  readFileSync(new URL("config/merge-queue/config.json", ROOT), "utf8")
);
const job = workflow.jobs["fast-gates"];
const GATES_STEP = "Quality gates (all, non-fail-fast)";
const step = job.steps.find((s) => s.name === GATES_STEP);

// Every event but a candidate: the longest run the limit was sized for, a TIA subset of 6,014
// test files on a pull request (run 44909506327, 92.5 min, 2026-11-21), in this job until C4
// moved it to tia-shadow.
const LONGEST_RUN_MINUTES = 93;
const FLOOR_MINUTES = 120;

// An omni-queue candidate: the longest Fast Quality Gates job measured on one, 16.4 min (run
// 46464802276), over the 74 job runs of the 72 successful quality.yml candidate runs from
// 2026-11-28 14:44Z (#20844 landed: broad TIA selections no longer ran on a candidate) to
// 2026-12-02 11:00Z; p50 12.4, p95 15.6. Before #20844 the job took up to 99.7 min on a candidate
// (runs 46028298604 and 46062088059, 103 min each for the whole run, 87 min of it in the TIA step),
// a step C4 removes from this job on every event.
const MEASURED_CANDIDATE_MAX_MINUTES = 16.4;
const CANDIDATE_HEADROOM = 2.5;

// The job limit: `startsWith(github.ref, 'refs/heads/omni-queue/') && <candidate> || <other>`,
// the shape of ci.yml's Coverage job limit (a candidate push and a base check are both on that
// ref prefix; a pull request, a push elsewhere and a dispatch are not).
const LIMIT_EXPRESSION =
  /^\$\{\{ startsWith\(github\.ref, 'refs\/heads\/omni-queue\/'\) && (\d+) \|\| (\d+) \}\}$/;

function jobLimits() {
  const raw = job["timeout-minutes"];
  assert.equal(typeof raw, "string", "fast-gates: timeout-minutes is a per-event expression");
  const match = LIMIT_EXPRESSION.exec(raw.trim());
  assert.ok(match, `fast-gates: timeout-minutes ${raw} is not the candidate/other expression`);
  return { candidate: Number(match[1]), other: Number(match[2]) };
}

const commandLines = (script) =>
  script
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));

test("fast-gates on a candidate: a limit between its measured max and the queue's limit", () => {
  const { candidate } = jobLimits();
  assert.ok(
    candidate >= CANDIDATE_HEADROOM * MEASURED_CANDIDATE_MAX_MINUTES,
    `candidate limit ${candidate} must stay ${CANDIDATE_HEADROOM}x above the measured ` +
      `${MEASURED_CANDIDATE_MAX_MINUTES}-minute max`
  );
  const queueLimit = queueConfig.checksTimeoutMinutes;
  assert.equal(typeof queueLimit, "number", "config/merge-queue/config.json checksTimeoutMinutes");
  assert.ok(
    candidate < queueLimit,
    `candidate limit ${candidate} must stay below the queue's checksTimeoutMinutes ${queueLimit}`
  );
});

test("fast-gates on every other event: a limit that leaves room for its longest run", () => {
  const { other } = jobLimits();
  assert.ok(
    other >= FLOOR_MINUTES && other > LONGEST_RUN_MINUTES,
    `limit ${other} must leave room for the ${LONGEST_RUN_MINUTES}-minute TIA subset`
  );
});

test("every npm run of the gates step goes through run_gate", () => {
  assert.ok(step, `fast-gates: step "${GATES_STEP}"`);
  const lines = commandLines(step.run);
  const npmLines = lines.filter((line) => /\bnpm\b/.test(line));
  // One call per loop (the plain gates, the new-code gates) and the TS7 ratchet (C7: the gates
  // ci.yml also runs left this step, so there are no per-gate special cases any more).
  assert.equal(npmLines.length, 3, `the step's gate invocations (${npmLines.length})`);
  for (const line of npmLines) {
    assert.match(line, /^run_gate npm run \S/, `not under run_gate: ${line}`);
  }
  // run_gate itself: both attempts under `timeout`, with a KILL after the TERM.
  const limit = /^GATE_TIMEOUT=(\d+)m$/m.exec(step.run);
  assert.ok(limit, "GATE_TIMEOUT=<N>m");
  const perGate = Number(limit[1]);
  assert.ok(perGate >= 3, `GATE_TIMEOUT ${perGate}m must stay well above the slowest gate (~90 s)`);
  const { candidate, other } = jobLimits();
  assert.ok(2 * perGate < Math.min(candidate, other), "two attempts of one gate fit in the limit");
  const timeoutCalls = lines.filter((line) => line.startsWith("timeout "));
  assert.equal(timeoutCalls.length, 2, "run_gate runs the gate at most twice");
  for (const call of timeoutCalls) {
    assert.match(call, /^timeout --kill-after=\d+s "\$GATE_TIMEOUT" "\$@" \|\| rc=\$\?$/);
  }
});

// ───────────────────────── the step, executed ─────────────────────────

/**
 * Fake npm: logs `$*`, then for `npm run <FAKE_HANG>` hangs during its first FAKE_HANG_TIMES calls
 * (npm → sh → sleep, like npm → sh → node; the sleep's PID goes to $FAKE_PIDS), and for
 * `npm run <FAKE_FAIL>` exits FAKE_FAIL_RC.
 */
const FAKE_NPM = `#!/usr/bin/env bash
printf '%s\\n' "$*" >> "$FAKE_NPM_LOG"
if [ -n "\${FAKE_HANG:-}" ] && [ "$2" = "$FAKE_HANG" ]; then
  n=$(awk -v s="$2" '$2 == s' "$FAKE_NPM_LOG" | wc -l)
  if [ "$n" -le "\${FAKE_HANG_TIMES:-1}" ]; then
    echo "RATCHET OK"
    sh -c 'echo $$ >> "$FAKE_PIDS"; exec sleep 600'
  fi
fi
if [ -n "\${FAKE_FAIL:-}" ] && [ "$2" = "$FAKE_FAIL" ]; then exit "\${FAKE_FAIL_RC:-1}"; fi
exit 0
`;

/** The step's script with the limits shortened (10m → 1s, KILL 30s → 1s after TERM). */
function shortened(script) {
  assert.match(script, /^GATE_TIMEOUT=10m$/m);
  assert.match(script, /--kill-after=30s/);
  return script
    .replace(/^GATE_TIMEOUT=10m$/m, "GATE_TIMEOUT=1s")
    .replaceAll("--kill-after=30s", "--kill-after=1s");
}

// A killed child whose parent already exited is reparented to PID 1 and stays a zombie until PID 1
// reaps it. `kill(pid, 0)` still succeeds on a zombie, and a container whose init reaps orphans
// late (no systemd) still lists the terminated sleep when the step returns. A zombie no longer
// runs, so it is not a hung child. Without procfs (macOS) the signal check alone decides.
function alive(pid) {
  try {
    process.kill(pid, 0);
  } catch {
    return false;
  }
  if (!existsSync("/proc/self/stat")) return true;
  try {
    const stat = readFileSync(`/proc/${pid}/stat`, "utf8");
    // Field 3 (state) follows the parenthesised command name, which may itself contain spaces.
    return stat.slice(stat.lastIndexOf(")") + 2).split(" ")[0] !== "Z";
  } catch {
    return false;
  }
}

/** Runs the gates step the way the runner does (`bash -e {0}`), with a fake npm first on PATH. */
function runGatesStep(t, env) {
  const dir = mkdtempSync(join(tmpdir(), "omni-fast-gates-"));
  const files = { FAKE_NPM_LOG: join(dir, "npm.log"), FAKE_PIDS: join(dir, "pids") };
  t.after(() => {
    // Never leave a hung fake behind, whatever the assertions said.
    if (existsSync(files.FAKE_PIDS)) {
      for (const pid of readFileSync(files.FAKE_PIDS, "utf8").split("\n").filter(Boolean)) {
        if (alive(Number(pid))) process.kill(Number(pid), "SIGKILL");
      }
    }
    rmSync(dir, { recursive: true, force: true });
  });
  const bin = join(dir, "bin");
  spawnSync("mkdir", [bin]);
  writeFileSync(join(bin, "npm"), FAKE_NPM);
  chmodSync(join(bin, "npm"), 0o755);
  writeFileSync(files.FAKE_NPM_LOG, "");
  const script = join(dir, "step.sh");
  writeFileSync(script, shortened(step.run));
  const res = spawnSync("bash", ["--noprofile", "--norc", "-e", script], {
    cwd: dir,
    encoding: "utf8",
    timeout: 60_000,
    env: {
      PATH: `${bin}:${process.env.PATH}`,
      PR_BASE_SHA: "0123456789abcdef0123456789abcdef01234567",
      ...files,
      ...env,
    },
  });
  const calls = readFileSync(files.FAKE_NPM_LOG, "utf8").split("\n").filter(Boolean);
  const pids = existsSync(files.FAKE_PIDS)
    ? readFileSync(files.FAKE_PIDS, "utf8").split("\n").filter(Boolean).map(Number)
    : [];
  const count = (script) => calls.filter((c) => c.split(" ")[1] === script).length;
  return { code: res.status, stdout: res.stdout, stderr: res.stderr, calls, pids, count };
}

const assertNoLeftovers = (res) => {
  for (const pid of res.pids) assert.equal(alive(pid), false, `hung child ${pid} survived`);
};

test("the gates step: green gates run once each, exit 0", (t) => {
  const res = runGatesStep(t, {});
  assert.equal(res.code, 0, res.stderr);
  assert.ok(res.calls.length >= 8, `gate calls: ${res.calls.length}`);
  assert.equal(new Set(res.calls).size, res.calls.length, "no gate retried");
  assert.doesNotMatch(res.stdout, /::warning::gate hit/);
});

test("the gates step: a gate that hangs once after its verdict is retried and passes", (t) => {
  const res = runGatesStep(t, { FAKE_HANG: "check:test-runner-api", FAKE_HANG_TIMES: "1" });
  assert.equal(res.code, 0, res.stdout + res.stderr);
  assert.equal(res.count("check:test-runner-api"), 2);
  assert.match(res.stdout, /::warning::gate hit the 1s limit and was terminated \(exit 124\)/);
  assert.equal(res.pids.length, 1);
  assertNoLeftovers(res);
});

test("the gates step: a gate that hangs twice is a failed gate; later gates still run", (t) => {
  const res = runGatesStep(t, { FAKE_HANG: "check:test-runner-api", FAKE_HANG_TIMES: "2" });
  assert.equal(res.code, 1);
  assert.equal(res.count("check:test-runner-api"), 2, "one retry, not more");
  assert.match(res.stdout, /::error::1 gate\(s\) failed: test-runner-api\n/);
  // Non-fail-fast is preserved: the gates after the first one ran, in both loops and the TS7 call.
  for (const later of ["check:pack-policy", "check:dead-code", "check:ts7-diagnostics-ratchet"]) {
    assert.equal(res.count(later), 1, later);
  }
  assertNoLeftovers(res);
});

test("the gates step: an ordinary red gate keeps its verdict and is not retried", (t) => {
  const res = runGatesStep(t, { FAKE_FAIL: "check:build-scope", FAKE_FAIL_RC: "3" });
  assert.equal(res.code, 1);
  assert.equal(res.count("check:build-scope"), 1);
  assert.match(res.stdout, /::error::1 gate\(s\) failed: build-scope\n/);
  assert.doesNotMatch(res.stdout, /::warning::gate hit/);
});

// C7: the OSV ratchet (the loop's one external-state gate) runs in ci.yml quality-extended only,
// advisory on a candidate there. The loop keeps no advisory list: a timed-out gate fails on every
// event, a candidate included, even with the old variable set.
test("the gates step: a timed-out gate fails on a candidate too (no external-state list left)", (t) => {
  assert.doesNotMatch(step.run, /EXTERNAL_STATE_GATES/);
  assert.equal(step.env?.EXTERNAL_STATE_GATES, undefined);
  const onCandidate = runGatesStep(t, {
    FAKE_HANG: "check:pack-policy",
    FAKE_HANG_TIMES: "2",
    EXTERNAL_STATE_GATES: "pack-policy",
  });
  assert.equal(onCandidate.code, 1, onCandidate.stdout + onCandidate.stderr);
  assert.match(onCandidate.stdout, /::error::1 gate\(s\) failed: pack-policy\n/);
  assertNoLeftovers(onCandidate);
});

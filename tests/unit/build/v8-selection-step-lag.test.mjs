// The Coverage job reads which coverage partial stands for each unit shard from GitHub's records of
// the run's jobs (scripts/ci/select-v8-coverage.mjs). Those records can lag behind the run: on run
// 46956868145 (b178, 2026-12-02) every Unit Tests shard concluded success and uploaded its
// partial, yet the jobs listing kept "Merge shard coverage into a partial" of shard 16 as
// in_progress inside a job already completed/success, and a re-run of Coverage alone read the
// same record. The selector reads such a record again, a bounded number of times, and then
// accepts a step left behind by a completed, successful job, never the upload step itself, a
// failed or cancelled step, or a missing artifact. Only an upload step still listed as running
// after the re-reads is refused as the lag (producer-step-unfinished), the one reason the merge
// queue reads as infrastructure.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  STEP_REREAD_DELAY_MS,
  STEP_REREADS,
  STEP_UNFINISHED,
  refusalOutput,
  selectCoverageArtifacts,
  verifyCoverageSelection,
} from "../../../scripts/ci/select-v8-coverage.mjs";

const root = resolve(fileURLToPath(new URL("../../../", import.meta.url)));
// The record GitHub gave once it caught up, trimmed to what the selector reads.
const RECORD = JSON.parse(
  readFileSync(new URL("./fixtures/v8-selection-run-46956868145.json", import.meta.url), "utf8")
);
const options = {
  repository: RECORD.run.repository.full_name,
  candidateSha: RECORD.run.head_sha,
  runHeadSha: RECORD.run.head_sha,
  runId: String(RECORD.run.id),
  runAttempt: String(RECORD.run.run_attempt),
  total: 16,
  kind: "partial",
};
const MERGE_STEP = "Merge shard coverage into a partial";
const UPLOAD_STEP = "Upload shard partial coverage";

/** Shard `index`'s step `name` as the lagging listing gave it: not completed, no conclusion. */
function stuck(jobs, index, name, status = "in_progress") {
  const job = jobs.find((item) => item.name === "Unit Tests (" + index + "/16)");
  const step = job.steps.find((item) => item.name === name);
  Object.assign(step, { status, conclusion: null, completed_at: null });
}

/**
 * GET of the recorded run. `edit(jobs, attempt, read)` changes the jobs of `attempt` as the
 * listing gives them on its `read`-th read (1 = the first); `artifacts` filters the artifacts.
 */
function api({ edit = () => {}, artifacts = () => true } = {}) {
  const reads = { 1: 0, 2: 0 };
  const prefix = "/repos/" + options.repository + "/actions/runs/" + options.runId;
  const getJson = async (route) => {
    const url = new URL(route, "https://api.github.com");
    if (url.pathname === prefix) return structuredClone(RECORD.run);
    if (url.pathname === prefix + "/attempts/1") return structuredClone(RECORD.attempt1);
    const attempt = /\/attempts\/([12])\/jobs$/.exec(url.pathname)?.[1];
    if (attempt) {
      if (url.searchParams.get("page") === "1") reads[attempt] += 1;
      const jobs = structuredClone(RECORD.jobs[attempt]);
      edit(jobs, Number(attempt), reads[attempt]);
      return { total_count: jobs.length, jobs };
    }
    assert.equal(url.pathname, prefix + "/artifacts", route);
    const list = structuredClone(RECORD.artifacts).filter(artifacts);
    return { total_count: list.length, artifacts: list };
  };
  return { getJson, reads };
}

/** A sleep that waits for nothing and remembers what it was asked. */
function fakeSleep() {
  const waits = [];
  const sleep = async (ms) => {
    waits.push(ms);
  };
  return { sleep, waits };
}

const refused = (promise, reason) =>
  assert.rejects(promise, { message: "V8_EVIDENCE_INCOMPLETE:" + reason });

test("the record of run 46956868145 as GitHub gives it now selects all 16 partials", async () => {
  const { sleep, waits } = fakeSleep();
  const receipt = await selectCoverageArtifacts(options, { getJson: api().getJson, sleep });
  assert.equal(verifyCoverageSelection(receipt, options).length, 16);
  assert.deepEqual(waits, [], "nothing lagged: no re-read");
});

test("run 46956868145: a step left in_progress inside a completed, successful job is accepted after the bounded re-reads", async () => {
  const { sleep, waits } = fakeSleep();
  const { getJson, reads } = api({ edit: (jobs) => stuck(jobs, 16, MERGE_STEP) });
  const receipt = await selectCoverageArtifacts(options, { getJson, sleep });
  assert.equal(verifyCoverageSelection(receipt, options).length, 16);
  const shard16 = receipt.producers[15];
  assert.equal(shard16.artifactName, "coverage-partial-1-16", "the retained attempt's partial");
  assert.equal(
    shard16.jobId,
    String(RECORD.jobs[1].find((j) => j.name === "Unit Tests (16/16)").id)
  );
  // The cap is shared by the whole selection: STEP_REREADS waits in all, never more.
  assert.equal(STEP_REREADS, 3);
  assert.deepEqual(waits, Array(STEP_REREADS).fill(STEP_REREAD_DELAY_MS));
  assert.ok(waits.reduce((a, b) => a + b, 0) <= 60_000, "at most a minute of waiting");
  assert.equal(reads[1] + reads[2], 2 + STEP_REREADS, "one listing per attempt, plus the re-reads");
});

test("a record that catches up is read again only until it does", async () => {
  const { sleep, waits } = fakeSleep();
  const { getJson } = api({
    edit: (jobs, _attempt, read) => {
      if (read === 1) stuck(jobs, 16, MERGE_STEP);
    },
  });
  const receipt = await selectCoverageArtifacts(options, { getJson, sleep });
  assert.equal(receipt.producers.length, 16);
  assert.equal(waits.length, 2, "one re-read for each attempt's listing that lagged");
});

test("the upload step itself still listed as running is refused after the re-reads, as the lag it is", async () => {
  for (const status of ["in_progress", "queued"]) {
    const { sleep, waits } = fakeSleep();
    const { getJson } = api({ edit: (jobs) => stuck(jobs, 16, UPLOAD_STEP, status) });
    await refused(selectCoverageArtifacts(options, { getJson, sleep }), "producer-step-unfinished");
    assert.equal(waits.length, STEP_REREADS, status + ": the record was given its re-reads");
  }
});

test("a failed or cancelled step, or a step not listed at all, is refused without waiting", async () => {
  for (const conclusion of ["failure", "cancelled", "skipped"]) {
    const { sleep, waits } = fakeSleep();
    const { getJson } = api({
      edit: (jobs) => {
        const job = jobs.find((item) => item.name === "Unit Tests (16/16)");
        job.steps.find((item) => item.name === MERGE_STEP).conclusion = conclusion;
      },
    });
    await refused(
      selectCoverageArtifacts(options, { getJson, sleep }),
      "producer-upload-incomplete"
    );
    assert.deepEqual(waits, [], conclusion);
  }
  const { sleep, waits } = fakeSleep();
  const { getJson } = api({
    edit: (jobs) => {
      const job = jobs.find((item) => item.name === "Unit Tests (16/16)");
      job.steps = job.steps.filter((item) => item.name !== MERGE_STEP);
    },
  });
  await refused(selectCoverageArtifacts(options, { getJson, sleep }), "producer-upload-incomplete");
  assert.deepEqual(waits, []);
});

test("a lagging step never stands in for a missing partial", async () => {
  const { sleep } = fakeSleep();
  const { getJson } = api({
    edit: (jobs) => stuck(jobs, 16, MERGE_STEP),
    artifacts: (artifact) => artifact.name !== "coverage-partial-1-16",
  });
  await refused(
    selectCoverageArtifacts(options, { getJson, sleep }),
    "producer-artifact-missing-or-ambiguous"
  );
});

test("a lagging step of a job that is not completed and successful is no reason to wait", async () => {
  const { sleep, waits } = fakeSleep();
  const { getJson } = api({
    edit: (jobs, attempt) => {
      const job = jobs.find((item) => item.name === "Unit Tests (16/16)");
      stuck(jobs, 16, MERGE_STEP);
      if (attempt === 2) Object.assign(job, { status: "in_progress", conclusion: null });
    },
  });
  await refused(
    selectCoverageArtifacts(options, { getJson, sleep }),
    "latest-producer-not-successful"
  );
  assert.deepEqual(waits, []);
});

test("only the lag refusal is written as an annotation of the job", () => {
  assert.equal(STEP_UNFINISHED, "V8_EVIDENCE_INCOMPLETE:producer-step-unfinished");
  assert.deepEqual(refusalOutput(new Error(STEP_UNFINISHED)), {
    stderr: STEP_UNFINISHED,
    stdout: "::error title=Coverage producer evidence::" + STEP_UNFINISHED,
  });
  // Every other refusal can come from the change under test: a log line, no annotation.
  for (const reason of [
    "producer-upload-incomplete",
    "producer-artifact-missing-or-ambiguous",
    "producer-matrix-mismatch",
    "producer-matrix-incomplete",
    "github-api-unavailable",
    "github-api-status",
    "usage-select-output-total",
  ]) {
    const marker = "V8_EVIDENCE_INCOMPLETE:" + reason;
    assert.deepEqual(refusalOutput(new Error(marker)), { stderr: marker, stdout: null }, reason);
  }
  // An unexpected exception: its message is never printed, and it is no lag either.
  assert.deepEqual(refusalOutput(new TypeError("token=secret")), {
    stderr: "V8_EVIDENCE_INCOMPLETE:local-evidence-unavailable",
    stdout: null,
  });
});

test("the command prints the refusal and, for any reason but the lag, no annotation", () => {
  // No arguments: the selector refuses at once, before any GitHub call.
  const result = spawnSync(process.execPath, ["scripts/ci/select-v8-coverage.mjs"], {
    cwd: root,
    encoding: "utf8",
    env: { PATH: process.env.PATH ?? "" },
  });
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stderr, /^V8_EVIDENCE_INCOMPLETE:usage-select-output-total$/m);
  assert.doesNotMatch(result.stdout, /::error/);
});

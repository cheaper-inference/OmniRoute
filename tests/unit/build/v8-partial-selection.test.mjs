// The Coverage job folds the partial each unit shard merged from its own coverage. Which partial
// stands for a shard follows the rule the raw artifacts followed: the latest attempt of the shard,
// successful, with its packaging, merge and upload steps done; a later failure is never replaced
// by an earlier success, and the receipt binds every job and artifact identity.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  selectCoverageArtifacts,
  verifyCoverageSelection,
} from "../../../scripts/ci/select-v8-coverage.mjs";

const root = resolve(fileURLToPath(new URL("../../../", import.meta.url)));
const candidateSha = spawnSync("git", ["rev-parse", "HEAD"], {
  cwd: root,
  encoding: "utf8",
}).stdout.trim();
const options = {
  repository: "cheaper-inference/OmniRoute",
  candidateSha,
  runHeadSha: "a".repeat(40),
  runId: "987654321",
  runAttempt: "2",
  total: 8,
  kind: "partial",
};
const PARTIAL_STEPS = [
  "Package successful shard coverage",
  "Merge shard coverage into a partial",
  "Upload shard partial coverage",
];
const time = (attempt, offset) =>
  "2026-11-29T12:" + String(attempt * 10 + offset).padStart(2, "0") + ":00.000Z";

function job(index, attempt, { conclusion = "success", steps = PARTIAL_STEPS } = {}) {
  return {
    id: attempt * 100 + index,
    run_id: Number(options.runId),
    run_attempt: attempt,
    head_sha: options.runHeadSha,
    name: "Unit Tests (" + index + "/8)",
    status: "completed",
    conclusion,
    started_at: time(attempt, 0),
    completed_at: time(attempt, 5),
    steps: steps.map((name) => ({
      name,
      status: "completed",
      conclusion: "success",
      started_at: time(attempt, 1),
      completed_at: time(attempt, 4),
    })),
  };
}
const artifact = (index, attempt, prefix = "coverage-partial") => ({
  id: attempt * 1000 + index,
  name: prefix + "-" + attempt + "-" + index,
  size_in_bytes: 100,
  expired: false,
  digest: "sha256:" + String(index).repeat(64),
  created_at: time(attempt, 3),
  workflow_run: { id: Number(options.runId), head_sha: options.runHeadSha },
});

/** Attempt 1 ran every shard; attempt 2 reran the shards listed in "rerun". */
function api({
  rerun = [8],
  firstFailed = rerun,
  jobs: shape = {},
  artifacts: extra = [],
  clones = [],
  editClone = () => {},
} = {}) {
  const jobs = { 1: [], 2: [] };
  const artifacts = [...extra];
  for (let index = 1; index <= 8; index++) {
    const failedFirst = firstFailed.includes(index);
    jobs[1].push(
      job(index, 1, { conclusion: failedFirst ? "failure" : "success", ...shape[1 + "-" + index] })
    );
    if (!failedFirst) artifacts.push(artifact(index, 1));
    if (rerun.includes(index)) {
      jobs[2].push(job(index, 2, shape[2 + "-" + index]));
      artifacts.push(artifact(index, 2));
    }
  }
  // A partial rerun: GitHub lists each retained success again under attempt 2, with a new job
  // id and run_attempt but the execution times of the original.
  for (const index of clones) {
    const clone = { ...structuredClone(jobs[1][index - 1]), id: 200 + index, run_attempt: 2 };
    editClone(clone);
    jobs[2].push(clone);
  }
  const run = {
    id: Number(options.runId),
    run_attempt: 2,
    head_sha: options.runHeadSha,
    run_started_at: time(2, 0),
    repository: { full_name: options.repository },
  };
  const prefix = "/repos/" + options.repository + "/actions/runs/" + options.runId;
  return async (route) => {
    const url = new URL(route, "https://api.github.com");
    if (url.pathname === prefix) return structuredClone(run);
    if (url.pathname === prefix + "/attempts/1")
      return { ...structuredClone(run), run_attempt: 1, run_started_at: time(1, 0) };
    const attempt = /\/attempts\/([12])\/jobs$/.exec(url.pathname)?.[1];
    if (attempt) return { total_count: jobs[attempt].length, jobs: structuredClone(jobs[attempt]) };
    assert.equal(url.pathname, prefix + "/artifacts", route);
    return { total_count: artifacts.length, artifacts: structuredClone(artifacts) };
  };
}
const refused = (getJson, reason) =>
  assert.rejects(selectCoverageArtifacts(options, { getJson }), {
    message: "V8_EVIDENCE_INCOMPLETE:" + reason,
  });

test("the chosen attempt of each shard names its partial, and the receipt binds it", async () => {
  const receipt = await selectCoverageArtifacts(options, { getJson: api() });
  assert.equal(receipt.policy, "v8-shard-partial-provenance-v1");
  assert.deepEqual(
    receipt.producers.map((producer) => producer.artifactName),
    [1, 2, 3, 4, 5, 6, 7]
      .map((index) => "coverage-partial-1-" + index)
      .concat("coverage-partial-2-8")
  );
  assert.deepEqual(receipt.producers.at(-1).producerAttempt, "2");
  assert.equal(verifyCoverageSelection(receipt, options).length, 8);
  // A partial receipt is not a raw one, and the other way round.
  assert.throws(() => verifyCoverageSelection(receipt, { ...options, kind: "raw" }), {
    message: "V8_EVIDENCE_INCOMPLETE:receipt-policy-invalid",
  });
  const renamed = structuredClone(receipt);
  renamed.producers[0].artifactName = "coverage-shard-1-1";
  assert.throws(() => verifyCoverageSelection(renamed, options), {
    message: "V8_EVIDENCE_INCOMPLETE:receipt-artifact-invalid",
  });
  assert.throws(() => verifyCoverageSelection(receipt, { ...options, kind: "other" }), {
    message: "V8_EVIDENCE_INCOMPLETE:coverage-kind-invalid",
  });
});

test("a superseded attempt is never chosen: its partial stays out of the receipt", async () => {
  // Shard 8 passed in attempt 1 and again in attempt 2: the attempt-2 partial stands for it.
  const receipt = await selectCoverageArtifacts(options, {
    getJson: api({ rerun: [8], firstFailed: [] }),
  });
  assert.equal(receipt.producers[7].artifactName, "coverage-partial-2-8");
  assert.equal(receipt.producers[7].artifactId, "2008");
  assert.ok(!receipt.producers.some((producer) => producer.artifactId === "1008"));
  // A later failure is never replaced by the earlier success.
  await refused(
    api({ rerun: [8], firstFailed: [], jobs: { "2-8": { conclusion: "failure" } } }),
    "latest-producer-not-successful"
  );
});

test("a producer without its partial, or without the steps that made it, is refused", async () => {
  // The raw artifact of the old workflow does not stand in for a missing partial.
  const getJson = api({ rerun: [], firstFailed: [] });
  const withoutPartial = async (route) => {
    const body = await getJson(route);
    if (!body.artifacts) return body;
    const artifacts = body.artifacts
      .filter((item) => item.name !== "coverage-partial-1-3")
      .concat(artifact(3, 1, "coverage-shard"));
    return { total_count: artifacts.length, artifacts };
  };
  await refused(withoutPartial, "producer-artifact-missing-or-ambiguous");
  for (const missing of PARTIAL_STEPS) {
    const steps = PARTIAL_STEPS.filter((name) => name !== missing);
    await refused(
      api({ rerun: [], firstFailed: [], jobs: { "1-5": { steps } } }),
      "producer-upload-incomplete"
    );
  }
  // A shard that never ran in any attempt leaves the matrix incomplete.
  const sevenShards = async (route) => {
    const body = await getJson(route);
    if (!body.jobs) return body;
    const jobs = body.jobs.filter((item) => item.name !== "Unit Tests (6/8)");
    return { total_count: jobs.length, jobs };
  };
  await refused(sevenShards, "producer-matrix-incomplete");
});

test("a partial rerun keeps the retained producers and their partials, not GitHub's clones", async () => {
  const clones = [1, 2, 3, 4, 5, 6, 7];
  const receipt = await selectCoverageArtifacts(options, { getJson: api({ clones }) });
  assert.deepEqual(
    receipt.producers.map((producer) => producer.producerAttempt),
    ["1", "1", "1", "1", "1", "1", "1", "2"]
  );
  assert.deepEqual(
    receipt.producers.map((producer) => producer.jobId),
    ["101", "102", "103", "104", "105", "106", "107", "208"]
  );
  assert.deepEqual(
    receipt.producers.map((producer) => producer.artifactName),
    [1, 2, 3, 4, 5, 6, 7]
      .map((index) => "coverage-partial-1-" + index)
      .concat("coverage-partial-2-8")
  );
  // A clone whose history differs from the job it stands for, or that failed, is refused.
  await refused(
    api({ clones, editClone: (clone) => (clone.steps[1].completed_at = time(1, 2)) }),
    "retained-producer-history-mismatch"
  );
  await refused(
    api({ clones, editClone: (clone) => (clone.conclusion = "failure") }),
    "latest-producer-not-successful"
  );
});

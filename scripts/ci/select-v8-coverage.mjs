import { execFileSync } from "node:child_process";
import { appendFile, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

// What a producer publishes, by kind. "partial": the aggregate each unit shard merges from its
// own coverage (prepare-v8-coverage.mjs merge-shard), what the Coverage job folds. "raw": the
// sealed raw artifact of a shard, what "prepare" folds; green shards no longer upload it in CI.
// The policy is the receipt's, so a receipt of one kind never admits artifacts of the other.
const KINDS = {
  raw: {
    policy: "v8-shard-provenance-v1",
    artifact: "coverage-shard",
    steps: ["Package successful shard coverage", "Upload complete shard coverage"],
  },
  partial: {
    policy: "v8-shard-partial-provenance-v1",
    artifact: "coverage-partial",
    steps: [
      "Package successful shard coverage",
      "Merge shard coverage into a partial",
      "Upload shard partial coverage",
    ],
  },
};
const SHA = /^[a-f0-9]{40}$/;
const DIGEST = /^sha256:[a-f0-9]{64}$/;
const MAX_ATTEMPTS = 50;
const PAGE_SIZE = 100;
const MAX_RECORDS = 1000;
/**
 * GitHub's jobs listing can keep a step of a completed job as queued or in_progress for minutes:
 * on run 46956868145 (b178, 2026-12-02) "Merge shard coverage into a partial" of shard 16 stayed
 * in_progress inside a job already completed/success whose upload step had completed, and a
 * re-run of Coverage alone read the same record. Such a listing is read again, STEP_REREADS
 * times at most in the whole selection, STEP_REREAD_DELAY_MS apart (45 s in all).
 */
export const STEP_REREADS = 3;
export const STEP_REREAD_DELAY_MS = 15_000;
/** Step statuses of a step GitHub has not recorded as done (completed is the only other). */
const UNFINISHED_STEP = new Set(["queued", "in_progress", "pending", "waiting"]);
const PRODUCER_JOB = /^Unit Tests \(([1-9][0-9]*)\/([1-9][0-9]*)\)$/;
const realSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
/**
 * The one refusal that says GitHub's record lags behind the run, not that the run or this
 * workflow is wrong: a producer job completed with success whose upload step is still listed as
 * not done after the re-reads (requireProducerSteps). Only this reason is written as an
 * annotation of the job (refusalOutput), and only it is infrastructure for the merge queue
 * (scripts/merge-queue/classify.mjs, COVERAGE_EVIDENCE_RE). Every other reason (a step or an
 * artifact missing or renamed, a matrix mismatch, an API refusal, an unexpected exception) is a
 * Coverage failure like any other, blamed on the change that causes it.
 */
export const STEP_UNFINISHED = "V8_EVIDENCE_INCOMPLETE:producer-step-unfinished";

function requireEvidence(condition, reason) {
  if (!condition) throw new Error(`V8_EVIDENCE_INCOMPLETE:${reason}`);
}

/** The producer kind of a selection; "raw" when none is named. */
export function coverageKind(kind = "raw") {
  requireEvidence(Object.hasOwn(KINDS, kind), "coverage-kind-invalid");
  return KINDS[kind];
}

function id(value) {
  const text = String(value ?? "");
  requireEvidence(/^[1-9][0-9]*$/.test(text), "identity-invalid");
  requireEvidence(BigInt(text) <= BigInt(Number.MAX_SAFE_INTEGER), "identity-out-of-range");
  return text;
}

function binding(options) {
  const { repository, candidateSha, runHeadSha, total } = options;
  requireEvidence(
    typeof repository === "string" &&
      /^[\w.-]+\/[\w.-]+$/.test(repository) &&
      !repository.split("/").some((part) => part === "." || part === ".."),
    "repository-invalid"
  );
  requireEvidence(SHA.test(candidateSha ?? "") && SHA.test(runHeadSha ?? ""), "sha-invalid");
  requireEvidence(Number.isSafeInteger(total) && total > 0 && total <= 256, "matrix-invalid");
  const runId = id(options.runId);
  const consumerAttempt = id(options.runAttempt);
  requireEvidence(Number(consumerAttempt) <= MAX_ATTEMPTS, "attempt-limit");
  return { repository, candidateSha, runHeadSha, runId, consumerAttempt, total };
}

function time(value) {
  requireEvidence(
    typeof value === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/.test(value),
    "timestamp-invalid"
  );
  const parsed = Date.parse(value);
  requireEvidence(Number.isFinite(parsed) && parsed >= 0, "timestamp-invalid");
  return parsed;
}

export function resolveCoverageContext(env, event, checkoutSha) {
  const candidateSha = env.GITHUB_SHA;
  requireEvidence(
    SHA.test(candidateSha ?? "") && checkoutSha === candidateSha,
    "checkout-sha-mismatch"
  );
  requireEvidence(
    event?.repository?.full_name === env.GITHUB_REPOSITORY,
    "event-repository-mismatch"
  );
  const name = env.GITHUB_EVENT_NAME;
  requireEvidence(
    ["pull_request", "push", "workflow_dispatch", "merge_group"].includes(name),
    "event-unsupported"
  );
  let runHeadSha = candidateSha;
  if (name === "pull_request") {
    const pr = event.pull_request;
    const number = id(pr?.number ?? event.number);
    requireEvidence(env.GITHUB_REF === `refs/pull/${number}/merge`, "pr-ref-mismatch");
    requireEvidence(pr?.base?.repo?.full_name === env.GITHUB_REPOSITORY, "pr-repository-mismatch");
    runHeadSha = pr?.head?.sha;
    requireEvidence(SHA.test(runHeadSha ?? ""), "pr-head-sha-missing");
  } else if (name === "push") {
    requireEvidence(
      event.after === candidateSha && event.ref === env.GITHUB_REF,
      "push-sha-mismatch"
    );
  } else if (name === "merge_group") {
    requireEvidence(event.merge_group?.head_sha === candidateSha, "merge-group-sha-mismatch");
  }
  return {
    repository: env.GITHUB_REPOSITORY,
    candidateSha,
    runHeadSha,
    runId: id(env.GITHUB_RUN_ID),
    runAttempt: id(env.GITHUB_RUN_ATTEMPT),
  };
}

/** The receipt keeps producer attempts intact; the consumer attempt is separate. */
export function verifyCoverageSelection(receipt, options) {
  const expected = binding(options);
  const kind = coverageKind(options.kind);
  requireEvidence(
    receipt?.schemaVersion === 1 && receipt.policy === kind.policy,
    "receipt-policy-invalid"
  );
  requireEvidence(
    Object.entries(expected).every(([key, value]) => receipt[key] === value),
    "receipt-identity-mismatch"
  );
  requireEvidence(
    Array.isArray(receipt.producers) && receipt.producers.length === expected.total,
    "receipt-matrix-incomplete"
  );
  requireEvidence(
    receipt.producers.every((producer) => producer && typeof producer === "object"),
    "receipt-producer-invalid"
  );
  const producers = [...receipt.producers].sort((a, b) => a.index - b.index);
  const jobs = new Set();
  const artifacts = new Set();
  for (const [offset, producer] of producers.entries()) {
    requireEvidence(producer?.index === offset + 1, "receipt-shard-duplicate-or-missing");
    const attempt = id(producer.producerAttempt);
    const jobId = id(producer.jobId);
    const artifactId = id(producer.artifactId);
    requireEvidence(
      producer.producerAttempt === attempt && Number(attempt) <= Number(expected.consumerAttempt),
      "receipt-attempt-invalid"
    );
    requireEvidence(!jobs.has(jobId) && !artifacts.has(artifactId), "receipt-producer-duplicate");
    jobs.add(jobId);
    artifacts.add(artifactId);
    requireEvidence(
      producer.artifactName === `${kind.artifact}-${attempt}-${producer.index}` &&
        DIGEST.test(producer.artifactDigest ?? ""),
      "receipt-artifact-invalid"
    );
    const start = time(producer.jobStartedAt);
    const end = time(producer.jobCompletedAt);
    const created = time(producer.artifactCreatedAt);
    const attemptStart = time(producer.attemptStartedAt);
    const nextStart =
      producer.nextAttemptStartedAt === null ? Infinity : time(producer.nextAttemptStartedAt);
    requireEvidence(
      attemptStart <= start &&
        start <= created &&
        created <= end &&
        end <= nextStart &&
        attemptStart < nextStart,
      "receipt-artifact-outside-job"
    );
  }
  return producers;
}

async function get(getJson, route) {
  try {
    return await getJson(route);
  } catch {
    // HTTP bodies and thrown messages may contain authorization or environment data.
    throw new Error("V8_EVIDENCE_INCOMPLETE:github-api-unavailable");
  }
}

async function list(getJson, route, field) {
  const records = [];
  const seen = new Set();
  let total;
  for (let page = 1; page <= MAX_RECORDS / PAGE_SIZE; page++) {
    const body = await get(getJson, `${route}?per_page=${PAGE_SIZE}&page=${page}`);
    requireEvidence(
      Number.isSafeInteger(body?.total_count) &&
        body.total_count >= 0 &&
        body.total_count <= MAX_RECORDS,
      "api-inventory-limit"
    );
    if (total === undefined) total = body.total_count;
    requireEvidence(
      body.total_count === total && Array.isArray(body[field]) && body[field].length <= PAGE_SIZE,
      "api-inventory-drift"
    );
    requireEvidence(body[field].length > 0 || records.length === total, "api-inventory-incomplete");
    for (const record of body[field]) {
      const key = id(record?.id);
      requireEvidence(!seen.has(key), "api-inventory-duplicate");
      seen.add(key);
      records.push(record);
    }
    requireEvidence(records.length <= total, "api-inventory-drift");
    if (records.length === total) return records;
  }
  throw new Error("V8_EVIDENCE_INCOMPLETE:api-page-limit");
}

function attemptStart(run, expected, attempt) {
  requireEvidence(
    id(run?.id) === expected.runId &&
      id(run.run_attempt) === String(attempt) &&
      run.head_sha === expected.runHeadSha &&
      run.repository?.full_name === expected.repository,
    "workflow-run-mismatch"
  );
  return time(run.run_started_at);
}

function executionFingerprint(job) {
  return JSON.stringify({
    name: job.name,
    headSha: job.head_sha,
    status: job.status,
    conclusion: job.conclusion,
    startedAt: job.started_at,
    completedAt: job.completed_at,
    steps: job.steps.map((step) => ({
      number: step.number ?? null,
      name: step.name,
      status: step.status,
      conclusion: step.conclusion,
      startedAt: step.started_at,
      completedAt: step.completed_at,
    })),
  });
}

/** A producer step GitHub still lists as not done: queued or running, no conclusion yet. */
function unfinished(step) {
  return (
    UNFINISHED_STEP.has(step?.status) && (step.conclusion === null || step.conclusion === undefined)
  );
}

/**
 * A job of the listing that GitHub reports completed/success while one of the steps `kind` reads
 * is still listed as not done: a record behind the job it belongs to (STEP_REREADS).
 */
function lagsBehindItsJob(job, kind) {
  return (
    PRODUCER_JOB.test(job?.name ?? "") &&
    job.status === "completed" &&
    job.conclusion === "success" &&
    Array.isArray(job.steps) &&
    job.steps.some((step) => kind.steps.includes(step?.name) && unfinished(step))
  );
}

/**
 * The steps of successful producer `job` that made and uploaded its artifact, each listed once
 * and done. A step GitHub still lists as not done (after the re-reads, STEP_REREADS) is accepted
 * when it is not the upload step: the job concluded success, and a job concludes only after its
 * steps ended, a failed one making it fail; the upload step has completed with success, and the
 * artifact it uploaded is required further on (producer-artifact-missing-or-ambiguous). The upload
 * step itself still listed as not done is refused as STEP_UNFINISHED; a step that concluded
 * anything but success, or a missing one, as producer-upload-incomplete.
 * That acceptance rests on how .github/workflows/ci.yml writes these steps in the Unit Tests job
 * ("Package successful shard coverage", "Merge shard coverage into a partial", "Upload shard
 * partial coverage", around lines 1489-1529): none of them has continue-on-error or an if:, so
 * a failure of any of them fails the job; the upload has if-no-files-found: error; and the
 * Coverage job's combine (prepare-v8-coverage.mjs) checks each partial against the sealed
 * manifest it carries. A change to any of those must revisit this rule.
 */
function requireProducerSteps(job, kind) {
  const upload = kind.steps.at(-1);
  for (const name of kind.steps) {
    const steps = job.steps.filter((step) => step.name === name);
    requireEvidence(steps.length === 1, "producer-upload-incomplete");
    const [step] = steps;
    if (step.status === "completed") {
      requireEvidence(step.conclusion === "success", "producer-upload-incomplete");
    } else {
      requireEvidence(unfinished(step), "producer-upload-incomplete");
      requireEvidence(name !== upload, "producer-step-unfinished"); // STEP_UNFINISHED
    }
  }
}

export async function selectCoverageArtifacts(options, { getJson, sleep = realSleep }) {
  const expected = binding(options);
  const kind = coverageKind(options.kind);
  const prefix = `/repos/${expected.repository}/actions/runs/${expected.runId}`;
  const run = await get(getJson, prefix);
  const selected = new Map();
  const retained = new Map();
  let laterAttemptStart = Infinity;
  let rereadsLeft = STEP_REREADS;
  for (
    let attempt = Number(expected.consumerAttempt);
    attempt >= 1 && selected.size < expected.total;
    attempt--
  ) {
    const metadata =
      attempt === Number(expected.consumerAttempt)
        ? run
        : await get(getJson, `${prefix}/attempts/${attempt}`);
    const started = attemptStart(metadata, expected, attempt);
    requireEvidence(started < laterAttemptStart, "attempt-time-ambiguous");
    const route = `${prefix}/attempts/${attempt}/jobs`;
    let jobs = await list(getJson, route, "jobs");
    while (rereadsLeft > 0 && jobs.some((job) => lagsBehindItsJob(job, kind))) {
      rereadsLeft -= 1;
      await sleep(STEP_REREAD_DELAY_MS);
      jobs = await list(getJson, route, "jobs");
    }
    const attemptIndices = new Set();
    for (const job of jobs) {
      const match = PRODUCER_JOB.exec(job.name ?? "");
      if (!match) continue;
      const index = Number(match[1]);
      requireEvidence(
        Number(match[2]) === expected.total && index <= expected.total,
        "producer-matrix-mismatch"
      );
      requireEvidence(!attemptIndices.has(index), "producer-job-ambiguous");
      attemptIndices.add(index);
      requireEvidence(
        id(job.run_id) === expected.runId &&
          job.head_sha === expected.runHeadSha &&
          (job.run_attempt === undefined || id(job.run_attempt) === String(attempt)),
        "producer-job-identity-mismatch"
      );
      if (selected.has(index)) continue;
      // A later failure must never be replaced by an earlier successful producer.
      requireEvidence(
        job.status === "completed" && job.conclusion === "success",
        "latest-producer-not-successful"
      );
      requireEvidence(
        Array.isArray(job.steps) && job.steps.every((step) => step && typeof step === "object"),
        "producer-steps-invalid"
      );
      requireProducerSteps(job, kind);
      const jobStart = time(job.started_at);
      const jobEnd = time(job.completed_at);
      requireEvidence(jobStart <= jobEnd && jobEnd <= laterAttemptStart, "producer-time-invalid");
      const fingerprint = executionFingerprint(job);
      requireEvidence(
        !retained.has(index) || retained.get(index) === fingerprint,
        "retained-producer-history-mismatch"
      );
      if (jobStart < started) {
        // A partial rerun clones successful jobs under new IDs/run_attempt values.
        // Match their execution details against the original attempt before use.
        requireEvidence(attempt > 1 && jobEnd <= started, "retained-producer-time-ambiguous");
        retained.set(index, fingerprint);
        continue;
      }
      selected.set(index, {
        job,
        attempt,
        attemptStartedAt: metadata.run_started_at,
        nextAttemptStartedAt: Number.isFinite(laterAttemptStart)
          ? new Date(laterAttemptStart).toISOString()
          : null,
      });
    }
    laterAttemptStart = started;
  }
  requireEvidence(selected.size === expected.total, "producer-matrix-incomplete");
  const artifacts = await list(getJson, `${prefix}/artifacts`, "artifacts");
  const producers = [];
  for (let index = 1; index <= expected.total; index++) {
    const { job, attempt, attemptStartedAt, nextAttemptStartedAt } = selected.get(index);
    const name = `${kind.artifact}-${attempt}-${index}`;
    const matches = artifacts.filter((artifact) => artifact.name === name);
    requireEvidence(matches.length === 1, "producer-artifact-missing-or-ambiguous");
    const artifact = matches[0];
    requireEvidence(
      artifact.expired === false &&
        Number.isSafeInteger(artifact.size_in_bytes) &&
        artifact.size_in_bytes > 0 &&
        DIGEST.test(artifact.digest ?? ""),
      "producer-artifact-unavailable"
    );
    requireEvidence(
      id(artifact.workflow_run?.id) === expected.runId &&
        artifact.workflow_run.head_sha === expected.runHeadSha,
      "producer-artifact-identity-mismatch"
    );
    const created = time(artifact.created_at);
    requireEvidence(
      time(job.started_at) <= created && created <= time(job.completed_at),
      "producer-artifact-outside-job"
    );
    producers.push({
      index,
      producerAttempt: String(attempt),
      jobId: id(job.id),
      artifactId: id(artifact.id),
      artifactName: name,
      artifactDigest: artifact.digest,
      jobStartedAt: job.started_at,
      jobCompletedAt: job.completed_at,
      artifactCreatedAt: artifact.created_at,
      attemptStartedAt,
      nextAttemptStartedAt,
    });
  }
  const receipt = { schemaVersion: 1, policy: kind.policy, ...expected, producers };
  verifyCoverageSelection(receipt, options);
  return receipt;
}

async function main() {
  const [output, total, kind = "raw"] = process.argv.slice(2);
  requireEvidence(
    (process.argv.length === 4 || process.argv.length === 5) && output,
    "usage-select-output-total"
  );
  coverageKind(kind);
  const env = process.env;
  const event = JSON.parse(await readFile(env.GITHUB_EVENT_PATH, "utf8"));
  const checkoutSha = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  const context = resolveCoverageContext(env, event, checkoutSha);
  requireEvidence(
    typeof env.GITHUB_TOKEN === "string" && env.GITHUB_TOKEN.length > 0,
    "github-token-missing"
  );
  const getJson = async (route) => {
    const response = await fetch(new URL(route, "https://api.github.com"), {
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        "X-GitHub-Api-Version": "2022-11-28",
      },
      signal: AbortSignal.timeout(15_000),
      redirect: "error",
    });
    requireEvidence(response.ok, "github-api-status");
    return response.json();
  };
  const receipt = await selectCoverageArtifacts(
    { ...context, total: Number(total), kind },
    { getJson }
  );
  await writeFile(output, JSON.stringify(receipt, null, 2) + "\n", { flag: "wx" });
  const artifactIds = receipt.producers.map((producer) => producer.artifactId).join(",");
  await appendFile(env.GITHUB_OUTPUT, `artifact_ids=${artifactIds}\n`);
  console.log(
    JSON.stringify({
      status: "COMPLETE",
      ...context,
      producerAttempts: receipt.producers.map((producer) => producer.producerAttempt),
      artifactIds,
    })
  );
}

/**
 * What the command prints for a refusal `error`: the reason on stderr, always; and, for
 * STEP_UNFINISHED only, the same marker as an annotation of the job (a workflow command on
 * stdout), which is what the merge queue reads to take the infrastructure path. Any other
 * reason, an unexpected exception included, gets no annotation: a Coverage failure as before.
 * @returns {{stderr: string, stdout: string|null}}
 */
export function refusalOutput(error) {
  const reason = /^V8_EVIDENCE_INCOMPLETE:[a-z-]+$/.test(error?.message ?? "")
    ? error.message
    : "V8_EVIDENCE_INCOMPLETE:local-evidence-unavailable";
  return {
    stderr: reason,
    stdout:
      reason === STEP_UNFINISHED ? `::error title=Coverage producer evidence::${reason}` : null,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((error) => {
    const { stderr, stdout } = refusalOutput(error);
    console.error(stderr);
    if (stdout) console.log(stdout);
    process.exitCode = 1;
  });
}

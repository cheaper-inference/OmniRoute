// scripts/merge-queue/classify.mjs — WP1 (pure). Plan §3.5: base-red vs PR-red vs infra.
//
// A red candidate is classified from normalized failure signatures (one per failing run). The
// base-red verdict needs POSITIVE evidence: a CI run of the same profile on the bare base SHA
// (contracts.baseCheckRef) that fails the same checks with the same failing tests/gates.

/**
 * @typedef {import("./checks.mjs").CheckRun} CheckRun
 * @typedef {import("./contracts.mjs").FailureSignature} FailureSignature
 * @typedef {import("./contracts.mjs").BaseCheck} BaseCheck
 */

/**
 * @typedef {object} Annotation      normalized by github.listCheckRunAnnotations
 * @property {string|null} path
 * @property {string|null} title
 * @property {string} message
 * @property {string} level          notice | warning | failure
 */

/** Messages GitHub/runners emit when the machine, not the code, failed. */
const INFRA_PATTERNS = [
  /runner has received a shutdown signal/i,
  /lost communication with the server/i,
  /the hosted runner encountered an error/i,
  /the self-hosted runner .* (?:is offline|was lost|stopped)/i,
  /CreateArtifact[\s\S]{0,200}\b404\b|\b404\b[\s\S]{0,200}CreateArtifact/i,
  /no space left on device/i,
  /the job was not acquired by runner/i,
];

/**
 * What scripts/ci/select-v8-coverage.mjs writes as an annotation of the Coverage job when GitHub's
 * record of a unit shard lags behind the job (STEP_UNFINISHED there): the job completed with
 * success, but after the selector's bounded re-reads its upload step is still listed as not done.
 * On b177 and b178 (2026-12-02, run 46956868145) every shard had passed and uploaded its partial,
 * the jobs listing still showed a step of shard 16 in_progress, and a re-run of the failed jobs
 * read the same record: a red that says nothing about the code. Only that one reason, as the
 * whole message of a failure annotation on COVERAGE_CHECK, is infrastructure. Every other
 * V8_EVIDENCE_INCOMPLETE reason (a step or artifact renamed or missing, a matrix mismatch, an API
 * refusal, an exception in the selector) can come from the change under test, so it stays a
 * Coverage failure on the blame path: an infra reading would retry it, then pause the queue, and
 * blame nobody. Next to an annotation naming a real failure, the failure stays the PR's too.
 */
const COVERAGE_EVIDENCE_RE = /^V8_EVIDENCE_INCOMPLETE:producer-step-unfinished$/;
const COVERAGE_CHECK = "Coverage";

/** Generic GitHub annotations that say a job failed/was cancelled without naming a test. */
const GENERIC_PATTERNS = [
  /^process completed with exit code \d+\.?$/i,
  /^the operation was canceled\.?$/i,
  /^the job (?:running on runner .* )?has exceeded the maximum execution time/i,
];

const ANSI_RE = /\u001b\[[0-9;?]*[ -/]*[@-~]/g;
// Reporter timing only: a parenthesized duration at the end of a line ("(12ms)", "(1.5s)",
// node:test / mocha style), or a bare one ending a line that starts with a pass/fail mark
// ("✓ name 12ms", vitest style). Numbers inside a test title are part of its identity.
const TRAILING_PAREN_DURATION_RE = /(?:\s*\(\s*\d+(?:\.\d+)?\s?(?:ms|s|m|min)\s*\))+\s*$/i;
const REPORTER_MARK_RE = /^\s*[✔✖✓✗×]\s*/;
const TRAILING_BARE_DURATION_RE = /\s+\d+(?:\.\d+)?\s?(?:ms|s)\s*$/i;
const SHARD_SUFFIX_RE = /\s*\(\s*\d+\s*\/\s*\d+\s*\)\s*$/;
const KEY_SEPARATOR = " | ";
const keyParts = (key) => (key ? key.split(KEY_SEPARATOR) : []);

const text = (v) => String(v ?? "");
const isFailureLevel = (a) => text(a?.level).toLowerCase() === "failure";

function annotationText(a) {
  return `${text(a?.title)}\n${text(a?.message)}`;
}

function isInfraText(s) {
  return INFRA_PATTERNS.some((re) => re.test(s));
}

function isGenericAnnotation(a) {
  const msg = text(a?.message).trim();
  return GENERIC_PATTERNS.some((re) => re.test(msg));
}

/** The Coverage job's evidence-gap annotation (COVERAGE_EVIDENCE_RE) on run `run`. */
function isCoverageEvidenceGap(run, a) {
  return (
    normalizeCheckName(run?.name) === COVERAGE_CHECK &&
    isFailureLevel(a) &&
    COVERAGE_EVIDENCE_RE.test(text(a?.message).trim())
  );
}

/**
 * Failure annotations of run `run` that point at a real test/gate (not infra, not generic job
 * noise, not the Coverage job's evidence gap).
 */
function specificFailures(annotations, run) {
  return (annotations ?? []).filter(
    (a) =>
      isFailureLevel(a) &&
      !isInfraText(annotationText(a)) &&
      !isGenericAnnotation(a) &&
      !isCoverageEvidenceGap(run, a)
  );
}

/**
 * Positive evidence of an infrastructure failure for one run: runner lost / shutdown signal,
 * "lost communication with the server", `CreateArtifact` 404, "No space left on device",
 * startup_failure, job-level timed_out, cancelled without any failure annotation, or the Coverage
 * job's evidence gap (COVERAGE_EVIDENCE_RE).
 * Any failure annotation naming a real test/gate wins over infra evidence (not infra).
 * @param {CheckRun} run
 * @param {Annotation[]} annotations
 */
export function isInfraFailure(run, annotations) {
  if (specificFailures(annotations, run).length > 0) return false;
  if ((annotations ?? []).some((a) => isCoverageEvidenceGap(run, a))) return true;
  const conclusion = run?.conclusion;
  if (conclusion === "startup_failure" || conclusion === "timed_out") return true;
  if (conclusion === "cancelled") return true;
  const haystack = [
    ...(annotations ?? []).map(annotationText),
    text(run?.output?.title),
    text(run?.output?.summary),
    text(run?.output?.text),
  ].join("\n");
  return isInfraText(haystack);
}

/** What GitHub writes on a job that hit its `timeout-minutes` (the duration varies). */
const MAX_EXECUTION_TIME_RE = /has exceeded the maximum execution time/i;

/**
 * The run has the shape of a job that hit its time limit: conclusion `timed_out`, or `cancelled`
 * with GitHub's "exceeded the maximum execution time" annotation. A plain cancel (superseded run,
 * manual cancel), `startup_failure` and any runner-loss text are never hang-shaped. Repeated on
 * every attempt this points at a hanging test, not at the machine (tick.onRepeatedHang);
 * isInfraFailure still counts the first occurrence as infrastructure.
 * @param {CheckRun} run
 * @param {Annotation[]} annotations
 */
export function isHangShaped(run, annotations) {
  const conclusion = run?.conclusion;
  if (conclusion !== "timed_out" && conclusion !== "cancelled") return false;
  const haystack = [
    ...(annotations ?? []).map(annotationText),
    text(run?.output?.title),
    text(run?.output?.summary),
    text(run?.output?.text),
  ].join("\n");
  if (isInfraText(haystack)) return false;
  if (conclusion === "timed_out") return true;
  return (annotations ?? []).some((a) => MAX_EXECUTION_TIME_RE.test(annotationText(a)));
}

/**
 * One signature per hang-shaped run: `key` "" (a hang names no failing test), so it matches a
 * base check by check name only (classifyRed's both-keys-empty rule), and `hang: true`.
 * @param {CheckRun[]} failures
 * @param {Object<number, Annotation[]>} annotationsByRunId
 * @returns {FailureSignature[]}
 */
export function hangSignatures(failures, annotationsByRunId) {
  return (failures ?? [])
    .filter((run) => isHangShaped(run, annotationsByRunId?.[run?.id] ?? []))
    .map((run) => ({ check: normalizeCheckName(run?.name), key: "", infra: false, hang: true }));
}

function stripReporterTiming(line) {
  let out = line.replace(TRAILING_PAREN_DURATION_RE, "");
  if (REPORTER_MARK_RE.test(out)) {
    out = out.replace(REPORTER_MARK_RE, "").replace(TRAILING_BARE_DURATION_RE, "");
  }
  return out;
}

/** Lower-case, no ANSI codes, no reporter durations, collapsed whitespace. */
export function normalizeKeyPart(value) {
  return text(value)
    .replace(ANSI_RE, "")
    .toLowerCase()
    .split(/\r?\n/)
    .map(stripReporterTiming)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

/** "Unit Tests (3/8)" → "Unit Tests": shard suffixes move between base and candidate. */
export function normalizeCheckName(name) {
  return text(name).replace(SHARD_SUFFIX_RE, "").trim();
}

/**
 * Steps that prepare a job instead of judging the code, by the name GitHub reports (the step's
 * `name:`, or "Run <action or command>" without one): the runner's own steps, checkout, tool
 * setup, dependency install, caches, artifact transfers, and steps that run a container image
 * (a pull from a registry: "hadolint (Dockerfile)" of ci.yml's Lint job). They fail on the
 * network or the runner, so a job that failed in one of them may pass when it runs again; a real
 * finding of such a step gets the re-run too.
 */
const SETUP_STEP_PATTERNS = [
  /^(?:set up job|complete job)$/i,
  /^post /i,
  /^(?:initialize|stop) containers$/i,
  /\bcheckout\b/i,
  /\bset[ -]?up\b/i, // "Setup Node", "Set up Python", actions/setup-node
  /\bnpm[ -]ci\b|\bnpm install\b/i, // "npm ci", ./.github/actions/npm-ci-retry
  /\bcache\b/i,
  /\b(?:upload|download)-artifact\b/i,
  /^(?:install|prepare|restore|download|upload)\b/i,
  /hadolint|\bdocker\b/i, // a container image: "hadolint (Dockerfile)", "Run docker run …"
];

/** True when `name` is the name of a preparation step (SETUP_STEP_PATTERNS). */
export function isSetupStep(name) {
  const step = text(name).trim();
  return SETUP_STEP_PATTERNS.some((re) => re.test(step));
}

/**
 * What GitHub writes on a job whose step hit the step's own `timeout-minutes`: "The action
 * '<step>' has timed out after N minutes." The job then concludes `failure`, like a step that
 * failed on its own verdict.
 */
const STEP_TIMED_OUT_RE = /has timed out after \d+ minutes?/i;

/**
 * True when a step of failed run `run` hit the step's own time limit (STEP_TIMED_OUT_RE in an
 * annotation or in the run's output).
 * @param {CheckRun} run
 * @param {Annotation[]} annotations
 */
export function isStepTimeout(run, annotations) {
  const haystack = [
    ...(annotations ?? []).map(annotationText),
    text(run?.output?.title),
    text(run?.output?.summary),
    text(run?.output?.text),
  ].join("\n");
  return STEP_TIMED_OUT_RE.test(haystack);
}

/**
 * The checks of red candidate `failures` whose failure a re-run cannot change
 * (config.deterministicChecks, tick.rerunApplies): a failure of a listed check, compared as
 * extractSignatures names it (no shard suffix), that
 *  - concluded exactly `failure` (a cancelled, timed out or never started job says nothing about
 *    the code);
 *  - the classifier does not read as infrastructure (`signatures`, one per failure, as
 *    extractSignatures returns them);
 *  - failed in a step of the job's own: `failedSteps` (check run id → the names of the job's
 *    failed steps, github.normalizeWorkflowJob) names at least one and none is a preparation
 *    step (isSetupStep). A job whose failed steps are unknown is not deterministic;
 *  - did not fail because a step hit the step's own time limit (isStepTimeout on
 *    `annotationsByRunId`, the annotations the signatures were built from): a slow runner, not
 *    the code.
 * A job that hit the JOB's time limit never gets here: it concludes `cancelled` or `timed_out`
 * (isHangShaped), not `failure`.
 * @param {{failures: CheckRun[], signatures: FailureSignature[], checks: string[],
 *          failedSteps?: Map<number, string[]>,
 *          annotations?: Object<number, Annotation[]>}} input
 * @returns {string[]} the names of those checks, without shard suffix, each once
 */
export function deterministicFailures({ failures, signatures, checks, failedSteps, annotations }) {
  const listed = new Set((checks ?? []).map(normalizeCheckName));
  const names = new Set();
  (failures ?? []).forEach((run, i) => {
    const name = normalizeCheckName(run?.name);
    if (!listed.has(name)) return;
    if (ownStepFailure(run, signatures?.[i], failedSteps, annotations)) names.add(name);
  });
  return [...names];
}

/**
 * The tests of failed run `run` failed in a step of the job's own (deterministicFailures): it
 * concluded exactly `failure`, its `signature` is not infrastructure, `failedSteps` names at
 * least one failed step and none is a preparation step, and no step hit its own time limit.
 */
function ownStepFailure(run, signature, failedSteps, annotations) {
  if (run?.conclusion !== "failure" || signature?.infra) return false;
  if (isStepTimeout(run, annotations?.[run?.id] ?? [])) return false;
  const steps = failedSteps?.get(run?.id) ?? [];
  return steps.length > 0 && !steps.some(isSetupStep);
}

/**
 * The line scripts/ci/run-tests-with-retry.mjs prints with the verdict of its second run
 * (`publish`), followed by that result as JSON on the same line.
 */
const RETRY_RESULT_MARK = "[test-retry] result: ";
/** The annotation titles of that script that say a failure was confirmed, or was not. */
const FAILED_TWICE_TITLE = "test failed twice";
const PASSED_ON_RETRY_TITLE = "test passed on retry";
const RETRY_INCONCLUSIVE_TITLE = "test retry inconclusive";
/** How an `::error::` workflow command appears in the job log. */
const ERROR_COMMAND = "##[error]";
const titleOf = (a) => text(a?.title).trim().toLowerCase();

/**
 * The result run-tests-with-retry.mjs printed in a job log (`logText`, as readJobLogTail returns
 * its end): the JSON object after the LAST line that carries RETRY_RESULT_MARK. Null when no line
 * carries it, or when the last one does not end in a JSON object (a line cut short, or a test
 * that printed the mark): the last mark decides, an earlier one is never read instead.
 * @param {string} logText
 * @returns {object|null}
 */
export function retryResultOf(logText) {
  const lines = text(logText).split("\n");
  const at = lastIndexWhere(lines, (line) => line.includes(RETRY_RESULT_MARK));
  return at === -1 ? null : resultOfLine(lines[at]);
}

/** The JSON object after RETRY_RESULT_MARK on `line`, or null. */
function resultOfLine(line) {
  try {
    const result = JSON.parse(
      line.slice(line.indexOf(RETRY_RESULT_MARK) + RETRY_RESULT_MARK.length)
    );
    return result && typeof result === "object" && !Array.isArray(result) ? result : null;
  } catch {
    return null;
  }
}

/** Index of the last item of `list` that `accept` takes, or -1. */
function lastIndexWhere(list, accept) {
  for (let i = list.length - 1; i >= 0; i--) {
    if (accept(list[i])) return i;
  }
  return -1;
}

/**
 * True when `result` (retryResultOf) is the verdict `confirmed` of a second run that took
 * place: `retried`, at least one test in `failedTwice`, none in `passedOnRetry`, and the
 * first run's exit code a test failure (1). Every other verdict (mixed, passedOnRetry,
 * inconclusive, skipped) or shape is false.
 * @param {object|null} result
 */
export function isConfirmedRetry(result) {
  return (
    result?.retried === true &&
    result.verdict === "confirmed" &&
    result.exitCode === 1 &&
    Array.isArray(result.failedTwice) &&
    result.failedTwice.length > 0 &&
    Array.isArray(result.passedOnRetry) &&
    result.passedOnRetry.length === 0
  );
}

/**
 * M11: true when job log `logText` holds the verdict `confirmed` that run-tests-with-retry.mjs
 * printed in this job's attempt, as the job's own check run `annotations` attest:
 *  - at least one failure annotation "Test failed twice", and no "Test passed on retry" nor
 *    "Test retry inconclusive" (what the script writes when its evidence could not be finished:
 *    then it may print no result line at all);
 *  - the log line of each "Test failed twice" annotation (`##[error]<message>`, first line) is in
 *    the log, and the last result line comes after every one of them: the script prints its
 *    result after its annotations, so a mark printed before them (by a test, an earlier step or
 *    an earlier run of the script) is never read as its verdict;
 *  - that result isConfirmedRetry, and its `failedTwice` names each of those tests
 *    ("<file> › <name>").
 * Anything else is false: the queue keeps today's path.
 * @param {string} logText
 * @param {Annotation[]} annotations
 */
export function confirmedRetryIn(logText, annotations) {
  const own = annotations ?? [];
  const has = (title) => own.some((a) => titleOf(a) === title);
  const twice = own.filter((a) => isFailureLevel(a) && titleOf(a) === FAILED_TWICE_TITLE);
  if (!twice.length || has(PASSED_ON_RETRY_TITLE) || has(RETRY_INCONCLUSIVE_TITLE)) return false;
  const lines = text(logText).split("\n");
  const markAt = lastIndexWhere(lines, (line) => line.includes(RETRY_RESULT_MARK));
  if (markAt === -1) return false;
  const messages = twice.map((a) => text(a.message).split("\n")[0].trim());
  const beforeMark = (message) => {
    const at = lastIndexWhere(lines, (line) => line.includes(`${ERROR_COMMAND}${message}`));
    return at !== -1 && at < markAt;
  };
  if (!messages.every(beforeMark)) return false;
  const result = resultOfLine(lines[markAt]);
  if (!isConfirmedRetry(result)) return false;
  const named = new Set(result.failedTwice.map((t) => `${text(t?.file)} › ${text(t?.name)}`));
  return messages.every((message) => named.has(message));
}

/**
 * M11: the failed runs of red candidate `failures` whose log is worth reading for a confirmed
 * retry (isConfirmedRetry): a check of `checks` (config.confirmedRetryChecks, compared without
 * shard suffix) whose tests failed in a step of the job's own (ownStepFailure, as for
 * deterministicFailures), with at least one "Test failed twice" failure annotation and no
 * "Test passed on retry" one among `annotations` (check run id → its annotations). The
 * annotations only spare the reads that cannot confirm anything; the verdict is the log's.
 * @param {{failures: CheckRun[], signatures: FailureSignature[], checks: string[],
 *          failedSteps?: Map<number, string[]>,
 *          annotations?: Object<number, Annotation[]>}} input
 * @returns {CheckRun[]}
 */
export function retryEvidenceRuns({ failures, signatures, checks, failedSteps, annotations }) {
  const listed = new Set((checks ?? []).map(normalizeCheckName));
  const titled = (list, title) => list.some((a) => text(a?.title).trim().toLowerCase() === title);
  return (failures ?? []).filter((run, i) => {
    if (!listed.has(normalizeCheckName(run?.name))) return false;
    if (!ownStepFailure(run, signatures?.[i], failedSteps, annotations)) return false;
    const own = annotations?.[run?.id] ?? [];
    return (
      titled(own.filter(isFailureLevel), FAILED_TWICE_TITLE) && !titled(own, PASSED_ON_RETRY_TITLE)
    );
  });
}

function signatureKey(run, annotations) {
  const parts = specificFailures(annotations, run)
    .map((a) => {
      const label = text(a.title).trim() ? a.title : text(a.message).split("\n")[0];
      return normalizeKeyPart(`${text(a.path)} ${label}`);
    })
    .filter(Boolean);
  if (parts.length) return [...new Set(parts)].sort().join(KEY_SEPARATOR);
  return normalizeKeyPart(run?.output?.title);
}

/**
 * One signature per failing run. `check` is the run name with any matrix shard suffix removed
 * ("Unit Tests (3/8)" → "Unit Tests"): shards re-balance when files are added, so the same
 * failing test can move between shards from base to candidate. `key` is the normalized failing
 * test/gate identifier from failure annotations (path + title, the first message line when the
 * title is empty; several are sorted and joined with " | "), else from output.title, else "".
 * @param {CheckRun[]} failures
 * @param {Object<number, Annotation[]>} annotationsByRunId
 * @returns {FailureSignature[]}
 */
export function extractSignatures(failures, annotationsByRunId) {
  return (failures ?? []).map((run) => {
    const annotations = annotationsByRunId?.[run?.id] ?? [];
    return {
      check: normalizeCheckName(run?.name),
      key: signatureKey(run, annotations),
      infra: isInfraFailure(run, annotations),
    };
  });
}

/**
 * Matcher against the base check's failures. A candidate failure matches when the base fails the
 * same check and: both keys are empty, or every failing test/gate of the candidate key is among
 * the failing tests/gates of that check on the base, whatever shard reported each one (shards
 * re-balance, so "A | B" in one shard and "A", "B" in two shards are the same failures). When
 * exactly one side has a key the failures cannot be shown to be the same → no match (pr-red /
 * bisection, never a base-red pause on a guess). Both empty is the degraded "check name only"
 * match: in this repo node:test/vitest emit no failure annotations, so it is the only base-red
 * evidence available. classifyRed reports how many matches were name-only (`nameOnly`).
 * A base signature with `hang` (the job hit its time limit on the bare base) matches only a
 * candidate signature with `hang` on the same check: a base that hangs on a job explains a
 * candidate that hangs on it, never an ordinary test failure of that job.
 * @param {FailureSignature[]} baseSignatures  non-infra signatures of the base check
 */
function baseMatcher(baseSignatures) {
  const partsByCheck = new Map();
  const emptyKeyChecks = new Set();
  const hangChecks = new Set();
  for (const b of baseSignatures) {
    if (b.hang) {
      hangChecks.add(b.check);
      continue;
    }
    if (!b.key) emptyKeyChecks.add(b.check);
    const parts = partsByCheck.get(b.check) ?? new Set();
    for (const part of keyParts(b.key)) parts.add(part);
    partsByCheck.set(b.check, parts);
  }
  return (sig) => {
    if (sig.hang && hangChecks.has(sig.check)) return true;
    if (!sig.key) return emptyKeyChecks.has(sig.check);
    const parts = partsByCheck.get(sig.check);
    return Boolean(parts) && keyParts(sig.key).every((part) => parts.has(part));
  };
}

/**
 * An aggregate gate (config.aggregateChecks, e.g. "Gate / CI") runs with `if: always()` and fails
 * whenever a job it needs did not succeed, without naming a test. Next to a failure of any other
 * check it only repeats that failure, so it is left out; failing alone, or naming its own
 * failure (non-empty key), it stays a real blocker.
 */
function withoutAggregates(signatures, aggregateChecks) {
  const aggregate = new Set(aggregateChecks ?? []);
  if (!signatures.some((s) => !aggregate.has(s.check))) return signatures;
  return signatures.filter((s) => s.key || !aggregate.has(s.check));
}

/**
 * Classify a red candidate:
 *  - aggregate gates (`aggregateChecks`) with an empty key are dropped first when any other
 *    check failed too: they only reflect that failure (see withoutAggregates);
 *  - every signature infra → "infra" (needs at least one signature);
 *  - baseCheck for the SAME base SHA is "green" → "pr-red";
 *  - baseCheck "red" and every non-infra signature matches its non-infra signatures (same
 *    `check`, and every failing test of the key fails on the base in some shard of that check —
 *    both empty counts as a name-only match, exactly one empty never matches) → "base-red";
 *    otherwise "pr-red";
 *  - baseCheck for the SAME base SHA timed out → "pr-red" with `baseTimedOut: true`:
 *    baseCheckRef is deterministic per SHA and the queue never force-pushes, so that base check
 *    can never be redone (asking for it again would loop forever). That verdict rests on no base
 *    evidence, so the tick does not count it as a confirmed red batch;
 *  - a baseCheck for the SAME base SHA still "pending" → "needs-base-check" with
 *    `baseCheckPending: true`: wait for it, do NOT start another;
 *  - otherwise (no verdict for this base SHA) → "needs-base-check" (`baseCheckPending: false`):
 *    the bare base is tested on the same profile before any PR is blamed. The base-red issue is
 *    not consulted: the system that writes it does not cover every check the queue requires. A
 *    tip the queue landed itself already carries a green verdict (tick.afterLanded), so only a
 *    tip that arrived from outside the queue costs a base check.
 * `matched`/`unmatched` partition the non-infra signatures against the base check; `nameOnly`
 * counts the matches made on the check name alone (both keys empty); `baseTimedOut` is false on
 * every verdict but the timed-out one.
 * @param {{signatures: FailureSignature[], baseSha: string, baseCheck: BaseCheck|null,
 *          aggregateChecks?: string[]}} input
 * @returns {{kind: "infra"|"base-red"|"pr-red"|"needs-base-check", detail: string,
 *            matched: FailureSignature[], unmatched: FailureSignature[],
 *            baseCheckPending: boolean, nameOnly: number, baseTimedOut: boolean}}
 */
export function classifyRed(input) {
  const result = classifyRedCore(input);
  return { baseCheckPending: false, nameOnly: 0, baseTimedOut: false, ...result };
}

function classifyRedCore(input) {
  const all = input.signatures ?? [];
  const signatures = withoutAggregates(all, input.aggregateChecks);
  const real = signatures.filter((s) => !s.infra);
  if (signatures.length > 0 && real.length === 0) {
    const ignored = all.length - signatures.length;
    return {
      kind: "infra",
      detail:
        `all ${signatures.length} failure(s) are infrastructure` +
        (ignored ? ` (${ignored} aggregate gate failure(s) ignored)` : ""),
      matched: [],
      unmatched: [],
    };
  }

  const bc = input.baseCheck;
  const sameBase = Boolean(bc) && bc.baseSha === input.baseSha;
  if (sameBase && bc.status === "green") {
    return {
      kind: "pr-red",
      detail: `base ${text(input.baseSha).slice(0, 12)} is green on the same profile`,
      matched: [],
      unmatched: real,
    };
  }
  if (sameBase && bc.status === "red") {
    const failsOnBase = baseMatcher((bc.signatures ?? []).filter((s) => !s.infra));
    const matched = [];
    const unmatched = [];
    for (const sig of real) (failsOnBase(sig) ? matched : unmatched).push(sig);
    const nameOnly = matched.filter((m) => !m.key).length;
    if (real.length > 0 && unmatched.length === 0) {
      return {
        kind: "base-red",
        detail:
          `all ${matched.length} failure(s) also fail on base ${text(input.baseSha).slice(0, 12)}` +
          (nameOnly ? ` (${nameOnly} matched by check name only: no test-level key)` : ""),
        matched,
        unmatched,
        nameOnly,
      };
    }
    return {
      kind: "pr-red",
      detail:
        `${unmatched.length} failure(s) not seen on base ${text(input.baseSha).slice(0, 12)}: ` +
        unmatched.map((s) => (s.key ? `${s.check} [${s.key}]` : s.check)).join("; "),
      matched,
      unmatched,
      nameOnly,
    };
  }
  if (sameBase && bc.status === "timeout") {
    return {
      kind: "pr-red",
      detail:
        `base check on ${text(input.baseSha).slice(0, 12)} timed out (it cannot be redone for ` +
        "the same SHA): no base-red evidence",
      matched: [],
      unmatched: real,
      baseTimedOut: true,
    };
  }

  if (sameBase && bc.status === "pending") {
    return {
      kind: "needs-base-check",
      detail: `base check in progress for ${text(input.baseSha).slice(0, 12)}: wait for it`,
      matched: [],
      unmatched: real,
      baseCheckPending: true,
    };
  }
  return {
    kind: "needs-base-check",
    detail: `no verdict for base ${text(input.baseSha).slice(0, 12)}: test the bare base first`,
    matched: [],
    unmatched: real,
  };
}

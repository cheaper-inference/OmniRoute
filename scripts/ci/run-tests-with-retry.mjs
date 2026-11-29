#!/usr/bin/env node
// Runs one `node --test` command. On an omni-queue candidate (OMNI_TEST_RETRY=1) a failing
// run is followed by ONE more run of the test files that failed, in the same job.
//
// That second run is evidence, never a pardon: after a first run that failed, this script
// always exits with the first run's exit code, whatever the second run does. A file that
// passes alone the second time may be flaky, or may have failed because another file of the
// shard held a lock or a port; only a re-run of the whole job on a clean runner, which the
// merge queue asks for, can make the candidate green. What the second run adds:
//
//   ::error title=Test failed twice::<file> › <test>      same test failed again: confirmed
//   ::warning title=Test passed on retry::<file> › <test> flaky, or interference between files
//   ::error title=Test retry inconclusive::<reason>       the second run settled nothing
//   ::notice title=Test retry skipped::<reason>           there was no second run
//
// and a JSON summary with a verdict: confirmed (every failure failed again), mixed,
// passedOnRetry (none failed again), inconclusive or skipped. "Failed twice" is only said of
// a test with the same file, name, line and column that failed in both runs, the second of
// which reached its summary.
//
// Without OMNI_TEST_RETRY=1 the command runs once, with its arguments untouched, and its
// exit code is returned.
//
// Why whole files and not `--test-rerun-failures`: that flag starts every test file of the
// shard again and replaces the tests that passed with no-ops, so a test that needs what an
// earlier test of its file left in memory fails the second time for a new reason. A failed
// file run again whole, in a new process, repeats what the first run did, with one
// difference: the second run drops --test-shard (over the failed files alone the runner
// would shard again and select other files, or none), so its test processes see another
// process.execArgv.
import { spawn } from "node:child_process";
import { appendFileSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { constants, tmpdir } from "node:os";
import { join, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { balanceShardCommand, readTimings } from "./unit-shard-balance.mjs";

/** More failed files than this is a broken candidate, not a flaky test: nothing is retried. */
export const MAX_FAILED_FILES = 10;
const DEFAULT_BUDGET_SECONDS = 180;
// A larger delay than a timer can hold fires at once and would stop the second run at birth.
const MAX_BUDGET_SECONDS = 900;
// Between the SIGTERM and the SIGKILL of a second run that outlived its budget.
const KILL_GRACE_MS = 5000;
const TAG = "[test-retry]";
const REPORTER = new URL("./node-test-retry-reporter.mjs", import.meta.url).href;
const FLAGS_WITHOUT_VALUE = new Set(["--test-force-exit", "--test-only"]);
// A parent fails because a child did; a cancelled test never ran. Neither is a cause, so
// neither is listed, but both must pass on the second run like any other failure.
const DERIVED_FAILURES = new Set(["subtestsFailed", "cancelledByParent"]);
const FILE_FAILED = "(test file failed)";
// What `node --test` exits with when tests failed. An abort, a signal or a usage error
// exits with something else.
const TESTS_FAILED_EXIT_CODE = 1;
// node --test reads its file arguments as glob patterns and has no escape for these.
const GLOB_CHARACTER = /[*?[\]{}]/;
// With coverage on, exit code 1 can come from a threshold and not from a test.
const COVERAGE_OPTION = /^--(experimental-test-coverage|test-coverage-)/;
const NOT_RETRYABLE = "the command is not a node --test command this script can run again";

/**
 * Splits `... node [options] --test [options] <files or globs>` so the second run can keep
 * every option and replace the files. Returns null when it cannot do that safely.
 */
export function splitTestCommand(argv) {
  const testAt = argv.indexOf("--test");
  let end = argv.length;
  while (end > 0 && !argv[end - 1].startsWith("-")) end--;
  if (testAt === -1 || end === argv.length) return null;
  const unsupported = (arg) =>
    arg === "--test-shard" ||
    arg.startsWith("--test-reporter") ||
    arg.startsWith("--test-rerun-failures") ||
    COVERAGE_OPTION.test(arg);
  // An option whose value is the next argument could take a file name as its value.
  const valueInNextArgument = (option) => !option.includes("=") && !FLAGS_WITHOUT_VALUE.has(option);
  if (argv.some(unsupported) || argv.slice(testAt + 1, end).some(valueInNextArgument)) return null;
  const command = argv.slice(0, end);
  return {
    command,
    // The runner shards the list it is given: over the failed files alone the same shard
    // selects other files, or none.
    retryCommand: command.filter((arg) => !arg.startsWith("--test-shard=")),
    patterns: argv.slice(end),
  };
}

/** The second run's time limit. Throws on a value that is not 1 to 900 whole seconds. */
export function retryBudgetSeconds(env) {
  const value = env.OMNI_TEST_RETRY_BUDGET_SECONDS;
  if (value === undefined || value === "") return DEFAULT_BUDGET_SECONDS;
  if (/^[0-9]+$/.test(value) && Number(value) >= 1 && Number(value) <= MAX_BUDGET_SECONDS)
    return Number(value);
  throw new RangeError(
    `OMNI_TEST_RETRY_BUDGET_SECONDS must be a whole number of seconds from 1 to ` +
      `${MAX_BUDGET_SECONDS}, not ${JSON.stringify(value)}`
  );
}

const display = (file, cwd) => relative(cwd, file).split(sep).join("/");
const key = (test) => JSON.stringify([test.file, test.name, test.line, test.column]);
const label = (test) => `${test.file} › ${test.name}`;
const strip = ({ derived: _derived, ...test }) => test;

function count(tests) {
  const counts = new Map();
  for (const test of tests) counts.set(key(test), (counts.get(key(test)) ?? 0) + 1);
  return counts;
}

function unique(tests) {
  return [...new Map(tests.map((test) => [key(test), test])).values()];
}

/** Code-unit order, the same under every locale: the order a bare `sort()` gives strings. */
function byCodeUnit(a, b) {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}

/** Reads the reporter's JSON lines for one run. */
export function readAttempt(text, cwd) {
  const attempt = {
    complete: false,
    // Failed tests as the runner's summary counts them, and as its events report them.
    counted: undefined,
    reported: 0,
    unlocated: 0,
    // Every failed test that fails the run, and every test that ran and passed.
    failed: [],
    passed: [],
  };
  const entries = new Set();
  // Files that reported a failure without being the test file the runner started.
  const foreign = new Set();
  const rootHooks = new Set();
  for (const line of text.split("\n")) {
    let event;
    try {
      event = JSON.parse(line);
    } catch {
      continue; // an empty line, or the last line of a runner that was killed
    }
    if (event.event === "summary") {
      attempt.complete = true;
      attempt.counted = event.counts?.failed + event.counts?.cancelled;
    }
    if (event.event !== "fail" && event.event !== "pass") continue;
    // A failing todo test does not fail the run. A passing result of a skipped or todo test
    // proves nothing.
    if (event.todo || (event.event === "pass" && event.skip)) continue;
    if (event.event === "fail" && event.type === "test") attempt.reported++;
    if (typeof event.file !== "string" || !event.file) {
      if (event.event === "fail") attempt.unlocated++;
      continue;
    }
    const file = display(event.file, cwd);
    // A file that failed outside its tests, or ran none, is reported under its own path.
    const isFile = resolve(cwd, String(event.name)) === resolve(cwd, file);
    const test = {
      file,
      name: isFile ? FILE_FAILED : String(event.name),
      line: event.line,
      column: event.column,
    };
    if (event.event === "pass") {
      // A file with no test passes as a file. That vouches for no test.
      if (!isFile) attempt.passed.push(test);
      continue;
    }
    attempt.failed.push({ ...test, derived: DERIVED_FAILURES.has(event.failureType) });
    if (isFile && event.failureType === "hookFailed") rootHooks.add(file);
    const entry = event.entryFile ?? (isFile ? event.file : undefined);
    if (entry && resolve(cwd, entry) === resolve(cwd, event.file)) entries.add(file);
    else foreign.add(file);
  }
  const failures = unique(attempt.failed.filter((test) => !test.derived)).map(strip);
  return {
    ...attempt,
    foreign: [...foreign].sort(byCodeUnit),
    rootHooks: [...rootHooks].sort(byCodeUnit),
    failedFiles: [...entries].sort(byCodeUnit),
    // What the annotations name: one line per test that failed on its own account.
    failures,
    // Files that failed as a whole: a load error, process.exit(), an exception outside a test.
    brokenFiles: [...new Set(failures.filter((t) => t.name === FILE_FAILED).map((t) => t.file))],
  };
}

/** Whether a failed first run is worth a second one. */
export function decideRetry(first, limit) {
  const refuse = (reason) => ({ retry: false, reason });
  if (first.exitCode !== TESTS_FAILED_EXIT_CODE)
    return refuse(`the test runner exited ${first.exitCode}, which is not a test failure`);
  if (!first.complete) return refuse("the test runner ended before its summary");
  if (first.counted !== first.reported) {
    const mismatch = `the test runner counted ${first.counted} failed tests and reported ${first.reported}`;
    return refuse(
      first.rootHooks.length
        ? `${mismatch}; probable cause: a root-level before() or after() hook failed in ` +
            `${first.rootHooks.join(", ")}, which the runner counts as a failed test without ` +
            "reporting one"
        : mismatch
    );
  }
  if (first.unlocated) return refuse("a failure was reported without a test file");
  if (!first.failed.length) return refuse("no failed test was reported");
  // No second run can say "the same test failed again" of a file that never got to its
  // tests, so it would only spend the budget.
  if (first.brokenFiles.length)
    return refuse(
      `a test file failed outside its tests (${first.brokenFiles.join(", ")}): a load error, ` +
        "process.exit() or an exception outside a test cannot be confirmed test by test"
    );
  // The second run starts files. A test registered by a helper module is named by the
  // helper, which run alone registers nothing.
  if (first.foreign.length)
    return refuse(
      `a failure was reported from a file that is not a test entry file (${first.foreign.join(", ")})`
    );
  if (first.failedFiles.length > limit)
    return refuse(`${first.failedFiles.length} test files failed (limit ${limit})`);
  const globbed = first.failedFiles.filter((file) => GLOB_CHARACTER.test(file));
  if (globbed.length)
    return refuse(`a failed test file has a glob character in its path (${globbed.join(", ")})`);
  return { retry: true };
}

/**
 * Labels each failed test of the first run by what the second run shows for that test. The
 * result never changes the exit code; it tells the merge queue how much the first failure
 * is worth.
 */
export function compareRuns(first, second) {
  if (!second.complete)
    return {
      verdict: "inconclusive",
      failedTwice: [],
      passedOnRetry: [],
      failedOnRetryOnly: [],
      unproven: first.failures,
      inconclusive: "the second run ended before its summary",
    };
  const failedFirst = count(first.failed);
  const passedFirst = count(first.passed);
  const failedAgain = count(second.failed);
  const passedAgain = count(second.passed);
  // Tests can share a key (a loop that registers one name on one line): every test the
  // first run had under the key must be back, and pass.
  const proven = (test) =>
    !failedAgain.has(key(test)) &&
    passedAgain.get(key(test)) === failedFirst.get(key(test)) + (passedFirst.get(key(test)) ?? 0);
  const failedTwice = first.failures.filter((test) => failedAgain.has(key(test)));
  const failedOnRetryOnly = second.failures.filter((test) => !failedFirst.has(key(test)));
  // Neither failed again nor passed: not registered, skipped, or cut short by its file.
  const unproven = unique(
    first.failed.filter((test) => !failedAgain.has(key(test)) && !proven(test))
  ).map(strip);
  const verdict =
    failedTwice.length === first.failures.length
      ? "confirmed"
      : failedTwice.length
        ? "mixed"
        : unproven.length || failedOnRetryOnly.length
          ? "inconclusive"
          : "passedOnRetry";
  const inconclusive = unproven.length
    ? `the second run has no passing result for ${unproven.map(label).join(", ")}`
    : verdict === "inconclusive"
      ? "no failed test failed again, and other tests failed on the second run"
      : undefined;
  return {
    verdict,
    failedTwice,
    passedOnRetry: first.failures.filter(proven),
    failedOnRetryOnly,
    unproven,
    ...(inconclusive && { inconclusive }),
  };
}

const escapeData = (text) =>
  text.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");

export function annotation(level, title, message) {
  return `::${level} title=${title}::${escapeData(message)}`;
}

/**
 * Runs a command with this process's stdio. With a budget, the command gets its own process
 * group, and that group is signalled when the time is up.
 */
function run(argv, { budgetMs } = {}) {
  return new Promise((done) => {
    const grouped = budgetMs !== undefined && process.platform !== "win32";
    const child = spawn(argv[0], argv.slice(1), { stdio: "inherit", detached: grouped });
    const send = (signal) => {
      try {
        if (grouped && child.pid) process.kill(-child.pid, signal);
        else child.kill(signal);
      } catch {
        // The process, or every process of the group, is gone already.
      }
    };
    let timedOut = false;
    let grace;
    const budget =
      budgetMs === undefined
        ? undefined
        : setTimeout(() => {
            timedOut = true;
            send("SIGTERM");
            grace = setTimeout(() => send("SIGKILL"), KILL_GRACE_MS);
          }, budgetMs);
    process.on("SIGINT", send);
    process.on("SIGTERM", send);
    const settle = (exitCode) => {
      clearTimeout(budget);
      clearTimeout(grace);
      // Kills what the stopped command left in its process group. A process that moved to a
      // group of its own (a detached grandchild) is out of reach and survives.
      if (timedOut) send("SIGKILL");
      process.off("SIGINT", send);
      process.off("SIGTERM", send);
      done({ exitCode, timedOut });
    };
    child.once("error", (error) => {
      console.error(`${TAG} could not run ${argv[0]}: ${error.message}`);
      settle(1);
    });
    child.once("exit", (code, signal) =>
      settle(code ?? (signal ? 128 + constants.signals[signal] : 1))
    );
  });
}

function attempt(command, files, reportPath, options) {
  return run(
    [
      ...command,
      // Node's default, spelled out because a second reporter replaces the default.
      "--test-reporter=spec",
      "--test-reporter-destination=stdout",
      `--test-reporter=${REPORTER}`,
      `--test-reporter-destination=${reportPath}`,
      ...files,
    ],
    options
  );
}

function report(reportPath) {
  let text = "";
  try {
    text = readFileSync(reportPath, "utf8");
  } catch {
    // No report: the runner never started. readAttempt() reads that as incomplete.
  }
  return readAttempt(text, process.cwd());
}

function publish(result) {
  const json = JSON.stringify(result, null, 2);
  console.log(`${TAG} result: ${JSON.stringify(result)}`);
  if (!process.env.GITHUB_STEP_SUMMARY) return;
  // A fence longer than any run of backticks in a test name.
  const longest = Math.max(0, ...(json.match(/`+/g) ?? []).map((run) => run.length));
  const fence = "`".repeat(Math.max(3, longest + 1));
  const text = `### Test retry (omni-queue candidate)\n\n${fence}json\n${json}\n${fence}\n\n`;
  try {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, text);
  } catch (error) {
    console.error(`${TAG} could not write the step summary: ${error.message}`);
  }
}

function skipped(reason, exitCode, failedFiles = []) {
  console.log(`${TAG} not retrying: ${reason}`);
  console.log(annotation("notice", "Test retry skipped", reason));
  publish({ retried: false, verdict: "skipped", reason, exitCode, failedFiles });
}

/** Runs the failed files once more and says what that shows. Returns nothing on purpose. */
async function gatherEvidence(split, first, directory, seconds) {
  const decision = decideRetry(first, MAX_FAILED_FILES);
  if (!decision.retry) return skipped(decision.reason, first.exitCode, first.failedFiles);
  console.log(
    `${TAG} ${first.failedFiles.length} test file(s) failed; running them once more ` +
      `(at most ${seconds} s) for evidence. The exit code stays ${first.exitCode}: ` +
      first.failedFiles.join(" ")
  );
  const reportPath = join(directory, "2.ndjson");
  const { timedOut } = await attempt(split.retryCommand, first.failedFiles, reportPath, {
    budgetMs: seconds * 1000,
  });
  const comparison = timedOut
    ? {
        verdict: "inconclusive",
        failedTwice: [],
        passedOnRetry: [],
        failedOnRetryOnly: [],
        unproven: first.failures,
        inconclusive: `the second run did not finish in ${seconds} s and was stopped`,
      }
    : compareRuns(first, report(reportPath));
  for (const test of comparison.failedTwice)
    console.log(annotation("error", "Test failed twice", label(test)));
  for (const test of comparison.failedOnRetryOnly)
    console.log(annotation("error", "Test failed only on retry", label(test)));
  for (const test of comparison.passedOnRetry)
    console.log(
      annotation(
        "warning",
        "Test passed on retry",
        `${label(test)} (the step still fails; a re-run of the whole job decides)`
      )
    );
  if (comparison.inconclusive)
    console.log(annotation("error", "Test retry inconclusive", comparison.inconclusive));
  publish({
    retried: true,
    exitCode: first.exitCode,
    failedFiles: first.failedFiles,
    ...comparison,
  });
}

/** Never throws: after a failed run, nothing here may replace that run's exit code. */
async function evidence(gather) {
  try {
    await gather();
  } catch (error) {
    try {
      console.log(
        annotation("error", "Test retry inconclusive", `the retry failed: ${error.message}`)
      );
    } catch {
      // Not even the log works. The first run's exit code is still returned.
    }
  }
}

async function runWithEvidence(split, seconds) {
  let directory;
  try {
    directory = mkdtempSync(join(tmpdir(), "omni-test-retry-"));
  } catch (error) {
    // Nowhere to keep the report: the command runs as it is.
    const { exitCode } = await run([...split.command, ...split.patterns]);
    if (exitCode !== 0)
      await evidence(() => skipped(`no directory for the report (${error.message})`, exitCode));
    return exitCode;
  }
  try {
    const reportPath = join(directory, "1.ndjson");
    const { exitCode } = await attempt(split.command, split.patterns, reportPath);
    if (exitCode !== 0)
      await evidence(() =>
        gatherEvidence(split, { exitCode, ...report(reportPath) }, directory, seconds)
      );
    return exitCode;
  } finally {
    try {
      rmSync(directory, { recursive: true, force: true });
    } catch {
      // A leftover report file changes nothing.
    }
  }
}

/**
 * With OMNI_UNIT_SHARD_BALANCE=1, the command's --test-shard=i/N and globs become the files the
 * duration plan gives shard i (scripts/ci/unit-shard-balance.mjs). Returns the command to run,
 * an empty list when the shard has no file in this segment, or null on an error (reported).
 */
export function shardCommand(argv, env = process.env, cwd = process.cwd()) {
  if (env.OMNI_UNIT_SHARD_BALANCE !== "1") return argv;
  try {
    const balanced = balanceShardCommand(argv, readTimings(cwd), cwd);
    if (!balanced) return argv;
    console.log(`[unit-balance] this shard runs ${balanced.files.length} files of the segment`);
    return balanced.files.length ? balanced.argv : [];
  } catch (error) {
    // Fails closed: a shard that fell back to node's round-robin would skip or repeat files
    // the other shards' plan placed differently.
    console.error(`[unit-balance] cannot plan the shard: ${error.message}`);
    return null;
  }
}

async function main(input) {
  if (!input.length) {
    console.error("Usage: run-tests-with-retry.mjs <command> [args]");
    return 2;
  }
  const argv = shardCommand(input);
  if (argv === null) return 2;
  if (!argv.length) return 0;
  if (process.env.OMNI_TEST_RETRY !== "1") return (await run(argv)).exitCode;
  let seconds;
  try {
    seconds = retryBudgetSeconds(process.env);
  } catch (error) {
    console.error(`${TAG} ${error.message}`);
    return 2;
  }
  const split = splitTestCommand(argv);
  if (split) return runWithEvidence(split, seconds);
  const { exitCode } = await run(argv);
  if (exitCode !== 0) {
    const coverage = argv.find((arg) => COVERAGE_OPTION.test(arg));
    const reason = coverage
      ? `the command measures coverage (${coverage.split("=")[0]}): its exit code may not come from a failed test`
      : NOT_RETRYABLE;
    await evidence(() => skipped(reason, exitCode));
  }
  return exitCode;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  process.exitCode = await main(process.argv.slice(2));
}

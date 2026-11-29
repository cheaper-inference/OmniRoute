#!/usr/bin/env node
// Runs one `node --test` command. On an omni-queue candidate (OMNI_TEST_RETRY=1) a failing
// run is followed by ONE more run of the test files that failed, in the same job:
//
//   ::warning title=Flaky test (passed on retry)::<file> › <test>   failed, then passed
//   ::error title=Test failed twice::<file> › <test>                failed both times
//   ::error title=Test retry inconclusive::<reason>                 the second run settled nothing
//   ::notice title=Test retry skipped::<reason>                     there was no second run
//
// The step is green only when the second run exits 0 AND reports a passing result for every
// test that failed in the first run, by file, name, line and column. Anything short of that
// keeps a failing exit code. Without OMNI_TEST_RETRY=1 the command runs once, with its
// arguments untouched, and its exit code is returned.
//
// Why whole files and not `--test-rerun-failures`: that flag starts every test file of the
// shard again and replaces the tests that passed with no-ops, so a test that needs what an
// earlier test of its file left in memory fails the second time for a new reason, and a
// flaky test reads as a confirmed failure. A failed file run again whole, in a new
// process, repeats what the first run did.
import { spawn } from "node:child_process";
import { appendFileSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { constants, tmpdir } from "node:os";
import { join, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

/** More failed files than this is a broken candidate, not a flaky test: nothing is retried. */
export const MAX_FAILED_FILES = 10;
const DEFAULT_BUDGET_SECONDS = 180;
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
// exits with something else, and a second run that passes must not hide those.
const TESTS_FAILED_EXIT_CODE = 1;
// node --test reads its file arguments as glob patterns and has no escape for these.
const GLOB_CHARACTER = /[*?[\]{}]/;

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
    arg.startsWith("--test-rerun-failures");
  // An option whose value is the next argument could take a file name as its value.
  const valueInNextArgument = (option) => !option.includes("=") && !FLAGS_WITHOUT_VALUE.has(option);
  if (argv.some(unsupported) || argv.slice(testAt + 1, end).some(valueInNextArgument)) return null;
  const command = argv.slice(0, end);
  return {
    command,
    // The runner shards the list it is given: over the failed files alone the same shard
    // selects other files, or none (and then exits 0).
    retryCommand: command.filter((arg) => !arg.startsWith("--test-shard=")),
    patterns: argv.slice(end),
  };
}

export function retryBudgetSeconds(env) {
  const seconds = Number(env.OMNI_TEST_RETRY_BUDGET_SECONDS || DEFAULT_BUDGET_SECONDS);
  return Number.isFinite(seconds) && seconds > 0 ? seconds : DEFAULT_BUDGET_SECONDS;
}

const display = (file, cwd) => relative(cwd, file).split(sep).join("/");
const key = (test) => JSON.stringify([test.file, test.name, test.line, test.column]);
const label = (test) => `${test.file} › ${test.name}`;

function count(tests) {
  const counts = new Map();
  for (const test of tests) counts.set(key(test), (counts.get(key(test)) ?? 0) + 1);
  return counts;
}

function unique(tests) {
  return [...new Map(tests.map((test) => [key(test), test])).values()];
}

/** Reads the reporter's JSON lines for one run. */
export function readAttempt(text, cwd) {
  const attempt = {
    complete: false,
    success: false,
    // Failed tests as the runner's summary counts them, and as its events report them.
    counted: undefined,
    reported: 0,
    unlocated: 0,
    // Every failed test that fails the run, and every test that ran and passed.
    failed: [],
    passed: [],
    // Files that reported a failure without being the test file the runner started.
    foreign: new Set(),
  };
  const entries = new Set();
  for (const line of text.split("\n")) {
    let event;
    try {
      event = JSON.parse(line);
    } catch {
      continue; // an empty line, or the last line of a runner that was killed
    }
    if (event.event === "summary") {
      attempt.complete = true;
      attempt.success = event.success === true;
      attempt.counted = event.counts?.failed + event.counts?.cancelled;
    }
    if (event.event !== "fail" && event.event !== "pass") continue;
    // A failing todo test does not fail the run. A passing result of a skipped or todo test
    // proves nothing.
    if (event.todo || (event.event === "pass" && event.skip)) continue;
    if (event.event === "fail" && event.type === "test") attempt.reported++;
    if (!event.file) {
      if (event.event === "fail") attempt.unlocated++;
      continue;
    }
    const file = display(event.file, cwd);
    // A file that never reported a test is reported by the runner, under its own path.
    const isFile = resolve(cwd, String(event.name)) === resolve(cwd, file);
    const test = {
      file,
      name: isFile ? FILE_FAILED : String(event.name),
      line: event.line,
      column: event.column,
    };
    if (event.event === "pass") {
      // A file with no test passes as a file. That vouches for no test, and not for the
      // same file having failed to run.
      if (!isFile) attempt.passed.push(test);
      continue;
    }
    attempt.failed.push({ ...test, derived: DERIVED_FAILURES.has(event.failureType) });
    const entry = event.entryFile ?? (isFile ? event.file : undefined);
    if (entry && resolve(cwd, entry) === resolve(cwd, event.file)) entries.add(file);
    else attempt.foreign.add(file);
  }
  const causes = unique(attempt.failed.filter((test) => !test.derived));
  return {
    ...attempt,
    foreign: [...attempt.foreign].sort(),
    failedFiles: [...entries].sort(),
    // What the annotations name: one line per test that failed on its own account.
    failures: causes.map(({ derived: _derived, ...test }) => test),
  };
}

/** Whether a failed first run can be followed by a second one. */
export function decideRetry(first, limit) {
  const refuse = (reason) => ({ retry: false, reason });
  if (first.exitCode !== TESTS_FAILED_EXIT_CODE)
    return refuse(`the test runner exited ${first.exitCode}, which is not a test failure`);
  if (!first.complete) return refuse("the test runner ended before its summary");
  if (first.counted !== first.reported)
    return refuse(
      `the test runner counted ${first.counted} failed tests and reported ${first.reported}`
    );
  if (first.unlocated) return refuse("a failure was reported without a test file");
  if (!first.failed.length) return refuse("no failed test was reported");
  // The second run starts files. A test registered by a helper module is named by the
  // helper, which run alone registers nothing and exits 0.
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
 * Compares the two runs. Exit code 0 needs the second run's exit code 0, its summary saying
 * that every test passed, no failed test in its events, and a passing result for each
 * failed test of the first run.
 */
export function judgeRetry(first, second, secondExitCode) {
  const failedFirst = count(first.failed);
  const passedFirst = count(first.passed);
  const failedAgain = count(second.failed);
  const passedAgain = count(second.passed);
  // Tests can share a key (a loop that registers one name on one line): every test the
  // first run had under the key must be back, and pass.
  const proven = (test) =>
    !failedAgain.has(key(test)) &&
    passedAgain.get(key(test)) === failedFirst.get(key(test)) + (passedFirst.get(key(test)) ?? 0);
  const strip = ({ derived: _derived, ...test }) => test;
  const unproven = unique(
    first.failed.filter((test) => !failedAgain.has(key(test)) && !proven(test))
  ).map(strip);
  const verdict = {
    exitCode: secondExitCode,
    flaky: first.failures.filter(proven),
    failedTwice: second.failures.filter((test) => failedFirst.has(key(test))),
    failedOnRetryOnly: second.failures.filter((test) => !failedFirst.has(key(test))),
    unproven,
  };
  const doubt = !second.complete
    ? "the second run ended before its summary"
    : secondExitCode !== 0
      ? null // red already, and the annotations say which tests failed
      : second.failed.length || second.counted !== 0 || !second.success
        ? "the second run exited 0 but did not report that every test passed"
        : unproven.length
          ? `the second run has no passing result for ${unproven.map(label).join(", ")}`
          : null;
  if (!doubt) return verdict;
  // Without the whole second run, "passed on retry" is a guess.
  const flaky = second.complete ? verdict.flaky : [];
  return { ...verdict, flaky, exitCode: secondExitCode || 1, inconclusive: doubt };
}

const escapeData = (text) =>
  text.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");

export function annotation(level, title, message) {
  return `::${level} title=${title}::${escapeData(message)}`;
}

/**
 * Runs a command with this process's stdio. With a budget, the command gets its own process
 * group and the whole group is stopped when the time is up.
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
      // Whatever the stopped command left behind must not outlive the step.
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

async function attempt(command, files, reportPath, options) {
  const { exitCode, timedOut } = await run(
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
  let text = "";
  try {
    text = readFileSync(reportPath, "utf8");
  } catch {
    // No report: the runner never started. readAttempt() reads that as incomplete.
  }
  return { exitCode, timedOut, ...readAttempt(text, process.cwd()) };
}

function publish(report) {
  const json = JSON.stringify(report, null, 2);
  console.log(`${TAG} result: ${JSON.stringify(report)}`);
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
  publish({ retried: false, reason, exitCode, failedFiles });
  return exitCode;
}

async function retryOnce(split) {
  const directory = mkdtempSync(join(tmpdir(), "omni-test-retry-"));
  try {
    const first = await attempt(split.command, split.patterns, join(directory, "1.ndjson"));
    if (first.exitCode === 0) return 0;
    const decision = decideRetry(first, MAX_FAILED_FILES);
    if (!decision.retry) return skipped(decision.reason, first.exitCode, first.failedFiles);
    const seconds = retryBudgetSeconds(process.env);
    console.log(
      `${TAG} ${first.failedFiles.length} test file(s) failed; running them once more ` +
        `(at most ${seconds} s): ${first.failedFiles.join(" ")}`
    );
    const second = await attempt(
      split.retryCommand,
      first.failedFiles,
      join(directory, "2.ndjson"),
      { budgetMs: seconds * 1000 }
    );
    if (second.timedOut) {
      // A run that was stopped settles nothing: the first run's result stands.
      const reason = `the second run did not finish in ${seconds} s and was stopped`;
      console.log(annotation("error", "Test retry inconclusive", reason));
      publish({
        retried: true,
        failedFiles: first.failedFiles,
        exitCode: first.exitCode,
        flaky: [],
        failedTwice: [],
        failedOnRetryOnly: [],
        unproven: first.failures,
        inconclusive: reason,
      });
      return first.exitCode;
    }
    const verdict = judgeRetry(first, second, second.exitCode);
    for (const test of verdict.failedTwice)
      console.log(annotation("error", "Test failed twice", label(test)));
    for (const test of verdict.failedOnRetryOnly)
      console.log(annotation("error", "Test failed only on retry", label(test)));
    for (const test of verdict.flaky)
      console.log(annotation("warning", "Flaky test (passed on retry)", label(test)));
    if (verdict.inconclusive)
      console.log(annotation("error", "Test retry inconclusive", verdict.inconclusive));
    publish({ retried: true, failedFiles: first.failedFiles, ...verdict });
    return verdict.exitCode;
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

async function main(argv) {
  if (!argv.length) {
    console.error("Usage: run-tests-with-retry.mjs <command> [args]");
    return 2;
  }
  if (process.env.OMNI_TEST_RETRY !== "1") return (await run(argv)).exitCode;
  const split = splitTestCommand(argv);
  if (split) return retryOnce(split);
  const { exitCode } = await run(argv);
  if (exitCode === 0) return 0;
  return skipped("the command is not a node --test command this script can run again", exitCode);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  process.exitCode = await main(process.argv.slice(2));
}

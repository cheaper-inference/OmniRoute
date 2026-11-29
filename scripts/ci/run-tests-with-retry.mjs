#!/usr/bin/env node
// Runs one `node --test` command. On an omni-queue candidate (OMNI_TEST_RETRY=1) a failing
// run is followed by ONE more run of the test files that failed, in the same job:
//
//   ::warning title=Flaky test (passed on retry)::<file> › <test>   failed, then passed
//   ::error title=Test failed twice::<file> › <test>                failed both times
//
// The exit code is the second run's. Without OMNI_TEST_RETRY=1 the command runs once,
// with its arguments untouched, and its exit code is returned.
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
const TAG = "[test-retry]";
const REPORTER = new URL("./node-test-retry-reporter.mjs", import.meta.url).href;
const FLAGS_WITHOUT_VALUE = new Set(["--test-force-exit", "--test-only"]);
// A parent fails because a child did; a cancelled test never ran. Neither is a cause.
const DERIVED_FAILURES = new Set(["subtestsFailed", "cancelledByParent"]);
const FILE_FAILED = "(test file failed)";
// What `node --test` exits with when tests failed. An abort, a signal or a usage error
// exits with something else, and a second run that passes must not hide those.
const TESTS_FAILED_EXIT_CODE = 1;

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

function display(file, cwd) {
  return relative(cwd, file).split(sep).join("/");
}

/** Reads the reporter's JSON lines for one run. */
export function readAttempt(text, cwd) {
  const failedFiles = new Set();
  const passedFiles = new Set();
  const failures = [];
  let complete = false;
  let unlocated = 0;
  for (const line of text.split("\n")) {
    let event;
    try {
      event = JSON.parse(line);
    } catch {
      continue; // an empty line, or the last line of a runner that was killed
    }
    if (event.event === "summary") complete = true;
    if (event.event === "pass" && event.file) passedFiles.add(display(event.file, cwd));
    if (event.event !== "fail") continue;
    if (!event.file) {
      unlocated++;
      continue;
    }
    const file = display(event.file, cwd);
    failedFiles.add(file);
    if (DERIVED_FAILURES.has(event.failureType)) continue;
    // A file that never reported a test is reported by the runner under its own path.
    const isFile = resolve(cwd, String(event.name)) === resolve(cwd, file);
    failures.push({
      file,
      name: isFile ? FILE_FAILED : String(event.name),
      line: event.line,
      column: event.column,
    });
  }
  for (const file of failedFiles) {
    if (!failures.some((failure) => failure.file === file))
      failures.push({ file, name: FILE_FAILED, line: 1, column: 1 });
  }
  for (const file of failedFiles) passedFiles.delete(file);
  return { complete, unlocated, failures, failedFiles: [...failedFiles].sort(), passedFiles };
}

/** Whether a failed first run can be followed by a second one. */
export function decideRetry(first, limit) {
  const refuse = (reason) => ({ retry: false, reason });
  if (first.exitCode !== TESTS_FAILED_EXIT_CODE)
    return refuse(`the test runner exited ${first.exitCode}, which is not a test failure`);
  if (!first.complete) return refuse("the test runner ended before its summary");
  if (first.unlocated) return refuse("a failure was reported without a test file");
  if (!first.failedFiles.length) return refuse("no failed test file was reported");
  if (first.failedFiles.length > limit)
    return refuse(`${first.failedFiles.length} test files failed (limit ${limit})`);
  return { retry: true };
}

const key = (failure) => JSON.stringify([failure.file, failure.name, failure.line, failure.column]);

/** Compares the two runs. A green result needs proof that every failed file ran again. */
export function judgeRetry(first, second, secondExitCode) {
  const failedAgain = new Set(second.failures.map(key));
  const failedFirst = new Set(first.failures.map(key));
  const verdict = {
    exitCode: secondExitCode,
    flaky: first.failures.filter((failure) => !failedAgain.has(key(failure))),
    failedTwice: second.failures.filter((failure) => failedFirst.has(key(failure))),
    failedOnRetryOnly: second.failures.filter((failure) => !failedFirst.has(key(failure))),
  };
  const notSeen = first.failedFiles.filter(
    (file) => !second.passedFiles.has(file) && !second.failedFiles.includes(file)
  );
  const doubt = !second.complete
    ? "the second run ended before its summary"
    : notSeen.length
      ? `the second run did not report ${notSeen.join(", ")}`
      : secondExitCode === 0 && second.failedFiles.length
        ? "the second run exited 0 with failed tests"
        : null;
  if (!doubt) return verdict;
  // Without the whole second run, "passed on retry" is a guess.
  return { ...verdict, exitCode: secondExitCode || 1, flaky: [], inconclusive: doubt };
}

const escapeData = (text) =>
  text.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");

export function annotation(level, title, failure) {
  return `::${level} title=${title}::${escapeData(`${failure.file} › ${failure.name}`)}`;
}

function run(argv) {
  return new Promise((done) => {
    const child = spawn(argv[0], argv.slice(1), { stdio: "inherit" });
    const forward = (signal) => child.kill(signal);
    process.on("SIGINT", forward);
    process.on("SIGTERM", forward);
    const settle = (code) => {
      process.off("SIGINT", forward);
      process.off("SIGTERM", forward);
      done(code);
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

async function attempt(command, files, reportPath) {
  const exitCode = await run([
    ...command,
    // Node's default, spelled out because a second reporter replaces the default.
    "--test-reporter=spec",
    "--test-reporter-destination=stdout",
    `--test-reporter=${REPORTER}`,
    `--test-reporter-destination=${reportPath}`,
    ...files,
  ]);
  let text = "";
  try {
    text = readFileSync(reportPath, "utf8");
  } catch {
    // No report: the runner never started. readAttempt() reads that as incomplete.
  }
  return { exitCode, ...readAttempt(text, process.cwd()) };
}

function publish(report) {
  const json = JSON.stringify(report, null, 2);
  console.log(`${TAG} result: ${JSON.stringify(report)}`);
  if (!process.env.GITHUB_STEP_SUMMARY) return;
  const text = `### Test retry (omni-queue candidate)\n\n\`\`\`json\n${json}\n\`\`\`\n\n`;
  try {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, text);
  } catch (error) {
    console.error(`${TAG} could not write the step summary: ${error.message}`);
  }
}

async function retryOnce(split) {
  const directory = mkdtempSync(join(tmpdir(), "omni-test-retry-"));
  try {
    const first = await attempt(split.command, split.patterns, join(directory, "1.ndjson"));
    if (first.exitCode === 0) return 0;
    const decision = decideRetry(first, MAX_FAILED_FILES);
    if (!decision.retry) {
      console.log(`${TAG} not retrying: ${decision.reason}`);
      publish({
        retried: false,
        reason: decision.reason,
        exitCode: first.exitCode,
        failedFiles: first.failedFiles,
      });
      return first.exitCode;
    }
    console.log(
      `${TAG} ${first.failedFiles.length} test file(s) failed; running them once more: ` +
        first.failedFiles.join(" ")
    );
    const second = await attempt(
      split.retryCommand,
      first.failedFiles,
      join(directory, "2.ndjson")
    );
    const verdict = judgeRetry(first, second, second.exitCode);
    for (const failure of verdict.failedTwice)
      console.log(annotation("error", "Test failed twice", failure));
    for (const failure of verdict.failedOnRetryOnly)
      console.log(annotation("error", "Test failed only on retry", failure));
    for (const failure of verdict.flaky)
      console.log(annotation("warning", "Flaky test (passed on retry)", failure));
    if (verdict.inconclusive)
      console.log(`::error title=Test retry inconclusive::${escapeData(verdict.inconclusive)}`);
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
  if (process.env.OMNI_TEST_RETRY !== "1") return run(argv);
  const split = splitTestCommand(argv);
  if (!split) {
    console.log(`${TAG} not a retryable \`node --test\` command; running it once`);
    return run(argv);
  }
  return retryOnce(split);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  process.exitCode = await main(process.argv.slice(2));
}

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
// OMNI_TEST_RETRY_BUDGET_SECONDS caps the second run (default 180 s).
// OMNI_TEST_SILENCE_LIMIT_SECONDS sets the silence limit for each run (default 600 s).
// After that long without stdout or stderr, log the command's process tree on Linux and
// stop one test-file process that has been alive for at least the same time.
//
// Why whole files and not `--test-rerun-failures`: that flag starts every test file of the
// shard again and replaces the tests that passed with no-ops, so a test that needs what an
// earlier test of its file left in memory fails the second time for a new reason. A failed
// file run again whole, in a new process, repeats what the first run did, with one
// difference: the second run drops --test-shard (over the failed files alone the runner
// would shard again and select other files, or none), so its test processes see another
// process.execArgv.
import { spawn, spawnSync } from "node:child_process";
import { appendFileSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { constants, tmpdir } from "node:os";
import { join, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

/** More failed files than this is a broken candidate, not a flaky test: nothing is retried. */
export const MAX_FAILED_FILES = 10;
const DEFAULT_BUDGET_SECONDS = 180;
// A larger delay than a timer can hold fires at once and would stop the second run at birth.
const MAX_BUDGET_SECONDS = 900;
const DEFAULT_SILENCE_SECONDS = 600;
// Node treats a timer delay above 2^31 - 1 ms as 1 ms.
const MAX_SILENCE_SECONDS = Math.floor((2 ** 31 - 1) / 1000);
const MAX_SILENCE_CHECKS = 3;
// Between the SIGTERM and the SIGKILL of a second run that outlived its budget.
const KILL_GRACE_MS = 5000;
// How long the command's stdout and stderr may stay open after it exited. A process that
// inherited them (a detached grandchild, say) must not hold this script until it dies.
const CLOSE_GRACE_MS = 10_000;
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

function envSeconds(env, name, fallback, max) {
  const value = env[name];
  if (value === undefined || value === "") return fallback;
  const seconds = Number(value);
  if (/^[0-9]+$/.test(value) && seconds >= 1 && seconds <= max) return seconds;
  throw new RangeError(
    `${name} must be a whole number of seconds from 1 to ${max}, not ${JSON.stringify(value)}`
  );
}

/** The second run's time limit. Throws on a value that is not 1 to 900 whole seconds. */
export function retryBudgetSeconds(env) {
  return envSeconds(
    env,
    "OMNI_TEST_RETRY_BUDGET_SECONDS",
    DEFAULT_BUDGET_SECONDS,
    MAX_BUDGET_SECONDS
  );
}

export function silenceLimitSeconds(env) {
  return envSeconds(
    env,
    "OMNI_TEST_SILENCE_LIMIT_SECONDS",
    DEFAULT_SILENCE_SECONDS,
    MAX_SILENCE_SECONDS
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

function readProc(path) {
  try {
    return { text: readFileSync(path, "utf8") };
  } catch (error) {
    return { error: error.code };
  }
}

/**
 * What a stuck process still lets an unprivileged reader see. For a live process: the name
 * and the kernel wait channel of each of its threads. For a zombie: its stat line, whose
 * command name survives after cmdline is emptied. `root` is "/proc" outside tests.
 */
export function procEvidence(pid, { zombie = false, root = "/proc" } = {}) {
  const show = (path) => {
    const { text, error } = readProc(path);
    return text === undefined ? `unreadable: ${error}` : JSON.stringify(text.trim());
  };
  if (zombie) return [`${root}/${pid}/stat: ${show(`${root}/${pid}/stat`)}`];
  let threads;
  try {
    threads = readdirSync(`${root}/${pid}/task`);
  } catch (error) {
    return [`${root}/${pid}/task: unreadable: ${error.code}`];
  }
  return threads
    .sort((a, b) => Number(a) - Number(b))
    .map((tid) => {
      const path = `${root}/${pid}/task/${tid}`;
      return `thread tid=${tid} comm=${show(`${path}/comm`)} wchan=${show(`${path}/wchan`)}`;
    });
}

function processStat(pid) {
  const { text } = readProc(`/proc/${pid}/stat`);
  if (!text) return undefined;
  // The command name can contain spaces and parentheses. Field 3 follows the last ')'.
  const fields = text.slice(text.lastIndexOf(")") + 2).split(" ");
  return { state: fields[0], ppid: Number(fields[1]), startTicks: Number(fields[19]) };
}

function childPids(pid) {
  const path = `/proc/${pid}/task`;
  let threads;
  try {
    threads = readdirSync(path);
  } catch {
    // The process may already have exited.
    return [];
  }
  const children = new Set();
  // A thread other than the leader may have spawned the child.
  for (const tid of threads) {
    const { text } = readProc(`${path}/${tid}/children`);
    for (const child of text?.match(/[0-9]+/g) ?? []) children.add(Number(child));
  }
  return children;
}

function hasTestContext(pid) {
  const { text } = readProc(`/proc/${pid}/environ`);
  return /(?:^|\0)NODE_TEST_CONTEXT=child/.test(text ?? "");
}

function processTree(pid, ppid, rootPid = pid, inTestFile = false) {
  const stat = processStat(pid);
  if (stat?.ppid !== ppid) return [];
  const cmdline = readProc(`/proc/${pid}/cmdline`);
  const args = cmdline.text?.replace(/\0$/, "").split("\0") ?? [];
  // Helpers can inherit the marker. The runner and with-env can never be test files.
  const launcher = args.includes("--test") || /(?:^|[/\\])with-env\.mjs$/.test(args[1] ?? "");
  const testFile = pid !== rootPid && !inTestFile && !launcher && hasTestContext(pid);
  const tree = [{ pid, ...stat, cmdline, args, testFile }];
  for (const child of childPids(pid)) {
    tree.push(...processTree(child, pid, rootPid, inTestFile || testFile));
  }
  return tree;
}

function logProcessTree(tree, uptime, ticksPerSecond) {
  for (const entry of tree) {
    // starttime is rounded down to ticks. Use a lower bound on age before signalling.
    entry.age = Math.max(0, uptime - (entry.startTicks + 1) / ticksPerSecond);
    const age = Number.isFinite(entry.age) ? `${entry.age.toFixed(2)}s` : "unknown";
    const cmdline = entry.cmdline.error
      ? `unreadable: ${entry.cmdline.error}`
      : JSON.stringify(entry.args.join(" "));
    console.error(
      `${TAG} pid=${entry.pid} ppid=${entry.ppid} state=${entry.state} age=${age} cmdline=${cmdline}`
    );
    if (entry.state === "Z") {
      for (const line of procEvidence(entry.pid, { zombie: true })) console.error(`${TAG} ${line}`);
    }
    if (!entry.testFile) continue;
    for (const name of ["status", "wchan", "stack"]) {
      const path = `/proc/${entry.pid}/${name}`;
      const { text, error } = readProc(path);
      console.error(`${TAG} ${path}:\n${text?.trimEnd() ?? `unreadable: ${error}`}`);
    }
    for (const line of procEvidence(entry.pid)) console.error(`${TAG} ${line}`);
  }
}

function inspectSilence(pid, seconds) {
  const { text: uptime } = process.platform === "linux" ? readProc("/proc/uptime") : {};
  if (!uptime) {
    console.error(`${TAG} no stdout or stderr for ${seconds} s; /proc is unavailable`);
    return;
  }
  const clock = spawnSync("getconf", ["CLK_TCK"], { encoding: "utf8", timeout: 1000 });
  const ticksPerSecond =
    clock.status === 0 && Number(clock.stdout) > 0 ? Number(clock.stdout) : NaN;
  const tree = processTree(pid, process.pid);
  console.error(`${TAG} no stdout or stderr for ${seconds} s; process tree:`);
  if (!Number.isFinite(ticksPerSecond)) console.error(`${TAG} could not read CLK_TCK from getconf`);
  const now = readProc("/proc/uptime").text ?? uptime;
  logProcessTree(tree, Number(now.split(" ")[0]), ticksPerSecond);
  const files = tree.filter((entry) => entry.testFile).sort((a, b) => b.age - a.age);
  for (const file of files) {
    if (!(file.age >= seconds)) continue;
    const current = processStat(file.pid);
    // A test may have finished while its diagnostics were being logged.
    if (
      current?.startTicks !== file.startTicks ||
      current.ppid !== file.ppid ||
      current.state === "Z" ||
      !hasTestContext(file.pid) ||
      readProc(`/proc/${file.pid}/cmdline`).text !== file.cmdline.text
    )
      continue;
    try {
      process.kill(file.pid, "SIGKILL");
    } catch (error) {
      console.error(`${TAG} could not send SIGKILL to pid ${file.pid}: ${error.code}`);
      continue;
    }
    console.error(`${TAG} sent SIGKILL to stuck test file pid ${file.pid}`);
    // Node appends the file path after its options.
    const name = file.args.length > 1 ? file.args.at(-1) : `pid ${file.pid}`;
    console.log(annotation("error", "Test file stuck", name));
    return seconds * 1000;
  }
  console.error(`${TAG} no stuck test file found`);
  // If the runner was silent from startup, its oldest test may still be just under the limit.
  const younger = files.find((file) => file.age < seconds);
  return younger ? Math.ceil((seconds - younger.age) * 1000) + 20 : seconds * 1000;
}

function watchSilence(child, seconds) {
  let checks = 0;
  let timer;
  let nextDelay = seconds * 1000;
  const check = () => {
    checks++;
    nextDelay = inspectSilence(child.pid, seconds);
    if (nextDelay !== undefined && checks < MAX_SILENCE_CHECKS) arm(nextDelay);
  };
  const arm = (delay) => {
    clearTimeout(timer);
    timer = setTimeout(check, delay);
    timer.unref();
  };
  const onOutput = () => {
    if (nextDelay !== undefined && checks < MAX_SILENCE_CHECKS) arm(seconds * 1000);
  };
  child.stdout.on("data", onOutput).pipe(process.stdout, { end: false });
  child.stderr.on("data", onOutput).pipe(process.stderr, { end: false });
  if (child.pid) arm(nextDelay);
  return () => clearTimeout(timer);
}

/**
 * Pipes output through the silence watchdog. With a budget, the command gets its own
 * process group, and that group is signalled when the time is up.
 */
function run(argv, { silenceSeconds, budgetMs }) {
  return new Promise((done) => {
    const grouped = budgetMs !== undefined && process.platform !== "win32";
    const child = spawn(argv[0], argv.slice(1), {
      stdio: ["inherit", "pipe", "pipe"],
      detached: grouped,
    });
    const stopWatching = watchSilence(child, silenceSeconds);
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
    const stopBudget = () => {
      clearTimeout(budget);
      clearTimeout(grace);
      // Kills what the stopped command left in its process group. A process that moved to a
      // group of its own (a detached grandchild) is out of reach and survives.
      if (timedOut) send("SIGKILL");
    };
    let spawnFailed = false;
    child.once("error", (error) => {
      spawnFailed = true;
      console.error(`${TAG} could not run ${argv[0]}: ${error.message}`);
      stopBudget();
    });
    let closeGrace;
    child.once("exit", () => {
      stopBudget();
      closeGrace = setTimeout(() => {
        console.error(
          `${TAG} stdout or stderr still open ${CLOSE_GRACE_MS / 1000} s after the command ` +
            "exited; stopped forwarding them"
        );
        child.stdout.destroy();
        child.stderr.destroy();
      }, CLOSE_GRACE_MS);
    });
    // 'exit' can precede the last bytes from stdout or stderr.
    child.once("close", (code, signal) => {
      clearTimeout(closeGrace);
      stopWatching();
      process.off("SIGINT", send);
      process.off("SIGTERM", send);
      const exitCode = spawnFailed ? 1 : (code ?? (signal ? 128 + constants.signals[signal] : 1));
      done({ exitCode, timedOut });
    });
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
async function gatherEvidence(split, first, directory, { seconds, silenceSeconds }) {
  const decision = decideRetry(first, MAX_FAILED_FILES);
  if (!decision.retry) return skipped(decision.reason, first.exitCode, first.failedFiles);
  console.log(
    `${TAG} ${first.failedFiles.length} test file(s) failed; running them once more ` +
      `(at most ${seconds} s) for evidence. The exit code stays ${first.exitCode}: ` +
      first.failedFiles.join(" ")
  );
  const reportPath = join(directory, "2.ndjson");
  const { timedOut } = await attempt(split.retryCommand, first.failedFiles, reportPath, {
    silenceSeconds,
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

async function runWithEvidence(split, { seconds, silenceSeconds }) {
  let directory;
  try {
    directory = mkdtempSync(join(tmpdir(), "omni-test-retry-"));
  } catch (error) {
    // Nowhere to keep the report: the command runs as it is.
    const { exitCode } = await run([...split.command, ...split.patterns], { silenceSeconds });
    if (exitCode !== 0)
      await evidence(() => skipped(`no directory for the report (${error.message})`, exitCode));
    return exitCode;
  }
  try {
    const reportPath = join(directory, "1.ndjson");
    const { exitCode } = await attempt(split.command, split.patterns, reportPath, {
      silenceSeconds,
    });
    if (exitCode !== 0)
      await evidence(() =>
        gatherEvidence(split, { exitCode, ...report(reportPath) }, directory, {
          seconds,
          silenceSeconds,
        })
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

async function main(argv) {
  if (!argv.length) {
    console.error("Usage: run-tests-with-retry.mjs <command> [args]");
    return 2;
  }
  const retry = process.env.OMNI_TEST_RETRY === "1";
  let silenceSeconds;
  let seconds;
  try {
    silenceSeconds = silenceLimitSeconds(process.env);
    if (retry) seconds = retryBudgetSeconds(process.env);
  } catch (error) {
    console.error(`${TAG} ${error.message}`);
    return 2;
  }
  if (!retry) return (await run(argv, { silenceSeconds })).exitCode;
  const split = splitTestCommand(argv);
  if (split) return runWithEvidence(split, { silenceSeconds, seconds });
  const { exitCode } = await run(argv, { silenceSeconds });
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

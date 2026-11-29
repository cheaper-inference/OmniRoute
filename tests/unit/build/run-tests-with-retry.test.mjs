// The omni-queue candidate repeats a failed unit test file once, inside the job that ran it
// (scripts/ci/run-tests-with-retry.mjs). These tests drive the real script over small toy
// node:test files written to a temporary directory.
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
const SCRIPT = join(ROOT, "scripts/ci/run-tests-with-retry.mjs");
const helpers = () => import(pathToFileURL(SCRIPT).href);
const FLAKY = "::warning title=Flaky test (passed on retry)::";
const TWICE = "::error title=Test failed twice::";
const RETRY_ONLY = "::error title=Test failed only on retry::";
const INCONCLUSIVE = "::error title=Test retry inconclusive::";
const SKIPPED = "::notice title=Test retry skipped::";

const HEAD =
  'import test from "node:test";\nimport assert from "node:assert";\nimport fs from "node:fs";\n';
const PASS = HEAD + 'test("always passes", () => {});\n';
const FAIL = HEAD + 'test("always fails", () => assert.equal(1, 2));\n';
// True from the second time the file's process asks.
const SEEN =
  'const marker = process.env.TOY_DIR + "/NAME.ran";\n' +
  'const seen = fs.existsSync(marker);\nfs.appendFileSync(marker, "x");\n';
// Fails the first time it runs and passes afterwards. "depends on" needs the state its
// sibling leaves in the same process, like many real test files do.
const FLAKY_ONCE =
  HEAD +
  SEEN +
  'let state = null;\ntest("sets shared state", () => { state = { ready: true }; });\n' +
  'test("depends on it and is flaky once", () => {\n' +
  '  assert.ok(state?.ready, "shared state from the previous test is missing");\n' +
  '  assert.ok(seen, "first run fails");\n});\n';
// Every toy file counts how many times a process loaded it.
const COUNT_LOADS =
  'import { appendFileSync } from "node:fs";\n' +
  'appendFileSync(process.env.TOY_DIR + "/NAME.loads", "L");\n';
// What tests/_setup/isolateDataDir.ts does for the real suite: under --test-force-exit a
// test-file child can exit before its report reaches the runner (nodejs/node#64833).
const PRELOAD =
  'if (process.env.NODE_TEST_CONTEXT?.startsWith("child")) process.stdout._handle?.setBlocking?.(true);\n';

function toys(t, files) {
  const dir = mkdtempSync(join(tmpdir(), "test-retry-toys-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, "preload.mjs"), PRELOAD);
  for (const [name, body] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, name)), { recursive: true });
    const counted = name.endsWith(".test.mjs") ? COUNT_LOADS + body : body;
    writeFileSync(join(dir, name), counted.replaceAll("NAME", name.replaceAll("/", "_")));
  }
  return dir;
}

function environment(dir, retry, extra = {}) {
  const env = { ...process.env, TOY_DIR: dir, GITHUB_STEP_SUMMARY: join(dir, "summary.md") };
  // A nested test runner must get its own context instead of inheriting this child's.
  delete env.NODE_TEST_CONTEXT;
  delete env.OMNI_TEST_RETRY;
  delete env.OMNI_TEST_RETRY_BUDGET_SECONDS;
  if (retry) env.OMNI_TEST_RETRY = "1";
  return { ...env, ...extra };
}

function run(dir, command, { retry = true, env = {} } = {}) {
  const result = spawnSync(process.execPath, [SCRIPT, ...command], {
    cwd: dir,
    env: environment(dir, retry, env),
    encoding: "utf8",
    timeout: 120_000,
  });
  assert.ifError(result.error);
  return result;
}

const loads = (dir, name) => {
  const path = join(dir, name.replaceAll("/", "_") + ".loads");
  return existsSync(path) ? readFileSync(path, "utf8").length : 0;
};
const summary = (dir) => {
  const text = readFileSync(join(dir, "summary.md"), "utf8");
  return JSON.parse(/^(`{3,})json\n([\s\S]*?)\n\1$/m.exec(text)[2]);
};
const names = (list) => list.map((item) => item.file + " › " + item.name);
const annotations = (result) => result.stdout.split("\n").filter((line) => line.startsWith("::"));
const NODE_TEST = [
  "node",
  "--import",
  "./preload.mjs",
  "--test",
  "--test-force-exit",
  "--test-concurrency=2",
];

test("a suite that passes the first time runs once and prints no annotation", (t) => {
  const dir = toys(t, { "a.test.mjs": PASS, "b.test.mjs": PASS });
  const result = run(dir, [...NODE_TEST, "a.test.mjs", "b.test.mjs"]);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual([loads(dir, "a.test.mjs"), loads(dir, "b.test.mjs")], [1, 1]);
  assert.deepEqual(annotations(result), []);
  assert.ok(!existsSync(join(dir, "summary.md")), "a green run writes no summary");
});

test("a test that fails and then passes on the retry is reported as flaky and exits 0", (t) => {
  const dir = toys(t, { "a.test.mjs": PASS, "flaky.test.mjs": FLAKY_ONCE });
  const result = run(dir, [...NODE_TEST, "a.test.mjs", "flaky.test.mjs"]);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.deepEqual(annotations(result), [
    FLAKY + "flaky.test.mjs › depends on it and is flaky once",
  ]);
  // Only the failed file runs again, and it runs whole: the sibling test rebuilds its state.
  assert.deepEqual([loads(dir, "a.test.mjs"), loads(dir, "flaky.test.mjs")], [1, 2]);
  const report = summary(dir);
  assert.equal(report.retried, true);
  assert.equal(report.exitCode, 0);
  assert.deepEqual(names(report.flaky), ["flaky.test.mjs › depends on it and is flaky once"]);
  assert.deepEqual(report.failedTwice, []);
  assert.deepEqual(report.unproven, []);
});

test("a test that fails twice keeps the failing exit code and is reported as an error", (t) => {
  const dir = toys(t, { "a.test.mjs": PASS, "fail.test.mjs": FAIL, "flaky.test.mjs": FLAKY_ONCE });
  const result = run(dir, [...NODE_TEST, "a.test.mjs", "fail.test.mjs", "flaky.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.deepEqual(annotations(result), [
    TWICE + "fail.test.mjs › always fails",
    FLAKY + "flaky.test.mjs › depends on it and is flaky once",
  ]);
  assert.deepEqual(
    ["a.test.mjs", "fail.test.mjs", "flaky.test.mjs"].map((name) => loads(dir, name)),
    [1, 2, 2]
  );
  const report = summary(dir);
  assert.equal(report.exitCode, 1);
  assert.deepEqual(names(report.failedTwice), ["fail.test.mjs › always fails"]);
  assert.deepEqual(names(report.flaky), ["flaky.test.mjs › depends on it and is flaky once"]);
});

test("a test file that cannot load twice is reported once, by its file", (t) => {
  const dir = toys(t, { "a.test.mjs": PASS, "crash.test.mjs": 'throw new Error("boom");\n' });
  const result = run(dir, [...NODE_TEST, "a.test.mjs", "crash.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.deepEqual(annotations(result), [TWICE + "crash.test.mjs › (test file failed)"]);
  assert.equal(loads(dir, "crash.test.mjs"), 2);
});

test("a failed test the second run does not register is not 'passed on retry'", (t) => {
  // The first run consumes the data the test is generated from. On the second run the
  // file registers only its other test, which passes: exit 0, and no word on the defect.
  const dir = toys(t, {
    "generated.test.mjs":
      HEAD +
      SEEN +
      'if (!seen) test("generated from the data", () => assert.fail("a real defect"));\n' +
      'test("unrelated", () => {});\n',
  });
  const result = run(dir, [...NODE_TEST, "generated.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.equal(loads(dir, "generated.test.mjs"), 2);
  assert.deepEqual(annotations(result), [
    INCONCLUSIVE +
      "the second run has no passing result for generated.test.mjs › generated from the data",
  ]);
  const report = summary(dir);
  assert.deepEqual(report.flaky, []);
  assert.deepEqual(names(report.unproven), ["generated.test.mjs › generated from the data"]);
});

test("a file that fails to load on the second run proves nothing about the first failure", (t) => {
  const dir = toys(t, {
    "breaks.test.mjs":
      HEAD +
      SEEN +
      'if (seen) throw new Error("cannot load the second time");\n' +
      'test("fails the first time", () => assert.fail("first"));\n',
  });
  const result = run(dir, [...NODE_TEST, "breaks.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.deepEqual(annotations(result), [RETRY_ONLY + "breaks.test.mjs › (test file failed)"]);
  const report = summary(dir);
  assert.deepEqual(report.flaky, []);
  assert.deepEqual(names(report.unproven), ["breaks.test.mjs › fails the first time"]);
});

test("a file that failed to run and then runs no test is not 'passed on retry'", (t) => {
  const dir = toys(t, {
    "vanishes.test.mjs":
      HEAD + SEEN + 'if (!seen) throw new Error("cannot load the first time");\n',
  });
  const result = run(dir, [...NODE_TEST, "vanishes.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.equal(loads(dir, "vanishes.test.mjs"), 2);
  assert.deepEqual(annotations(result), [
    INCONCLUSIVE +
      "the second run has no passing result for vanishes.test.mjs › (test file failed)",
  ]);
});

test("a failure registered by a helper module is never retried", (t) => {
  // The event names the file that called test(). Run alone, the helper registers nothing
  // and exits 0.
  const dir = toys(t, {
    "helpers/conformance.mjs":
      HEAD +
      "export function register(label) {\n" +
      '  test(label + " conforms", () => assert.fail("a real defect"));\n}\n',
    "entry.test.mjs":
      'import { register } from "./helpers/conformance.mjs";\nregister("sqlite");\n',
  });
  const result = run(dir, [...NODE_TEST, "entry.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.equal(loads(dir, "entry.test.mjs"), 1);
  assert.deepEqual(annotations(result), [
    SKIPPED +
      "a failure was reported from a file that is not a test entry file (helpers/conformance.mjs)",
  ]);
  assert.match(result.stdout, /\[test-retry\] not retrying: a failure was reported from a file/);
  assert.equal(summary(dir).retried, false);
});

test("a failing todo test neither fails the run nor counts as a failure", (t) => {
  const TODO = 'test("not done yet", { todo: true }, () => assert.fail("todo"));\n';
  const todoOnly = toys(t, { "todo.test.mjs": HEAD + TODO + 'test("fine", () => {});\n' });
  const green = run(todoOnly, [...NODE_TEST, "todo.test.mjs"]);
  assert.equal(green.status, 0, green.stdout + green.stderr);
  assert.deepEqual([loads(todoOnly, "todo.test.mjs"), annotations(green)], [1, []]);

  const dir = toys(t, {
    "flaky.test.mjs": FLAKY_ONCE + TODO,
    "fail.test.mjs": FAIL + TODO,
  });
  const result = run(dir, [...NODE_TEST, "flaky.test.mjs", "fail.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.deepEqual(annotations(result), [
    TWICE + "fail.test.mjs › always fails",
    FLAKY + "flaky.test.mjs › depends on it and is flaky once",
  ]);

  const flakyOnly = toys(t, { "flaky.test.mjs": FLAKY_ONCE + TODO });
  const retried = run(flakyOnly, [...NODE_TEST, "flaky.test.mjs"]);
  assert.equal(retried.status, 0, retried.stdout + retried.stderr);
  assert.deepEqual(summary(flakyOnly).unproven, []);
});

test("a failed file whose path has a glob character is not retried", (t) => {
  // node --test reads its arguments as patterns: "[id]/x.test.mjs" matches no file and the
  // run exits 0 with no test.
  const dir = toys(t, { "[id]/flaky.test.mjs": FLAKY_ONCE });
  const result = run(dir, [...NODE_TEST, "**/*.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.equal(loads(dir, "[id]/flaky.test.mjs"), 1);
  assert.deepEqual(annotations(result), [
    SKIPPED + "a failed test file has a glob character in its path ([id]/flaky.test.mjs)",
  ]);
});

test("more failed files than the limit means a real break: nothing is retried", async (t) => {
  const { MAX_FAILED_FILES } = await helpers();
  assert.equal(MAX_FAILED_FILES, 10);
  const files = Object.fromEntries(
    Array.from({ length: MAX_FAILED_FILES + 1 }, (_, i) => ["fail-" + i + ".test.mjs", FAIL])
  );
  const dir = toys(t, files);
  const result = run(dir, [...NODE_TEST, ...Object.keys(files)]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stdout, /\[test-retry\] not retrying: 11 test files failed \(limit 10\)/);
  assert.deepEqual(annotations(result), [SKIPPED + "11 test files failed (limit 10)"]);
  for (const name of Object.keys(files)) assert.equal(loads(dir, name), 1, name);
  const report = summary(dir);
  assert.equal(report.retried, false);
  assert.equal(report.failedFiles.length, 11);
});

test("exactly the limit of failed files is still retried", async (t) => {
  const { MAX_FAILED_FILES } = await helpers();
  const files = Object.fromEntries(
    Array.from({ length: MAX_FAILED_FILES }, (_, i) => ["flaky-" + i + ".test.mjs", FLAKY_ONCE])
  );
  const dir = toys(t, files);
  const result = run(dir, [...NODE_TEST, ...Object.keys(files)]);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  for (const name of Object.keys(files)) assert.equal(loads(dir, name), 2, name);
});

test("a second run that outlives its budget is killed and settles nothing", async (t) => {
  // The second run of this file writes its pid, ignores SIGTERM and sleeps.
  const dir = toys(t, {
    "hangs.test.mjs":
      HEAD +
      SEEN +
      'test("fails, then hangs", async () => {\n' +
      '  assert.ok(seen, "first run fails");\n' +
      '  fs.writeFileSync(process.env.TOY_DIR + "/pid", String(process.pid));\n' +
      '  process.on("SIGTERM", () => {});\n' +
      "  await new Promise((resolve) => setTimeout(resolve, 120_000));\n});\n",
  });
  const started = Date.now();
  const result = run(dir, [...NODE_TEST, "hangs.test.mjs"], {
    env: { OMNI_TEST_RETRY_BUDGET_SECONDS: "3" },
  });
  const elapsed = Date.now() - started;
  // The first run's exit code: the second run proved nothing either way.
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.ok(elapsed < 60_000, "took " + elapsed + " ms");
  assert.deepEqual(annotations(result), [
    INCONCLUSIVE + "the second run did not finish in 3 s and was stopped",
  ]);
  const report = summary(dir);
  assert.deepEqual([report.exitCode, report.flaky, report.failedTwice], [1, [], []]);
  const pid = Number(readFileSync(join(dir, "pid"), "utf8"));
  const alive = () => {
    try {
      process.kill(pid, 0);
      return true;
    } catch {
      return false;
    }
  };
  for (let i = 0; i < 50 && alive(); i++) await sleep(100);
  assert.equal(alive(), false, "the test process of the second run is gone");
});

test("the retry budget defaults to 180 s and ignores a value that is not a duration", async () => {
  const { retryBudgetSeconds } = await helpers();
  assert.equal(retryBudgetSeconds({}), 180);
  assert.equal(retryBudgetSeconds({ OMNI_TEST_RETRY_BUDGET_SECONDS: "45" }), 45);
  for (const value of ["", "0", "-5", "abc", "1e400"]) {
    assert.equal(retryBudgetSeconds({ OMNI_TEST_RETRY_BUDGET_SECONDS: value }), 180, value);
  }
});

test("a test name full of backticks cannot break the summary's code fence", (t) => {
  const name = "renders ```json fences```` and more";
  const dir = toys(t, {
    "ticks.test.mjs": HEAD + "test(" + JSON.stringify(name) + ", () => assert.fail('x'));\n",
  });
  const result = run(dir, [...NODE_TEST, "ticks.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  const text = readFileSync(join(dir, "summary.md"), "utf8");
  assert.match(text, /^`{5}json\n/m);
  assert.deepEqual(names(summary(dir).failedTwice), ["ticks.test.mjs › " + name]);
});

test("with the retry off the script is transparent: same output, same exit code", (t) => {
  const dir = toys(t, { "a.test.mjs": PASS, "flaky.test.mjs": FLAKY_ONCE, "fail.test.mjs": FAIL });
  const args = NODE_TEST.slice(1).concat("a.test.mjs", "flaky.test.mjs", "fail.test.mjs");
  const options = { cwd: dir, encoding: "utf8", timeout: 120_000 };
  const wrapped = run(dir, ["node", ...args], { retry: false });
  assert.deepEqual(
    ["a", "flaky", "fail"].map((name) => loads(dir, name + ".test.mjs")),
    [1, 1, 1]
  );
  rmSync(join(dir, "flaky.test.mjs.ran"));
  const direct = spawnSync("node", args, { ...options, env: environment(dir, false) });
  const timeless = (text) =>
    text.replace(/\(\d+(\.\d+)?ms\)/g, "(ms)").replace(/duration_ms .*/g, "duration_ms");
  assert.equal(wrapped.status, 1);
  assert.equal(direct.status, 1);
  assert.equal(timeless(wrapped.stdout), timeless(direct.stdout));
  assert.equal(wrapped.stderr, direct.stderr);
  assert.match(wrapped.stdout, /✖ depends on it and is flaky once/);
  assert.ok(!wrapped.stdout.includes("[test-retry]") && !wrapped.stdout.includes("::"));
  assert.ok(!existsSync(join(dir, "summary.md")));
});

test("with the retry off arguments, exit codes and signals pass through unchanged", (t) => {
  const dir = toys(t, {});
  const argv = ["--test", "--test-shard=1/2", "a b", "*.test.mjs", "$X"];
  const echoed = run(dir, ["node", "-p", "JSON.stringify(process.argv.slice(1))", "--", ...argv], {
    retry: false,
  });
  assert.equal(echoed.status, 0, echoed.stderr);
  assert.deepEqual(JSON.parse(echoed.stdout), argv);
  assert.equal(run(dir, ["node", "-e", "process.exit(27)"], { retry: false }).status, 27);
  const killed = run(dir, ["node", "-e", "process.kill(process.pid, 'SIGKILL')"], { retry: false });
  assert.equal(killed.status, 137);
});

test("SIGTERM sent to the script reaches the grandchild through with-env", async (t) => {
  const dir = toys(t, {});
  const grandchild =
    'const fs = require("node:fs");' +
    'process.on("SIGTERM", () => { fs.writeFileSync(process.env.TOY_DIR + "/got-sigterm", "1"); process.exit(42); });' +
    'fs.writeFileSync(process.env.TOY_DIR + "/ready", "1"); setInterval(() => {}, 1000);';
  const child = spawn(
    process.execPath,
    [SCRIPT, "node", join(ROOT, "scripts/dev/with-env.mjs"), "A=1", "node", "-e", grandchild],
    { cwd: dir, env: environment(dir, false), stdio: "ignore" }
  );
  const exited = new Promise((resolve) =>
    child.once("exit", (code, signal) => resolve({ code, signal }))
  );
  for (let i = 0; i < 200 && !existsSync(join(dir, "ready")); i++) await sleep(50);
  assert.ok(existsSync(join(dir, "ready")), "the grandchild started");
  child.kill("SIGTERM");
  assert.deepEqual(await exited, { code: 42, signal: null });
  assert.ok(existsSync(join(dir, "got-sigterm")));
});

test("a command the script cannot split safely runs once even with the retry on", (t) => {
  const dir = toys(t, { "flaky.test.mjs": FLAKY_ONCE });
  assert.equal(run(dir, ["node", "-e", "process.exit(27)"]).status, 27);
  // A value passed as a separate argument could swallow a file name on the second run.
  const result = run(dir, ["node", "--test", "--test-concurrency", "2", "flaky.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.equal(loads(dir, "flaky.test.mjs"), 1);
  assert.deepEqual(annotations(result), [
    SKIPPED + "the command is not a node --test command this script can run again",
  ]);
});

test("three chained invocations with --test-shard each get their own retry", (t) => {
  const dir = toys(t, {
    "one-a.test.mjs": PASS,
    "one-b.test.mjs": FLAKY_ONCE,
    "two-a.test.mjs": PASS,
    "two-b.test.mjs": FAIL,
    "three-a.test.mjs": PASS,
  });
  // Shard 2/2 of [x-a, x-b] is x-b. A second run that kept --test-shard over the failed
  // file alone would select nothing and exit 0.
  const invoke = (prefix, shard) =>
    [process.execPath, SCRIPT, ...NODE_TEST.slice(0, 5), "--test-shard=" + shard]
      .map((part) => JSON.stringify(part))
      .join(" ") +
    " " +
    prefix +
    "-*.test.mjs";
  const chain = [invoke("one", "2/2"), invoke("two", "$TEST_SHARD"), invoke("three", "1/1")];
  const result = spawnSync("sh", ["-c", chain.join(" && ")], {
    cwd: dir,
    env: environment(dir, true, { TEST_SHARD: "2/2" }),
    encoding: "utf8",
    timeout: 120_000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.deepEqual(annotations(result), [
    FLAKY + "one-b.test.mjs › depends on it and is flaky once",
    TWICE + "two-b.test.mjs › always fails",
  ]);
  assert.deepEqual(
    ["one-a", "one-b", "two-a", "two-b", "three-a"].map((name) => loads(dir, name + ".test.mjs")),
    // one-a and two-a belong to shard 1/2; the third invocation never starts.
    [0, 2, 0, 2, 0]
  );
});

test("the script's own usage error does not look like a test result", (t) => {
  const dir = toys(t, {});
  const result = run(dir, []);
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Usage: run-tests-with-retry\.mjs/);
});

test("splitTestCommand keeps everything but the shard and the file patterns", async () => {
  const { splitTestCommand } = await helpers();
  const argv = [
    "node",
    "scripts/dev/with-env.mjs",
    "A=1",
    "node",
    "--import",
    "tsx/esm",
    "--test",
    "--test-force-exit",
    "--test-concurrency=4",
    "--test-shard=3/8",
    "tests/unit/a.test.ts",
    "tests/unit/**/*.test.mjs",
  ];
  const split = splitTestCommand(argv);
  assert.deepEqual(split.command, argv.slice(0, 10));
  assert.deepEqual(split.retryCommand, argv.slice(0, 9));
  assert.deepEqual(split.patterns, argv.slice(10));
  // Node takes its options in any order, so the shard may also come before --test.
  const early = splitTestCommand(["node", "--test-shard=3/8", "--test", "a.test.mjs"]);
  assert.deepEqual(early.retryCommand, ["node", "--test"]);
  for (const unsupported of [
    ["node", "-e", "0"],
    ["node", "--test"],
    ["node", "--test", "--test-reporter=tap", "a.test.mjs"],
    ["node", "--test", "--test-rerun-failures=state.json", "a.test.mjs"],
    ["node", "--test", "--test-name-pattern", "x", "a.test.mjs"],
    ["node", "--test", "--test-shard", "1/2", "a.test.mjs"],
    ["node", "--test-shard", "1/2", "--test", "a.test.mjs"],
    ["node", "--test-reporter=tap", "--test", "a.test.mjs"],
    ["node", "--test", "--watch", "a.test.mjs"],
  ]) {
    assert.equal(splitTestCommand(unsupported), null, unsupported.join(" "));
  }
});

// The reporter's lines, as the script reads them.
const CWD = "/work";
const line = (event) => JSON.stringify(event) + "\n";
const at = (file, name, more = {}) => ({
  file: "/work/" + file,
  entryFile: "/work/" + file,
  name,
  line: 3,
  column: 1,
  type: "test",
  ...more,
});
const fail = (file, name, more) => line({ event: "fail", ...at(file, name, more) });
const pass = (file, name, more) => line({ event: "pass", ...at(file, name, more) });
// The runner's closing summary; by default it counts the failed tests the events report.
const ended = (events, success, failed) => {
  const reported = events
    .split("\n")
    .filter(Boolean)
    .map((text) => JSON.parse(text))
    .filter((event) => event.event === "fail" && !event.todo && event.type === "test");
  const counts = { failed: failed ?? reported.length, cancelled: 0 };
  return events + line({ event: "summary", success, counts });
};
const red = (events, failed) => ended(events, false, failed);
const green = (events) => ended(events, true);

test("decideRetry refuses whatever the first run cannot vouch for", async () => {
  const { decideRetry, readAttempt } = await helpers();
  // 1 is the exit code node --test uses for failed tests.
  const read = (text, exitCode = 1) => ({ exitCode, ...readAttempt(text, CWD) });
  const reason = (attempt) => decideRetry(attempt, 10).reason;
  const ok = read(red(fail("a.test.mjs", "t") + pass("b.test.mjs", "u")));
  assert.deepEqual(decideRetry(ok, 10), { retry: true });
  assert.deepEqual(ok.failedFiles, ["a.test.mjs"]);

  // The runner died before its summary: files it never reached would be skipped for good.
  assert.match(reason(read(fail("a.test.mjs", "t"))), /ended before its summary/);
  // A half-written last line is the same case.
  assert.equal(read(fail("a.test.mjs", "t") + '{"event":"summ').complete, false);

  // An abort (134), a signal (143) or any other code is not "some tests failed": a second
  // run that passes must not hide it.
  for (const exitCode of [134, 143, 2]) {
    const crashed = read(red(fail("a.test.mjs", "t")), exitCode);
    assert.match(reason(crashed), new RegExp("exited " + exitCode));
  }

  // The runner counted a failed test that no event names: nothing can vouch for it.
  assert.match(
    reason(read(red(fail("a.test.mjs", "t"), 2))),
    /counted 2 failed tests and reported 1/
  );
  assert.match(reason(read(red("", 0))), /no failed test was reported/);
  assert.match(
    reason(read(red(line({ event: "fail", name: "t", type: "test" })))),
    /without a test file/
  );
  assert.match(
    reason(read(red(fail("dir/[id]/a.test.mjs", "t")))),
    /glob character in its path \(dir\/\[id\]\/a\.test\.mjs\)/
  );
  for (const character of ["*", "?", "{", "}", "]"]) {
    assert.match(reason(read(red(fail("a" + character + ".test.mjs", "t")))), /glob character/);
  }

  // A failing todo test is not a failure of the run.
  const todo = read(red(fail("a.test.mjs", "later", { todo: true }) + fail("b.test.mjs", "t")));
  assert.deepEqual(todo.failedFiles, ["b.test.mjs"]);
  assert.match(reason(read(red(fail("a.test.mjs", "later", { todo: true })))), /no failed test/);
  // Only a todo is set aside: a failure is counted whatever else its event says.
  assert.deepEqual(read(red(fail("a.test.mjs", "t", { skip: true }))).failedFiles, ["a.test.mjs"]);
});

test("decideRetry never repeats a failure registered outside a test entry file", async () => {
  const { decideRetry, readAttempt } = await helpers();
  const decide = (text, cwd) => decideRetry({ exitCode: 1, ...readAttempt(text, cwd) }, 10);
  // The repository's own case: this helper registers the tests of the entry file below,
  // and run by itself it registers none.
  const helper = "tests/helpers/persistence/comboRepositoryConformance.ts";
  const entry = "tests/unit/db/repositories/sqliteComboRepositories.test.ts";
  assert.match(readFileSync(join(ROOT, helper), "utf8"), /\btest\(/);
  assert.match(readFileSync(join(ROOT, entry), "utf8"), /comboRepositoryConformance/);
  const event = {
    event: "fail",
    file: join(ROOT, helper),
    entryFile: join(ROOT, entry),
    name: "any conformance test",
    line: 40,
    column: 3,
    type: "test",
    failureType: "testCodeFailure",
  };
  assert.deepEqual(decide(red(line(event)), ROOT), {
    retry: false,
    reason: "a failure was reported from a file that is not a test entry file (" + helper + ")",
  });
  // One such failure among entry-file failures refuses the whole retry.
  assert.equal(decide(red(fail("x.test.mjs", "t") + line(event)), CWD).retry, false);
  // An event with no entry file (an older runner) cannot be vouched for either.
  assert.match(
    decide(red(line({ ...event, entryFile: undefined })), ROOT).reason,
    /not a test entry file/
  );
  // The runner itself reports a file that failed to run, under the file's own path.
  const crashed = {
    event: "fail",
    file: "/work/a.test.mjs",
    name: "a.test.mjs",
    line: 1,
    column: 1,
  };
  assert.deepEqual(decide(red(line({ ...crashed, type: "test" })), CWD), { retry: true });
});

test("judgeRetry is green only when every failure has its own passing result", async () => {
  const { judgeRetry, readAttempt } = await helpers();
  const read = (text) => readAttempt(text, CWD);
  const first = read(red(fail("a.test.mjs", "t1") + fail("b.test.mjs", "t2")));

  const passed = judgeRetry(
    first,
    read(green(pass("a.test.mjs", "t1") + pass("b.test.mjs", "t2"))),
    0
  );
  assert.equal(passed.exitCode, 0);
  assert.equal(passed.inconclusive, undefined);
  assert.deepEqual(names(passed.flaky), ["a.test.mjs › t1", "b.test.mjs › t2"]);

  const unproven = (second) => {
    const verdict = judgeRetry(first, read(green(second)), 0);
    assert.equal(verdict.exitCode, 1, second);
    assert.match(verdict.inconclusive, /b\.test\.mjs › t2/, second);
    assert.ok(!names(verdict.flaky).includes("b.test.mjs › t2"), second);
    return verdict;
  };
  // Another test of the same file passing is not the failed test passing.
  unproven(pass("a.test.mjs", "t1") + pass("b.test.mjs", "another"));
  // Same name on another line, or in another file, is another test.
  unproven(pass("a.test.mjs", "t1") + pass("b.test.mjs", "t2", { line: 9 }));
  unproven(pass("a.test.mjs", "t1") + pass("c.test.mjs", "t2"));
  // A skipped or todo result did not run the test.
  unproven(pass("a.test.mjs", "t1") + pass("b.test.mjs", "t2", { skip: true }));
  unproven(pass("a.test.mjs", "t1") + pass("b.test.mjs", "t2", { todo: true }));
  // Nothing at all from the file.
  assert.deepEqual(names(unproven(pass("a.test.mjs", "t1")).unproven), ["b.test.mjs › t2"]);

  // Tests generated in a loop can share one key. Every one of them must be back and pass:
  // two passing results where three tests ran do not show that the failed one ran.
  const loop = read(
    red(pass("a.test.mjs", "t") + fail("a.test.mjs", "t") + pass("a.test.mjs", "t"))
  );
  const twoBack = judgeRetry(loop, read(green(pass("a.test.mjs", "t").repeat(2))), 0);
  assert.equal(twoBack.exitCode, 1);
  assert.deepEqual(twoBack.flaky, []);
  assert.equal(judgeRetry(loop, read(green(pass("a.test.mjs", "t").repeat(3))), 0).exitCode, 0);

  // A parent that failed because of its subtest, and a test its parent cancelled, need
  // their passing results too.
  const nested = read(
    red(
      fail("a.test.mjs", "child") +
        fail("a.test.mjs", "parent", { line: 1, failureType: "subtestsFailed" }) +
        fail("a.test.mjs", "sibling", { line: 5, failureType: "cancelledByParent" })
    )
  );
  assert.deepEqual(names(nested.failures), ["a.test.mjs › child"]);
  assert.equal(judgeRetry(nested, read(green(pass("a.test.mjs", "child"))), 0).exitCode, 1);
  const whole =
    pass("a.test.mjs", "child") +
    pass("a.test.mjs", "parent", { line: 1 }) +
    pass("a.test.mjs", "sibling", { line: 5 });
  assert.equal(judgeRetry(nested, read(green(whole)), 0).exitCode, 0);

  // No summary, a summary that does not say "passed", a count the events do not match, or
  // exit 0 beside a failed test: not a pass.
  const all = pass("a.test.mjs", "t1") + pass("b.test.mjs", "t2");
  assert.match(judgeRetry(first, read(all), 0).inconclusive, /ended before its summary/);
  assert.equal(judgeRetry(first, read(all), 0).exitCode, 1);
  assert.deepEqual(judgeRetry(first, read(all), 0).flaky, []);
  assert.equal(judgeRetry(first, read(ended(all, false)), 0).exitCode, 1);
  assert.equal(judgeRetry(first, read(ended(all, true, 1)), 0).exitCode, 1);
  assert.equal(judgeRetry(first, read(green(all + fail("a.test.mjs", "other"))), 0).exitCode, 1);

  // A different test failing on the second run is not a confirmation of the first failure.
  const moved = judgeRetry(
    first,
    read(red(pass("b.test.mjs", "t2") + fail("a.test.mjs", "other"))),
    1
  );
  assert.equal(moved.exitCode, 1);
  assert.deepEqual(moved.failedTwice, []);
  assert.deepEqual(names(moved.failedOnRetryOnly), ["a.test.mjs › other"]);
  assert.deepEqual(names(moved.flaky), ["b.test.mjs › t2"]);
  assert.deepEqual(names(moved.unproven), ["a.test.mjs › t1"]);

  const twice = judgeRetry(
    first,
    read(red(pass("b.test.mjs", "t2") + fail("a.test.mjs", "t1"))),
    7
  );
  assert.equal(twice.exitCode, 7);
  assert.deepEqual(names(twice.failedTwice), ["a.test.mjs › t1"]);
  assert.deepEqual(names(twice.flaky), ["b.test.mjs › t2"]);

  // A file that failed to run is not vouched for by the same file running no test at all,
  // which the runner reports as a passing result of the file.
  const fileResult = {
    file: "/work/a.test.mjs",
    name: "a.test.mjs",
    line: 1,
    column: 1,
    type: "test",
  };
  const crash = read(red(line({ event: "fail", ...fileResult })));
  const empty = judgeRetry(crash, read(green(line({ event: "pass", ...fileResult }))), 0);
  assert.equal(empty.exitCode, 1);
  assert.deepEqual(names(empty.unproven), ["a.test.mjs › (test file failed)"]);

  // A failing todo test on the second run does not make it a failed run.
  const withTodo = all + fail("a.test.mjs", "later", { todo: true });
  assert.equal(judgeRetry(first, read(green(withTodo)), 0).exitCode, 0);
});

test("annotation text cannot break out of its workflow command", async () => {
  const { annotation } = await helpers();
  assert.equal(
    annotation("error", "Test failed twice", "a.test.mjs › 50% of\r\nlines"),
    "::error title=Test failed twice::a.test.mjs › 50%25 of%0D%0Alines"
  );
});

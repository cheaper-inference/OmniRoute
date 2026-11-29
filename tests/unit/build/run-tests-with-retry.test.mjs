// The omni-queue candidate repeats a failed test file once, inside the job that ran it
// (scripts/ci/run-tests-with-retry.mjs). These tests drive the real script over toy
// `node --test` files written to a temporary directory.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
const SCRIPT = join(ROOT, "scripts/ci/run-tests-with-retry.mjs");
const helpers = () => import(pathToFileURL(SCRIPT).href);
const FLAKY = "::warning title=Flaky test (passed on retry)::";
const TWICE = "::error title=Test failed twice::";

const PASS = 'import test from "node:test";\ntest("always passes", () => {});\n';
const FAIL =
  'import test from "node:test";\nimport assert from "node:assert";\n' +
  'test("always fails", () => assert.equal(1, 2));\n';
// Fails the first time it runs and passes afterwards. "depends on" needs the state its
// sibling leaves in the same process, like many real test files do.
const FLAKY_ONCE =
  'import test from "node:test";\nimport assert from "node:assert";\n' +
  'import fs from "node:fs";\nconst marker = process.env.TOY_DIR + "/NAME.ran";\n' +
  'let state = null;\ntest("sets shared state", () => { state = { ready: true }; });\n' +
  'test("depends on it and is flaky once", () => {\n' +
  '  assert.ok(state?.ready, "shared state from the previous test is missing");\n' +
  '  const seen = fs.existsSync(marker);\n  fs.appendFileSync(marker, "x");\n' +
  '  assert.ok(seen, "first run fails");\n});\n';
// Every toy file counts how many times a process loaded it.
const COUNT_LOADS =
  'import { appendFileSync } from "node:fs";\n' +
  'appendFileSync(process.env.TOY_DIR + "/NAME.loads", "L");\n';

function toys(t, files) {
  const dir = mkdtempSync(join(tmpdir(), "test-retry-toys-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const [name, body] of Object.entries(files)) {
    writeFileSync(join(dir, name), (COUNT_LOADS + body).replaceAll("NAME", name));
  }
  return dir;
}

function environment(dir, retry) {
  const env = { ...process.env, TOY_DIR: dir, GITHUB_STEP_SUMMARY: join(dir, "summary.md") };
  // A nested test runner must get its own context instead of inheriting this child's.
  delete env.NODE_TEST_CONTEXT;
  delete env.OMNI_TEST_RETRY;
  if (retry) env.OMNI_TEST_RETRY = "1";
  return env;
}

function run(dir, command, { retry = true } = {}) {
  const result = spawnSync(process.execPath, [SCRIPT, ...command], {
    cwd: dir,
    env: environment(dir, retry),
    encoding: "utf8",
    timeout: 120_000,
  });
  assert.ifError(result.error);
  return result;
}

const loads = (dir, name) =>
  existsSync(join(dir, name + ".loads"))
    ? readFileSync(join(dir, name + ".loads"), "utf8").length
    : 0;
const summary = (dir) => {
  const text = readFileSync(join(dir, "summary.md"), "utf8");
  return JSON.parse(/```json\n([\s\S]*?)\n```/.exec(text)[1]);
};
const names = (list) => list.map((item) => item.file + " › " + item.name);
const NODE_TEST = ["node", "--test", "--test-force-exit", "--test-concurrency=2"];

test("a suite that passes the first time runs once and prints no annotation", (t) => {
  const dir = toys(t, { "a.test.mjs": PASS, "b.test.mjs": PASS });
  const result = run(dir, [...NODE_TEST, "a.test.mjs", "b.test.mjs"]);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual([loads(dir, "a.test.mjs"), loads(dir, "b.test.mjs")], [1, 1]);
  assert.ok(!result.stdout.includes("::warning") && !result.stdout.includes("::error"));
  assert.ok(!existsSync(join(dir, "summary.md")), "a green run writes no summary");
});

test("a test that fails and then passes on the retry is reported as flaky and exits 0", (t) => {
  const dir = toys(t, { "a.test.mjs": PASS, "flaky.test.mjs": FLAKY_ONCE });
  const result = run(dir, [...NODE_TEST, "a.test.mjs", "flaky.test.mjs"]);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.ok(result.stdout.includes(FLAKY + "flaky.test.mjs › depends on it and is flaky once"));
  assert.ok(!result.stdout.includes("::error"));
  // Only the failed file runs again, and it runs whole: the sibling test rebuilds its state.
  assert.deepEqual([loads(dir, "a.test.mjs"), loads(dir, "flaky.test.mjs")], [1, 2]);
  const report = summary(dir);
  assert.equal(report.retried, true);
  assert.equal(report.exitCode, 0);
  assert.deepEqual(names(report.flaky), ["flaky.test.mjs › depends on it and is flaky once"]);
  assert.deepEqual(report.failedTwice, []);
});

test("a test that fails twice keeps the failing exit code and is reported as an error", (t) => {
  const dir = toys(t, { "a.test.mjs": PASS, "fail.test.mjs": FAIL, "flaky.test.mjs": FLAKY_ONCE });
  const result = run(dir, [...NODE_TEST, "a.test.mjs", "fail.test.mjs", "flaky.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.ok(result.stdout.includes(TWICE + "fail.test.mjs › always fails"));
  assert.ok(result.stdout.includes(FLAKY + "flaky.test.mjs › depends on it and is flaky once"));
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
  assert.ok(result.stdout.includes(TWICE + "crash.test.mjs › (test file failed)"));
  assert.equal(loads(dir, "crash.test.mjs"), 2);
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
  assert.ok(!result.stdout.includes(TWICE) && !result.stdout.includes(FLAKY));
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

test("with the retry off the command runs once, unchanged, and its exit code is returned", (t) => {
  const dir = toys(t, { "a.test.mjs": PASS, "flaky.test.mjs": FLAKY_ONCE });
  const failed = run(dir, [...NODE_TEST, "a.test.mjs", "flaky.test.mjs"], { retry: false });
  assert.equal(failed.status, 1, failed.stdout + failed.stderr);
  assert.deepEqual([loads(dir, "a.test.mjs"), loads(dir, "flaky.test.mjs")], [1, 1]);
  assert.ok(!failed.stdout.includes("::warning") && !failed.stdout.includes("::error"));
  assert.ok(!failed.stdout.includes("[test-retry]"));
  assert.ok(!existsSync(join(dir, "summary.md")));

  const argv = ["--test", "--test-shard=1/2", "a b", "*.test.mjs", "$X"];
  const echoed = run(dir, ["node", "-p", "JSON.stringify(process.argv.slice(1))", "--", ...argv], {
    retry: false,
  });
  assert.equal(echoed.status, 0, echoed.stderr);
  assert.deepEqual(JSON.parse(echoed.stdout), argv);

  assert.equal(run(dir, ["node", "-e", "process.exit(27)"], { retry: false }).status, 27);
});

test("a command the script cannot split safely runs once even with the retry on", (t) => {
  const dir = toys(t, { "flaky.test.mjs": FLAKY_ONCE });
  assert.equal(run(dir, ["node", "-e", "process.exit(27)"]).status, 27);
  // A value passed as a separate argument could swallow a file name on the second run.
  const result = run(dir, ["node", "--test", "--test-concurrency", "2", "flaky.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.equal(loads(dir, "flaky.test.mjs"), 1);
  assert.match(result.stdout, /\[test-retry\] not a retryable/);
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
    [process.execPath, SCRIPT, "node", "--test", "--test-force-exit", "--test-shard=" + shard]
      .map((part) => JSON.stringify(part))
      .join(" ") +
    " " +
    prefix +
    "-*.test.mjs";
  const chain = [invoke("one", "2/2"), invoke("two", "$TEST_SHARD"), invoke("three", "1/1")];
  const result = spawnSync("sh", ["-c", chain.join(" && ")], {
    cwd: dir,
    env: { ...environment(dir, true), TEST_SHARD: "2/2" },
    encoding: "utf8",
    timeout: 120_000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.ok(result.stdout.includes(FLAKY + "one-b.test.mjs › depends on it and is flaky once"));
  assert.ok(result.stdout.includes(TWICE + "two-b.test.mjs › always fails"));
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

test("decideRetry refuses whatever the first run cannot vouch for", async () => {
  const { decideRetry, readAttempt } = await helpers();
  const line = (event) => JSON.stringify(event) + "\n";
  const fail = (file, extra = {}) =>
    line({ event: "fail", file, name: "t", line: 1, column: 1, failureType: "x", ...extra });
  const done = line({ event: "summary", success: false });
  const cwd = "/work";
  // 1 is the exit code node --test uses for failed tests.
  const read = (text, exitCode = 1) => ({ exitCode, ...readAttempt(text, cwd) });
  const ok = read(fail("/work/a.test.mjs") + done);
  assert.deepEqual(decideRetry(ok, 10), { retry: true });
  assert.deepEqual(ok.failedFiles, ["a.test.mjs"]);

  // The runner died before its summary: files it never reached would be skipped for good.
  const cut = read(fail("/work/a.test.mjs"));
  assert.equal(decideRetry(cut, 10).retry, false);
  assert.match(decideRetry(cut, 10).reason, /ended before its summary/);
  // A half-written last line is the same case.
  assert.equal(read(fail("/work/a.test.mjs") + '{"event":"summ').complete, false);

  // An abort (134), a signal (143) or any other code is not "some tests failed": a second
  // run that passes must not hide it.
  for (const exitCode of [134, 143, 2]) {
    const crashed = read(fail("/work/a.test.mjs") + done, exitCode);
    assert.equal(decideRetry(crashed, 10).retry, false, String(exitCode));
    assert.match(decideRetry(crashed, 10).reason, new RegExp("exited " + exitCode));
  }

  assert.match(decideRetry(read(done), 10).reason, /no failed test file/);
  assert.match(decideRetry(read(fail(undefined) + done), 10).reason, /without a test file/);
  const outside = read(fail("/elsewhere/a.test.mjs") + done);
  assert.deepEqual(decideRetry(outside, 10), { retry: true });
  assert.deepEqual(outside.failedFiles, ["../elsewhere/a.test.mjs"]);
});

test("judgeRetry never turns a run green on evidence it does not have", async () => {
  const { judgeRetry, readAttempt } = await helpers();
  const line = (event) => JSON.stringify(event) + "\n";
  const fail = (file, name) =>
    line({ event: "fail", file, name, line: 3, column: 1, failureType: "testCodeFailure" });
  const pass = (file) => line({ event: "pass", file });
  const done = (success) => line({ event: "summary", success });
  const cwd = "/work";
  const first = readAttempt(
    fail("/work/a.test.mjs", "t1") + fail("/work/b.test.mjs", "t2") + done(false),
    cwd
  );

  const green = readAttempt(pass("/work/a.test.mjs") + pass("/work/b.test.mjs") + done(true), cwd);
  const flaky = judgeRetry(first, green, 0);
  assert.equal(flaky.exitCode, 0);
  assert.deepEqual(names(flaky.flaky), ["a.test.mjs › t1", "b.test.mjs › t2"]);

  // Exit 0 without proof that every failed file ran again is not a pass.
  const partial = readAttempt(pass("/work/a.test.mjs") + done(true), cwd);
  const inconclusive = judgeRetry(first, partial, 0);
  assert.equal(inconclusive.exitCode, 1);
  assert.match(inconclusive.inconclusive, /b\.test\.mjs/);
  assert.deepEqual(inconclusive.flaky, []);
  assert.equal(
    judgeRetry(first, readAttempt(pass("/work/a.test.mjs") + pass("/work/b.test.mjs"), cwd), 0)
      .exitCode,
    1
  );

  // A different test failing on the second run is not a confirmation of the first failure.
  const moved = readAttempt(
    pass("/work/b.test.mjs") + fail("/work/a.test.mjs", "other") + done(false),
    cwd
  );
  const mixed = judgeRetry(first, moved, 1);
  assert.equal(mixed.exitCode, 1);
  assert.deepEqual(mixed.failedTwice, []);
  assert.deepEqual(names(mixed.failedOnRetryOnly), ["a.test.mjs › other"]);
  assert.deepEqual(names(mixed.flaky), ["a.test.mjs › t1", "b.test.mjs › t2"]);

  const again = readAttempt(
    pass("/work/b.test.mjs") + fail("/work/a.test.mjs", "t1") + done(false),
    cwd
  );
  const twice = judgeRetry(first, again, 7);
  assert.equal(twice.exitCode, 7);
  assert.deepEqual(names(twice.failedTwice), ["a.test.mjs › t1"]);
  assert.deepEqual(names(twice.flaky), ["b.test.mjs › t2"]);
});

test("annotation text cannot break out of its workflow command", async () => {
  const { annotation } = await helpers();
  assert.equal(
    annotation("error", "Test failed twice", { file: "a.test.mjs", name: "50% of\r\nlines" }),
    "::error title=Test failed twice::a.test.mjs › 50%25 of%0D%0Alines"
  );
});

// On an omni-queue candidate a failed unit test run is followed by one more run of the
// failed files, inside the same job (scripts/ci/run-tests-with-retry.mjs). That second run
// is evidence for the merge queue and never a pardon: the exit code is the first run's.
// These tests drive the real script over small toy node:test files in a temporary directory.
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
const STILL_FAILS = " (the step still fails; a re-run of the whole job decides)";
const PASSED = "::warning title=Test passed on retry::";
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
const FLAKY_NAME = " › depends on it and is flaky once";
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
  delete env.OMNI_TEST_SILENCE_LIMIT_SECONDS;
  if (retry) env.OMNI_TEST_RETRY = "1";
  return { ...env, ...extra };
}

function run(dir, command, { retry = true, env = {}, encoding = "utf8", timeout = 120_000 } = {}) {
  const result = spawnSync(process.execPath, [SCRIPT, ...command], {
    cwd: dir,
    env: environment(dir, retry, env),
    encoding,
    timeout,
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

test("a test that passes on the second run is a warning, and the step still fails", (t) => {
  const dir = toys(t, { "a.test.mjs": PASS, "flaky.test.mjs": FLAKY_ONCE });
  const result = run(dir, [...NODE_TEST, "a.test.mjs", "flaky.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.deepEqual(annotations(result), [PASSED + "flaky.test.mjs" + FLAKY_NAME + STILL_FAILS]);
  // Only the failed file runs again, and it runs whole: the sibling test rebuilds its state.
  assert.deepEqual([loads(dir, "a.test.mjs"), loads(dir, "flaky.test.mjs")], [1, 2]);
  const report = summary(dir);
  assert.deepEqual([report.retried, report.verdict, report.exitCode], [true, "passedOnRetry", 1]);
  assert.deepEqual(names(report.passedOnRetry), ["flaky.test.mjs" + FLAKY_NAME]);
  assert.deepEqual([report.failedTwice, report.unproven], [[], []]);
});

test("a test that fails twice is confirmed, and one that passes beside it makes it mixed", (t) => {
  const dir = toys(t, { "a.test.mjs": PASS, "fail.test.mjs": FAIL, "flaky.test.mjs": FLAKY_ONCE });
  const result = run(dir, [...NODE_TEST, "a.test.mjs", "fail.test.mjs", "flaky.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.deepEqual(annotations(result), [
    TWICE + "fail.test.mjs › always fails",
    PASSED + "flaky.test.mjs" + FLAKY_NAME + STILL_FAILS,
  ]);
  assert.deepEqual(
    ["a.test.mjs", "fail.test.mjs", "flaky.test.mjs"].map((name) => loads(dir, name)),
    [1, 2, 2]
  );
  const report = summary(dir);
  assert.deepEqual([report.verdict, report.exitCode], ["mixed", 1]);
  assert.deepEqual(names(report.failedTwice), ["fail.test.mjs › always fails"]);
  assert.deepEqual(names(report.passedOnRetry), ["flaky.test.mjs" + FLAKY_NAME]);

  const alone = toys(t, { "fail.test.mjs": FAIL });
  const confirmed = run(alone, [...NODE_TEST, "fail.test.mjs"]);
  assert.equal(confirmed.status, 1);
  assert.deepEqual(annotations(confirmed), [TWICE + "fail.test.mjs › always fails"]);
  assert.equal(summary(alone).verdict, "confirmed");
});

test("two files that interfere: the victim passes alone, and the step still fails", (t) => {
  // One file holds a resource (a lock file here; a port in real suites) while the other
  // needs it free. Run again alone, the victim passes: that is no evidence of a flaky test,
  // and without this script the command exits 1 every time.
  const dir = toys(t, {
    "a-lock.test.mjs":
      HEAD +
      'const lock = process.env.TOY_DIR + "/lock";\nfs.writeFileSync(lock, "held");\n' +
      'test("holds the lock", async () => {\n' +
      "  await new Promise((resolve) => setTimeout(resolve, 2500));\n  fs.rmSync(lock);\n});\n",
    "b-victim.test.mjs":
      HEAD +
      'test("needs the lock free", async () => {\n' +
      "  for (let i = 0; i < 15; i++) {\n" +
      '    assert.ok(!fs.existsSync(process.env.TOY_DIR + "/lock"), "the lock is held");\n' +
      "    await new Promise((resolve) => setTimeout(resolve, 100));\n  }\n});\n",
  });
  const direct = spawnSync(
    "node",
    [...NODE_TEST.slice(1), "a-lock.test.mjs", "b-victim.test.mjs"],
    {
      cwd: dir,
      env: environment(dir, false),
      encoding: "utf8",
      timeout: 120_000,
    }
  );
  assert.equal(direct.status, 1, direct.stdout + direct.stderr);
  const result = run(dir, [...NODE_TEST, "a-lock.test.mjs", "b-victim.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.deepEqual(annotations(result), [
    PASSED + "b-victim.test.mjs › needs the lock free" + STILL_FAILS,
  ]);
  // direct run + first run + second run of the victim; the lock holder is not run again.
  assert.deepEqual([loads(dir, "a-lock.test.mjs"), loads(dir, "b-victim.test.mjs")], [2, 3]);
  assert.equal(summary(dir).verdict, "passedOnRetry");
});

test("a file that failed outside its tests is not run again", (t) => {
  const dir = toys(t, {
    "a.test.mjs": PASS,
    "crash.test.mjs": 'throw new Error("boom");\n',
    "exits.test.mjs": HEAD + 'test("fine", () => {});\nprocess.exit(7);\n',
  });
  const result = run(dir, [...NODE_TEST, "a.test.mjs", "crash.test.mjs", "exits.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.deepEqual([loads(dir, "crash.test.mjs"), loads(dir, "exits.test.mjs")], [1, 1]);
  assert.deepEqual(annotations(result), [
    SKIPPED +
      "a test file failed outside its tests (crash.test.mjs, exits.test.mjs): a load error, " +
      "process.exit() or an exception outside a test cannot be confirmed test by test",
  ]);
  assert.deepEqual([summary(dir).verdict, summary(dir).retried], ["skipped", false]);
});

test("a root-level hook that fails is named as the probable cause of the count mismatch", (t) => {
  const dir = toys(t, {
    "hook.test.mjs":
      'import test, { after } from "node:test";\n' +
      'after(() => { throw new Error("root after"); });\ntest("fine", () => {});\n',
  });
  const result = run(dir, [...NODE_TEST, "hook.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.equal(loads(dir, "hook.test.mjs"), 1);
  assert.deepEqual(annotations(result), [
    SKIPPED +
      "the test runner counted 1 failed tests and reported 0; probable cause: a root-level " +
      "before() or after() hook failed in hook.test.mjs, which the runner counts as a failed " +
      "test without reporting one",
  ]);
});

test("a failed test the second run does not register settles nothing", (t) => {
  // The first run consumes the data the test is generated from. On the second run the
  // file registers only its other test, which passes.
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
  assert.deepEqual(
    [report.verdict, report.passedOnRetry, report.failedTwice],
    ["inconclusive", [], []]
  );
  assert.deepEqual(names(report.unproven), ["generated.test.mjs › generated from the data"]);
});

test("a file that fails to load on the second run confirms nothing about the first failure", (t) => {
  const dir = toys(t, {
    "breaks.test.mjs":
      HEAD +
      SEEN +
      'if (seen) throw new Error("cannot load the second time");\n' +
      'test("fails the first time", () => assert.fail("first"));\n',
  });
  const result = run(dir, [...NODE_TEST, "breaks.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.deepEqual(annotations(result), [
    RETRY_ONLY + "breaks.test.mjs › (test file failed)",
    INCONCLUSIVE +
      "the second run has no passing result for breaks.test.mjs › fails the first time",
  ]);
  const report = summary(dir);
  assert.deepEqual(
    [report.verdict, report.passedOnRetry, report.failedTwice],
    ["inconclusive", [], []]
  );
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
  assert.deepEqual([summary(dir).retried, summary(dir).verdict], [false, "skipped"]);
});

test("a failing todo test neither fails the run nor counts as a failure", (t) => {
  const TODO = 'test("not done yet", { todo: true }, () => assert.fail("todo"));\n';
  const todoOnly = toys(t, { "todo.test.mjs": HEAD + TODO + 'test("fine", () => {});\n' });
  const green = run(todoOnly, [...NODE_TEST, "todo.test.mjs"]);
  assert.equal(green.status, 0, green.stdout + green.stderr);
  assert.deepEqual([loads(todoOnly, "todo.test.mjs"), annotations(green)], [1, []]);

  const dir = toys(t, { "flaky.test.mjs": FLAKY_ONCE + TODO, "fail.test.mjs": FAIL + TODO });
  const result = run(dir, [...NODE_TEST, "flaky.test.mjs", "fail.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.deepEqual(annotations(result), [
    TWICE + "fail.test.mjs › always fails",
    PASSED + "flaky.test.mjs" + FLAKY_NAME + STILL_FAILS,
  ]);
  assert.deepEqual(summary(dir).unproven, []);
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
  const over = Object.fromEntries(
    Array.from({ length: MAX_FAILED_FILES + 1 }, (_, i) => ["fail-" + i + ".test.mjs", FAIL])
  );
  const dir = toys(t, over);
  const result = run(dir, [...NODE_TEST, ...Object.keys(over)]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stdout, /\[test-retry\] not retrying: 11 test files failed \(limit 10\)/);
  assert.deepEqual(annotations(result), [SKIPPED + "11 test files failed (limit 10)"]);
  for (const name of Object.keys(over)) assert.equal(loads(dir, name), 1, name);
  assert.deepEqual([summary(dir).retried, summary(dir).failedFiles.length], [false, 11]);

  // Exactly the limit is still retried.
  const at = Object.fromEntries(
    Array.from({ length: MAX_FAILED_FILES }, (_, i) => ["flaky-" + i + ".test.mjs", FLAKY_ONCE])
  );
  const limit = toys(t, at);
  assert.equal(run(limit, [...NODE_TEST, ...Object.keys(at)]).status, 1);
  for (const name of Object.keys(at)) assert.equal(loads(limit, name), 2, name);
  assert.equal(summary(limit).verdict, "passedOnRetry");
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
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.ok(elapsed < 60_000, "took " + elapsed + " ms");
  assert.deepEqual(annotations(result), [
    INCONCLUSIVE + "the second run did not finish in 3 s and was stopped",
  ]);
  const report = summary(dir);
  assert.deepEqual(
    [report.verdict, report.exitCode, report.passedOnRetry, report.failedTwice],
    ["inconclusive", 1, [], []]
  );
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

const HAS_PROC = process.platform === "linux" && existsSync("/proc/self/task");
const FAKE_RUNNER = `
  import { spawn } from "node:child_process";
  const child = spawn(process.execPath, [process.argv[2]], {
    env: { ...process.env, NODE_TEST_CONTEXT: "child-v8" },
    stdio: "inherit",
  });
  // Let a broken watchdog fail the test without leaving a test process behind.
  const cleanup = setTimeout(() => child.kill("SIGTERM"), Number(process.argv[3]));
  child.once("exit", (code, signal) => {
    clearTimeout(cleanup);
    if (code === 0) return;
    console.log(JSON.stringify({ runner: process.pid, child: child.pid, code, signal }));
    process.exitCode = 1;
  });`;

test(
  "the silence watchdog kills the stuck test file and leaves its runner and wrapper alive",
  { skip: !HAS_PROC, timeout: 20_000 },
  (t) => {
    const dir = toys(t, {
      "stuck file.test.mjs": "setInterval(() => {}, 1000);",
      "runner.mjs": FAKE_RUNNER,
    });
    const started = performance.now();
    const result = run(
      dir,
      [
        "node",
        join(ROOT, "scripts/dev/with-env.mjs"),
        "node",
        "runner.mjs",
        "stuck file.test.mjs",
        "12000",
      ],
      { retry: false, env: { OMNI_TEST_SILENCE_LIMIT_SECONDS: "2" }, timeout: 18_000 }
    );
    const elapsed = performance.now() - started;
    assert.equal(result.status, 1, result.stdout + result.stderr);
    const { runner, child, code, signal } = JSON.parse(result.stdout.trimEnd().split("\n").at(-1));
    assert.deepEqual({ code, signal }, { code: null, signal: "SIGKILL" });
    assert.ok(elapsed < 10_000, `took ${elapsed} ms`);
    assert.deepEqual(annotations(result), ["::error title=Test file stuck::stuck file.test.mjs"]);
    assert.match(result.stderr, /\[test-retry\].*process tree/);
    assert.match(result.stderr, /pid=\d+ ppid=\d+ state=\w age=[\d.]+s cmdline=.*with-env\.mjs/);
    assert.match(
      result.stderr,
      new RegExp(`pid=${runner} ppid=\\d+ state=\\w age=[\\d.]+s cmdline=.*runner\\.mjs`)
    );
    assert.match(
      result.stderr,
      new RegExp(
        `pid=${child} ppid=${runner} state=\\w age=[\\d.]+s cmdline=.*stuck file\\.test\\.mjs`
      )
    );
    for (const section of ["status", "wchan", "stack"]) {
      assert.match(result.stderr, new RegExp(`\\[test-retry\\] /proc/${child}/${section}:\\n.+`));
    }
    assert.match(result.stderr, /\n(?:Name:\s+node|unreadable: [A-Z]+)\n/);
    assert.match(
      result.stderr,
      new RegExp(`\\[test-retry\\] thread tid=${child} comm="[^"\\n]+" wchan=\\S+\\n`)
    );
  }
);

test("procEvidence names every thread and its wait, and a zombie by its stat line", async (t) => {
  const { procEvidence } = await helpers();
  const root = mkdtempSync(join(tmpdir(), "proc-evidence-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const put = (path, text) => {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
  };
  put("16008/task/16008/comm", "MainThread\n");
  put("16008/task/16008/wchan", "futex_do_wait");
  put("16008/task/16010/comm", "node (hooks)\n");
  put("16008/task/16010/wchan", "0");
  put("16008/task/9/comm", "V8Worker\n");
  put("16017/stat", "16017 (esbuild) Z 16008 16008 2445 0 -1 4194308\n");

  assert.deepEqual(procEvidence(16008, { root }), [
    'thread tid=9 comm="V8Worker" wchan=unreadable: ENOENT',
    'thread tid=16008 comm="MainThread" wchan="futex_do_wait"',
    'thread tid=16010 comm="node (hooks)" wchan="0"',
  ]);
  assert.deepEqual(procEvidence(16017, { zombie: true, root }), [
    `${root}/16017/stat: "16017 (esbuild) Z 16008 16008 2445 0 -1 4194308"`,
  ]);
  assert.deepEqual(procEvidence(404, { root }), [`${root}/404/task: unreadable: ENOENT`]);
  assert.deepEqual(procEvidence(404, { zombie: true, root }), [
    `${root}/404/stat: unreadable: ENOENT`,
  ]);
});

test(
  "the default silence limit allows 60 quiet seconds and forwards every byte",
  { timeout: 100_000 },
  (t) => {
    const dir = toys(t, {
      "slow.test.mjs": `
      setTimeout(() => {
        process.stdout.write(Buffer.from([0x00, 0xe2]));
        process.stdout.write(Buffer.from([0x82, 0xac, 0xff]));
        process.stderr.write(Buffer.from([0x00, 0xff, 0x0a]));
      }, 60_000);`,
      "runner.mjs": FAKE_RUNNER,
    });
    const started = performance.now();
    const result = run(dir, ["node", "runner.mjs", "slow.test.mjs", "85000"], {
      retry: false,
      encoding: "buffer",
      timeout: 95_000,
    });
    assert.equal(result.status, 0, result.stdout.toString() + result.stderr.toString());
    assert.equal(result.signal, null);
    assert.ok(performance.now() - started >= 60_000);
    assert.deepEqual(result.stdout, Buffer.from([0x00, 0xe2, 0x82, 0xac, 0xff]));
    assert.deepEqual(result.stderr, Buffer.from([0x00, 0xff, 0x0a]));
  }
);

test("a silent command with no test-file children is never killed", { timeout: 30_000 }, (t) => {
  const dir = toys(t, {
    "runner.mjs":
      'setTimeout(() => { console.log("runner finished"); process.exitCode = 27; }, 2500);',
  });
  const result = run(dir, ["node", "runner.mjs"], {
    retry: false,
    env: { OMNI_TEST_SILENCE_LIMIT_SECONDS: "1", NODE_TEST_CONTEXT: "child-v8" },
    timeout: 25_000,
  });
  assert.equal(result.status, 27, result.stderr);
  assert.equal(result.signal, null);
  assert.equal(result.stdout, "runner finished\n");
  assert.match(
    result.stderr,
    HAS_PROC ? /\[test-retry\] no stuck test file found/ : /\[test-retry\].*\/proc is unavailable/
  );
  assert.doesNotMatch(result.stderr, /sent SIGKILL/);
});

test(
  "a grandchild that keeps the output open cannot hold the script after the command exits",
  { timeout: 60_000 },
  (t) => {
    const dir = toys(t, {
      "runner.mjs": `
      import { spawn } from "node:child_process";
      const keeper = spawn(process.execPath, ["-e", "setTimeout(() => {}, 40_000)"], {
        detached: true,
        stdio: "inherit",
      });
      keeper.unref();
      console.log(JSON.stringify({ keeper: keeper.pid }));`,
    });
    const started = performance.now();
    const result = run(dir, ["node", "runner.mjs"], { retry: false, timeout: 55_000 });
    const elapsed = performance.now() - started;
    const { keeper } = JSON.parse(result.stdout.trim().split("\n")[0]);
    t.after(() => {
      try {
        process.kill(keeper, "SIGKILL");
      } catch {
        // Gone already.
      }
    });
    assert.equal(result.status, 0, result.stderr);
    assert.ok(elapsed < 30_000, `took ${elapsed} ms`);
    assert.match(result.stderr, /\[test-retry\] stdout or stderr still open/);
  }
);

test("the silence limit is 600 s by default and rejects values outside the timer range", async (t) => {
  const { silenceLimitSeconds } = await helpers();
  const env = (value) => ({ OMNI_TEST_SILENCE_LIMIT_SECONDS: value });
  assert.equal(silenceLimitSeconds({}), 600);
  assert.equal(silenceLimitSeconds(env("")), 600);
  for (const value of ["1", "2", "600", "2147483"]) {
    assert.equal(silenceLimitSeconds(env(value)), Number(value));
  }
  const error = /OMNI_TEST_SILENCE_LIMIT_SECONDS must be a whole number of seconds/;
  for (const value of ["0", "-1", "1.5", "no", " 2", "1e2", "2147484", "999999999999999999999"]) {
    assert.throws(() => silenceLimitSeconds(env(value)), error, value);
  }
  const dir = toys(t, { "runner.mjs": 'console.log("unexpected run");' });
  const result = run(dir, ["node", "runner.mjs"], { retry: false, env: env("0") });
  assert.equal(result.status, 2);
  assert.equal(result.stdout, "");
  assert.match(result.stderr, error);
});

test("the retry budget is 180 s by default and a whole number from 1 to 900", async (t) => {
  const { retryBudgetSeconds } = await helpers();
  assert.equal(retryBudgetSeconds({}), 180);
  assert.equal(retryBudgetSeconds({ OMNI_TEST_RETRY_BUDGET_SECONDS: "" }), 180);
  assert.equal(retryBudgetSeconds({ OMNI_TEST_RETRY_BUDGET_SECONDS: "1" }), 1);
  assert.equal(retryBudgetSeconds({ OMNI_TEST_RETRY_BUDGET_SECONDS: "900" }), 900);
  // A huge value overflows the timer and would stop the second run at once.
  for (const value of ["0", "901", "-5", "abc", "1e400", "12.5", "99999999999", " 30"]) {
    assert.throws(
      () => retryBudgetSeconds({ OMNI_TEST_RETRY_BUDGET_SECONDS: value }),
      /OMNI_TEST_RETRY_BUDGET_SECONDS must be a whole number of seconds from 1 to 900/,
      value
    );
  }
  // A usage error, before any test runs. With the retry off the variable is not read.
  const dir = toys(t, { "a.test.mjs": PASS });
  const env = { OMNI_TEST_RETRY_BUDGET_SECONDS: "99999999999" };
  const refused = run(dir, [...NODE_TEST, "a.test.mjs"], { env });
  assert.equal(refused.status, 2);
  assert.match(refused.stderr, /OMNI_TEST_RETRY_BUDGET_SECONDS must be a whole number/);
  assert.equal(loads(dir, "a.test.mjs"), 0);
  assert.equal(run(dir, [...NODE_TEST, "a.test.mjs"], { env, retry: false }).status, 0);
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
  const wrapped = run(dir, ["node", ...args], { retry: false });
  assert.deepEqual(
    ["a", "flaky", "fail"].map((name) => loads(dir, name + ".test.mjs")),
    [1, 1, 1]
  );
  rmSync(join(dir, "flaky.test.mjs.ran"));
  const direct = spawnSync("node", args, {
    cwd: dir,
    env: environment(dir, false),
    encoding: "utf8",
    timeout: 120_000,
  });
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

test("a command the script cannot run again runs once, and a failure says why", (t) => {
  const dir = toys(t, { "flaky.test.mjs": FLAKY_ONCE });
  assert.equal(run(dir, ["node", "-e", "process.exit(27)"]).status, 27);
  // A value passed as a separate argument could swallow a file name on the second run.
  const result = run(dir, ["node", "--test", "--test-concurrency", "2", "flaky.test.mjs"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.equal(loads(dir, "flaky.test.mjs"), 1);
  assert.deepEqual(annotations(result), [
    SKIPPED + "the command is not a node --test command this script can run again",
  ]);

  // With coverage on, exit code 1 can come from a threshold and not from a test.
  const covered = toys(t, { "flaky.test.mjs": FLAKY_ONCE });
  const coverage = run(covered, [
    "node",
    "--test",
    "--experimental-test-coverage",
    "--test-coverage-lines=1",
    "flaky.test.mjs",
  ]);
  assert.equal(coverage.status, 1, coverage.stdout + coverage.stderr);
  assert.equal(loads(covered, "flaky.test.mjs"), 1);
  assert.deepEqual(annotations(coverage), [
    SKIPPED +
      "the command measures coverage (--experimental-test-coverage): its exit code may not " +
      "come from a failed test",
  ]);
});

test("a chain of invocations stops at the first failed one: one retry per step at most", (t) => {
  const files = {
    "one-a.test.mjs": PASS,
    "one-b.test.mjs": FLAKY_ONCE,
    "two-a.test.mjs": PASS,
    "two-b.test.mjs": FAIL,
    "three-a.test.mjs": PASS,
  };
  // Shard 2/2 of [x-a, x-b] is x-b. A second run that kept --test-shard over the failed
  // file alone would select nothing.
  const invoke = (prefix, shard) =>
    [process.execPath, SCRIPT, ...NODE_TEST.slice(0, 5), "--test-shard=" + shard]
      .map((part) => JSON.stringify(part))
      .join(" ") +
    " " +
    prefix +
    "-*.test.mjs";
  const chain = (dir, order) =>
    spawnSync("sh", ["-c", order.map((prefix) => invoke(prefix, "$TEST_SHARD")).join(" && ")], {
      cwd: dir,
      env: environment(dir, true, { TEST_SHARD: "2/2" }),
      encoding: "utf8",
      timeout: 120_000,
    });
  const count = (dir) =>
    ["one-a", "one-b", "two-a", "two-b", "three-a"].map((name) => loads(dir, name + ".test.mjs"));

  // The first invocation fails, is run again, and still exits 1: the others never start.
  const first = toys(t, files);
  const stopped = chain(first, ["one", "two", "three"]);
  assert.equal(stopped.status, 1, stopped.stdout + stopped.stderr);
  assert.deepEqual(annotations(stopped), [PASSED + "one-b.test.mjs" + FLAKY_NAME + STILL_FAILS]);
  assert.deepEqual(count(first), [0, 2, 0, 0, 0]);

  // A green invocation lets the next one run, and that one gets the retry.
  const second = toys(t, files);
  const later = chain(second, ["three", "two", "one"]);
  assert.equal(later.status, 1, later.stdout + later.stderr);
  assert.deepEqual(annotations(later), [TWICE + "two-b.test.mjs › always fails"]);
  // three-a is in shard 1/2, so the first invocation runs nothing and exits 0.
  assert.deepEqual(count(second), [0, 0, 0, 2, 0]);
});

test("whatever the second run does, the exit code is the first run's", async (t) => {
  // One file whose behaviour on its first and on its second process is given by the
  // environment. The same command, run without the script on a fresh copy, gives the exit
  // code the script must return.
  const SCRIPTED =
    'import test, { after } from "node:test";\nimport assert from "node:assert";\nimport fs from "node:fs";\n' +
    SEEN +
    "const mode = seen ? process.env.TOY_SECOND : process.env.TOY_FIRST;\n" +
    'if (mode === "crash") throw new Error("cannot load");\n' +
    'if (mode === "hook") after(() => { throw new Error("root hook"); });\n' +
    'if (mode !== "vanish") test("the test", async () => {\n' +
    '  if (mode === "fail") assert.fail("fails");\n' +
    '  if (mode === "hang") await new Promise((resolve) => setTimeout(resolve, 120_000));\n});\n' +
    'if (mode === "other") test("another test", () => assert.fail("fails"));\n' +
    'if (mode === "todo") test("not done", { todo: true }, () => assert.fail("todo"));\n';
  const combinations = [
    ["fail", "pass"],
    ["fail", "fail"],
    ["fail", "crash"],
    ["fail", "vanish"],
    ["fail", "other"],
    ["fail", "hang"],
    ["fail", "todo"],
    ["other", "pass"],
    ["crash", "pass"],
    ["hook", "pass"],
    ["todo", "fail"],
    ["pass", "fail"],
  ];
  const exitCode = (command, args, dir, first, second, retry) =>
    new Promise((resolve) => {
      const env = environment(dir, retry, {
        TOY_FIRST: first,
        TOY_SECOND: second,
        OMNI_TEST_RETRY_BUDGET_SECONDS: "3",
      });
      const child = spawn(command, args, { cwd: dir, env, stdio: "ignore" });
      child.once("exit", (code, signal) => resolve(code ?? signal));
    });
  const check = async ([first, second]) => {
    const args = [...NODE_TEST.slice(1), "scripted.test.mjs"];
    const plain = toys(t, { "scripted.test.mjs": SCRIPTED });
    const retried = toys(t, { "scripted.test.mjs": SCRIPTED });
    const [expected, actual] = await Promise.all([
      exitCode("node", args, plain, first, second, false),
      exitCode(process.execPath, [SCRIPT, "node", ...args], retried, first, second, true),
    ]);
    return { first, second, expected, actual };
  };
  const results = [];
  for (let i = 0; i < combinations.length; i += 4) {
    results.push(...(await Promise.all(combinations.slice(i, i + 4).map(check))));
  }
  for (const { first, second, expected, actual } of results) {
    assert.equal(actual, expected, first + " then " + second);
  }
  // The table is not vacuous: it has green and red first runs.
  assert.deepEqual(
    results.map(({ expected }) => expected),
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0]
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
    ["node", "--test", "--experimental-test-coverage", "a.test.mjs"],
    ["node", "--experimental-test-coverage", "--test", "a.test.mjs"],
    ["node", "--test", "--test-coverage-lines=90", "a.test.mjs"],
    ["node", "--test-coverage-exclude=x", "--test", "a.test.mjs"],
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

  // The runner died before its summary: its report is not the whole run.
  assert.match(reason(read(fail("a.test.mjs", "t"))), /ended before its summary/);
  // A half-written last line is the same case.
  assert.equal(read(fail("a.test.mjs", "t") + '{"event":"summ').complete, false);

  // An abort (134), a signal (143) or any other code is not "some tests failed".
  for (const exitCode of [134, 143, 2]) {
    const crashed = read(red(fail("a.test.mjs", "t")), exitCode);
    assert.match(reason(crashed), new RegExp("exited " + exitCode));
  }

  // The runner counted a failed test that no event names.
  assert.equal(
    reason(read(red(fail("a.test.mjs", "t"), 2))),
    "the test runner counted 2 failed tests and reported 1"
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
});

test("compareRuns labels a test only on what the two runs show for that test", async () => {
  const { compareRuns, readAttempt } = await helpers();
  const read = (text) => readAttempt(text, CWD);
  const first = read(red(fail("a.test.mjs", "t1") + fail("b.test.mjs", "t2")));
  const compare = (second) => compareRuns(first, read(second));

  const passed = compare(green(pass("a.test.mjs", "t1") + pass("b.test.mjs", "t2")));
  assert.equal(passed.verdict, "passedOnRetry");
  assert.equal(passed.inconclusive, undefined);
  assert.deepEqual(names(passed.passedOnRetry), ["a.test.mjs › t1", "b.test.mjs › t2"]);

  const both = compare(red(fail("a.test.mjs", "t1") + fail("b.test.mjs", "t2")));
  assert.equal(both.verdict, "confirmed");
  assert.deepEqual(names(both.failedTwice), ["a.test.mjs › t1", "b.test.mjs › t2"]);
  assert.deepEqual([both.passedOnRetry, both.unproven, both.inconclusive], [[], [], undefined]);

  const one = compare(red(pass("b.test.mjs", "t2") + fail("a.test.mjs", "t1")));
  assert.equal(one.verdict, "mixed");
  assert.deepEqual(names(one.failedTwice), ["a.test.mjs › t1"]);
  assert.deepEqual(names(one.passedOnRetry), ["b.test.mjs › t2"]);

  // "Failed twice" needs the same test failing again: same file, name, line and column.
  for (const other of [
    fail("a.test.mjs", "another"),
    fail("a.test.mjs", "t1", { line: 9 }),
    fail("a.test.mjs", "t1", { column: 7 }),
    fail("c.test.mjs", "t1"),
  ]) {
    const moved = compare(red(pass("b.test.mjs", "t2") + other));
    assert.deepEqual(moved.failedTwice, [], other);
    assert.equal(moved.verdict, "inconclusive", other);
    assert.equal(moved.failedOnRetryOnly.length, 1, other);
    assert.deepEqual(names(moved.unproven), ["a.test.mjs › t1"], other);
  }
  // ... and a second run that reached its summary.
  const cut = compare(fail("a.test.mjs", "t1") + fail("b.test.mjs", "t2"));
  assert.equal(cut.verdict, "inconclusive");
  assert.match(cut.inconclusive, /ended before its summary/);
  assert.deepEqual([cut.failedTwice, cut.passedOnRetry], [[], []]);

  const unproven = (second) => {
    const result = compare(green(second));
    assert.equal(result.verdict, "inconclusive", second);
    assert.match(result.inconclusive, /no passing result for b\.test\.mjs › t2/, second);
    assert.ok(!names(result.passedOnRetry).includes("b.test.mjs › t2"), second);
    return result;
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
  assert.equal(
    compareRuns(loop, read(green(pass("a.test.mjs", "t").repeat(2)))).verdict,
    "inconclusive"
  );
  assert.equal(
    compareRuns(loop, read(green(pass("a.test.mjs", "t").repeat(3)))).verdict,
    "passedOnRetry"
  );

  // A parent that failed because of its subtest is not listed, but it has to pass too.
  const nested = read(
    red(
      fail("a.test.mjs", "child") +
        fail("a.test.mjs", "parent", { line: 1, failureType: "subtestsFailed" }) +
        fail("a.test.mjs", "sibling", { line: 5, failureType: "cancelledByParent" })
    )
  );
  assert.deepEqual(names(nested.failures), ["a.test.mjs › child"]);
  assert.equal(
    compareRuns(nested, read(green(pass("a.test.mjs", "child")))).verdict,
    "inconclusive"
  );
  const whole =
    pass("a.test.mjs", "child") +
    pass("a.test.mjs", "parent", { line: 1 }) +
    pass("a.test.mjs", "sibling", { line: 5 });
  assert.equal(compareRuns(nested, read(green(whole))).verdict, "passedOnRetry");

  // A file that ran no test passes as a file, which vouches for no test.
  const fileResult = {
    file: "/work/b.test.mjs",
    name: "b.test.mjs",
    line: 1,
    column: 1,
    type: "test",
  };
  unproven(pass("a.test.mjs", "t1") + line({ event: "pass", ...fileResult }));

  // A failing todo test on the second run is not a failure.
  const withTodo =
    pass("a.test.mjs", "t1") +
    pass("b.test.mjs", "t2") +
    fail("a.test.mjs", "later", { todo: true });
  assert.equal(compare(green(withTodo)).verdict, "passedOnRetry");
});

test("annotation text cannot break out of its workflow command", async () => {
  const { annotation } = await helpers();
  assert.equal(
    annotation("error", "Test failed twice", "a.test.mjs › 50% of\r\nlines"),
    "::error title=Test failed twice::a.test.mjs › 50%25 of%0D%0Alines"
  );
});

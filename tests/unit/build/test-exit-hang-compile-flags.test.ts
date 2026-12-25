// Workaround for nodejs/node#64274, which left release/v3.8.57 red (#24102).
//
// `--test-force-exit` ends each file process with process.exit(). On Node 24 that call waits
// for V8's background compile tasks, and such a task can itself be waiting for a garbage
// collection on the main thread. The file then hangs after its last test passed, until the
// runner kills it 10 minutes later. Without background compilation there is nothing to wait for.
//
// NODE_OPTIONS refuses both options, and v8.setFlagsFromString() leaves Maglev in the
// background, so they have to be on the command line.
//
// Only the unit tests get them: no integration run was seen hanging, and the options make a
// run slower.
//
// Remove both options and this file once the Node 24 that CI pins (CI_V8_NODE_VERSION in
// ci.yml) carries nodejs/node#66171.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { parseNodeTestCommand } from "../../../scripts/quality/run-doc-pinned-tests.mjs";

const REPO_ROOT = fileURLToPath(new URL("../../..", import.meta.url));
const FLAGS = ["--no-concurrent-sparkplug", "--no-concurrent-recompilation"];

test("every unit command of CI turns background compilation off", () => {
  const { scripts } = JSON.parse(readFileSync(`${REPO_ROOT}/package.json`, "utf8")) as {
    scripts: Record<string, string>;
  };
  for (const command of scripts["test:unit:ci:shard"].split(" && ")) {
    const { args } = parseNodeTestCommand(command);
    const nodeOptions = args.slice(0, args.indexOf("--test"));
    for (const flag of FLAGS) assert.ok(nodeOptions.includes(flag), `${flag}: ${command}`);
  }
});

test("Node accepts the options and passes them on to each test file process", () => {
  const env: NodeJS.ProcessEnv = { ...process.env };
  // A nested test runner must get its own context instead of inheriting this child's.
  delete env.NODE_TEST_CONTEXT;
  const fixture = "tests/fixtures/test-force-exit/compile-flags.fixture.mjs";
  const result = spawnSync(process.execPath, [...FLAGS, "--test", "--test-force-exit", fixture], {
    cwd: REPO_ROOT,
    env,
    encoding: "utf8",
    timeout: 60_000,
  });
  assert.equal(result.status, 0, result.stdout + result.stderr);
});

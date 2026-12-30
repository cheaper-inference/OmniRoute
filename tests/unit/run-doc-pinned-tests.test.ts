/**
 * Doc-pinned test runner (ci.yml job `test-doc-pinned`): the selected tests run with the
 * command of the suite that collects them in the omni-queue batch, read from package.json and
 * the Vitest configs so the two cannot drift apart.
 */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { after } from "node:test";

import {
  globToRegExp,
  parseNodeTestCommand,
  planDocPinnedRuns,
  vitestIncludes,
} from "../../scripts/quality/run-doc-pinned-tests.mjs";

const REPO_ROOT = path.resolve(import.meta.dirname, "../..");
const SCRIPT = path.join(REPO_ROOT, "scripts/quality/run-doc-pinned-tests.mjs");
const { scripts } = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "package.json"), "utf8"));
const readConfig = (file: string) => fs.readFileSync(path.join(REPO_ROOT, file), "utf8");
const plan = (files: string[]) => planDocPinnedRuns({ files, scripts, readConfig });

const fixtureRoots: string[] = [];
after(() => {
  for (const root of fixtureRoots) fs.rmSync(root, { recursive: true, force: true });
});

const LOADERS = [
  "--import",
  "./open-sse/utils/setupPolyfill.ts",
  "--import",
  "./tests/_setup/isolateDataDir.ts",
];

test("the unit shard command is carried verbatim, minus the shard flag", () => {
  const [unit, dashboard, serial] = scripts["test:unit:ci:shard"]
    .split(" && ")
    .map(parseNodeTestCommand);
  assert.deepEqual(unit.env, { DISABLE_SQLITE_AUTO_BACKUP: "true" });
  assert.deepEqual(unit.args, [
    "--max-old-space-size=8192",
    "--import",
    "tsx/esm",
    ...LOADERS,
    // nodejs/node#64274: see tests/unit/build/test-exit-hang-compile-flags.test.ts.
    "--no-concurrent-sparkplug",
    "--no-concurrent-recompilation",
    "--test",
    "--test-force-exit",
    "--test-concurrency=4",
  ]);
  assert.equal(unit.globs[0], "tests/unit/*.test.ts");
  assert.equal(unit.globs.at(-1), "tests/unit/**/*.test.mjs");
  // tests/unit/dashboard/** runs under the CJS transform (#6787), the serial suite one at a time.
  assert.deepEqual(dashboard.args.slice(0, 3), ["--max-old-space-size=8192", "--import", "tsx"]);
  assert.deepEqual(dashboard.globs, ["tests/unit/dashboard/**/*.test.ts"]);
  assert.ok(serial.args.includes("--test-concurrency=1"));
  assert.deepEqual(serial.globs, ["tests/unit/serial/**/*.test.ts"]);
});

test("the integration command is carried verbatim, minus the shard flag", () => {
  const integration = parseNodeTestCommand(scripts["test:integration:ci"]);
  assert.deepEqual(integration.args, [
    "--import",
    "tsx/esm",
    ...LOADERS,
    "--test",
    "--test-force-exit",
    "--test-concurrency=1",
  ]);
  assert.deepEqual(integration.globs, [
    "tests/integration/*.test.ts",
    "tests/integration/codex-live-{agent,webrtc}-smoke.test.mjs",
    "tests/integration/combo-matrix/*.test.ts",
  ]);
});

test("a command the parser does not understand fails closed", () => {
  const prefix = "node scripts/dev/with-env.mjs A=b node";
  for (const command of [
    "vitest run",
    "node --test tests/unit/*.test.ts",
    `${prefix} --import tsx/esm tests/unit/*.test.ts`,
    `${prefix} --test`,
    `${prefix} --test src/*.test.ts`,
    `${prefix} --test --test-concurrency=$JOBS tests/unit/*.test.ts`,
    `${prefix} --test tests/unit/$NAME.test.ts`,
    `${prefix} --test tests/unit/*.test.ts; rm -rf x`,
  ]) {
    assert.throws(() => parseNodeTestCommand(command), /unsupported test command/, command);
  }
});

test("globs match like the runners expand them", () => {
  const top = globToRegExp("tests/unit/*.test.ts");
  assert.ok(top.test("tests/unit/a.test.ts"));
  assert.ok(!top.test("tests/unit/db/a.test.ts"));
  assert.ok(!top.test("tests/unit/a.test.tsx"));
  const braces = globToRegExp("tests/unit/{api,cli-helper}/**/*.test.ts");
  assert.ok(braces.test("tests/unit/api/a.test.ts"));
  assert.ok(braces.test("tests/unit/cli-helper/deep/er/a.test.ts"));
  assert.ok(!braces.test("tests/unit/apiary/a.test.ts"));
  assert.ok(!braces.test("tests/unit/merge-queue/a.test.ts"));
  const anyDepth = globToRegExp("tests/unit/**/*.test.mjs");
  assert.ok(anyDepth.test("tests/unit/a.test.mjs"));
  assert.ok(anyDepth.test("tests/unit/merge-queue/integration/a.test.mjs"));
  assert.ok(
    globToRegExp("src/app/(dashboard)/**/__tests__/**/*.test.tsx").test(
      "src/app/(dashboard)/dashboard/x/__tests__/a.test.tsx"
    )
  );
});

test("Vitest include patterns are read from the config", () => {
  assert.ok(
    vitestIncludes(readConfig("vitest.mcp.config.ts")).includes("tests/unit/api/**/*.spec.ts")
  );
  assert.ok(vitestIncludes(readConfig("vitest.config.ts")).includes("tests/unit/**/*.test.tsx"));
  assert.throws(() => vitestIncludes("export default {};"), /no include list/);
});

test("each selected test goes to the suite that collects it in the batch", () => {
  const { runs, unsupported } = plan([
    "tests/unit/routing-strategy-docs-sync-15159.test.ts",
    "tests/unit/merge-queue/runbook.test.mjs",
    "tests/unit/dashboard/page-shape.test.ts",
    "tests/unit/serial/slow.test.ts",
    "tests/integration/integration-wiring.test.ts",
    "tests/unit/ui/compression-guidance-7530.test.tsx",
    "tests/unit/api/keys.spec.ts",
    "tests/unit/autoCombo/scoring.test.ts",
    "tests/e2e/ecosystem.test.ts",
    "tests/unit/merge-queue/not-collected.test.ts",
  ]);
  const byFile = (file: string) => runs.filter((run) => run.files.includes(file));
  const only = (file: string) => {
    const hits = byFile(file);
    assert.equal(hits.length, 1, `${file}: ${hits.map((run) => run.label)}`);
    return hits[0];
  };
  const unit = only("tests/unit/routing-strategy-docs-sync-15159.test.ts");
  assert.equal(unit.suite, "unit");
  assert.ok(unit.command.join(" ").includes("--import tsx/esm "));
  assert.equal(only("tests/unit/merge-queue/runbook.test.mjs"), unit);
  const dashboard = only("tests/unit/dashboard/page-shape.test.ts");
  assert.equal(dashboard.suite, "unit");
  assert.ok(dashboard.command.join(" ").includes("--import tsx --import"));
  assert.ok(only("tests/unit/serial/slow.test.ts").command.includes("--test-concurrency=1"));
  const integration = only("tests/integration/integration-wiring.test.ts");
  assert.equal(integration.suite, "integration");
  assert.ok(integration.command.includes("--test-concurrency=1"));
  const ui = only("tests/unit/ui/compression-guidance-7530.test.tsx");
  assert.equal(ui.suite, "vitest");
  assert.deepEqual(ui.command.slice(1, 4), ["run", "--config", "vitest.config.ts"]);
  const mcp = only("tests/unit/api/keys.spec.ts");
  assert.deepEqual(mcp.command.slice(1, 4), ["run", "--config", "vitest.mcp.config.ts"]);
  assert.equal(only("tests/unit/autoCombo/scoring.test.ts"), mcp);
  // No ci.yml suite of this job collects them: reported, never run with a guessed command.
  assert.deepEqual(unsupported, [
    "tests/e2e/ecosystem.test.ts",
    "tests/unit/merge-queue/not-collected.test.ts",
  ]);
  for (const run of runs) {
    assert.deepEqual(run.command.slice(-run.files.length), run.files, "files close the command");
    assert.ok(!run.command.join(" ").includes("$"), run.label);
    assert.ok(!run.command.some((token) => token.startsWith("--test-shard")), run.label);
    assert.deepEqual(run.files, [...new Set(run.files)].sort());
  }
});

test("an empty selection plans nothing", () => {
  assert.deepEqual(plan([]), { runs: [], unsupported: [] });
  assert.deepEqual(plan(["", "  "]), { runs: [], unsupported: [] });
});

function fixture(tests: Record<string, string>) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "doc-pinned-run-"));
  fixtureRoots.push(root);
  const command = (glob: string) =>
    `node scripts/dev/with-env.mjs DOC_PINNED_FIXTURE=1 node --test --test-shard=$TEST_SHARD "${glob}"`;
  const files: Record<string, string> = {
    "package.json": JSON.stringify({
      scripts: {
        "test:unit:ci:shard": command("tests/unit/**/*.test.mjs"),
        "test:integration:ci": command("tests/integration/*.test.mjs"),
        "test:vitest": "vitest run --config vitest.mcp.config.ts",
        "test:vitest:ui": "vitest run --config vitest.config.ts",
      },
    }),
    "vitest.mcp.config.ts":
      'export default { test: { include: ["tests/unit/api/**/*.spec.ts"] } };',
    "vitest.config.ts": 'export default { test: { include: ["tests/unit/**/*.test.tsx"] } };',
    "selection.txt": `${Object.keys(tests).join("\n")}\n`,
    ...tests,
  };
  for (const [file, contents] of Object.entries(files)) {
    const absolute = path.join(root, file);
    fs.mkdirSync(path.dirname(absolute), { recursive: true });
    fs.writeFileSync(absolute, contents);
  }
  return root;
}

function cli(root: string, ...args: string[]) {
  // A nested `node --test` must not see this runner's child context.
  const { NODE_TEST_CONTEXT: _context, GITHUB_STEP_SUMMARY: _summary, ...env } = process.env;
  return spawnSync(process.execPath, [SCRIPT, ...args], { cwd: root, encoding: "utf8", env });
}

const PASSING =
  'import test from "node:test";\ntest("reads the fixture env", () => {\n' +
  '  if (process.env.DOC_PINNED_FIXTURE !== "1") throw new Error("env not applied");\n});\n';
const FAILING =
  'import test from "node:test";\ntest("pinned text", () => { throw new Error("gone"); });\n';

test("CLI: a green suite exits 0 and applies the command's environment", () => {
  const root = fixture({ "tests/unit/docs/reads-agents.test.mjs": PASSING });
  const run = cli(root, "selection.txt", "unit");
  assert.equal(run.status, 0, run.stdout + run.stderr);
  assert.match(run.stdout, /tests\/unit\/docs\/reads-agents\.test\.mjs/);
});

test("CLI: a failing test turns the run red and its file is named in the log", () => {
  const root = fixture({
    "tests/unit/docs/reads-agents.test.mjs": PASSING,
    "tests/unit/docs/pinned-line.test.mjs": FAILING,
    "tests/integration/wiring.test.mjs": PASSING,
  });
  const unit = cli(root, "selection.txt", "unit");
  assert.equal(unit.status, 1, unit.stdout + unit.stderr);
  assert.match(unit.stdout + unit.stderr, /tests\/unit\/docs\/pinned-line\.test\.mjs/);
  // The other suite is a separate step with its own environment.
  const integration = cli(root, "selection.txt", "integration");
  assert.equal(integration.status, 0, integration.stdout + integration.stderr);
  assert.doesNotMatch(integration.stdout, /pinned-line/);
});

test("CLI: plan lists every suite and the files no suite of this job runs, and runs nothing", () => {
  const root = fixture({
    "tests/unit/docs/pinned-line.test.mjs": FAILING,
    "tests/e2e/flow.spec.ts": "",
  });
  const run = cli(root, "selection.txt", "plan");
  assert.equal(run.status, 0, run.stdout + run.stderr);
  assert.match(run.stdout, /unit.*1 file/);
  assert.match(run.stdout, /tests\/e2e\/flow\.spec\.ts/);
});

// Real files, real package.json and Vitest configs; nothing is executed.
test("CLI: plan reads stdin and prints the Vitest command of real colocated tests", () => {
  const files = [
    "tests/unit/ui/compression-guidance-7530.test.tsx",
    "src/app/(dashboard)/dashboard/cache/__tests__/CachePage.test.tsx",
    "open-sse/mcp-server/__tests__/a2aLifecycle.test.ts",
    "@omniroute/opencode-plugin-v2/tests/api-package.test.ts",
  ];
  for (const file of files) assert.ok(fs.existsSync(path.join(REPO_ROOT, file)), file);
  const { NODE_TEST_CONTEXT: _context, GITHUB_STEP_SUMMARY: _summary, ...env } = process.env;
  const run = spawnSync(process.execPath, [SCRIPT, "-", "plan"], {
    cwd: REPO_ROOT,
    encoding: "utf8",
    env,
    input: `${files.join("\n")}\n`,
  });
  assert.equal(run.status, 0, run.stdout + run.stderr);
  const section = (label: string) => {
    const start = run.stdout.indexOf(`- vitest — \`${label}\``);
    assert.ok(start >= 0, `${label} is planned`);
    const next = run.stdout.indexOf("\n- ", start + 1);
    return run.stdout.slice(start, next < 0 ? undefined : next);
  };
  const ui = section("test:vitest:ui");
  assert.ok(
    ui.includes(
      "command: `node node_modules/vitest/vitest.mjs run --config vitest.config.ts <files>`"
    )
  );
  for (const file of files.slice(0, 3)) assert.ok(ui.includes(`\`${file}\``), file);
  const mcp = section("test:vitest");
  assert.ok(
    mcp.includes(
      "command: `node node_modules/vitest/vitest.mjs run --config vitest.mcp.config.ts <files>`"
    )
  );
  assert.ok(mcp.includes("open-sse/mcp-server/__tests__/a2aLifecycle.test.ts"));
  assert.ok(!mcp.includes("tests/unit/ui/compression-guidance-7530.test.tsx"));
  // Collected by no suite of this job: listed, never run.
  const rest = run.stdout.slice(run.stdout.indexOf("- not run here"));
  assert.ok(rest.includes("@omniroute/opencode-plugin-v2/tests/api-package.test.ts"));
  assert.doesNotMatch(run.stdout, /Test Files|RUN {2}v/, "plan must not start Vitest");
});

test("CLI: nothing selected for a suite is a green no-op; bad arguments fail closed", () => {
  const root = fixture({ "tests/unit/docs/reads-agents.test.mjs": PASSING });
  const idle = cli(root, "selection.txt", "integration");
  assert.equal(idle.status, 0, idle.stdout + idle.stderr);
  assert.match(idle.stdout, /nothing to run/);
  for (const args of [[], ["selection.txt"], ["selection.txt", "everything"], ["../x", "unit"]]) {
    assert.notEqual(cli(root, ...args).status, 0, JSON.stringify(args));
  }
});

test("the candidate retry wrapper in front of a unit command is transparent", () => {
  const inner =
    "node scripts/dev/with-env.mjs DISABLE_SQLITE_AUTO_BACKUP=true node --import tsx/esm " +
    '--test --test-shard=$TEST_SHARD "tests/unit/**/*.test.mjs"';
  const wrapped = parseNodeTestCommand("node scripts/ci/run-tests-with-retry.mjs " + inner);
  assert.deepEqual(wrapped, parseNodeTestCommand(inner));
  assert.throws(() => parseNodeTestCommand("node scripts/ci/run-tests-with-retry.mjs node -e 1"));
});

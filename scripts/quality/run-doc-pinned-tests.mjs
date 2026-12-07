#!/usr/bin/env node
/**
 * Doc-pinned test runner for ci.yml's `test-doc-pinned` job.
 *
 * Takes the selection of select-doc-pinned-tests.mjs and runs each test with the command of
 * the suite that collects it in the omni-queue batch: the three node:test commands of
 * `test:unit:ci:shard`, `test:integration:ci`, and the two Vitest configs. Commands and globs
 * are read from package.json and the Vitest configs at run time, so a flag or a directory added
 * there reaches this job without an edit here; a command this parser does not understand fails
 * the job instead of running the tests some other way.
 *
 * A selected file no suite collects (an e2e spec, a test in a directory outside every glob) is
 * listed by `plan` and never run with a guessed command.
 *
 * usage: node scripts/quality/run-doc-pinned-tests.mjs <selection.txt|-> <plan|unit|vitest|integration>
 *   -            read the selection from stdin
 *   plan         print what each suite would run, and with which command; run nothing
 *   unit …       run that suite's share of the selection (one ci.yml step per suite, because
 *                the integration suite needs its own DATA_DIR / INITIAL_PASSWORD)
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SUITES = ["unit", "vitest", "integration"];
const NODE_SUITES = [
  { suite: "unit", script: "test:unit:ci:shard" },
  { suite: "integration", script: "test:integration:ci" },
];
const VITEST_SCRIPTS = ["test:vitest", "test:vitest:ui"];
const VITEST_ENTRY = "node_modules/vitest/vitest.mjs";

const ENV_ASSIGNMENT_RE = /^([A-Za-z_][A-Za-z0-9_]*)=([\w.:/-]*)$/;
const NODE_FLAG_RE = /^--[a-z][a-z0-9-]*(=[\w.:/-]+)?$/;
const IMPORT_TARGET_RE = /^[\w.@/-]+$/;
const TEST_GLOB_RE = /^tests\/[\w.*{},()/-]+$/;
const VITEST_COMMAND_RE = /^vitest run --config ([\w.-]+)$/;

/** Code-unit order, the same under every locale: the order a bare `sort()` gives strings. */
function byCodeUnit(a, b) {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}

/**
 * Glob → anchored RegExp for the subset the test scripts use: `*`, `**`, `{a,b}`.
 * @param {string} glob
 */
export function globToRegExp(glob) {
  const literal = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let source = "";
  let index = 0;
  while (index < glob.length) {
    if (glob.startsWith("**/", index)) {
      source += "(?:[^/]+/)*";
      index += 3;
    } else if (glob.startsWith("**", index)) {
      source += ".*";
      index += 2;
    } else if (glob[index] === "*") {
      source += "[^/]*";
      index += 1;
    } else if (glob[index] === "{") {
      const end = glob.indexOf("}", index);
      if (end < 0) throw new Error(`unsupported glob: ${glob}`);
      source += `(?:${glob
        .slice(index + 1, end)
        .split(",")
        .map(literal)
        .join("|")})`;
      index = end + 1;
    } else {
      source += literal(glob[index]);
      index += 1;
    }
  }
  return new RegExp(`^${source}$`);
}

/**
 * One `node scripts/dev/with-env.mjs KEY=VALUE node <flags> <globs>` command of a test script.
 * The shard flag is dropped: the selection is the shard. A leading candidate retry wrapper
 * (`node scripts/ci/run-tests-with-retry.mjs`) runs that same command, so it is dropped too.
 * @param {string} command
 * @returns {{env: Record<string, string>, args: string[], globs: string[]}}
 */
export function parseNodeTestCommand(command) {
  const fail = () => {
    throw new Error(`unsupported test command: ${command}`);
  };
  const words = String(command)
    .trim()
    .split(/\s+/)
    .map((token) => token.replace(/^"(.*)"$/, "$1"));
  const wrapped = words[0] === "node" && words[1] === "scripts/ci/run-tests-with-retry.mjs";
  const tokens = wrapped ? words.slice(2) : words;
  if (tokens[0] !== "node" || tokens[1] !== "scripts/dev/with-env.mjs") fail();
  let index = 2;
  const env = {};
  for (; ENV_ASSIGNMENT_RE.test(tokens[index] ?? ""); index += 1) {
    const [, name, value] = ENV_ASSIGNMENT_RE.exec(tokens[index]);
    env[name] = value;
  }
  if (tokens[index] !== "node") fail();
  index += 1;
  const args = [];
  for (; index < tokens.length && tokens[index].startsWith("-"); index += 1) {
    const token = tokens[index];
    if (token === "--import") {
      index += 1;
      if (!IMPORT_TARGET_RE.test(tokens[index] ?? "")) fail();
      args.push(token, tokens[index]);
    } else if (token !== "--test-shard=$TEST_SHARD") {
      if (!NODE_FLAG_RE.test(token)) fail();
      args.push(token);
    }
  }
  const globs = tokens.slice(index);
  if (!args.includes("--test") || !globs.length || !globs.every((g) => TEST_GLOB_RE.test(g))) {
    fail();
  }
  return { env, args, globs };
}

/**
 * The `test.include` patterns of a Vitest config, read from its source.
 * @param {string} configText
 * @returns {string[]}
 */
export function vitestIncludes(configText) {
  const code = String(configText)
    .split("\n")
    .filter((line) => !line.trimStart().startsWith("//"))
    .join("\n");
  const open = /\binclude:\s{0,64}\[/.exec(code);
  const from = open ? open.index + open[0].length : -1;
  const to = open ? code.indexOf("]", from) : -1;
  const list = to < 0 ? "" : code.slice(from, to);
  const patterns = [...list.matchAll(/(["'])([^"'\n]+)\1/g)].map((hit) => hit[2]);
  if (!patterns.length) throw new Error("no include list in the Vitest config");
  return patterns;
}

function scriptOf(scripts, name) {
  const command = scripts?.[name];
  if (typeof command !== "string") throw new Error(`package.json has no script ${name}`);
  return command;
}

/**
 * @param {{files: string[], scripts: Record<string, string>, readConfig: (file: string) => string}} input
 *   files: the selection; scripts: package.json scripts; readConfig: reads a Vitest config.
 * @returns {{runs: {suite: string, label: string, env: Record<string, string>, command: string[],
 *   files: string[]}[], unsupported: string[]}} command is the argv after the Node binary.
 */
export function planDocPinnedRuns({ files, scripts, readConfig }) {
  const selected = [
    ...new Set(
      files.map((file) =>
        String(file ?? "")
          .trim()
          .replace(/\\/g, "/")
      )
    ),
  ]
    .filter(Boolean)
    .sort(byCodeUnit);
  if (!selected.length) return { runs: [], unsupported: [] };

  const runners = [];
  for (const { suite, script } of NODE_SUITES) {
    const commands = scriptOf(scripts, script).split(" && ");
    commands.forEach((command, index) => {
      const { env, args, globs } = parseNodeTestCommand(command);
      const label = commands.length > 1 ? `${script} (${index + 1}/${commands.length})` : script;
      runners.push({ suite, label, env, command: args, patterns: globs.map(globToRegExp) });
    });
  }
  for (const script of VITEST_SCRIPTS) {
    const config = VITEST_COMMAND_RE.exec(scriptOf(scripts, script))?.[1];
    if (!config) throw new Error(`unsupported test command: ${scripts[script]}`);
    runners.push({
      suite: "vitest",
      label: script,
      env: {},
      command: [VITEST_ENTRY, "run", "--config", config],
      patterns: vitestIncludes(readConfig(config)).map(globToRegExp),
    });
  }

  const unsupported = [];
  const shares = runners.map(() => []);
  for (const file of selected) {
    let collected = false;
    runners.forEach((runner, index) => {
      if (!runner.patterns.some((pattern) => pattern.test(file))) return;
      shares[index].push(file);
      collected = true;
    });
    if (!collected) unsupported.push(file);
  }
  const runs = runners.flatMap(({ suite, label, env, command }, index) =>
    shares[index].length
      ? [{ suite, label, env, command: [...command, ...shares[index]], files: shares[index] }]
      : []
  );
  return { runs, unsupported };
}

/** Reads a workspace file named on the command line; the path is confined to the workspace. */
function readWorkspaceFile(file) {
  const resolved = path.resolve(process.cwd(), file);
  const relative = path.relative(process.cwd(), resolved);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`path escapes the workspace: ${file}`);
  }
  return fs.readFileSync(resolved, "utf8");
}

function summarize(lines) {
  console.log(lines.join("\n"));
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${lines.join("\n")}\n`);
  }
}

function printPlan({ runs, unsupported }) {
  const lines = [];
  for (const run of runs) {
    const command = run.command.slice(0, run.command.length - run.files.length).join(" ");
    lines.push(`- ${run.suite} — \`${run.label}\`: ${run.files.length} file(s)`);
    lines.push(`  - command: \`node ${command} <files>\``);
    for (const file of run.files) lines.push(`  - \`${file}\``);
  }
  if (unsupported.length) {
    lines.push(
      `- not run here — no suite of this job collects them, they run in the batch only: ${unsupported.length} file(s)`
    );
    for (const file of unsupported) lines.push(`  - \`${file}\``);
  }
  summarize(lines.length ? lines : ["- nothing selected"]);
}

function runSuite(suite, runs) {
  if (!runs.length) {
    console.log(`[doc-pinned] ${suite}: nothing to run`);
    return 0;
  }
  const failed = [];
  for (const run of runs) {
    console.log(`[doc-pinned] ${run.label}: ${run.files.length} file(s)`);
    for (const file of run.files) console.log(`  ${file}`);
    const result = spawnSync(process.execPath, run.command, {
      stdio: "inherit",
      env: { ...process.env, ...run.env },
    });
    if (result.status !== 0) failed.push({ run, result });
  }
  for (const { run, result } of failed) {
    const how = result.error?.message ?? result.signal ?? `exit ${result.status}`;
    summarize([
      `- 🔴 ${suite} — \`${run.label}\` failed (${how}). A test that reads a changed document broke; the failing test is named in the log. Files of this run:`,
      ...run.files.map((file) => `  - \`${file}\``),
    ]);
  }
  if (!failed.length) summarize([`- 🟢 ${suite}: ${runs.length} run(s) passed`]);
  return failed.length ? 1 : 0;
}

function main() {
  const [listPath, mode] = process.argv.slice(2);
  if (!listPath || !["plan", ...SUITES].includes(mode)) {
    throw new Error(`usage: run-doc-pinned-tests.mjs <selection.txt|-> <plan|${SUITES.join("|")}>`);
  }
  const files = (listPath === "-" ? fs.readFileSync(0, "utf8") : readWorkspaceFile(listPath)).split(
    /\r?\n/
  );
  const { scripts } = JSON.parse(readWorkspaceFile("package.json"));
  const plan = planDocPinnedRuns({ files, scripts, readConfig: readWorkspaceFile });
  if (mode === "plan") {
    printPlan(plan);
    return 0;
  }
  return runSuite(
    mode,
    plan.runs.filter((run) => run.suite === mode)
  );
}

const isMain =
  process.argv[1] && path.resolve(fileURLToPath(import.meta.url)) === path.resolve(process.argv[1]);

if (isMain) {
  try {
    process.exitCode = main();
  } catch (error) {
    console.error(`[run-doc-pinned-tests] ${error.message}`);
    process.exitCode = 1;
  }
}

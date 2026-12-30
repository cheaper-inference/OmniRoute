import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire, syncBuiltinESMExports } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import readline from "node:readline";
import { Command } from "commander";

import {
  getCurrentVersion,
  registerUpdate,
  runUpdateCommand,
} from "../../bin/cli/commands/update.mjs";
import { resetForTests, setLocale } from "../../bin/cli/i18n.mjs";

const require = createRequire(import.meta.url);
const en = require("../../bin/cli/locales/en.json");
const es = require("../../bin/cli/locales/es.json");

/**
 * Runs `omniroute update` in `locale` with a stub `npm` that answers `latest` and installs
 * nothing. `answer` is typed at the confirmation; the backup goes to a temporary home.
 */
async function runUpdate(
  locale: string,
  latest: string,
  opts: Record<string, unknown>,
  answer = "",
  prepareHome: (home: string) => void = () => {}
) {
  const fakeBin = mkdtempSync(path.join(tmpdir(), "omniroute-cli-update-lang-"));
  const calls = path.join(fakeBin, "calls");
  writeFileSync(
    path.join(fakeBin, "npm"),
    `#!/bin/sh\necho "$*" >> "${calls}"\nif [ "$1" = "view" ]; then echo "${latest}"; fi\n`,
    { mode: 0o755 }
  );
  prepareHome(fakeBin);
  const { HOME, PATH } = process.env;
  const { log } = console;
  const { createInterface } = readline;
  const lines: string[] = [];
  let prompt = "";
  try {
    process.env.HOME = fakeBin;
    process.env.PATH = `${fakeBin}${path.delimiter}${PATH ?? ""}`;
    console.log = (...args: unknown[]) => {
      lines.push(args.map(String).join(" "));
    };
    readline.createInterface = (() => ({
      question: (text: string, done: (typed: string) => void) => {
        prompt = text;
        done(answer);
      },
      close: () => {},
    })) as unknown as typeof createInterface;
    syncBuiltinESMExports();
    setLocale(locale);
    const exitCode = await runUpdateCommand(opts);
    const installs = readFileSync(calls, "utf8").match(/^install .*$/gm) ?? [];
    return { exitCode, output: lines.join("\n"), prompt, installs };
  } finally {
    readline.createInterface = createInterface;
    syncBuiltinESMExports();
    console.log = log;
    if (HOME === undefined) delete process.env.HOME;
    else process.env.HOME = HOME;
    if (PATH === undefined) delete process.env.PATH;
    else process.env.PATH = PATH;
    resetForTests();
    rmSync(fakeBin, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

const posix = { skip: process.platform === "win32" };
const current = (await getCurrentVersion()) as string;

test("update --check announces a new version in the active language", posix, async () => {
  const { exitCode, output } = await runUpdate("es", "999.0.0", { check: true });
  assert.equal(exitCode, 1, "exit 1 still means outdated");
  const expected = es.update.available.replace("{current}", current).replace("{latest}", "999.0.0");
  assert.ok(output.includes(expected), `expected "${expected}" in:\n${output}`);
});

test("update says it is up to date in the active language", posix, async () => {
  const { exitCode, output } = await runUpdate("es", current, { check: true });
  assert.equal(exitCode, 0);
  const expected = es.update.upToDate.replace("{version}", current);
  assert.ok(output.includes(expected), `expected "${expected}" in:\n${output}`);
});

test("update backs up, asks and stops on n in the active language", posix, async () => {
  const { exitCode, output, prompt, installs } = await runUpdate("es", "999.0.0", {}, "n");
  assert.equal(exitCode, 0);
  assert.deepEqual(installs, [], "n installs nothing");
  assert.match(prompt, /999\.0\.0.* \[y\/N\] $/, "the prompt shows the letter the command accepts");
  for (const line of [
    es.backup.creating,
    es.backup.done.replace("{path}", ""),
    es.common.cancelled,
  ]) {
    assert.ok(output.includes(line), `missing "${line}" in:\n${output}`);
  }
});

test("update installs on y and says so in the active language", posix, async () => {
  const { exitCode, output, installs } = await runUpdate("es", "999.0.0", { backup: false }, "y");
  assert.equal(exitCode, 1, "the stub installs nothing, so the version check fails as before");
  assert.equal(installs.length, 1);
  assert.match(installs[0], /^install -g omniroute@latest /);
  const expected = es.update.installing.replace("{latest}", "999.0.0");
  assert.ok(output.includes(expected), `expected "${expected}" in:\n${output}`);
});

test("update --check keeps its English lines", posix, async () => {
  const { output } = await runUpdate("en", "999.0.0", { check: true });
  for (const line of [
    "OmniRoute Update",
    `  Current version: ${current}`,
    "  Latest version:  999.0.0",
    `  Update available: ${current} → 999.0.0`,
    "  Run `omniroute update --apply` to install automatically.",
  ]) {
    assert.ok(output.includes(line), `missing "${line}" in:\n${output}`);
  }
});

test("update says it was cancelled when the backup cannot be created", posix, async () => {
  // A regular file where the data directory goes makes the real backup fail.
  const blockBackups = (home: string) => writeFileSync(path.join(home, ".omniroute"), "");
  const { exitCode, output, prompt, installs } = await runUpdate(
    "en",
    "999.0.0",
    {},
    "y",
    blockBackups
  );
  assert.equal(exitCode, 1);
  assert.equal(prompt, "", "it stops before asking");
  assert.deepEqual(installs, [], "nothing is installed");
  const expected = "Could not create the backup. The update was cancelled.";
  assert.ok(output.includes(expected), `expected "${expected}" in:\n${output}`);
});

test("the command list describes update instead of showing its progress message", () => {
  setLocale("en");
  try {
    const program = new Command();
    registerUpdate(program);
    const description = program.commands[0].description();
    assert.notEqual(description, en.update.checking);
    assert.equal(description, en.update.description);
  } finally {
    resetForTests();
  }
});

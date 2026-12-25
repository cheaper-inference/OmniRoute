import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// `omniroute doctor` only reports whether a CLI tool is installed and configured. Asking each tool
// for its version made it wait for the slowest one, and Gemini CLI keeps running after SIGTERM.

const posixOnly = { skip: process.platform === "win32" && "uses shebang scripts" };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-doctor-tools-"));
const started = path.join(tmp, "started");

// A tool that records every start and answers neither --version nor SIGTERM.
fs.writeFileSync(
  path.join(tmp, "gemini"),
  `#!${process.execPath}
require("node:fs").appendFileSync(${JSON.stringify(started)}, process.argv.slice(2).join(" ") + "\\n");
process.on("SIGTERM", () => {});
setTimeout(() => {}, 20_000);
`,
  { mode: 0o755 }
);

process.env.HOME = tmp;
process.env.PATH = [tmp, "/usr/bin", "/bin"].join(path.delimiter);
test.after(() => fs.rmSync(tmp, { recursive: true, force: true }));

const { collectCliToolChecks } = await import("../../src/lib/cli-helper/doctor/checks.ts");
const { detectTool } = await import("../../src/lib/cli-helper/tool-detector.ts");

test("doctor finds an installed tool without running it", posixOnly, async () => {
  const checks = await collectCliToolChecks();
  const installed = (id: string) => checks.find((check) => check.details.id === id)?.message;

  assert.match(installed("gemini") ?? "", /not configured for OmniRoute/);
  assert.match(installed("whycodes") ?? "", /not installed/);
  assert.equal(fs.existsSync(started), false, "the tool was started");
});

test("doctor accepts a CLI_*_BIN path only when that file can run", posixOnly, async (t) => {
  t.after(() => delete process.env.CLI_GEMINI_BIN);
  const notExecutable = path.join(tmp, "not-executable");
  fs.writeFileSync(notExecutable, "#!/bin/sh\n", { mode: 0o644 });

  for (const [binary, installed] of [
    [path.relative(process.cwd(), path.join(tmp, "gemini")), true],
    [tmp, false],
    [notExecutable, false],
  ] as const) {
    process.env.CLI_GEMINI_BIN = binary;
    const tool = await detectTool("gemini", { version: false });
    assert.equal(tool?.installed, installed, binary);
  }
});

test(
  "a tool that ignores SIGTERM cannot hold a version check past its limit",
  posixOnly,
  async () => {
    const start = Date.now();
    const tool = await detectTool("gemini");

    assert.equal(fs.readFileSync(started, "utf8"), "--version\n");
    assert.equal(tool?.installed, true);
    assert.equal(tool?.version, undefined);
    assert.ok(Date.now() - start < 12_000, `took ${Date.now() - start} ms`);
  }
);

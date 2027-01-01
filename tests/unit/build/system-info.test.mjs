import assert from "node:assert/strict";
import childProcess from "node:child_process";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import os from "node:os";
import { join } from "node:path";
import test from "node:test";

test("system info masks environment values and writes the requested report", async (t) => {
  const original = globalThis.process;
  const read = fs.readFileSync;
  const output = join(import.meta.dirname, "../../../reports/sample.txt");
  const values = {
    hostname: "fixture-host",
    cpus: [{ model: "fixture-cpu" }],
    type: "TestOS",
    arch: "test",
    release: "1",
    totalmem: 2097152,
    freemem: 1048576,
  };
  for (const [key, value] of Object.entries(values)) t.mock.method(os, key, () => value);
  t.mock.method(childProcess, "execSync", (cmd) => {
    if (cmd === "qoder --version") return "Version: 1.2.3\nextra";
    throw new Error("unavailable");
  });
  t.mock.method(fs, "readFileSync", (path, ...args) =>
    typeof path === "string" && path.endsWith("package.json")
      ? JSON.stringify({ name: "fixture", version: "0.1.0" })
      : read(path, ...args)
  );
  t.mock.method(fs, "mkdirSync", () => {});
  const write = t.mock.method(fs, "writeFileSync", () => {});
  const log = t.mock.method(console, "log", () => {});
  syncBuiltinESMExports();
  try {
    globalThis.process = {
      version: "v20",
      platform: "test",
      arch: "test",
      env: { NODE_ENV: "production", PORT: "1234", OTHER: "private" },
      argv: ["node", "system-info.mjs", "--output=reports/sample.txt"],
    };
    await import("../../../scripts/dev/system-info.mjs");
    assert.equal(write.mock.callCount(), 1);
    const [path, report] = write.mock.calls[0].arguments;
    assert.equal(path, output);
    assert.equal(log.mock.calls[0].arguments[0], report);
    assert.match(report, /Hostname:\s+fixture-host/);
    assert.match(report, /qoder-cli\s+1\.2\.3/);
    assert.match(report, /Docker:\s+not installed/);
    assert.match(report, /NODE_ENV\s+prod\*{4}/);
    assert.match(report, /PORT\s+\*{4}/);
    assert.doesNotMatch(report, /production|PORT\s+1234|private/);
  } finally {
    globalThis.process = original;
    t.mock.restoreAll();
    syncBuiltinESMExports();
  }
});

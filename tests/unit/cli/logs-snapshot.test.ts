import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";
// Import only after prepare() has redirected DATA_DIR and disabled the keychain:
// the CLI context module loads its configuration at import time.
async function runIsolatedLogsCommand(opts = {}) {
  const { runLogsCommand } = await import("../../../bin/cli/commands/logs.mjs");
  return runLogsCommand(opts);
}

const rows = [
  { level: "info", timestamp: "2026-12-05T12:00:00Z", message: "first entry", status: 200 },
  { level: "error", timestamp: "2026-12-05T12:00:01Z", message: "second entry", status: 502 },
];

function prepare(t: TestContext, response: Response) {
  const dataDir = mkdtempSync(join(tmpdir(), "omniroute-cli-logs-"));
  const previousEnv = {
    DATA_DIR: process.env.DATA_DIR,
    OMNIROUTE_BASE_URL: process.env.OMNIROUTE_BASE_URL,
    OMNIROUTE_API_KEY: process.env.OMNIROUTE_API_KEY,
    OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED: process.env.OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED,
  };
  process.env.DATA_DIR = dataDir;
  process.env.OMNIROUTE_BASE_URL = "http://logs.example.invalid";
  delete process.env.OMNIROUTE_API_KEY;
  process.env.OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED = "1";
  t.after(() => {
    for (const [key, value] of Object.entries(previousEnv)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    rmSync(dataDir, { recursive: true, force: true });
  });
  t.mock.method(globalThis, "fetch", async () => response);
  const output: string[] = [];
  t.mock.method(console, "log", (line: string) => output.push(line));
  return { dataDir, output };
}

test("prints each entry from a server JSON snapshot", async (t) => {
  const { output } = prepare(t, Response.json(rows));

  assert.equal(await runIsolatedLogsCommand(), 0);

  assert.equal(output.length, 2);
  assert.match(output[0], /\[INF\].*first entry/);
  assert.match(output[1], /\[ERR\].*second entry/);
});

test("applies status filters to each snapshot entry in JSON output mode", async (t) => {
  const { output } = prepare(t, Response.json(rows));

  assert.equal(await runIsolatedLogsCommand({ output: "json", status: "5" }), 0);

  assert.deepEqual(
    output.map((line) => JSON.parse(line)),
    [rows[1]]
  );
});

test("exports a snapshot as newline-delimited log records", async (t) => {
  const { dataDir } = prepare(t, Response.json(rows));
  const filename = join(dataDir, "export.ndjson");

  assert.equal(await runIsolatedLogsCommand({ export: filename }), 0);

  const exported = readFileSync(filename, "utf8").trimEnd().split("\n");
  assert.deepEqual(
    exported.map((line) => JSON.parse(line)),
    rows
  );
});

test("replaces a previous export with only matching snapshot records", async (t) => {
  const { dataDir } = prepare(t, Response.json(rows));
  const filename = join(dataDir, "filtered.ndjson");
  writeFileSync(filename, "old export\n", "utf8");

  assert.equal(await runIsolatedLogsCommand({ export: filename, status: "5" }), 0);

  assert.equal(readFileSync(filename, "utf8"), JSON.stringify(rows[1]) + "\n");
});

test("creates an empty export file for an empty snapshot", async (t) => {
  const { dataDir } = prepare(t, Response.json([]));
  const filename = join(dataDir, "empty.ndjson");

  assert.equal(await runIsolatedLogsCommand({ export: filename }), 0);

  assert.equal(readFileSync(filename, "utf8"), "");
});

test("replaces an existing export with an empty file when no entries match", async (t) => {
  const { dataDir } = prepare(t, Response.json(rows));
  const filename = join(dataDir, "replace.ndjson");
  writeFileSync(filename, "old export\n", "utf8");

  assert.equal(await runIsolatedLogsCommand({ export: filename, status: "4" }), 0);

  assert.equal(readFileSync(filename, "utf8"), "");
});

test("does not create an empty export when fetching the snapshot fails", async (t) => {
  const { dataDir, output } = prepare(t, new Response("Unavailable", { status: 502 }));
  const filename = join(dataDir, "failed.ndjson");
  const error = t.mock.method(console, "error", () => {});

  await runIsolatedLogsCommand({ export: filename });

  assert.equal(existsSync(filename), false);
  assert.deepEqual(output, []);
  assert.equal(error.mock.callCount(), 1);
});

test("does not print a fake log entry for an empty snapshot", async (t) => {
  const { output } = prepare(t, Response.json([]));

  assert.equal(await runIsolatedLogsCommand({ output: "json" }), 0);

  assert.deepEqual(output, []);
});

test("still accepts newline-delimited records, JSON scalars and plain-text messages", async (t) => {
  const { output } = prepare(
    t,
    new Response(
      `${JSON.stringify(rows[0])}\nplain log line\n"quoted log line"\n42\n${JSON.stringify(rows[1])}`
    )
  );

  assert.equal(await runIsolatedLogsCommand({ output: "json" }), 0);

  assert.deepEqual(output, [
    JSON.stringify(rows[0]),
    "plain log line",
    '"quoted log line"',
    "42",
    JSON.stringify(rows[1]),
  ]);
});

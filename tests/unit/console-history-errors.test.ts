import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dir = mkdtempSync(join(tmpdir(), "console-history-errors-"));
const previous = { data: process.env.DATA_DIR, log: process.env.APP_LOG_FILE_PATH };
process.env.DATA_DIR = dir;
const { consoleLogQuerySchema, readConsoleLogHistory } =
  await import("../../src/lib/consoleLogHistory.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const query = consoleLogQuerySchema.parse({});

test.after(() => {
  resetDbInstance();
  if (previous.data === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previous.data;
  if (previous.log === undefined) delete process.env.APP_LOG_FILE_PATH;
  else process.env.APP_LOG_FILE_PATH = previous.log;
  rmSync(dir, { recursive: true, force: true });
});

test("missing log directories yield an empty history", async () => {
  process.env.APP_LOG_FILE_PATH = join(dir, "absent", "app.log");
  assert.deepEqual(await readConsoleLogHistory(query), { entries: [], truncated: false });
});

test("a directory in place of the active log propagates the shape error", async () => {
  process.env.APP_LOG_FILE_PATH = dir;
  await assert.rejects(readConsoleLogHistory(query), /Invalid application log file/);
});

test("non-object JSON entries do not hide adjacent log records", async () => {
  const file = join(dir, "app.log");
  process.env.APP_LOG_FILE_PATH = file;
  const line = JSON.stringify({ time: Date.now(), level: 30, msg: "visible" });
  writeFileSync(file, [line, "null", "[]", "123", '"text"', ""].join("\n"));
  const result = await readConsoleLogHistory(query);
  assert.deepEqual(
    result.entries.map((entry) => entry.msg),
    ["visible"]
  );
});

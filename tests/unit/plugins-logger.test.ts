import { describe, it, afterEach } from "node:test";
import assert from "node:assert";
import { existsSync, readFileSync, rmSync } from "fs";
import { join } from "path";
import { tmpdir } from "os";
import { z } from "zod";

import { PluginLogger } from "../../src/lib/plugins/logger.ts";

const logEntrySchema = z.object({
  timestamp: z.iso.datetime(),
  level: z.enum(["INFO", "WARN", "ERROR", "DEBUG"]),
  message: z.string(),
  data: z.unknown().optional(),
});

function parseLogEntry(line: string) {
  return logEntrySchema.parse(JSON.parse(line));
}

describe("PluginLogger", () => {
  const testDir = join(tmpdir(), `plugin-logger-test-${Date.now()}`);

  afterEach(() => {
    try {
      rmSync(testDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    } catch {}
  });

  it("creates log file and writes JSON entries", () => {
    const logger = new PluginLogger("test-plugin", testDir);
    logger.info("hello world");
    const logPath = join(testDir, "test-plugin", "plugin.log");
    assert.ok(existsSync(logPath));
    const content = readFileSync(logPath, "utf-8").trim();
    const entry = parseLogEntry(content);
    assert.strictEqual(entry.level, "INFO");
    assert.strictEqual(entry.message, "hello world");
    assert.ok(entry.timestamp);
  });

  it("writes error entries", () => {
    const logger = new PluginLogger("err-plugin", testDir);
    logger.error("bad thing", { code: 500 });
    const logPath = join(testDir, "err-plugin", "plugin.log");
    const entry = parseLogEntry(readFileSync(logPath, "utf-8").trim());
    assert.strictEqual(entry.level, "ERROR");
    assert.deepStrictEqual(entry.data, { code: 500 });
  });

  it("appends multiple entries", () => {
    const logger = new PluginLogger("multi-plugin", testDir);
    logger.info("first");
    logger.warn("second");
    const logPath = join(testDir, "multi-plugin", "plugin.log");
    const lines = readFileSync(logPath, "utf-8").trim().split("\n");
    const entries: z.infer<typeof logEntrySchema>[] = lines.map(parseLogEntry);
    assert.deepStrictEqual(
      entries.map(({ level, message }) => [level, message]),
      [
        ["INFO", "first"],
        ["WARN", "second"],
      ]
    );
  });
});

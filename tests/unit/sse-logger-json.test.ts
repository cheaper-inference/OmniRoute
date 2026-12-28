import assert from "node:assert/strict";
import test from "node:test";

test("tagged and request loggers preserve JSON field order and optional fields", async (t) => {
  const format = process.env.APP_LOG_FORMAT;
  const level = process.env.APP_LOG_LEVEL;
  t.after(() => {
    if (format === undefined) delete process.env.APP_LOG_FORMAT;
    else process.env.APP_LOG_FORMAT = format;
    if (level === undefined) delete process.env.APP_LOG_LEVEL;
    else process.env.APP_LOG_LEVEL = level;
  });
  process.env.APP_LOG_FORMAT = "json";
  process.env.APP_LOG_LEVEL = "warn";
  const { logger, createLogger } = await import("../../open-sse/utils/logger.ts");
  const lines: string[] = [];
  t.mock.method(console, "warn", (line: string) => lines.push(line));
  t.mock.timers.enable({ apis: ["Date"], now: 0 });
  const tagged = logger("TEST");
  const scoped = createLogger("r1");
  tagged.warn("one", { count: 0 });
  scoped.warn("TEST", "two", { active: false });
  tagged.warn("three", {});
  createLogger("").warn("TEST", "four", null);
  const prefix = '{"ts":"1970-01-01T00:00:00.000Z","level":"warn","tag":"TEST","msg":';
  assert.deepEqual(lines, [
    prefix + '"one","data":{"count":0}}',
    prefix + '"two","reqId":"r1","data":{"active":false}}',
    prefix + '"three"}',
    prefix + '"four"}',
  ]);
});

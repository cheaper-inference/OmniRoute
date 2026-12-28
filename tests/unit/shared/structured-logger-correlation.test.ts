import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

for (const mode of ["development", "production"]) {
  test(`structured logger distinguishes request IDs from caller metadata in ${mode}`, (t) => {
    const dir = mkdtempSync(join(tmpdir(), "structured-correlation-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const file = join(dir, "app.log");
    const code = `
      import { createLogger } from "./src/shared/utils/structuredLogger.ts";
      import { runWithCorrelation } from "./src/shared/middleware/correlationId.ts";
      const logger = createLogger("jobs");
      const meta = { correlationId: "caller" };
      runWithCorrelation("abcdefgh-request", () => logger.info("inside", meta));
      logger.info("outside", meta);
    `;
    const stdout = execFileSync(
      process.execPath,
      ["--import", "tsx/esm", "--input-type=module", "-e", code],
      {
        encoding: "utf8",
        env: {
          ...process.env,
          NODE_ENV: mode,
          APP_LOG_LEVEL: "info",
          APP_LOG_TO_FILE: "true",
          APP_LOG_FILE_PATH: file,
        },
      }
    );
    const ids = (text: string) =>
      text
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line).correlationId);
    assert.deepEqual(ids(readFileSync(file, "utf8")), ["abcdefgh-request", "caller"]);
    if (mode === "production") {
      assert.deepEqual(ids(stdout), ["abcdefgh-request", "caller"]);
    } else {
      assert.ok(stdout.includes('[jobs] [abcdefgh] inside {"correlationId":"caller"}'));
      assert.ok(stdout.includes('[jobs] outside {"correlationId":"caller"}'));
    }
  });
}

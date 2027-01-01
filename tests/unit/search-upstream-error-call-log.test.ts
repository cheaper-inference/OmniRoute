import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-search-error-log-"));
process.env.DATA_DIR = dataDir;

const { handleSearch } = await import("../../open-sse/handlers/search.ts");
const { getCallLogs, waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(async () => {
  assert.equal(await waitForCallLogSaves(5_000), true);
  await new Promise((resolve) => setImmediate(resolve));
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a multi-line upstream error keeps its message in the call log, without the key", async (t) => {
  const canary = "unit-example-value-0000";
  const lines: string[] = [];
  const logger = (_tag: string, message: string) => lines.push(message);
  const body = JSON.stringify({ error: { message: `Rejected Bearer ${canary}` } }, null, 2);
  t.mock.method(globalThis, "fetch", async () => new Response(body, { status: 401 }));

  const result = await handleSearch({
    query: "multi-line error",
    provider: "serper-search",
    searchType: "web",
    maxResults: 3,
    credentials: { apiKey: canary },
    log: { info: logger, error: logger, warn: logger },
  });
  assert.equal(result.status, 401);
  assert.equal(await waitForCallLogSaves(5_000), true);

  const [entry] = await getCallLogs({ limit: 1 });
  assert.match(String(entry.error), /Rejected Bearer \[REDACTED\]/);
  assert.ok(lines.some((line) => /401: .*Rejected Bearer \[REDACTED\]/.test(line)));
  assert.ok(!JSON.stringify({ entry, lines }).includes(canary));
});

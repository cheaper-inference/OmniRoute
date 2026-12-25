import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-cost-by-day-"));
process.env.DATA_DIR = dataDir;
const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { updatePricing, updateSettings } = await import("../../src/lib/db/settings.ts");
const analyticsRoute = await import("../../src/app/api/usage/analytics/route.ts");
const { runCostCommand } = await import("../../bin/cli/commands/cost.mjs");

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("cost --group-by day prints one row per day from the analytics route", async (t) => {
  await updateSettings({ requireLogin: false });
  await updatePricing({
    openai: { "gpt-4o": { input: 2, output: 10 } },
    anthropic: { "claude-sonnet-4-5": { input: 3, output: 15 } },
  });
  const now = Date.now();
  const daysAgo = (days: number) => new Date(now - days * 86_400_000).toISOString().slice(0, 10);
  const insert = getDbInstance().prepare(
    `INSERT INTO usage_history (provider, model, tokens_input, tokens_output, success, timestamp)
     VALUES (?, ?, ?, ?, 1, ?)`
  );
  insert.run("openai", "gpt-4o", 1_000_000, 0, `${daysAgo(5)}T10:00:00.000Z`);
  insert.run("openai", "gpt-4o", 500_000, 200_000, `${daysAgo(4)}T10:00:00.000Z`);
  insert.run("anthropic", "claude-sonnet-4-5", 1_000_000, 0, `${daysAgo(4)}T11:00:00.000Z`);
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) =>
    analyticsRoute.GET(new Request(String(input)))
  );
  const chunks: string[] = [];
  const write = t.mock.method(process.stdout, "write", (chunk: string) => chunks.push(chunk) > 0);

  await runCostCommand(
    { since: daysAgo(6), until: daysAgo(3), groupBy: "day" },
    { optsWithGlobals: () => ({ output: "json" }) }
  );
  write.mock.restore();

  // The database logs to stdout too: the report is the last write.
  assert.deepEqual(JSON.parse(chunks.at(-1) ?? "null"), [
    {
      group: daysAgo(4),
      requests: 2,
      tokensIn: 1_500_000,
      tokensOut: 200_000,
      costUsd: 6,
      costPct: 75,
    },
    {
      group: daysAgo(5),
      requests: 1,
      tokensIn: 1_000_000,
      tokensOut: 0,
      costUsd: 2,
      costPct: 25,
    },
  ]);
});

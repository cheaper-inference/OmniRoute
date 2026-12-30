import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-cost-by-combo-"));
process.env.DATA_DIR = dataDir;
const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { updatePricing, updateSettings } = await import("../../src/lib/db/settings.ts");
const analyticsRoute = await import("../../src/app/api/usage/analytics/route.ts");
const { runCostCommand } = await import("../../bin/cli/commands/cost.mjs");

const daysAgo = (days: number) =>
  new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10);

test.before(async () => {
  await updateSettings({ requireLogin: false });
  await updatePricing({
    openai: { "gpt-4o": { input: 2, output: 10 } },
    anthropic: { "claude-sonnet-4-5": { input: 3, output: 15 } },
  });
  const insert = getDbInstance().prepare(
    `INSERT INTO call_logs
       (id, timestamp, status, provider, model, tokens_in, tokens_out, api_key_id, api_key_name, combo_name)
     VALUES (?, ?, 200, ?, ?, ?, ?, ?, ?, ?)`
  );
  const day = `${daysAgo(4)}T10:00:00.000Z`;
  insert.run("a", day, "openai", "gpt-4o", 1_000_000, 100_000, "key-1", "laptop", "main");
  insert.run("b", day, "anthropic", "claude-sonnet-4-5", 1_000_000, 0, "key-2", "server", "main");
  insert.run("c", day, "openai", "gpt-4o", 1_000_000, 0, "key-1", "laptop", "backup");
  insert.run("direct", day, "openai", "gpt-4o", 9_000_000, 0, "key-1", "laptop", null);
  insert.run(
    "old",
    `${daysAgo(40)}T10:00:00.000Z`,
    "openai",
    "gpt-4o",
    9_000_000,
    0,
    "key-1",
    "laptop",
    "main"
  );
});

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function costByCombo(t: TestContext, opts: object) {
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) =>
    analyticsRoute.GET(new Request(String(input)))
  );
  const chunks: string[] = [];
  const write = t.mock.method(process.stdout, "write", (chunk: string) => chunks.push(chunk) > 0);
  await runCostCommand(
    { groupBy: "combo", ...opts },
    { optsWithGlobals: () => ({ output: "json" }) }
  );
  write.mock.restore();
  // The database logs to stdout too: the report is the last write.
  return JSON.parse(chunks.at(-1) ?? "null");
}

test("cost --group-by combo prints the cost of each combo in the period", async (t) => {
  assert.deepEqual(await costByCombo(t, { period: "30d" }), [
    {
      group: "main",
      requests: 2,
      tokensIn: 2_000_000,
      tokensOut: 100_000,
      costUsd: 6,
      costPct: 75,
    },
    {
      group: "backup",
      requests: 1,
      tokensIn: 1_000_000,
      tokensOut: 0,
      costUsd: 2,
      costPct: 25,
    },
  ]);
});

test("cost --group-by combo keeps the date range and the API key filter", async (t) => {
  const rows = await costByCombo(t, { since: daysAgo(6), until: daysAgo(3), apiKey: "server" });
  assert.deepEqual(rows, [
    {
      group: "main",
      requests: 1,
      tokensIn: 1_000_000,
      tokensOut: 0,
      costUsd: 3,
      costPct: 100,
    },
  ]);
});

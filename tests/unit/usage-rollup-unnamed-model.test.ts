import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "usage-rollup-unnamed-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "usage-rollup-unnamed-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const { cleanupUsageHistory } = await import("../../src/lib/db/cleanup.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");
const { saveRequestUsage } = await import("../../src/lib/usage/usageHistory.ts");
const route = await import("../../src/app/api/usage/analytics/route.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

type Analytics = {
  summary: { totalRequests: number };
  byModel: Array<{ provider: string; model: string; requests: number }>;
};

async function analytics(): Promise<Analytics> {
  const response = await route.GET(new Request("http://localhost/api/usage/analytics?range=all"));
  return (await response.json()) as Analytics;
}

const labels = (data: Analytics) =>
  data.byModel.map((row) => `${row.provider}/${row.model}:${row.requests}`).sort();

async function save(provider: string | undefined, model: string | undefined, timestamp: string) {
  await saveRequestUsage(
    {
      provider,
      model,
      tokens: { input: 100, output: 1 },
      status: "200",
      success: true,
      timestamp,
      latencyMs: 1,
    } as never,
    { deduplicate: false }
  );
}

test("a request with no model or no provider is still counted after the usage purge", async () => {
  updateDatabaseSettings({ retention: { usageHistory: 30 } } as never);
  const old = new Date(Date.now() - 40 * 86_400_000).toISOString();
  await save("openai", undefined, old); // the writer stores model NULL
  await save(undefined, "gpt-4o", old); // the writer stores provider NULL
  await save("openai", "gpt-4o", old); // control row
  // Imported legacy rows can hold an empty string instead of NULL.
  core
    .getDbInstance()
    .prepare(
      "INSERT INTO usage_history (provider, model, tokens_input, tokens_output, timestamp) VALUES ('openai', '', 100, 1, ?)"
    )
    .run(old);

  const stored = core
    .getDbInstance()
    .prepare("SELECT provider, model FROM usage_history ORDER BY id")
    .all() as Array<{ provider: string | null; model: string | null }>;
  assert.deepEqual(stored, [
    { provider: "openai", model: null },
    { provider: null, model: "gpt-4o" },
    { provider: "openai", model: "gpt-4o" },
    { provider: "openai", model: "" },
  ]);

  // Rows older than the retention cutoff are read from the daily summary only, so the purge
  // (the rollup) is what makes them countable.
  const result = await cleanupUsageHistory();
  assert.equal(result.errors, 0);
  assert.equal(result.deleted, 4);

  const after = await analytics();
  assert.equal(after.summary.totalRequests, 4, "every purged request is still counted");
  assert.deepEqual(labels(after), ["openai/gpt-4o:1", "openai/unknown:2", "unknown/gpt-4o:1"]);
});

test("a request with both names keeps its own summary row", () => {
  const rows = core
    .getDbInstance()
    .prepare(
      "SELECT provider, model, total_requests FROM daily_usage_summary ORDER BY provider, model"
    )
    .all() as Array<{ provider: string; model: string; total_requests: number }>;
  assert.equal(
    rows.find((row) => row.provider === "openai" && row.model === "gpt-4o")?.total_requests,
    1
  );
});

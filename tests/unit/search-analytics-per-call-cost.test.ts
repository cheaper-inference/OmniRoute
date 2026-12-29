import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-search-analytics-cost-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { saveCallLog, waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");
const { GET } = await import("../../src/app/api/v1/search/analytics/route.ts");
const { handleSearch } = await import("../../open-sse/handlers/search.ts");

test.after(() => {
  flushProxyLogsSync();
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

async function readAnalytics() {
  const request = await makeManagementSessionRequest("http://localhost/api/v1/search/analytics");
  const response = await GET(request);
  assert.equal(response.status, 200);
  return (await response.json()) as {
    totalCostUsd: number;
    byProvider: Record<string, { count: number; costUsd: number }>;
  };
}

test("search analytics charges the Brave success and uses the registry only for legacy successes", async () => {
  const brave = {
    method: "GET",
    path: "/v1/search",
    model: "brave-search",
    provider: "brave-search",
    requestType: "search",
    status: 200,
  };

  await saveCallLog({ ...brave, costUsd: 0.005 });
  await saveCallLog({ ...brave, cacheSource: "semantic" });
  await saveCallLog({ ...brave, status: 502, error: "upstream failure" });

  const current = await readAnalytics();
  assert.equal(current.totalCostUsd, 0.005);
  assert.deepEqual(current.byProvider["brave-search"], { count: 3, costUsd: 0.005 });

  await saveCallLog(brave);
  const withLegacy = await readAnalytics();
  assert.equal(withLegacy.totalCostUsd, 0.01);
  assert.deepEqual(withLegacy.byProvider["brave-search"], { count: 4, costUsd: 0.01 });

  await saveCallLog({ ...brave, costUsd: 0 });
  await saveCallLog({ ...brave, error: "search failed", costUsd: 0.02 });
  const withZeroAndError = await readAnalytics();
  assert.equal(withZeroAndError.totalCostUsd, 0.01);
  assert.deepEqual(withZeroAndError.byProvider["brave-search"], { count: 6, costUsd: 0.01 });
});

test("search analytics uses the Exa cost calculated for summaries and extra results", async (t) => {
  const results = Array.from({ length: 12 }, (_, i) => ({
    title: `Result ${i}`,
    url: `https://example.com/${i}`,
    summary: "Summary",
  }));
  t.mock.method(globalThis, "fetch", async () => Response.json({ results }));

  const result = await handleSearch({
    query: "search analytics cost regression",
    maxResults: 12,
    searchType: "web",
    provider: "exa-search",
    credentials: { apiKey: "test-key" },
    providerOptions: { exa: { contents: { summary: true } } },
  });
  assert.equal(result.success, true);
  assert.equal(result.data?.usage.search_cost_usd, 0.021);
  assert.ok(await waitForCallLogSaves(5_000));

  const analytics = await readAnalytics();
  assert.deepEqual(analytics.byProvider["exa-search"], { count: 1, costUsd: 0.021 });
});

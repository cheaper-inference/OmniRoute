import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(process.env.DATA_DIR || tmpdir(), "key-spend-metrics-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "key-spend-metrics-test-secret";
process.env.APP_LOG_TO_FILE = "false";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.OMNIROUTE_API_KEY_WEEKLY_WINDOW = "calendar";
process.env.OMNIROUTE_API_KEY_WEEKLY_WINDOW_TIMEZONE = "UTC";
process.env.UNPRICED_USAGE_BUDGET_POLICY = "fail_closed";

const { GET } = await import("../../src/app/api/system/metrics/route.ts");
const { createAccessToken } = await import("../../src/lib/db/accessTokens.ts");
const keys = await import("../../src/lib/db/apiKeys.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { saveRequestUsage } = await import("../../src/lib/usage/usageHistory.ts");
const { enforceApiKeyPolicy } = await import("../../src/shared/utils/apiKeyPolicy.ts");

const METRICS_URL = "http://localhost/api/system/metrics";
const NOW = Date.parse("2026-11-25T12:00:00Z");

test.after(() => {
  resetDbInstance();
  keys.resetApiKeyState();
  rmSync(dataDir, { recursive: true, force: true });
});

function metricsRequest(token?: string) {
  return new Request(`${METRICS_URL}?keyUsageLimits=1`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
}

async function createManagementKey(name: string) {
  const key = await keys.createApiKey(name, name);
  await keys.updateApiKeyPermissions(key.id, { scopes: ["manage"] });
  return key;
}

async function createLimitedKey(name: string, limit: number) {
  const key = await keys.createApiKey(name, name);
  await keys.updateApiKeyPermissions(key.id, {
    usageLimitEnabled: true,
    dailyUsageLimitUsd: limit,
    weeklyUsageLimitUsd: limit,
    fiveHourUsageLimitUsd: limit,
  });
  return key;
}

function saveSpend(apiKeyId: string, timestamp: string, calculatedCostUsd: number | null) {
  return saveRequestUsage({
    apiKeyId,
    provider: "spend-metrics-test",
    model: "spend-metrics-fixture",
    timestamp,
    tokens: { input: 100, output: 10 },
    calculatedCostUsd,
    success: true,
  });
}

test("the first scrape on a fresh database returns empty key spend metrics", async () => {
  const { secret } = createAccessToken({ name: "spend-metrics-reader", scope: "read" });
  const response = await GET(metricsRequest(secret));
  assert.equal(response.status, 200);
  assert.deepEqual((await response.json()).keyUsageLimits, { gauges: [], refusals: [] });
});

test("per-key spend metrics require management credentials even with dashboard login disabled", async () => {
  await updateSettings({ requireLogin: false });
  const inference = await keys.createApiKey("inference", "inference");

  const hostOnly = await GET(new Request(METRICS_URL));
  assert.equal(hostOnly.status, 200);
  assert.equal((await hostOnly.json()).keyUsageLimits, undefined);
  assert.equal((await GET(metricsRequest())).status, 401);
  assert.equal((await GET(metricsRequest(inference.key))).status, 403);
});

test("per-key spend gauges follow each enforced window and exclude inactive keys and credentials", async (t) => {
  const management = await createManagementKey("gauge-reader");
  const limited = await createLimitedKey("same-name", 4);
  const disabled = await createLimitedKey("same-name", 4);
  await keys.updateApiKeyPermissions(disabled.id, { isActive: false });
  // A key label is user-controlled and could itself contain a credential.
  await keys.updateApiKeyPermissions(limited.id, { name: limited.key });
  await saveSpend(limited.id, "2026-11-24T12:00:00Z", 3);
  await saveSpend(limited.id, "2026-11-25T04:00:00Z", 2);
  await saveSpend(limited.id, "2026-11-25T10:00:00Z", 1);
  let now = NOW;
  t.mock.method(Date, "now", () => now);

  const response = await GET(metricsRequest(management.key));
  assert.equal(response.status, 200);
  assert.match(response.headers.get("cache-control") ?? "", /no-store/);
  const raw = await response.text();
  for (const key of [management, limited, disabled]) assert.ok(!raw.includes(key.key));
  assert.deepEqual(JSON.parse(raw).keyUsageLimits, {
    gauges: [
      { keyId: limited.id, window: "daily", usedRatio: 0.75 },
      { keyId: limited.id, window: "weekly", usedRatio: 1.5 },
      { keyId: limited.id, window: "5-hour", usedRatio: 0.25 },
    ],
    refusals: [],
  });

  now += 4 * 60 * 60 * 1000;
  const aged = await (await GET(metricsRequest(management.key))).json();
  assert.deepEqual(aged.keyUsageLimits.gauges[2], {
    keyId: limited.id,
    window: "5-hour",
    usedRatio: 0,
  });

  await keys.updateApiKeyPermissions(limited.id, { usageLimitEnabled: false });
  const removed = await (await GET(metricsRequest(management.key))).json();
  assert.deepEqual(removed.keyUsageLimits.gauges, []);
});

test("one spend refusal is recorded per request under the selected window", async (t) => {
  const management = await createManagementKey("counter-reader");
  const limited = await createLimitedKey("over-budget", 1);
  const unpriced = await createLimitedKey("unpriced", 4);
  await saveSpend(limited.id, "2026-11-25T10:00:00Z", 2);
  await saveSpend(unpriced.id, "2026-11-25T10:00:00Z", null);
  t.mock.method(Date, "now", () => NOW);

  const chat = new Request("http://localhost/v1/chat/completions", {
    headers: { Authorization: `Bearer ${limited.key}` },
  });
  const messages = new Request("http://localhost/v1/messages", {
    headers: { Authorization: `Bearer ${limited.key}`, "anthropic-version": "2023-06-01" },
  });
  const unknownCost = new Request(chat.url, {
    headers: { Authorization: `Bearer ${unpriced.key}` },
  });

  assert.equal((await enforceApiKeyPolicy(chat, "test-model")).rejection?.status, 429);
  assert.equal((await enforceApiKeyPolicy(chat, "test-model")).rejection?.status, 429);
  assert.equal((await enforceApiKeyPolicy(messages, "test-model")).rejection?.status, 400);
  assert.equal((await enforceApiKeyPolicy(unknownCost, "test-model")).rejection?.status, 400);

  const response = await GET(metricsRequest(management.key));
  assert.equal(response.status, 200);
  const raw = await response.text();
  assert.ok(!raw.includes(limited.key));
  assert.ok(!raw.includes(unpriced.key));
  const { keyUsageLimits } = JSON.parse(raw);
  assert.ok(keyUsageLimits);
  assert.deepEqual(keyUsageLimits.refusals, [{ keyId: limited.id, window: "daily", total: 2 }]);
  assert.deepEqual(
    keyUsageLimits.gauges.filter((gauge: { keyId: string }) => gauge.keyId === unpriced.id),
    ["daily", "weekly", "5-hour"].map((window) => ({
      keyId: unpriced.id,
      window,
      usedRatio: null,
    }))
  );
  const repeated = await (await GET(metricsRequest(management.key))).json();
  assert.deepEqual(repeated.keyUsageLimits.refusals, keyUsageLimits.refusals);
});

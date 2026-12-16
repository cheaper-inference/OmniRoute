import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import type { RealtimeUsage } from "../../open-sse/services/realtime/adapter.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-realtime-metering-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "realtime-metering-fixture";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { listLedgerEntries } = await import("../../src/lib/db/costLedger.ts");
const { getKeyQuotaStatus, upsertKeyQuotaLimits } = await import("../../src/lib/db/keyQuota.ts");
const { assignApiKeyBillingTeam, createTeam } = await import("../../src/lib/db/teams.ts");
const { checkBudget, setBudget } = await import("../../src/domain/costRules.ts");
const { checkKeyQuota } = await import("../../src/domain/keyQuota.ts");
const { recordRealtimeUsage, hasRealtimePricing } =
  await import("../../src/server/realtime/metering.ts");
const { estimateRealtimeCost } = await import("../../src/server/realtime/usageCost.ts");
const { getApiKeyUsageLimitStatus } = await import("../../src/lib/usage/apiKeyUsageLimits.ts");
const { getTeamUsageLimitStatusForApiKey } = await import("../../src/lib/usage/teamUsageLimits.ts");
const { getUsageHistory } = await import("../../src/lib/usage/usageHistory.ts");
const { rollupUsageHistoryBeforeDate } = await import("../../src/lib/usage/aggregateHistory.ts");

const model = "gpt-realtime-2.1";
const provider = "openai";
const usage: RealtimeUsage = {
  responseId: "resp_multimodal",
  status: "cancelled",
  inputTokens: 150,
  outputTokens: 100,
  totalTokens: 250,
  cachedInputTokens: 32,
  inputTextTokens: 80,
  inputAudioTokens: 60,
  inputImageTokens: 10,
  cachedInputTextTokens: 20,
  cachedInputAudioTokens: 10,
  cachedInputImageTokens: 2,
  outputTextTokens: 30,
  outputAudioTokens: 70,
};
const amountUsd = 0.007093;

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test("Realtime price differentiates cached text, audio and image usage", () => {
  assert.equal(hasRealtimePricing(provider, model), true);
  const cost = estimateRealtimeCost(provider, model, usage);
  assert.deepEqual(cost, { amountUsd, unitPriceInput: 12.62, unitPriceOutput: 52 });
  assert.deepEqual(
    estimateRealtimeCost(provider, model, { ...usage, inputImageTokens: undefined }),
    cost
  );
  assert.equal(estimateRealtimeCost(provider, model, { ...usage, cachedInputTokens: 151 }), null);
  assert.equal(estimateRealtimeCost(provider, model, { ...usage, totalTokens: 251 }), null);
  assert.equal(
    estimateRealtimeCost(provider, model, {
      ...usage,
      outputTextTokens: undefined,
      outputAudioTokens: undefined,
    }),
    null
  );
  assert.equal(hasRealtimePricing(provider, "gpt-realtime-mini"), false);
  assert.equal(estimateRealtimeCost(provider, "gpt-realtime-mini", usage), null);
});

test("cancelled Realtime usage is attributed and charged across key and team limits", async () => {
  const key = await createApiKey("realtime-priced", "realtime-priced");
  const team = createTeam({ name: "Realtime priced", maxBudgetUsd: 0.005, budgetDuration: "7d" });
  assignApiKeyBillingTeam(key.id, team.id);
  upsertKeyQuotaLimits(key.id, { monthlyAmountUsd: 0.005 });
  setBudget(key.id, { dailyLimitUsd: 0.005 });

  await recordRealtimeUsage({
    provider,
    model,
    keyInfo: { id: key.id },
    connectionId: "connection-1",
    usage,
  });

  const row = (await getUsageHistory({ provider, model })).find(
    (entry) => entry.apiKeyId === key.id
  );
  assert.equal(row?.success, false);
  assert.equal(row?.status, "cancelled");
  assert.equal(row?.calculatedCostUsd, amountUsd);
  assert.equal(row?.billingTeamId, team.id);
  assert.equal(row?.connectionId, "connection-1");

  const ledger = listLedgerEntries(key.id);
  assert.equal(ledger.length, 1);
  assert.equal(ledger[0].requestId, usage.responseId);
  assert.equal(ledger[0].success, false);
  assert.equal(ledger[0].amountUsd, amountUsd);
  assert.equal(ledger[0].tokensCacheRead, usage.cachedInputTokens);
  assert.equal(getKeyQuotaStatus(key.id).counters.monthlyAmountUsd, amountUsd);
  assert.equal(checkKeyQuota(key.id).dimension, "monthly");
  assert.equal(checkBudget(key.id).allowed, false);
  const limit = await getApiKeyUsageLimitStatus({
    id: key.id,
    usageLimitEnabled: true,
    dailyUsageLimitUsd: 0.005,
  });
  assert.equal(limit.dailySpentUsd, amountUsd);
  assert.equal(limit.dailyExceeded, true);
  assert.equal((await getTeamUsageLimitStatusForApiKey(key.id))?.blockReason, "cap_exceeded");
});

test("unknown Realtime cost blocks monetary limits even when chat prices exist", async () => {
  const key = await createApiKey("realtime-unknown", "realtime-unknown");
  const team = createTeam({ name: "Realtime unknown", maxBudgetUsd: 10, budgetDuration: "7d" });
  assignApiKeyBillingTeam(key.id, team.id);
  upsertKeyQuotaLimits(key.id, { monthlyAmountUsd: 10 });
  setBudget(key.id, { dailyLimitUsd: 10 });
  const { updatePricing } = await import("../../src/lib/db/settings/pricing.ts");
  await updatePricing({ openai: { [model]: { input: 1, output: 1 } } });

  await recordRealtimeUsage({
    provider,
    model,
    keyInfo: { id: key.id },
    connectionId: "connection-2",
    requestId: "missing-terminal-usage",
  });

  assert.deepEqual(listLedgerEntries(key.id), []);
  assert.equal(checkKeyQuota(key.id).dimension, "monthly");
  assert.equal(checkBudget(key.id).allowed, false);
  const limit = await getApiKeyUsageLimitStatus({
    id: key.id,
    usageLimitEnabled: true,
    dailyUsageLimitUsd: 10,
  });
  assert.equal(limit.dailySpentUsd, 0);
  assert.equal(limit.dailyHasUnpricedUsage, true);
  assert.equal(limit.dailyExceeded, true);
  assert.equal((await getTeamUsageLimitStatusForApiKey(key.id))?.blockReason, "unpriced_usage");
});

test("cancelled Realtime charges survive team usage retention", async (t) => {
  const key = await createApiKey("realtime-retained", "realtime-retained");
  const team = createTeam({ name: "Realtime retained", maxBudgetUsd: 0.005, budgetDuration: "7d" });
  const db = core.getDbInstance();
  db.prepare("UPDATE teams SET budget_reset_at = ? WHERE id = ?").run(
    "2026-01-08T00:00:00.000Z",
    team.id
  );
  assignApiKeyBillingTeam(key.id, team.id, "2026-01-01T00:00:00.000Z");
  const now = Date.parse("2026-01-02T18:00:00.000Z");
  const clock = t.mock.method(Date, "now", () => now);
  await recordRealtimeUsage({
    provider,
    model,
    keyInfo: { id: key.id },
    connectionId: "connection-3",
    usage,
  });
  clock.mock.restore();

  assert.equal((await rollupUsageHistoryBeforeDate("2026-01-03T00:00:00.000Z")).errors, 0);
  db.prepare("DELETE FROM usage_history WHERE api_key_id = ?").run(key.id);

  const limit = await getTeamUsageLimitStatusForApiKey(key.id, now);
  assert.equal(limit?.blockReason, "cap_exceeded");
  assert.equal(limit?.accountedCostUsd, amountUsd);
});

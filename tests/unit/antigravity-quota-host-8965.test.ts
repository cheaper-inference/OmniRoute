/**
 * #8965 follow-up — Antigravity quota reads go to the production host (cloudcode-pa) only.
 *
 * Quota RPCs (retrieveUserQuota, retrieveUserQuotaSummary, fetchAvailableModels) no longer try the
 * daily-cloudcode-pa runtime host or the sandbox host first: the Gemini CLI reads quota on
 * cloudcode-pa.googleapis.com only, and a third-party client on Google's internal build hosts is a
 * stronger anomaly signal than any polling cadence. Generation requests keep their own hosts
 * (see antigravity-generation-endpoint.test.ts).
 *
 * These tests stub globalThis.fetch and assert which host serves each quota RPC.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ag-host-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-ag-host-secret";

const core = await import("../../src/lib/db/core.ts");
const usageModule = await import("../../open-sse/services/usage.ts");
const { getUsageForProvider } = usageModule;

const originalFetch = globalThis.fetch;

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const RESET_IN_2_HOURS = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();
const RESET_IN_3_DAYS = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();

interface UsageResult {
  quotas: Record<
    string,
    {
      remainingPercentage?: number;
      resetAt: string | null;
      unlimited: boolean;
      quotaSource?: string;
    }
  >;
}

test("quota reads use the production host (cloudcode-pa) and never the daily host", async () => {
  core.resetDbInstance();

  const dailyCount = { value: 0 };
  const productionCount = { value: 0 };

  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url =
      typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;

    if (url.includes("daily-cloudcode-pa")) {
      dailyCount.value++;
      return { ok: false, status: 500, json: async () => ({}) } as Response;
    }

    if (url.includes("//cloudcode-pa.googleapis.com")) {
      productionCount.value++;

      if (url.includes("retrieveUserQuotaSummary")) {
        return {
          ok: true,
          json: async () => ({
            groups: [
              {
                displayName: "Gemini Models",
                buckets: [
                  {
                    bucketId: "gemini-weekly",
                    displayName: "Weekly Quota",
                    remainingFraction: 0.6,
                    resetTime: RESET_IN_3_DAYS,
                  },
                ],
              },
            ],
          }),
        } as Response;
      }

      if (url.includes("retrieveUserQuota")) {
        return {
          ok: true,
          json: async () => ({
            buckets: [
              {
                modelId: "gemini-3.8-flash-high",
                remainingFraction: 0.4,
                resetTime: RESET_IN_2_HOURS,
              },
            ],
          }),
        } as Response;
      }

      if (url.includes("fetchAvailableModels")) {
        return {
          ok: true,
          json: async () => ({
            models: {
              "gemini-3.8-flash-high": {
                quotaInfo: { remainingFraction: 1.0, resetTime: RESET_IN_2_HOURS },
              },
            },
          }),
        } as Response;
      }

      // subscription info
      return {
        ok: true,
        json: async () => ({
          cloudaicompanionProject: { id: "test-project" },
          tierId: "FREE",
          subscriptionType: "free",
        }),
      } as Response;
    }

    return { ok: false, status: 500, json: async () => ({}) } as Response;
  }) as typeof fetch;

  const connection = {
    id: "conn-host-8965",
    provider: "antigravity",
    accessToken: "fake-token-host-test-8965",
    providerSpecificData: { clientProfile: "cli" },
    projectId: "test-project",
  };

  const result = await getUsageForProvider(connection, {
    forceRefresh: true,
    includeWeeklySummary: true,
  });
  assert.ok(result && "quotas" in result, "should return quotas");
  const quotas = (result as UsageResult).quotas;

  // The per-model quota comes from retrieveUserQuota (the live source), served by cloudcode-pa.
  assert.ok(quotas["gemini-3.8-flash-high"], "gemini-3.8-flash-high quota present");
  assert.equal(quotas["gemini-3.8-flash-high"].quotaSource, "retrieveUserQuota");
  assert.equal(quotas["gemini-3.8-flash-high"].remainingPercentage, 40);
  assert.ok(quotas.gemini_weekly, "weekly group quota merged in");
  assert.equal(quotas.gemini_weekly.remainingPercentage, 60);

  assert.ok(productionCount.value > 0, "cloudcode-pa was called");
  assert.equal(dailyCount.value, 0, "daily-cloudcode-pa is never called for quota");
});

test("a daily-only server gives no quota: no fallback to the daily host", async () => {
  core.resetDbInstance();
  const hosts = new Set<string>();

  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = new URL(
      typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url
    );
    hosts.add(url.hostname);
    if (url.hostname === "daily-cloudcode-pa.googleapis.com") {
      return Response.json({
        buckets: [{ modelId: "gemini-3.8-flash-high", remainingFraction: 0.4 }],
      });
    }
    return new Response("fixture production failure", { status: 503 });
  }) as typeof fetch;

  const result = await getUsageForProvider(
    {
      id: "conn-host-daily-only",
      provider: "antigravity",
      accessToken: "fake-token-daily-only",
      providerSpecificData: { clientProfile: "cli" },
      projectId: "test-project",
    },
    { forceRefresh: true, includeWeeklySummary: true }
  );
  assert.ok(result);
  assert.deepEqual([...hosts], ["cloudcode-pa.googleapis.com"]);
});

test("quota RPC and summary go to the production host once each", async () => {
  const calls: Record<string, string[]> = { retrieveUserQuota: [], retrieveUserQuotaSummary: [] };
  globalThis.fetch = async (input) => {
    const url = new URL(typeof input === "string" || input instanceof URL ? input : input.url);
    const rpc = url.pathname.split(":").at(-1) || "";
    if (rpc in calls) {
      calls[rpc].push(url.hostname);
      if (rpc === "retrieveUserQuota") {
        return Response.json({
          buckets: [
            {
              modelId: "gemini-3.8-flash-high",
              remainingFraction: 0.4,
              resetTime: RESET_IN_2_HOURS,
            },
          ],
        });
      }
      return Response.json({
        groups: [
          {
            displayName: "Gemini Models",
            buckets: [
              {
                bucketId: "gemini-weekly",
                displayName: "Weekly Quota",
                remainingFraction: 0.6,
                resetTime: RESET_IN_3_DAYS,
              },
            ],
          },
        ],
      });
    }
    if (rpc === "fetchAvailableModels") {
      return Response.json({ models: {} });
    }
    return Response.json({ cloudaicompanionProject: "test-project", tierId: "FREE" });
  };

  const result = await getUsageForProvider(
    {
      id: "conn-quota-production-only",
      provider: "antigravity",
      accessToken: "quota-production-only-token",
      projectId: "test-project",
      providerSpecificData: { clientProfile: "cli" },
    },
    { forceRefresh: true, includeWeeklySummary: true }
  );
  assert.ok(result && "quotas" in result);
  const quotas = (result as UsageResult).quotas;
  assert.equal(quotas["gemini-3.8-flash-high"].quotaSource, "retrieveUserQuota");
  assert.equal(quotas["gemini-3.8-flash-high"].remainingPercentage, 40);
  assert.equal(quotas.gemini_weekly.remainingPercentage, 60);
  for (const hosts of Object.values(calls)) {
    assert.deepEqual(hosts, ["cloudcode-pa.googleapis.com"]);
  }
});

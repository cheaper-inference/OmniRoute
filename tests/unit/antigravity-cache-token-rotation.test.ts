/**
 * #22824: the two 24 h Antigravity caches (loadCodeAssist and the last weekly summary) are kept
 * per connection. The Google access token rotates about every hour, so a key built from the
 * token would lose both caches at each rotation: loadCodeAssist would be read again, and the
 * weekly windows would leave the routing cache until the next dashboard view.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ag-token-rotation-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-ag-token-rotation-secret";

const core = await import("../../src/lib/db/core.ts");
const { getUsageForProvider } = await import("../../open-sse/services/usage.ts");

const originalFetch = globalThis.fetch;
const RESET_IN_3_DAYS = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();
const RESET_IN_2_HOURS = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});
test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type UsageResult = { quotas?: Record<string, { remainingPercentage?: number }> };

function requestUrl(input: RequestInfo | URL): string {
  if (typeof input === "string") return input;
  if (input instanceof URL) return input.toString();
  return input.url;
}

function mockAntigravity() {
  const calls = { loadCodeAssist: 0, summary: 0 };
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = requestUrl(input);
    if (url.includes("loadCodeAssist")) {
      calls.loadCodeAssist++;
      return Response.json({ cloudaicompanionProject: "ag-rotation-project" });
    }
    if (url.includes("retrieveUserQuotaSummary")) {
      calls.summary++;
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
    if (url.includes("retrieveUserQuota")) {
      return Response.json({
        buckets: [
          { modelId: "gemini-3.8-flash-high", remainingFraction: 0.4, resetTime: RESET_IN_2_HOURS },
        ],
      });
    }
    if (url.includes("fetchAvailableModels")) {
      return Response.json({ models: {} });
    }
    throw new Error(`unexpected fetch: ${url}`);
  }) as typeof fetch;
  return calls;
}

test("a rotated access token reuses the connection's loadCodeAssist cache", async () => {
  const calls = mockAntigravity();
  const connection = {
    id: "ag-rotation-subscription",
    provider: "antigravity",
    projectId: "ag-rotation-project",
    providerSpecificData: { clientProfile: "cli" },
  };

  await getUsageForProvider({ ...connection, accessToken: "ya29.first-token-aaaaaaaa" });
  await getUsageForProvider({ ...connection, accessToken: "ya29.second-token-bbbbbbb" });

  assert.equal(calls.loadCodeAssist, 1, "the second token must not read loadCodeAssist again");
});

test("a re-authenticated connection on another project reads loadCodeAssist again", async () => {
  const calls = mockAntigravity();
  const connection = {
    id: "ag-rotation-reauth",
    provider: "antigravity",
    providerSpecificData: { clientProfile: "cli" },
  };

  await getUsageForProvider({
    ...connection,
    projectId: "ag-account-one",
    accessToken: "ya29.account-one-token",
  });
  await getUsageForProvider({
    ...connection,
    projectId: "ag-account-two",
    accessToken: "ya29.account-two-token",
  });

  assert.equal(calls.loadCodeAssist, 2);
});

test("the weekly windows survive a token rotation between a dashboard view and a background refresh", async () => {
  const calls = mockAntigravity();
  const connection = {
    id: "ag-rotation-weekly",
    provider: "antigravity",
    projectId: "ag-rotation-project",
    providerSpecificData: { clientProfile: "cli" },
  };

  const dashboard = (await getUsageForProvider(
    { ...connection, accessToken: "ya29.dashboard-token-1111" },
    { forceRefresh: true, includeWeeklySummary: true }
  )) as UsageResult;
  assert.equal(dashboard.quotas?.gemini_weekly?.remainingPercentage, 60);

  const background = (await getUsageForProvider(
    { ...connection, accessToken: "ya29.background-token-2222" },
    { forceRefresh: false }
  )) as UsageResult;

  assert.equal(calls.summary, 1, "a background refresh sends no summary RPC");
  assert.equal(
    background.quotas?.gemini_weekly?.remainingPercentage,
    60,
    "the weekly window is still known after the token rotated"
  );
});

test("a connection that had no dashboard view gets no weekly windows from another one", async () => {
  const calls = mockAntigravity();
  await getUsageForProvider(
    {
      id: "ag-rotation-viewed",
      provider: "antigravity",
      projectId: "ag-rotation-project",
      providerSpecificData: { clientProfile: "cli" },
      accessToken: "ya29.viewed-connection-token",
    },
    { forceRefresh: true, includeWeeklySummary: true }
  );

  const other = (await getUsageForProvider({
    id: "ag-rotation-never-viewed",
    provider: "antigravity",
    projectId: "ag-rotation-project",
    providerSpecificData: { clientProfile: "cli" },
    accessToken: "ya29.never-viewed-token",
  })) as UsageResult;

  assert.equal(calls.summary, 1);
  assert.equal(other.quotas?.gemini_weekly, undefined);
});

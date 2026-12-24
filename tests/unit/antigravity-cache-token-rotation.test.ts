/**
 * #22824: the two 24 h Antigravity caches (loadCodeAssist and the last weekly summary) are kept
 * per connection. The Google access token rotates about every hour, so a key built from the
 * token would lose both caches at each rotation: loadCodeAssist would be read again, and the
 * weekly windows would leave the routing cache until the next dashboard view. The account e-mail
 * is part of the key, so a re-authentication to another account does not read the old one.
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
const { createDefaultQuotaAutoPingDeps } = await import("../../src/lib/services/quotaAutoPing.ts");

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

type UsageResult = { plan?: string; quotas?: Record<string, { remainingPercentage?: number }> };
type MockAccount = { project: string; tier?: string };

function requestUrl(input: RequestInfo | URL): string {
  if (typeof input === "string") return input;
  if (input instanceof URL) return input.toString();
  return input.url;
}

function mockAntigravity(account: () => MockAccount = () => ({ project: "ag-rotation-project" })) {
  const calls = { loadCodeAssist: 0, summary: 0, lastQuotaProject: "" };
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = requestUrl(input);
    if (url.includes("loadCodeAssist")) {
      calls.loadCodeAssist++;
      const { project, tier } = account();
      return Response.json({
        cloudaicompanionProject: project,
        ...(tier && { currentTier: { name: tier } }),
      });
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
      if (typeof init?.body === "string") calls.lastQuotaProject = JSON.parse(init.body).project;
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

test("a connection re-authenticated to another account, with no saved project, reads its own caches", async () => {
  let account: MockAccount = { project: "ag-account-a-project", tier: "Ultra" };
  const calls = mockAntigravity(() => account);
  const connection = {
    id: "ag-rotation-other-account",
    provider: "antigravity",
    providerSpecificData: { clientProfile: "cli" },
  };

  const a = (await getUsageForProvider(
    { ...connection, email: "account-a@example.invalid", accessToken: "ya29.account-a-token" },
    { forceRefresh: true, includeWeeklySummary: true }
  )) as UsageResult;
  assert.equal(a.plan, "Ultra");
  assert.equal(a.quotas?.gemini_weekly?.remainingPercentage, 60);

  account = { project: "ag-account-b-project" };
  const b = (await getUsageForProvider({
    ...connection,
    email: "account-b@example.invalid",
    accessToken: "ya29.account-b-token",
  })) as UsageResult;

  assert.equal(calls.loadCodeAssist, 2, "account B reads its own loadCodeAssist");
  assert.equal(b.plan, "Free", "B does not get the plan of account A");
  assert.equal(calls.lastQuotaProject, "ag-account-b-project", "B's quota RPCs carry B's project");
  assert.equal(b.quotas?.gemini_weekly, undefined, "the weekly windows of A do not show on B");
});

test("the same account read with another e-mail casing keeps its loadCodeAssist cache", async () => {
  const calls = mockAntigravity();
  const connection = {
    id: "ag-rotation-email-casing",
    provider: "antigravity",
    providerSpecificData: { clientProfile: "cli" },
  };

  await getUsageForProvider({
    ...connection,
    email: "Same.Account@example.invalid",
    accessToken: "ya29.casing-token-one",
  });
  await getUsageForProvider({
    ...connection,
    email: " same.account@example.invalid ",
    accessToken: "ya29.casing-token-two",
  });

  assert.equal(calls.loadCodeAssist, 1);
});

test("the auto-ping reads its own caches after a re-authentication to another account", async () => {
  let account: MockAccount = { project: "ag-account-a-project", tier: "Ultra" };
  const calls = mockAntigravity(() => account);
  const { getAntigravityUsage } = createDefaultQuotaAutoPingDeps();
  const connection = {
    id: "ag-autoping-other-account",
    provider: "antigravity",
    providerSpecificData: { clientProfile: "cli" },
  };

  await getAntigravityUsage({
    ...connection,
    email: "account-a@example.invalid",
    accessToken: "ya29.autoping-a-token",
  });
  account = { project: "ag-account-b-project" };
  const b = (await getAntigravityUsage({
    ...connection,
    email: "account-b@example.invalid",
    accessToken: "ya29.autoping-b-token",
  })) as UsageResult;

  assert.equal(calls.loadCodeAssist, 2, "account B reads its own loadCodeAssist");
  assert.equal(b.plan, "Free", "B does not get the plan of account A");
  assert.equal(calls.lastQuotaProject, "ag-account-b-project", "B's quota RPCs carry B's project");
});

test("the auto-ping sees the weekly windows a dashboard view stored for the same account", async () => {
  mockAntigravity();
  const { getAntigravityUsage } = createDefaultQuotaAutoPingDeps();
  const connection = {
    id: "ag-autoping-weekly",
    provider: "antigravity",
    projectId: "ag-rotation-project",
    providerSpecificData: { clientProfile: "cli" },
    email: "weekly.account@example.invalid",
  };

  await getUsageForProvider(
    { ...connection, accessToken: "ya29.autoping-dashboard-token" },
    { forceRefresh: true, includeWeeklySummary: true }
  );
  const ping = (await getAntigravityUsage({
    ...connection,
    accessToken: "ya29.autoping-ping-token",
  })) as UsageResult;

  assert.equal(
    ping.quotas?.gemini_weekly?.remainingPercentage,
    60,
    "the gemini_weekly guard of the auto-ping has the dashboard's weekly window"
  );
});

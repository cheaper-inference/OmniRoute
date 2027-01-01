import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";

import { getWorkbuddyUsage } from "../../open-sse/services/usage/workbuddy.ts";
import { getUsageForProvider, USAGE_FETCHER_PROVIDERS } from "../../open-sse/services/usage.ts";
import { USAGE_SUPPORTED_PROVIDERS } from "../../open-sse/services/usage/supportedProviders.ts";

const USAGE_URL = "https://www.workbuddy.ai/v2/billing/meter/get-user-resource";

type QuotaRecord = {
  used: number;
  total: number;
  resetAt: string | null;
  unlimited: boolean;
};

type UsageResult = {
  plan?: string;
  quotas?: Record<string, QuotaRecord>;
  message?: string;
};

type Captured = {
  url: string;
  method?: string;
  headers: Record<string, string>;
  body: unknown;
};

function mockFetch(t: TestContext, status: number, body: unknown, calls: Captured[]) {
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request, init?: RequestInit) => {
    const headers: Record<string, string> = {};
    new Headers(init?.headers).forEach((value, key) => {
      headers[key.toLowerCase()] = value;
    });
    calls.push({
      url: String(input),
      method: init?.method,
      headers,
      body: init?.body ? JSON.parse(String(init.body)) : undefined,
    });
    return new Response(JSON.stringify(body), { status });
  });
}

// Double-wrapped Tencent billing payload: data.Response.Data.Accounts.
const LIVE_PAYLOAD = {
  code: 0,
  msg: "OK",
  data: {
    Response: {
      Data: {
        Accounts: [
          {
            PackageName: "WorkBuddy Pro Monthly",
            CycleStartTime: "2027-01-01T00:00:00Z",
            CycleEndTime: "2027-02-01T00:00:00Z",
            DeductionEndTime: 32503680000,
            CycleCapacitySize: "500",
            CycleCapacitySizePrecise: "500.00",
            CycleCapacityUsed: "12.5",
            CycleCapacityUsedPrecise: "12.50",
          },
          {
            PackageName: "Bonus Pack",
            CycleStartTime: "2027-01-01T00:00:00Z",
            CycleEndTime: "2027-01-15T00:00:00Z",
            DeductionEndTime: 1768435200,
            CapacitySize: 50,
            CapacitySizePrecise: "50",
            CapacityUsed: 1,
            CapacityUsedPrecise: "1",
          },
        ],
      },
    },
  },
};

test("workbuddy usage posts get-user-resource with product-code and maps Tencent accounts", async (t) => {
  const calls: Captured[] = [];
  mockFetch(t, 200, LIVE_PAYLOAD, calls);

  const result = (await getWorkbuddyUsage("wb-oauth-token", undefined, {
    userId: "u-1",
    enterpriseId: "e-1",
  })) as UsageResult;

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, USAGE_URL);
  assert.equal(calls[0].method, "POST");
  assert.deepEqual(calls[0].body, { PageNumber: 1, PageSize: 100 });
  assert.equal(calls[0].headers["authorization"], "Bearer wb-oauth-token");
  assert.equal(calls[0].headers["x-product-code"], "workbuddy");
  assert.equal(calls[0].headers["x-domain"], "www.workbuddy.ai");
  assert.equal(calls[0].headers["x-product"], "SaaS");
  assert.equal(calls[0].headers["x-user-id"], "u-1");
  assert.equal(calls[0].headers["x-enterprise-id"], "e-1");
  assert.equal(calls[0].headers["x-tenant-id"], "e-1");

  assert.equal(result.plan, "WorkBuddy Pro Monthly");
  assert.ok(result.quotas);
  // Refill package (CycleEndTime << DeductionEndTime) -> cadence key "Monthly".
  assert.deepEqual(result.quotas.Monthly, {
    used: 12.5,
    total: 500,
    resetAt: "2027-02-01T00:00:00.000Z",
    unlimited: false,
  });
  // Bonus pack -> soonest-expiry ordered "Bonus Pack 1".
  assert.deepEqual(result.quotas["Bonus Pack 1"], {
    used: 1,
    total: 50,
    resetAt: "2027-01-15T00:00:00.000Z",
    unlimited: false,
  });
});

test("workbuddy usage reports an empty Accounts payload as no credit package", async (t) => {
  const calls: Captured[] = [];
  mockFetch(t, 200, { code: 0, msg: "OK", data: { Response: { Data: { Accounts: [] } } } }, calls);
  const result = (await getWorkbuddyUsage("wb-oauth-token")) as UsageResult;
  assert.match(result.message ?? "", /No credit package found/);
  assert.equal(result.quotas, undefined);
});

test("workbuddy usage surfaces gateway code errors with msg", async (t) => {
  const calls: Captured[] = [];
  mockFetch(t, 200, { code: 12153, msg: "token format error" }, calls);
  const result = (await getWorkbuddyUsage("wb-oauth-token")) as UsageResult;
  assert.match(result.message ?? "", /WorkBuddy quota error: token format error/);
  assert.equal(result.quotas, undefined);
});

test("workbuddy usage treats 401/403 as invalid or expired credential", async (t) => {
  const calls: Captured[] = [];
  mockFetch(t, 401, { code: 401 }, calls);
  const result = (await getWorkbuddyUsage("wb-oauth-token")) as UsageResult;
  assert.match(result.message ?? "", /credential invalid or expired/);
});

test("workbuddy usage without an OAuth token returns a credential message and makes no call", async (t) => {
  const calls: Captured[] = [];
  mockFetch(t, 200, LIVE_PAYLOAD, calls);
  const result = (await getWorkbuddyUsage(undefined, "sk-api-key")) as UsageResult;
  assert.match(result.message ?? "", /OAuth connection/);
  assert.equal(calls.length, 0);
});

test("workbuddy is wired into the usage dispatcher and both registration lists", async (t) => {
  assert.ok((USAGE_FETCHER_PROVIDERS as readonly string[]).includes("workbuddy"));
  assert.ok(USAGE_SUPPORTED_PROVIDERS.includes("workbuddy"));
  const calls: Captured[] = [];
  mockFetch(t, 200, LIVE_PAYLOAD, calls);
  const result = (await getUsageForProvider({
    provider: "workbuddy",
    accessToken: "wb-oauth-token",
  } as Parameters<typeof getUsageForProvider>[0])) as UsageResult;
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, USAGE_URL);
  assert.equal(result.plan, "WorkBuddy Pro Monthly");
});

/**
 * OpenAdapter plan quota: GET /v1/usage → session / daily / weekly / monthly windows,
 * registration for Provider Limits, and the ranking `expiry-first` derives from it.
 */
import { afterEach, describe, it } from "node:test";
import assert from "node:assert/strict";

const { USAGE_FETCHER_PROVIDERS, getUsageForProvider } =
  await import("../../open-sse/services/usage.ts");
const { getOpenadapterUsage } = await import("../../open-sse/services/usage/openadapter.ts");
const { USAGE_SUPPORTED_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { isSupportedUsageConnection } = await import("../../src/lib/usage/providerLimits.ts");
const { convertUsageToQuotaInfo } = await import("../../open-sse/services/genericQuotaFetcher.ts");
const { resolveExpiryFirstConfig, scoreExpiryFirstQuota } =
  await import("../../open-sse/services/combo/quotaScoring.ts");

const USAGE_URL = "https://api.openadapter.in/v1/usage";
const NOW = Date.parse("2026-12-01T00:00:00.000Z");
const originalFetch = globalThis.fetch;

const PAYLOAD = {
  object: "usage",
  plan: { slug: "pro", name: "Pro" },
  limits: {
    day: { percent: 100, resets_at: "2026-12-01T12:00:00.000Z", remaining_percent: 0 },
    "5h": { percent: 10, resets_at: "2026-12-01T03:00:00.000Z", remaining_percent: 90 },
    week: { percent: 60, resets_at: "2026-12-03T00:00:00.000Z", remaining_percent: 40 },
    month: { percent: 25, resets_at: "2026-12-21T00:00:00.000Z", remaining_percent: 75 },
  },
  usage_percent: 25,
  remaining_percent: 75,
};

type Call = { url: string; authorization: string | null; redirect?: RequestRedirect };

function mockUpstream(body: unknown, status = 200): Call[] {
  const calls: Call[] = [];
  globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    calls.push({
      url: String(input),
      authorization: new Headers(init?.headers).get("authorization"),
      redirect: init?.redirect,
    });
    return new Response(typeof body === "string" ? body : JSON.stringify(body), {
      status,
      headers: { "content-type": "application/json" },
    });
  };
  return calls;
}

describe("OpenAdapter usage", () => {
  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it("is registered for quota fetching and Provider Limits", () => {
    assert.ok((USAGE_FETCHER_PROVIDERS as readonly string[]).includes("openadapter"));
    assert.ok((USAGE_SUPPORTED_PROVIDERS as readonly string[]).includes("openadapter"));
    assert.equal(
      isSupportedUsageConnection({ id: "c1", provider: "openadapter", authType: "apikey" }),
      true
    );
  });

  it("maps every window through getUsageForProvider and marks `day` display-only", async () => {
    const calls = mockUpstream(PAYLOAD);
    const usage = await getUsageForProvider({ provider: "openadapter", apiKey: "test-key" });

    assert.deepEqual(calls, [
      { url: USAGE_URL, authorization: "Bearer test-key", redirect: "error" },
    ]);
    const base = { total: 100, unlimited: false, isPercentageOnly: true };
    assert.deepEqual(usage, {
      plan: "OpenAdapter Pro",
      quotas: {
        session: {
          ...base,
          used: 10,
          remaining: 90,
          remainingPercentage: 90,
          resetAt: "2026-12-01T03:00:00.000Z",
          displayName: "5-hour window",
        },
        daily: {
          ...base,
          used: 100,
          remaining: 0,
          remainingPercentage: 0,
          resetAt: "2026-12-01T12:00:00.000Z",
          displayName: "Daily window",
          displayOnly: true,
        },
        weekly: {
          ...base,
          used: 60,
          remaining: 40,
          remainingPercentage: 40,
          resetAt: "2026-12-03T00:00:00.000Z",
          displayName: "Weekly window",
        },
        monthly: {
          ...base,
          used: 25,
          remaining: 75,
          remainingPercentage: 75,
          resetAt: "2026-12-21T00:00:00.000Z",
          displayName: "Monthly window",
        },
      },
    });
  });

  it("ignores the spent `day` window and gives expiry-first the nearest long reset", async () => {
    mockUpstream(PAYLOAD);
    const quota = convertUsageToQuotaInfo(await getOpenadapterUsage("test-key"), {
      provider: "openadapter",
    });

    assert.equal(quota?.limitReached, false);
    const { score } = scoreExpiryFirstQuota(quota, resolveExpiryFirstConfig({}), NOW);
    // 40% left on the weekly window, 48 hours before it resets.
    assert.ok(Math.abs(score - 0.4 / 48) < 1e-9, `score was ${score}`);
  });

  it("reports the limit as reached once a routing window is spent", async () => {
    mockUpstream({
      ...PAYLOAD,
      limits: {
        ...PAYLOAD.limits,
        week: { ...PAYLOAD.limits.week, percent: 100, remaining_percent: 0 },
      },
    });
    const quota = convertUsageToQuotaInfo(await getOpenadapterUsage("test-key"), {
      provider: "openadapter",
    });
    assert.equal(quota?.limitReached, true);
  });

  it("derives the remainder from `percent` and skips a window without numbers", async () => {
    mockUpstream({
      limits: {
        "5h": { percent: null, resets_at: null },
        week: { percent: 30, resets_at: "2026-12-03T00:00:00.000Z" },
      },
    });
    const usage = (await getOpenadapterUsage("test-key")) as {
      plan: string;
      quotas: Record<string, { remainingPercentage?: number }>;
    };
    assert.equal(usage.plan, "OpenAdapter");
    assert.deepEqual(Object.keys(usage.quotas), ["weekly"]);
    assert.equal(usage.quotas.weekly.remainingPercentage, 70);
  });

  for (const status of [401, 500]) {
    it(`cancels the unread body of an HTTP ${status} response`, async () => {
      let calls = 0;
      let cancelled = 0;
      globalThis.fetch = async () => {
        calls += 1;
        return new Response(new ReadableStream({ cancel: () => void (cancelled += 1) }), {
          status,
        });
      };

      await getOpenadapterUsage("test-key");

      assert.equal(calls, 1);
      assert.equal(cancelled, 1);
    });
  }

  it("does not call upstream without a key", async () => {
    const calls = mockUpstream(PAYLOAD);
    assert.deepEqual(await getOpenadapterUsage("  "), {
      plan: "OpenAdapter",
      message: "OpenAdapter API key not available.",
    });
    assert.equal(calls.length, 0);
  });

  it("does not send the key to OpenAdapter when the connection uses another host", async () => {
    const calls = mockUpstream(PAYLOAD);
    const usage = await getUsageForProvider({
      provider: "openadapter",
      apiKey: "test-key",
      providerSpecificData: { baseUrl: "https://gateway.example.com/v1" },
    });
    assert.deepEqual(usage, {
      plan: "OpenAdapter",
      message: "OpenAdapter usage is not available for a custom base URL.",
    });
    assert.equal(calls.length, 0);
  });

  it("still reads usage when the base URL is OpenAdapter's own host", async () => {
    const calls = mockUpstream(PAYLOAD);
    await getUsageForProvider({
      provider: "openadapter",
      apiKey: "test-key",
      providerSpecificData: { baseUrl: "https://api.openadapter.in/v1/chat/completions" },
    });
    assert.deepEqual(
      calls.map((call) => call.url),
      [USAGE_URL]
    );
  });

  for (const [name, status, body, message] of [
    ["a rejected key", 401, { error: "x" }, "OpenAdapter rejected the API key."],
    ["an upstream error", 500, { error: "x" }, "OpenAdapter usage returned HTTP 500."],
    ["a non-JSON body", 200, "<html>", "OpenAdapter usage request failed."],
    ["no limits", 200, {}, "OpenAdapter did not report any quota window for this key."],
  ] as const) {
    it(`returns only a message for ${name}`, async () => {
      const calls = mockUpstream(body, status);
      assert.deepEqual(await getOpenadapterUsage("test-key"), { plan: "OpenAdapter", message });
      assert.equal(calls.length, 1);
    });
  }
});

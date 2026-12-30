import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omni-umans-usage-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const coreDb = await import("../../src/lib/db/core.ts");
const quotaCache = await import("../../src/domain/quotaCache.ts");
const { UMANS_WALLET_SUMMARY_URL, getUmansUsage, isUmansBaseUrl, isUmansQuotaConnection } =
  await import("../../open-sse/services/usage/umans.ts");
const { getUsageForProvider } = await import("../../open-sse/services/usage.ts");
const { supportsProviderQuota } = await import("../../src/shared/utils/providerQuotaVisibility.ts");
const { parseQuotaData } =
  await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/quotaParsing.ts");
const { normalizePlanTier } =
  await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/utils.tsx");

const originalFetch = globalThis.fetch;

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  coreDb.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function mockJsonFetch(body: unknown, status = 200) {
  const calls: Array<{ url: string; auth: string | null; redirect: RequestRedirect | undefined }> =
    [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    const headers = new Headers(init?.headers);
    calls.push({ url, auth: headers.get("authorization"), redirect: init?.redirect });
    return new Response(typeof body === "string" ? body : JSON.stringify(body), {
      status,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
  return calls;
}

test("isUmansBaseUrl matches api.code.umans.ai and rejects unrelated or credentialed URLs", () => {
  assert.equal(isUmansBaseUrl("https://api.code.umans.ai/v1"), true);
  assert.equal(isUmansBaseUrl("https://api.code.umans.ai"), true);
  assert.equal(isUmansBaseUrl("HTTPS://API.CODE.UMANS.AI./v1"), true);

  assert.equal(isUmansBaseUrl("https://app.umans.ai/api/v1/wallet/summary"), false);
  assert.equal(isUmansBaseUrl("https://evil.api.code.umans.ai/v1"), false);
  assert.equal(isUmansBaseUrl("https://user:pass@api.code.umans.ai/v1"), false);
  assert.equal(isUmansBaseUrl("ftp://api.code.umans.ai/v1"), false);
  assert.equal(isUmansBaseUrl("not-a-url"), false);
  assert.equal(isUmansBaseUrl(null), false);
});

test("isUmansQuotaConnection and supportsProviderQuota recognize Umans compatible nodes", () => {
  const openaiNodeId = "openai-compatible-chat-umans-1";
  const anthropicNodeId = "anthropic-compatible-umans-2";

  assert.equal(
    isUmansQuotaConnection({
      provider: openaiNodeId,
      providerSpecificData: { baseUrl: "https://api.code.umans.ai/v1" },
    }),
    true
  );
  assert.equal(
    supportsProviderQuota(openaiNodeId, {
      provider: openaiNodeId,
      providerSpecificData: { baseUrl: "https://api.code.umans.ai/v1" },
    }),
    true
  );
  assert.equal(
    supportsProviderQuota(anthropicNodeId, {
      provider: anthropicNodeId,
      providerSpecificData: { baseUrl: "https://api.code.umans.ai" },
    }),
    true
  );
  assert.equal(
    supportsProviderQuota(openaiNodeId, {
      provider: openaiNodeId,
      providerSpecificData: { baseUrl: "https://api.openai.com/v1" },
    }),
    false
  );
  assert.equal(isUmansQuotaConnection({ provider: openaiNodeId }), false);
  assert.equal(
    isUmansQuotaConnection({
      provider: "openai",
      providerSpecificData: { baseUrl: "https://api.code.umans.ai/v1" },
    }),
    false
  );
  assert.equal(
    supportsProviderQuota("openai", {
      provider: "openai",
      providerSpecificData: { baseUrl: "https://api.code.umans.ai/v1" },
    }),
    false
  );
});

test("getUmansUsage converts fractional cents to USD and parses as a display-only USD credits row", async () => {
  const calls = mockJsonFetch({
    wallet: { owner: "user" },
    balance: { balanceCents: 2634.605921, funded: true, asOf: "2026-12-26T19:05:56.653Z" },
  });

  const usage = await getUmansUsage("sk-test-key");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, UMANS_WALLET_SUMMARY_URL);
  assert.equal(calls[0].auth, "Bearer sk-test-key");
  assert.equal(calls[0].redirect, "manual");

  assert.ok("quotas" in usage);
  assert.equal(usage.plan, "Wallet");
  assert.equal(normalizePlanTier(usage.plan).label, "Wallet");
  assert.equal(normalizePlanTier(usage.plan).key, "unknown");
  assert.equal(usage.quotas.balance.remaining, 26.35);
  assert.equal(usage.quotas.balance.currency, "USD");
  assert.equal(usage.quotas.balance.remainingPercentage, 100);
  assert.equal(usage.quotas.balance.displayOnly, true);
  assert.equal(usage.quotas.balance.displayName, "Wallet Balance");

  const parsed = parseQuotaData("openai-compatible-chat-umans", usage) as Array<{
    isCredits?: boolean;
    currency?: string;
    creditCount?: number;
    displayName?: string;
    remainingPercentage?: number;
  }>;
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].isCredits, true);
  assert.equal(parsed[0].currency, "USD");
  assert.equal(parsed[0].creditCount, 26.35);
  assert.equal(parsed[0].displayName, "Wallet Balance");
  assert.equal(parsed[0].remainingPercentage, 100);
});

test("getUmansUsage handles negative/unfunded balances without marking routing exhausted", async () => {
  mockJsonFetch({
    wallet: { owner: "organization" },
    balance: { balanceCents: -350.4, funded: true },
  });
  const negative = await getUmansUsage("sk-org");
  assert.ok("quotas" in negative);
  assert.equal(negative.plan, "Org Wallet");
  assert.equal(normalizePlanTier(negative.plan).label, "Org Wallet");
  assert.equal(normalizePlanTier(negative.plan).key, "unknown");
  assert.equal(negative.quotas.balance.remaining, -3.5);
  assert.equal(negative.quotas.balance.remainingPercentage, 0);
  assert.equal(negative.quotas.balance.displayOnly, true);

  // Display-only wallet balances must never park a funded connection out of routing.
  const connId = "conn-umans-negative";
  const providerId = "openai-compatible-chat-umans";
  quotaCache.setQuotaCache(connId, providerId, negative.quotas, {});
  assert.equal(quotaCache.isQuotaExhaustedForRequest(connId, providerId, "umans-coder"), false);

  const parsedNeg = parseQuotaData(providerId, negative) as Array<{
    isCredits?: boolean;
    creditCount?: number;
    remainingPercentage?: number;
  }>;
  assert.equal(parsedNeg[0].isCredits, true);
  assert.equal(parsedNeg[0].creditCount, -3.5);
  assert.equal(parsedNeg[0].remainingPercentage, 0);

  mockJsonFetch({
    wallet: { owner: "user" },
    balance: { balanceCents: 0, funded: false },
  });
  const unfunded = await getUmansUsage("sk-empty");
  assert.ok("quotas" in unfunded);
  assert.equal(unfunded.plan, "Unfunded");
  assert.equal(normalizePlanTier(unfunded.plan).label, "Unfunded");
  assert.equal(normalizePlanTier(unfunded.plan).key, "unknown");
  assert.equal(unfunded.quotas.balance.remaining, 0);
  assert.equal(unfunded.quotas.balance.remainingPercentage, 0);
  assert.equal(unfunded.quotas.balance.displayOnly, true);
});

test("parseGeneric preserves resetAt on balance-only currency rows", () => {
  const resetAt = "2027-01-01T00:00:00.000Z";
  const parsed = parseQuotaData("command-code", {
    quotas: {
      credits: {
        used: 0,
        total: 0,
        remaining: 12.5,
        remainingPercentage: 100,
        resetAt,
        unlimited: false,
        currency: "USD",
        displayName: "Credits",
      },
    },
  }) as Array<{ isCredits?: boolean; creditCount?: number; resetAt?: string | null }>;
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].isCredits, true);
  assert.equal(parsed[0].creditCount, 12.5);
  assert.equal(parsed[0].resetAt, resetAt);
});

test("getUmansUsage handles missing key, auth errors, 404, missing balance, and network failure", async () => {
  const noKey = await getUmansUsage("");
  assert.ok("message" in noKey);

  mockJsonFetch({}, 401);
  assert.deepEqual(await getUmansUsage("sk-bad"), {
    message: "Umans API key invalid or revoked.",
  });

  mockJsonFetch({}, 404);
  assert.deepEqual(await getUmansUsage("sk-plan"), {
    message: "No Umans wallet found for this API key.",
  });

  mockJsonFetch({ wallet: { owner: "organization" }, scope: "key" }, 200);
  assert.deepEqual(await getUmansUsage("sk-sa"), {
    message: "This Umans key does not expose wallet balance.",
  });

  mockJsonFetch("not-json", 200);
  assert.deepEqual(await getUmansUsage("sk-bad-json"), {
    message: "Umans wallet API returned invalid JSON.",
  });

  globalThis.fetch = (async () => {
    throw new Error("ECONNREFUSED https://secret-internal-host");
  }) as typeof fetch;
  assert.deepEqual(await getUmansUsage("sk-net"), {
    message: "Umans wallet API unreachable.",
  });
});

test("getUsageForProvider dispatches Umans compatible nodes and preserves explicit quotaEndpoint", async () => {
  const calls = mockJsonFetch({
    wallet: { owner: "user" },
    balance: { balanceCents: 1000, funded: true },
  });

  const umansResult = (await getUsageForProvider({
    provider: "openai-compatible-chat-umans",
    apiKey: "sk-live",
    providerSpecificData: { baseUrl: "https://api.code.umans.ai/v1" },
  })) as { plan?: string; quotas?: { balance?: { remaining?: number } } };

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, UMANS_WALLET_SUMMARY_URL);
  assert.equal(umansResult.plan, "Wallet");
  assert.equal(umansResult.quotas?.balance?.remaining, 10);

  // Explicit operator-configured quotaEndpoint takes precedence over auto-detection.
  const customResult = (await getUsageForProvider({
    provider: "openai-compatible-chat-umans",
    apiKey: "sk-live",
    providerSpecificData: {
      baseUrl: "https://api.code.umans.ai/v1",
      quotaEndpoint: {
        url: "http://169.254.169.254/latest",
        quotas: { credits: { remaining: "$.credits" } },
      },
    },
  })) as { message?: string };
  assert.match(customResult.message || "", /blocked/i);
});

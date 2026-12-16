/**
 * Groq and Vercel AI Gateway quota tracking.
 *
 * Groq has no quota endpoint. Rate limits ride on response headers of the
 * models list (requests per day and tokens per minute). A missing header is
 * "no sample", not a remaining of 0.
 *
 * Vercel AI Gateway credits (GET /v1/credits) use a 200 body of
 * { balance, total_used, token_pass? } and a 401 for a bad key. A zero
 * balance is an unfunded account, not an authentication failure.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { getUsageForProvider } from "../../open-sse/services/usage.ts";
import { USAGE_FETCHER_PROVIDERS } from "../../open-sse/services/usage/fetcherProviders.ts";
import { USAGE_SUPPORTED_PROVIDERS } from "../../open-sse/services/usage/supportedProviders.ts";
import { isSupportedUsageConnection } from "../../src/lib/usage/providerLimits.ts";
import { parseQuotaData } from "../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/quotaParsing.ts";

const originalFetch = globalThis.fetch;

type Quota = {
  used?: number;
  total?: number;
  remaining?: number;
  remainingPercentage?: number;
  resetAt?: string | null;
  unlimited?: boolean;
  currency?: string;
  displayName?: string;
};
type UsageResult = {
  message?: string;
  plan?: string;
  quotas?: Record<string, Quota>;
};
type Captured = { url: string; authorization: string | null };

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

function installFetch(handler: (url: string) => Response | Promise<Response>): {
  calls: Captured[];
} {
  const calls: Captured[] = [];
  globalThis.fetch = (async (input: string | URL | Request, init: RequestInit = {}) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    const headers = new Headers(init.headers);
    if (input instanceof Request) {
      input.headers.forEach((value, key) => {
        if (!headers.has(key)) headers.set(key, value);
      });
    }
    calls.push({ url, authorization: headers.get("authorization") });
    return handler(url);
  }) as typeof fetch;
  return { calls };
}

function jsonResponse(status: number, body: unknown, headers?: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", ...(headers ?? {}) },
  });
}

function groqHeaders(partial: Record<string, string>): Record<string, string> {
  return partial;
}

test("groq and vercel-ai-gateway are registered for the quota tracker", () => {
  for (const id of ["groq", "vercel-ai-gateway"]) {
    assert.ok(
      (USAGE_FETCHER_PROVIDERS as readonly string[]).includes(id),
      `${id} missing from USAGE_FETCHER_PROVIDERS`
    );
    assert.ok(
      USAGE_SUPPORTED_PROVIDERS.includes(id),
      `${id} missing from USAGE_SUPPORTED_PROVIDERS`
    );
    assert.equal(
      isSupportedUsageConnection({ id: "c1", provider: id, authType: "apikey" }),
      true,
      `${id} apikey connections must pass the Provider Limits gate`
    );
  }
});

test("groq reads per-connection rate-limit headers and does not treat a missing header as zero", async () => {
  const { calls } = installFetch(() =>
    jsonResponse(
      200,
      { data: [] },
      groqHeaders({
        "x-ratelimit-limit-requests": "14400",
        "x-ratelimit-remaining-requests": "14370",
        "x-ratelimit-reset-requests": "2m59.56s",
        // remaining-tokens intentionally absent: must not become "0 remaining"
        "x-ratelimit-limit-tokens": "18000",
      })
    )
  );

  const result = (await getUsageForProvider({
    provider: "groq",
    apiKey: "gsk-test",
  })) as UsageResult;

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.groq.com/openai/v1/models");
  assert.equal(calls[0].authorization, "Bearer gsk-test");

  const requests = result.quotas?.requests_per_day;
  assert.ok(requests, "requests-per-day window present");
  assert.equal(requests.total, 14400);
  assert.equal(requests.remaining, 14370);
  assert.equal(requests.used, 30);
  assert.ok((requests.remainingPercentage ?? 0) > 90);

  const resetMs = requests.resetAt ? Date.parse(requests.resetAt) - Date.now() : NaN;
  assert.ok(resetMs > 170_000 && resetMs < 190_000, `reset ${requests.resetAt} not ~2m59.56s`);

  assert.equal(
    result.quotas?.tokens_per_minute,
    undefined,
    "a missing remaining-tokens header must not be reported as an exhausted token window"
  );
  assert.equal(result.message, undefined);
});

test("groq remaining 0 is an exhausted sample, and no headers at all is not", async () => {
  installFetch(() =>
    jsonResponse(
      200,
      { data: [] },
      {
        "x-ratelimit-limit-requests": "1000",
        "x-ratelimit-remaining-requests": "0",
        "x-ratelimit-reset-requests": "7.66s",
        "x-ratelimit-limit-tokens": "8000",
        "x-ratelimit-remaining-tokens": "0",
        "x-ratelimit-reset-tokens": "7.66s",
      }
    )
  );

  const exhausted = (await getUsageForProvider({
    provider: "groq",
    apiKey: "gsk-empty",
  })) as UsageResult;
  assert.equal(exhausted.quotas?.requests_per_day?.remaining, 0);
  assert.equal(exhausted.quotas?.requests_per_day?.remainingPercentage, 0);
  assert.equal(exhausted.quotas?.tokens_per_minute?.remaining, 0);
  assert.equal(exhausted.quotas?.tokens_per_minute?.remainingPercentage, 0);
  assert.equal(exhausted.message, undefined);

  installFetch(() => jsonResponse(200, { data: [] }));
  const absent = (await getUsageForProvider({
    provider: "groq",
    apiKey: "gsk-fresh",
  })) as UsageResult;
  assert.match(absent.message ?? "", /No rate-limit data/);
  assert.equal(Object.keys(absent.quotas ?? {}).length, 0);
  for (const quota of Object.values(absent.quotas ?? {})) {
    assert.notEqual(quota.remainingPercentage, 0);
  }
});

test("groq authentication failure is not reported as an exhausted quota", async () => {
  installFetch(() => jsonResponse(401, { error: { message: "invalid api key" } }));
  const result = (await getUsageForProvider({
    provider: "groq",
    apiKey: "gsk-bad",
  })) as UsageResult;
  assert.match(result.message ?? "", /authentication failed/i);
  assert.equal(Object.keys(result.quotas ?? {}).length, 0);
});

test("vercel 401 is an authentication failure, not an unfunded account", async () => {
  const { calls } = installFetch(() => jsonResponse(401, { error: { message: "Unauthorized" } }));
  const result = (await getUsageForProvider({
    provider: "vercel-ai-gateway",
    apiKey: "vck-bad",
  })) as UsageResult;

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://ai-gateway.vercel.sh/v1/credits");
  assert.equal(calls[0].authorization, "Bearer vck-bad");
  assert.match(result.message ?? "", /authentication failed/i);
  assert.doesNotMatch(result.message ?? "", /unfunded|no credit/i);
  assert.equal(Object.keys(result.quotas ?? {}).length, 0);
  assert.equal(parseQuotaData("vercel-ai-gateway", result).length, 0);
});

test("vercel zero balance is unfunded, and a positive balance is a credit row", async () => {
  installFetch(() => jsonResponse(200, { balance: "0.00", total_used: "0.00", token_pass: null }));
  const unfunded = (await getUsageForProvider({
    provider: "vercel-ai-gateway",
    apiKey: "vck-empty",
  })) as UsageResult;
  assert.match(unfunded.message ?? "", /unfunded|no credit/i);
  assert.doesNotMatch(unfunded.message ?? "", /authentication/i);
  assert.equal(unfunded.quotas?.balance?.remaining, 0);
  assert.equal(unfunded.quotas?.balance?.remainingPercentage, 0);
  // The card shows the sentence instead of a generic 0% bar.
  assert.equal(parseQuotaData("vercel-ai-gateway", unfunded).length, 0);

  installFetch(() =>
    jsonResponse(200, {
      balance: "95.50",
      total_used: "4.50",
      token_pass: { remaining: "12.34", resets_at: "2026-12-01T00:00:00.000Z" },
    })
  );
  const funded = (await getUsageForProvider({
    provider: "vercel-ai-gateway",
    apiKey: "vck-funded",
  })) as UsageResult;
  assert.equal(funded.message, undefined);
  assert.equal(funded.quotas?.balance?.remaining, 95.5);
  assert.equal(funded.quotas?.balance?.remainingPercentage, 100);
  assert.equal(funded.quotas?.token_pass?.remaining, 12.34);
  assert.equal(funded.quotas?.token_pass?.resetAt, "2026-12-01T00:00:00.000Z");
  assert.ok((funded.quotas?.token_pass?.remainingPercentage ?? 0) > 0);

  const rows = parseQuotaData("vercel-ai-gateway", funded) as Array<{
    name?: string;
    isCredits?: boolean;
    currency?: string;
    creditCount?: number;
  }>;
  const balance = rows.find((row) => row.name === "balance");
  assert.equal(balance?.isCredits, true);
  assert.equal(balance?.currency, "USD");
  assert.equal(balance?.creditCount, 95.5);
});

test("vercel 402 is unfunded and 403 is neither unfunded nor an authentication failure", async () => {
  installFetch(() => jsonResponse(402, { error: { message: "Insufficient credits" } }));
  const unpaid = (await getUsageForProvider({
    provider: "vercel-ai-gateway",
    apiKey: "vck-402",
  })) as UsageResult;
  assert.match(unpaid.message ?? "", /unfunded|no credit/i);
  assert.doesNotMatch(unpaid.message ?? "", /authentication/i);
  assert.equal(unpaid.quotas?.balance?.remainingPercentage, 0);

  installFetch(() => jsonResponse(403, { error: { message: "customer_verification_required" } }));
  const forbidden = (await getUsageForProvider({
    provider: "vercel-ai-gateway",
    apiKey: "vck-403",
  })) as UsageResult;
  assert.match(forbidden.message ?? "", /403/);
  assert.doesNotMatch(forbidden.message ?? "", /authentication failed/i);
  assert.doesNotMatch(forbidden.message ?? "", /unfunded|no credit/i);
  assert.equal(Object.keys(forbidden.quotas ?? {}).length, 0);
});

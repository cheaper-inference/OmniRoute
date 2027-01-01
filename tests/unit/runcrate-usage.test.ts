/**
 * tests/unit/runcrate-usage.test.ts
 *
 * Runcrate usage fetcher (`open-sse/services/usage/runcrate.ts`) wired into
 * the usage dispatch + Provider Limits allowlists.
 *
 * Balance lives on the INFRASTRUCTURE host: GET https://www.runcrate.ai/api/v1/billing/balance
 * (Bearer, schema `Balance`) — NOT on the inference host api.runcrate.ai/v1.
 * The balance is a USD prepaid wallet: remaining = `creditsBalance`, no reset.
 */

import { describe, it, after, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const { __testing, USAGE_FETCHER_PROVIDERS, getUsageForProvider } =
  await import("../../open-sse/services/usage.ts");
const { USAGE_SUPPORTED_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { isSupportedUsageConnection } = await import("../../src/lib/usage/providerLimits.ts");
const { getRuncrateUsage } = __testing;
const { shutdownDbInstance } = await import("../../src/lib/db/core.ts");

const originalFetch = globalThis.fetch;
const REPO_ROOT = path.resolve(import.meta.dirname, "../..");

type QuotaShape = {
  used: number;
  total: number;
  remaining?: number;
  remainingPercentage?: number;
  resetAt: string | null;
  currency?: string;
  unlimited?: boolean;
  displayName?: string;
};

type UsageResult = {
  plan?: string;
  message?: string;
  quotas?: Record<string, QuotaShape>;
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

// Documented 200 shape of GET https://www.runcrate.ai/api/v1/billing/balance:
// the spec (required: ["data"]) wraps schema `Balance` in an envelope, so the
// payload is `{ data: { creditsBalance, activeUsageCost, ... } }`.
const BALANCE_PAYLOAD = {
  data: {
    creditsBalance: 42.5,
    activeUsageCost: 1.25,
    floating_balance_usd: 41.25,
    burn_usd_per_hour: 0.5,
    runway_hours: 82.5,
  },
};

after(async () => {
  await shutdownDbInstance();
});

describe("Runcrate usage", () => {
  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it("registers runcrate in the usage fetcher + supported allowlists", () => {
    assert.ok((USAGE_FETCHER_PROVIDERS as readonly string[]).includes("runcrate"));
    assert.ok((USAGE_SUPPORTED_PROVIDERS as readonly string[]).includes("runcrate"));
    assert.equal(
      isSupportedUsageConnection({
        id: "conn-rc",
        provider: "runcrate",
        authType: "apikey",
      }),
      true
    );
  });

  it("maps the prepaid USD balance from the documented payload on the infra host", async () => {
    const seen: Array<{ url: string; auth: string | null; ua: string | null }> = [];
    globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const headers = new Headers(init?.headers);
      seen.push({
        url: String(input),
        auth: headers.get("authorization"),
        ua: headers.get("user-agent"),
      });
      return jsonResponse(BALANCE_PAYLOAD);
    };

    const r = (await getRuncrateUsage("rc_live_test")) as UsageResult;

    assert.equal(seen.length, 1);
    // The balance endpoint is on the infrastructure host, not api.runcrate.ai.
    assert.equal(seen[0].url, "https://www.runcrate.ai/api/v1/billing/balance");
    assert.equal(seen[0].auth, "Bearer rc_live_test");
    // Browser-shaped UA (Mozilla/5.0, repo precedent) is sent unconditionally
    // because Cloudflare blocks bare fetchers with error 1010.
    assert.ok(seen[0].ua?.startsWith("Mozilla/5.0 ("), String(seen[0].ua));
    assert.ok(seen[0].ua?.includes("Chrome/149.0.0.0"), String(seen[0].ua));

    assert.ok(r.quotas?.balance, `expected balance quota, got: ${JSON.stringify(r)}`);
    assert.equal(r.quotas!.balance!.remaining, 42.5);
    assert.equal(r.quotas!.balance!.currency, "USD");
    assert.equal(r.quotas!.balance!.resetAt, null);
    assert.equal(r.quotas!.balance!.unlimited, true);
    assert.equal(r.quotas!.balance!.remainingPercentage, 100);
    // Units travel in the displayName — the dashboard won't explain the wallet.
    assert.equal(r.quotas!.balance!.displayName, "Prepaid balance (USD)");
    assert.match(r.plan || "", /Runcrate/i);
  });

  // Regression (RC-1): the spec wraps `Balance` in `{ data: ... }`. Handing the
  // top-level object to the shaper silently dropped the balance.
  it("unwraps the spec envelope: a { data: Balance } 200 yields quotas.balance.remaining", async () => {
    globalThis.fetch = async () =>
      jsonResponse({
        data: {
          creditsBalance: 137.25,
          activeUsageCost: 3.5,
          floating_balance_usd: 133.75,
          burn_usd_per_hour: 0.9,
          runway_hours: 148.6,
        },
      });
    const r = (await getRuncrateUsage("rc_live_test")) as UsageResult;
    assert.equal(r.message, undefined, `expected a balance, got: ${JSON.stringify(r)}`);
    assert.equal(r.quotas?.balance?.remaining, 137.25);
    assert.equal(r.quotas?.balance?.currency, "USD");
  });

  it("surfaces a zero balance as an unfunded wallet, not an auth failure", async () => {
    globalThis.fetch = async () =>
      jsonResponse({
        data: { creditsBalance: 0, activeUsageCost: 0, floating_balance_usd: 0 },
      });
    const r = (await getRuncrateUsage("rc_live_test")) as UsageResult;
    assert.equal(r.message, undefined);
    assert.equal(r.quotas!.balance!.remaining, 0);
    assert.equal(r.quotas!.balance!.remainingPercentage, 0);
  });

  it("dispatches getUsageForProvider('runcrate', ...) to the fetcher", async () => {
    globalThis.fetch = async () => jsonResponse(BALANCE_PAYLOAD);
    const r = (await getUsageForProvider({
      id: "conn-rc",
      provider: "runcrate",
      apiKey: "rc_live_test",
    } as Parameters<typeof getUsageForProvider>[0])) as UsageResult;
    assert.equal(r.quotas?.balance?.remaining, 42.5);
  });

  it("returns the key-rejected message on 401", async () => {
    globalThis.fetch = async () =>
      jsonResponse({ error: { code: "unauthorized", message: "bad key" } }, 401);
    const r = (await getRuncrateUsage("rc_live_test")) as UsageResult;
    assert.equal(
      r.message,
      "Runcrate connected. The API key was rejected — reconnect or rotate the key."
    );
    assert.equal(r.quotas, undefined);
  });

  it("names the Cloudflare block when 403 carries a Cloudflare body", async () => {
    globalThis.fetch = async () =>
      new Response("<html><title>Attention Required! | Cloudflare</title>error 1010</html>", {
        status: 403,
        headers: { "content-type": "text/html" },
      });
    const r = (await getRuncrateUsage("rc_live_test")) as UsageResult;
    assert.equal(
      r.message,
      "Runcrate blocked the request at Cloudflare (error 1010), likely User-Agent based."
    );
    assert.equal(r.quotas, undefined);
  });

  it("returns the key-rejected message on a non-Cloudflare 403", async () => {
    globalThis.fetch = async () =>
      jsonResponse({ error: { code: "unauthorized", message: "forbidden" } }, 403);
    const r = (await getRuncrateUsage("rc_live_test")) as UsageResult;
    assert.equal(
      r.message,
      "Runcrate connected. The API key was rejected — reconnect or rotate the key."
    );
    assert.equal(r.quotas, undefined);
  });

  it("returns the HTTP status message on 500", async () => {
    globalThis.fetch = async () =>
      jsonResponse({ error: { code: "internal_error", message: "boom" } }, 500);
    const r = (await getRuncrateUsage("rc_live_test")) as UsageResult;
    assert.equal(r.message, "Runcrate usage API returned HTTP 500.");
    assert.equal(r.quotas, undefined);
  });

  it("returns an early message for a missing or empty apiKey", async () => {
    let called = false;
    globalThis.fetch = async () => {
      called = true;
      return jsonResponse(BALANCE_PAYLOAD);
    };
    for (const key of ["", "   "]) {
      const r = (await getRuncrateUsage(key)) as UsageResult;
      assert.ok(r.message && !r.quotas, `expected early message for ${JSON.stringify(key)}`);
    }
    assert.equal(called, false);
  });

  it("returns the no-balance message when creditsBalance is absent", async () => {
    globalThis.fetch = async () => jsonResponse({ data: { activeUsageCost: 1.25 } });
    const r = (await getRuncrateUsage("rc_live_test")) as UsageResult;
    assert.equal(r.message, "Runcrate usage response did not include a balance.");
    assert.equal(r.quotas, undefined);
  });

  it("returns the no-balance message for a 200 with a non-JSON body", async () => {
    globalThis.fetch = async () =>
      new Response("<html>gateway hiccup</html>", {
        status: 200,
        headers: { "content-type": "text/html" },
      });
    const r = (await getRuncrateUsage("rc_live_test")) as UsageResult;
    assert.equal(r.message, "Runcrate usage response did not include a balance.");
    assert.equal(r.quotas, undefined);
  });

  it("soft-fails with a sanitized message when fetch rejects", async () => {
    globalThis.fetch = async () => {
      throw new Error(
        "connect ECONNREFUSED while calling usage with Authorization: Bearer rc_live_SECRET_test_credential_9f8e7d" +
          "\n    at fetchRuncrateUsage (/opt/data/omniroute/open-sse/services/usage/runcrate.ts:120:15)" +
          "\n    at async /opt/data/omniroute/node_modules/undici/index.js:42:9"
      );
    };
    const r = (await getRuncrateUsage("rc_live_test")) as UsageResult;
    const message = r.message || "";
    assert.match(message, /^Runcrate usage error: /);
    // A safe diagnostic survives...
    assert.ok(message.includes("ECONNREFUSED"), message);
    // ...while the injected credential, absolute paths and stack tail are stripped.
    assert.ok(!message.includes("rc_live_SECRET_test_credential_9f8e7d"), message);
    assert.ok(!message.includes("Bearer rc_live_SECRET_test_credential_9f8e7d"), message);
    assert.ok(!/Bearer\s+rc_live/i.test(message), message);
    assert.ok(!message.includes("/opt/data/"), message);
    assert.ok(!message.includes("runcrate.ts:"), message);
    assert.ok(!message.includes("node_modules/undici"), message);
    assert.equal(r.quotas, undefined);
  });

  it("translate-path golden records the Runcrate chat endpoint (inference host)", () => {
    const snapshot = JSON.parse(
      fs.readFileSync(path.join(REPO_ROOT, "tests/snapshots/provider/translate-path.json"), "utf8")
    ) as Record<string, { url: { stream: string; nonStream: string }; format: string }>;
    assert.equal(snapshot.runcrate.format, "openai");
    assert.equal(snapshot.runcrate.url.stream, "https://api.runcrate.ai/v1/chat/completions");
    assert.equal(snapshot.runcrate.url.nonStream, "https://api.runcrate.ai/v1/chat/completions");
  });
});

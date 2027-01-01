/**
 * tests/unit/runcomputer-usage.test.ts
 *
 * RunComputer usage fetcher (`open-sse/services/usage/runcomputer.ts`) wired into
 * the usage dispatch + Provider Limits allowlists.
 *
 * GET https://api.runcomputer.id/v1/credits — documented at https://runcomputer.id/docs
 *   200 { data: { currency: "IDR", total_credits: <num>, total_usage: <num> } }
 *   The wallet is prepaid PAYG in IDR: total_usage is what has been spent out of
 *   the wallet's lifetime total_credits, so remaining is the balance left.
 *
 * The host sits behind Cloudflare, which previously answered error 1010 to
 * non-browser User-Agents (no longer blocking as of 31.12.2026), so the fetcher
 * sends a browser-shaped User-Agent as insurance; the mocked fetch below asserts
 * the header is on the wire.
 */

import { describe, it, after, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const { __testing, USAGE_FETCHER_PROVIDERS, getUsageForProvider } =
  await import("../../open-sse/services/usage.ts");
const { USAGE_SUPPORTED_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { isSupportedUsageConnection } = await import("../../src/lib/usage/providerLimits.ts");
const { getRuncomputerUsage } = __testing;
const { shutdownDbInstance } = await import("../../src/lib/db/core.ts");

after(async () => {
  await shutdownDbInstance();
});

const originalFetch = globalThis.fetch;
const REPO_ROOT = path.resolve(import.meta.dirname, "../..");
const USAGE_URL = "https://api.runcomputer.id/v1/credits";

type QuotaShape = {
  used: number;
  total: number;
  remaining?: number;
  remainingPercentage?: number;
  resetAt: string | null;
  currency?: string;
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

// Documented + relay-captured shape (19.12.2026) of GET /v1/credits.
const CREDITS_PAYLOAD = {
  data: {
    currency: "IDR",
    total_credits: 500_000,
    total_usage: 125_000,
  },
};

describe("RunComputer usage", () => {
  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it("registers runcomputer in the usage fetcher + supported allowlists", () => {
    assert.ok((USAGE_FETCHER_PROVIDERS as readonly string[]).includes("runcomputer"));
    assert.ok((USAGE_SUPPORTED_PROVIDERS as readonly string[]).includes("runcomputer"));
    assert.equal(
      isSupportedUsageConnection({
        id: "conn-rc",
        provider: "runcomputer",
        authType: "apikey",
      }),
      true
    );
  });

  it("maps the IDR wallet balance from the documented payload", async () => {
    const seen: Array<{ url: string; auth: string | null; accept: string | null }> = [];
    globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const headers = new Headers(init?.headers);
      seen.push({
        url: String(input),
        auth: headers.get("authorization"),
        accept: headers.get("accept"),
      });
      return jsonResponse(CREDITS_PAYLOAD);
    };

    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;

    assert.equal(seen.length, 1);
    assert.equal(seen[0].url, USAGE_URL);
    assert.equal(seen[0].auth, "Bearer rc_live_test");
    assert.equal(seen[0].accept, "application/json");

    const balance = r.quotas?.balance;
    assert.ok(balance, `expected a balance quota, got: ${JSON.stringify(r)}`);
    assert.equal(balance.used, 0);
    assert.equal(balance.total, 375_000);
    assert.equal(balance.remaining, 375_000);
    assert.equal(balance.remainingPercentage, 100);
    assert.equal(balance.currency, "IDR");
    assert.equal(balance.resetAt, null);
    assert.equal(balance.displayName, "Wallet balance (IDR)");
  });

  it("keeps a funded wallet at 100% remaining even after heavy lifetime spending", async () => {
    globalThis.fetch = async () =>
      jsonResponse({
        data: { currency: "IDR", total_credits: 100_000_000, total_usage: 99_000_000 },
      });
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    const balance = r.quotas?.balance;
    assert.ok(balance, `expected a balance quota, got: ${JSON.stringify(r)}`);
    assert.equal(balance.remaining, 1_000_000);
    assert.equal(balance.total, 1_000_000);
    assert.equal(balance.remainingPercentage, 100);
    assert.equal(r.message, undefined);
  });

  it("sends a browser-shaped User-Agent so Cloudflare does not answer 1010", async () => {
    let userAgent: string | null = null;
    globalThis.fetch = async (_input: RequestInfo | URL, init?: RequestInit) => {
      userAgent = new Headers(init?.headers).get("user-agent");
      return jsonResponse(CREDITS_PAYLOAD);
    };

    await getRuncomputerUsage("rc_live_test");

    assert.ok(userAgent, "the usage request must carry a User-Agent header");
    assert.ok(!/undici|node|node-fetch/i.test(userAgent), `unexpected UA: ${userAgent}`);
    assert.match(userAgent, /OmniRoute\/1\.0/);
  });

  it("dispatches getUsageForProvider('runcomputer', ...) to the fetcher", async () => {
    globalThis.fetch = async () => jsonResponse(CREDITS_PAYLOAD);
    const r = (await getUsageForProvider({
      id: "conn-rc",
      provider: "runcomputer",
      apiKey: "rc_live_test",
    } as Parameters<typeof getUsageForProvider>[0])) as UsageResult;
    assert.equal(r.quotas?.balance?.total, 375_000);
    assert.equal(r.quotas?.balance?.remaining, 375_000);
  });

  it("returns the key-rejected message on 401", async () => {
    globalThis.fetch = async () => jsonResponse({ error: "unauthorized" }, 401);
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    assert.equal(
      r.message,
      "RunComputer connected. The API key was rejected — reconnect or rotate the key."
    );
    assert.equal(r.quotas, undefined);
  });

  it("names the Cloudflare User-Agent block when 403 carries the error 1010 body", async () => {
    globalThis.fetch = async () =>
      new Response("error code: 1010\nCloudflare", {
        status: 403,
        headers: { "content-type": "text/html", "cf-mitigated": "challenge" },
      });
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    assert.match(r.message || "", /blocked by Cloudflare \(error 1010\), likely User-Agent based/);
    assert.equal(r.quotas, undefined);
  });

  it("ignores an incidental 1010 inside a request id on a 403 JSON body", async () => {
    globalThis.fetch = async () =>
      jsonResponse({ error: "forbidden", request_id: "req_10101234" }, 403);
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    assert.equal(
      r.message,
      "RunComputer connected. The API key was rejected — reconnect or rotate the key."
    );
    assert.ok(!/1010/.test(r.message || ""), `must not report a Cloudflare block: ${r.message}`);
    assert.equal(r.quotas, undefined);
  });

  it("names the Cloudflare block on a 403 JSON body with a top-level code 1010", async () => {
    globalThis.fetch = async () => jsonResponse({ code: 1010 }, 403);
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    assert.match(r.message || "", /blocked by Cloudflare \(error 1010\), likely User-Agent based/);
    assert.equal(r.quotas, undefined);
  });

  it("names the Cloudflare block on a 403 JSON body with error.code 1010", async () => {
    globalThis.fetch = async () => jsonResponse({ error: { code: 1010 } }, 403);
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    assert.match(r.message || "", /blocked by Cloudflare \(error 1010\), likely User-Agent based/);
    assert.equal(r.quotas, undefined);
  });

  it("keeps the key-rejected message for a 403 JSON body carrying code 1011", async () => {
    globalThis.fetch = async () => jsonResponse({ error: { code: 1011 } }, 403);
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    assert.equal(
      r.message,
      "RunComputer connected. The API key was rejected — reconnect or rotate the key."
    );
    assert.equal(r.quotas, undefined);
  });

  it("names the Cloudflare block on a real 403 HTML challenge page", async () => {
    globalThis.fetch = async () =>
      new Response(
        "<!doctype html><html><head><title>Attention Required! | Cloudflare</title></head>" +
          "<body><h1>Sorry, you have been blocked</h1><span>Error code: 1010</span></body></html>",
        { status: 403, headers: { "content-type": "text/html" } }
      );
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    assert.match(r.message || "", /blocked by Cloudflare \(error 1010\), likely User-Agent based/);
    assert.equal(r.quotas, undefined);
  });

  it("keeps the key-rejected message on a 403 without a Cloudflare signature", async () => {
    globalThis.fetch = async () => jsonResponse({ error: "forbidden" }, 403);
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    assert.equal(
      r.message,
      "RunComputer connected. The API key was rejected — reconnect or rotate the key."
    );
    assert.equal(r.quotas, undefined);
  });

  it("returns the HTTP status message on 500", async () => {
    globalThis.fetch = async () => jsonResponse({ error: "boom" }, 500);
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    assert.equal(r.message, "RunComputer usage API returned HTTP 500.");
    assert.equal(r.quotas, undefined);
  });

  it("returns an early message for a missing or empty apiKey", async () => {
    let called = false;
    globalThis.fetch = async () => {
      called = true;
      return jsonResponse(CREDITS_PAYLOAD);
    };
    for (const key of ["", "   "]) {
      const r = (await getRuncomputerUsage(key)) as UsageResult;
      assert.ok(r.message && !r.quotas, `expected early message for ${JSON.stringify(key)}`);
    }
    assert.equal(called, false);
  });

  it("treats a zero wallet as unfunded, not as an authentication failure", async () => {
    globalThis.fetch = async () =>
      jsonResponse({ data: { currency: "IDR", total_credits: 0, total_usage: 0 } });
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    assert.match(r.message || "", /unfunded/i);
    assert.ok(!/key/i.test(r.message || ""), `must not blame the key: ${r.message}`);
    assert.equal(r.quotas?.balance?.total, 0);
    assert.equal(r.quotas?.balance?.remaining, 0);
    assert.equal(r.quotas?.balance?.remainingPercentage, 0);
    assert.equal(r.quotas?.balance?.currency, "IDR");
  });

  it("refuses a payload that omits total_usage instead of fabricating used:0", async () => {
    globalThis.fetch = async () =>
      jsonResponse({ data: { currency: "IDR", total_credits: 500_000 } });
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    assert.equal(r.message, "RunComputer usage response did not include a wallet balance.");
    assert.equal(r.quotas, undefined);
  });

  it("refuses a payload that omits total_credits instead of calling the wallet unfunded", async () => {
    globalThis.fetch = async () =>
      jsonResponse({ data: { currency: "IDR", total_usage: 125_000 } });
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    assert.equal(r.message, "RunComputer usage response did not include a wallet balance.");
    assert.equal(r.quotas, undefined);
  });

  it("clamps a total_usage above total_credits to leave no negative remaining", async () => {
    globalThis.fetch = async () =>
      jsonResponse({ data: { currency: "IDR", total_credits: 100_000, total_usage: 150_000 } });
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    assert.equal(r.quotas?.balance?.used, 0);
    assert.equal(r.quotas?.balance?.total, 0);
    assert.equal(r.quotas?.balance?.remaining, 0);
    assert.equal(r.quotas?.balance?.remainingPercentage, 0);
  });

  it("soft-fails with a sanitized message when fetch rejects", async () => {
    // ONE exact sentinel, injected verbatim and asserted absent verbatim — a mismatch
    // between the two would make the redaction assertion pass without testing anything.
    const SECRET = "rc_live_SECRET_test_credential_9f8e7d";
    globalThis.fetch = async () => {
      throw new Error(
        `connect ECONNREFUSED while calling usage with Authorization: Bearer ${SECRET}` +
          "\n    at fetchRuncomputerUsage (/opt/data/omniroute/open-sse/services/usage/runcomputer.ts:120:15)" +
          "\n    at async /opt/data/omniroute/node_modules/undici/index.js:42:9"
      );
    };
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    const message = r.message || "";
    assert.match(message, /^RunComputer usage error: /);
    // A safe diagnostic survives...
    assert.ok(message.includes("ECONNREFUSED"), message);
    // ...while the test credential, absolute paths and stack tail are stripped.
    assert.ok(!message.includes(SECRET), message);
    assert.ok(!message.includes("9f8e7d"), message);
    assert.ok(!/Bearer\s+rc_live/i.test(message), message);
    assert.ok(!message.includes("/opt/data/"), message);
    assert.ok(!message.includes("runcomputer.ts:"), message);
    assert.ok(!message.includes("node_modules/undici"), message);
    assert.equal(r.quotas, undefined);
  });

  it("returns the missing-balance message for a 200 with a non-JSON body", async () => {
    globalThis.fetch = async () =>
      new Response("<html>gateway hiccup</html>", {
        status: 200,
        headers: { "content-type": "text/html" },
      });
    const r = (await getRuncomputerUsage("rc_live_test")) as UsageResult;
    assert.equal(r.message, "RunComputer usage response did not include a wallet balance.");
    assert.equal(r.quotas, undefined);
  });

  it("translate-path golden records the RunComputer chat endpoint", () => {
    const snapshot = JSON.parse(
      fs.readFileSync(path.join(REPO_ROOT, "tests/snapshots/provider/translate-path.json"), "utf8")
    ) as Record<string, { url: { stream: string; nonStream: string }; format: string }>;
    assert.equal(snapshot.runcomputer.format, "openai");
    assert.equal(snapshot.runcomputer.url.stream, "https://api.runcomputer.id/v1/chat/completions");
    assert.equal(
      snapshot.runcomputer.url.nonStream,
      "https://api.runcomputer.id/v1/chat/completions"
    );
  });
});

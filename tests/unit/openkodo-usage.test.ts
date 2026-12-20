/**
 * tests/unit/openkodo-usage.test.ts
 *
 * OpenKodo usage fetcher (`open-sse/services/usage/openkodo.ts`) wired into
 * the usage dispatch + Provider Limits allowlists.
 *
 * GET https://api.openkodo.ai/api/plugin/usage — documented in
 * https://openkodo.ai/docs/api#subscription-usage-for-quota-plugins
 * The *_micros fields are plan credits in micro-units (1,000,000 = $1 of plan
 * allowance), NOT a dollar balance. They are surfaced raw, as integers: the
 * 5h / 7d windows and their percentages are the source of truth.
 */

import { describe, it, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const { __testing, USAGE_FETCHER_PROVIDERS, getUsageForProvider } =
  await import("../../open-sse/services/usage.ts");
const { USAGE_SUPPORTED_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { isSupportedUsageConnection } = await import("../../src/lib/usage/providerLimits.ts");
const { getOpenkodoUsage } = __testing;

const originalFetch = globalThis.fetch;
const REPO_ROOT = path.resolve(import.meta.dirname, "../..");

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

// Real live shape of GET /api/plugin/usage (plan "Go") with distinct window
// figures so each quota maps to exactly one source field.
const USAGE_PAYLOAD = {
  api_version: "v1",
  plan: "Go",
  plan_code: "go",
  credits_remaining_micros: 40_000_000,
  credits_included_micros: 120_000_000,
  credits_per_5h_micros: 15_000_000,
  cost_5h_micros: 2_500_000,
  credits_per_week_micros: 60_000_000,
  cost_7d_micros: 9_000_000,
  requests_5h: 12,
  requests_limit_5h: 100,
  plan_used_pct: 66.7,
  window_5h_used_pct: 16.7,
  window_7d_used_pct: 15,
  resets_5h_at: "2026-12-19T18:00:00.000Z",
  resets_7d_at: "2026-12-26T00:00:00.000Z",
  period_end: "2027-01-01T00:00:00.000Z",
  usage: {},
};

describe("OpenKodo usage", () => {
  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it("registers openkodo in the usage fetcher + supported allowlists", () => {
    assert.ok((USAGE_FETCHER_PROVIDERS as readonly string[]).includes("openkodo"));
    assert.ok((USAGE_SUPPORTED_PROVIDERS as readonly string[]).includes("openkodo"));
    assert.equal(
      isSupportedUsageConnection({
        id: "conn-ok",
        provider: "openkodo",
        authType: "apikey",
      }),
      true
    );
  });

  it("maps the plan, 5-hour and weekly windows from the documented payload", async () => {
    const seen: Array<{ url: string; auth: string | null }> = [];
    globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const headers = new Headers(init?.headers);
      seen.push({ url: String(input), auth: headers.get("authorization") });
      return jsonResponse(USAGE_PAYLOAD);
    };

    const r = (await getOpenkodoUsage("ok_live_test")) as UsageResult;

    assert.equal(seen.length, 1);
    assert.equal(seen[0].url, "https://api.openkodo.ai/api/plugin/usage");
    assert.equal(seen[0].auth, "Bearer ok_live_test");

    assert.equal(r.plan, "OpenKodo · Go");
    assert.ok(r.quotas?.plan, `expected plan quota, got: ${JSON.stringify(r)}`);
    assert.ok(r.quotas?.five_hour, `expected five_hour quota, got: ${JSON.stringify(r)}`);
    assert.ok(r.quotas?.weekly, `expected weekly quota, got: ${JSON.stringify(r)}`);

    // plan: included - remaining, raw micros, reset at period_end
    assert.equal(r.quotas!.plan!.used, 80_000_000);
    assert.equal(r.quotas!.plan!.total, 120_000_000);
    assert.equal(r.quotas!.plan!.remaining, 40_000_000);
    assert.equal(r.quotas!.plan!.resetAt, "2027-01-01T00:00:00.000Z");

    // 5-hour window
    assert.equal(r.quotas!.five_hour!.used, 2_500_000);
    assert.equal(r.quotas!.five_hour!.total, 15_000_000);
    assert.equal(r.quotas!.five_hour!.resetAt, "2026-12-19T18:00:00.000Z");
    assert.equal(
      r.quotas!.five_hour!.displayName,
      "5-hour window (micro-credits, 1e6 = $1 plan allowance)"
    );

    // weekly window
    assert.equal(r.quotas!.weekly!.used, 9_000_000);
    assert.equal(r.quotas!.weekly!.total, 60_000_000);
    assert.equal(r.quotas!.weekly!.resetAt, "2026-12-26T00:00:00.000Z");
    assert.equal(
      r.quotas!.weekly!.displayName,
      "7-day window (micro-credits, 1e6 = $1 plan allowance)"
    );

    // Micro-credits are not a dollar balance: no currency unit is attached.
    for (const key of ["plan", "five_hour", "weekly"]) {
      assert.equal(r.quotas![key]!.currency, undefined, key);
    }
    assert.match(r.quotas!.plan!.displayName || "", /micro-credit/i);
  });

  it("follows upstream *_used_pct for remainingPercentage even when it diverges from the ratio", async () => {
    globalThis.fetch = async () =>
      jsonResponse({
        ...USAGE_PAYLOAD,
        plan_used_pct: 95,
        window_5h_used_pct: 40,
        window_7d_used_pct: 10,
      });
    const r = (await getOpenkodoUsage("ok_live_test")) as UsageResult;
    // Ratios would say 66.67% / 16.67% / 15% used; the documented API pct wins.
    assert.equal(r.quotas!.plan!.remainingPercentage, 5);
    assert.equal(r.quotas!.five_hour!.remainingPercentage, 60);
    assert.equal(r.quotas!.weekly!.remainingPercentage, 90);
    // Micro-credits stay untouched for display.
    assert.equal(r.quotas!.plan!.used, 80_000_000);
    assert.equal(r.quotas!.five_hour!.used, 2_500_000);
  });

  it("falls back to the remaining/total ratio when the *_used_pct field is absent", async () => {
    const { plan_used_pct, window_5h_used_pct, window_7d_used_pct, ...rest } = USAGE_PAYLOAD;
    void plan_used_pct;
    void window_5h_used_pct;
    void window_7d_used_pct;
    globalThis.fetch = async () => jsonResponse(rest);
    const r = (await getOpenkodoUsage("ok_live_test")) as UsageResult;
    assert.equal(r.quotas!.plan!.remainingPercentage, (40_000_000 / 120_000_000) * 100);
    assert.equal(
      r.quotas!.five_hour!.remainingPercentage,
      ((15_000_000 - 2_500_000) / 15_000_000) * 100
    );
  });

  it("clamps an out-of-range upstream *_used_pct into 0-100", async () => {
    globalThis.fetch = async () =>
      jsonResponse({
        ...USAGE_PAYLOAD,
        plan_used_pct: 130,
        window_5h_used_pct: -20,
        window_7d_used_pct: 100,
      });
    const r = (await getOpenkodoUsage("ok_live_test")) as UsageResult;
    assert.equal(r.quotas!.plan!.remainingPercentage, 0);
    assert.equal(r.quotas!.five_hour!.remainingPercentage, 100);
    assert.equal(r.quotas!.weekly!.remainingPercentage, 0);
  });

  it("dispatches getUsageForProvider('openkodo', ...) to the fetcher", async () => {
    globalThis.fetch = async () => jsonResponse(USAGE_PAYLOAD);
    const r = (await getUsageForProvider({
      id: "conn-ok",
      provider: "openkodo",
      apiKey: "ok_live_test",
    } as Parameters<typeof getUsageForProvider>[0])) as UsageResult;
    assert.equal(r.plan, "OpenKodo · Go");
    assert.equal(r.quotas?.five_hour?.total, 15_000_000);
  });

  it("returns the key-rejected message on 401", async () => {
    globalThis.fetch = async () => jsonResponse({ error: "unauthorized" }, 401);
    const r = (await getOpenkodoUsage("ok_live_test")) as UsageResult;
    assert.equal(
      r.message,
      "OpenKodo connected. The API key was rejected — reconnect or rotate the key."
    );
    assert.equal(r.quotas, undefined);
  });

  it("returns the key-rejected message on 403", async () => {
    globalThis.fetch = async () => jsonResponse({ error: "forbidden" }, 403);
    const r = (await getOpenkodoUsage("ok_live_test")) as UsageResult;
    assert.equal(
      r.message,
      "OpenKodo connected. The API key was rejected — reconnect or rotate the key."
    );
    assert.equal(r.quotas, undefined);
  });

  it("returns the HTTP status message on 500", async () => {
    globalThis.fetch = async () => jsonResponse({ error: "boom" }, 500);
    const r = (await getOpenkodoUsage("ok_live_test")) as UsageResult;
    assert.equal(r.message, "OpenKodo usage API returned HTTP 500.");
    assert.equal(r.quotas, undefined);
  });

  it("returns an early message for a missing or empty apiKey", async () => {
    let called = false;
    globalThis.fetch = async () => {
      called = true;
      return jsonResponse(USAGE_PAYLOAD);
    };
    for (const key of ["", "   "]) {
      const r = (await getOpenkodoUsage(key)) as UsageResult;
      assert.ok(r.message && !r.quotas, `expected early message for ${JSON.stringify(key)}`);
    }
    assert.equal(called, false);
  });

  it("skips windows whose total is absent or zero", async () => {
    globalThis.fetch = async () =>
      jsonResponse({
        ...USAGE_PAYLOAD,
        credits_per_week_micros: 0,
        cost_7d_micros: 0,
        resets_7d_at: null,
      });
    const r = (await getOpenkodoUsage("ok_live_test")) as UsageResult;
    assert.ok(r.quotas?.plan);
    assert.ok(r.quotas?.five_hour);
    assert.equal(r.quotas?.weekly, undefined);
  });

  it("keeps plan/5h when the weekly window fields are missing entirely", async () => {
    const { credits_per_week_micros, cost_7d_micros, resets_7d_at, ...rest } = USAGE_PAYLOAD;
    void credits_per_week_micros;
    void cost_7d_micros;
    void resets_7d_at;
    globalThis.fetch = async () => jsonResponse({ ...rest, plan: "Lite" });
    const r = (await getOpenkodoUsage("ok_live_test")) as UsageResult;
    assert.equal(r.plan, "OpenKodo · Lite");
    assert.ok(r.quotas?.five_hour);
    assert.equal(r.quotas?.weekly, undefined);
  });

  it("soft-fails with a sanitized message when fetch rejects", async () => {
    globalThis.fetch = async () => {
      throw new Error(
        "connect ECONNREFUSED while calling usage with Authorization: Bearer ok_live_SECRET_test_credential_9f8e7d" +
          "\n    at fetchOpenkodoUsage (/opt/data/omniroute/open-sse/services/usage/openkodo.ts:120:15)" +
          "\n    at async /opt/data/omniroute/node_modules/undici/index.js:42:9"
      );
    };
    const r = (await getOpenkodoUsage("ok_live_test")) as UsageResult;
    const message = r.message || "";
    assert.match(message, /^OpenKodo usage error: /);
    // A safe diagnostic survives...
    assert.ok(message.includes("ECONNREFUSED"), message);
    // ...while the test credential, absolute paths and stack tail are stripped.
    assert.ok(!message.includes("ok_live_SECRET_test_credential_9f8e7d"), message);
    assert.ok(!/Bearer\s+ok_live/i.test(message), message);
    assert.ok(!message.includes("/opt/data/"), message);
    assert.ok(!message.includes("openkodo.ts:"), message);
    assert.ok(!message.includes("node_modules/undici"), message);
    assert.equal(r.quotas, undefined);
  });

  it("returns the empty-windows message for a 200 with a non-JSON body", async () => {
    globalThis.fetch = async () =>
      new Response("<html>gateway hiccup</html>", {
        status: 200,
        headers: { "content-type": "text/html" },
      });
    const r = (await getOpenkodoUsage("ok_live_test")) as UsageResult;
    assert.equal(r.message, "OpenKodo usage response did not include any plan windows.");
    assert.equal(r.quotas, undefined);
  });

  it("translate-path golden records the OpenKodo chat endpoint", () => {
    const snapshot = JSON.parse(
      fs.readFileSync(path.join(REPO_ROOT, "tests/snapshots/provider/translate-path.json"), "utf8")
    ) as Record<string, { url: { stream: string; nonStream: string }; format: string }>;
    assert.equal(snapshot.openkodo.format, "openai");
    assert.equal(snapshot.openkodo.url.stream, "https://api.openkodo.ai/v1/chat/completions");
    assert.equal(snapshot.openkodo.url.nonStream, "https://api.openkodo.ai/v1/chat/completions");
  });
});

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mvibe-upm-"));
const originalDataDir = process.env.DATA_DIR;
const originalApiKeySecret = process.env.API_KEY_SECRET;
const originalJwtSecret = process.env.JWT_SECRET;

process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = "mvibe-upm-test-api-secret";
process.env.JWT_SECRET = "mvibe-upm-test-jwt-secret";

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getUsageForProvider } = await import("../../open-sse/services/usage.ts");
const { PROVIDER_LABEL, PROVIDER_ORDER } =
  await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/constants.ts");
const { resolvePlanValue, normalizePlanTier } =
  await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/utils.tsx");
const { deriveConfigFromRegistryModelsUrl } =
  await import("../../src/app/api/providers/[id]/models/discoveryConfig.ts");
const { rememberVibeSignIn, forgetVibeSignIn } =
  await import("../../src/lib/oauth/utils/vibeSignInStore.ts");
const oauthActionRoute = await import("../../src/app/api/oauth/[provider]/[action]/route.ts");

await settingsDb.updateSettings({ requireLogin: false });

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  if (originalApiKeySecret === undefined) delete process.env.API_KEY_SECRET;
  else process.env.API_KEY_SECRET = originalApiKeySecret;
  if (originalJwtSecret === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = originalJwtSecret;
});

test("getUsageForProvider dispatches mistral-vibe using OAuth accessToken", async () => {
  const originalFetch = globalThis.fetch;
  const seenAuthHeaders: string[] = [];

  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    const headers = new Headers(init?.headers);
    seenAuthHeaders.push(headers.get("Authorization") || "");
    if (url.includes("/v1/billing/budget")) {
      return new Response(
        JSON.stringify({
          vibe_budget: {
            usage_percentage: 20,
            initial_budget: 15,
            currency: "USD",
            reset_at: "2026-12-01T00:00:00.000Z",
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
    return new Response(JSON.stringify({ plan_type: "CHAT", plan_name: "INDIVIDUAL" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;

  try {
    const usage = (await getUsageForProvider({
      provider: "mistral-vibe",
      accessToken: "vk-oauth-token-123",
    })) as {
      plan?: string | null;
      quotas?: Record<string, { remainingPercentage?: number; total?: number }>;
      message?: string;
    };

    assert.equal(usage.plan, "Pro");
    assert.equal(usage.quotas?.["Vibe Budget"]?.total, 15);
    assert.equal(usage.quotas?.["Vibe Budget"]?.remainingPercentage, 80);
    assert.deepEqual(seenAuthHeaders, ["Bearer vk-oauth-token-123", "Bearer vk-oauth-token-123"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("ProviderLimits constants and resolvePlanValue support mistral-vibe plans", () => {
  assert.equal(PROVIDER_LABEL["mistral-vibe"], "Mistral Vibe CLI");
  assert.equal(typeof PROVIDER_ORDER["mistral-vibe"], "number");

  assert.equal(
    resolvePlanValue(null, { vibePlanType: "chat", vibePlanName: "INDIVIDUAL" }, "mistral-vibe"),
    "Pro"
  );
  assert.equal(
    resolvePlanValue(null, { vibePlanType: "chat", vibePlanName: "EDU" }, "mistral-vibe"),
    "Student"
  );
  assert.equal(
    resolvePlanValue(null, { vibePlanType: "chat", vibePlanName: "TEAM" }, "mistral-vibe"),
    "Team"
  );
  assert.equal(
    resolvePlanValue(null, { vibePlanType: "chat", vibePlanName: "FREE" }, "mistral-vibe"),
    "Free"
  );
  assert.equal(
    resolvePlanValue(null, { vibePlanType: "api", vibePlanName: "TEAM" }, "mistral-vibe"),
    "Studio"
  );
  assert.equal(normalizePlanTier("Student", "mistral-vibe").label, "Student");
  assert.equal(normalizePlanTier("Studio", "mistral-vibe").label, "Studio");
});

test("deriveConfigFromRegistryModelsUrl forwards mistral-vibe extraHeaders for /models", () => {
  for (const id of ["mistral-vibe", "mvibe"]) {
    const config = deriveConfigFromRegistryModelsUrl(id);
    assert.ok(config, `${id} should derive discovery config`);
    assert.equal(config.url, "https://api.mistral.ai/v1/models");
    assert.equal(config.method, "GET");
    assert.equal(config.authHeader, "Authorization");
    assert.equal(config.authPrefix, "Bearer ");
    assert.match(String(config.headers?.["User-Agent"] || ""), /^Mistral-Vibe\//);
  }
});

test("OAuth import-token and poll fall back to Mistral Vibe CLI displayName and dedup by accessToken", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: string | URL | Request) => {
    const url = String(input);
    if (url.endsWith("/poll/proc-fallback-1")) {
      return new Response(JSON.stringify({ status: "completed", exchange_token: "ex-fb-1" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (url.endsWith("/sign-in/proc-fallback-1/exchange")) {
      return new Response(JSON.stringify({ api_key: "vk-same-key-777" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    // Simulate whoami omitting workspace_name so displayName falls back cleanly
    return new Response(JSON.stringify({ plan_type: "chat", plan_name: "INDIVIDUAL" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;

  try {
    // 1. import-token creates connection with "Mistral Vibe CLI" label when workspace_name is absent
    const importRes = await oauthActionRoute.POST(
      new Request("http://127.0.0.1:20128/api/oauth/mistral-vibe/import-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: "vk-same-key-777" }),
      }),
      { params: Promise.resolve({ provider: "mistral-vibe", action: "import-token" }) }
    );
    assert.equal(importRes.status, 200);
    const importJson = (await importRes.json()) as {
      success: boolean;
      connection: { id: string; displayName: string };
    };
    assert.equal(importJson.success, true);
    assert.equal(importJson.connection.displayName, "Mistral Vibe CLI");

    // 2. poll with the same issued key updates in place instead of creating a duplicate
    rememberVibeSignIn(
      "proc-fallback-1",
      "https://console.mistral.ai/api/vibe/poll/proc-fallback-1",
      Date.now() + 60_000
    );
    const pollRes = await oauthActionRoute.POST(
      new Request("http://127.0.0.1:20128/api/oauth/mistral-vibe/poll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          deviceCode: "proc-fallback-1",
          codeVerifier: "verifier-fallback-1",
        }),
      }),
      { params: Promise.resolve({ provider: "mistral-vibe", action: "poll" }) }
    );
    assert.equal(pollRes.status, 200);
    const pollJson = (await pollRes.json()) as {
      success: boolean;
      connection: { id: string; displayName: string };
    };
    assert.equal(pollJson.success, true);
    assert.equal(pollJson.connection.id, importJson.connection.id);
    assert.equal(pollJson.connection.displayName, "Mistral Vibe CLI");

    const allVibe = await providersDb.getProviderConnections({ provider: "mistral-vibe" });
    assert.equal(allVibe.length, 1);
    assert.equal(allVibe[0].name, "Mistral Vibe CLI");
  } finally {
    forgetVibeSignIn("proc-fallback-1");
    globalThis.fetch = originalFetch;
  }
});

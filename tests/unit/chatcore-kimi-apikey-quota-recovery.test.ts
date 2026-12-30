import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kimi-apikey-quota-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-kimi-apikey-quota-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

const originalFetch = globalThis.fetch;
const noopLog = { debug() {}, info() {}, warn() {}, error() {} };

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// The 403 Kimi sends for both a depleted subscription and a temporary request window.
const QUOTA_403 = {
  error: {
    message:
      "You've reached your usage limit for this billing cycle. Your quota will be refreshed in the next cycle.",
  },
};

function kimiUsage(weeklyRemaining: string, resetAt: string) {
  return {
    usage: { limit: "100", remaining: weeklyRemaining },
    limits: [
      {
        window: { duration: 300, timeUnit: "TIME_UNIT_MINUTE" },
        detail: { limit: "20", remaining: "0", resetTime: resetAt },
      },
    ],
  };
}

async function quotaErrorOn(
  provider: "kimi-coding" | "kimi-coding-apikey",
  weeklyRemaining: string,
  resetAt: string
) {
  const isOAuth = provider === "kimi-coding";
  const auth = isOAuth ? { accessToken: "test-token" } : { apiKey: `test-key-${weeklyRemaining}` };
  const connection = (await providersDb.createProviderConnection({
    provider,
    authType: isOAuth ? "oauth" : "apikey",
    ...auth,
    name: `${provider}-quota-${weeklyRemaining}`,
    isActive: true,
    testStatus: "active",
  })) as { id: string };

  const usageRequests: Headers[] = [];
  globalThis.fetch = (async (url: unknown, init?: RequestInit) => {
    const href = String(url);
    if (href.includes("/usages")) {
      usageRequests.push(new Headers(init?.headers));
      return Response.json(kimiUsage(weeklyRemaining, resetAt));
    }
    return Response.json(QUOTA_403, { status: 403 });
  }) as typeof fetch;

  const body = {
    model: "kimi-for-coding",
    max_tokens: 20,
    messages: [{ role: "user", content: "hi" }],
  };
  const result = (await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider, model: "kimi-for-coding", extendedContext: false },
    credentials: { ...auth, connectionId: connection.id, providerSpecificData: {} },
    connectionId: connection.id,
    log: noopLog,
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: structuredClone(body),
      headers: new Headers({ accept: "application/json" }),
    },
    userAgent: "test-client/1.0",
  } as never)) as { success?: boolean; status?: number };
  const savedConnection = await providersDb.getProviderConnectionById(connection.id);
  assert.ok(savedConnection);
  return { result, usageRequests, savedConnection };
}

test("kimi-coding: a short-window 403 checks usage with OAuth and keeps the connection active", async () => {
  const resetAt = new Date(Date.now() + 30 * 60 * 1000).toISOString();
  const { result, usageRequests, savedConnection } = await quotaErrorOn(
    "kimi-coding",
    "14",
    resetAt
  );
  assert.equal(result.status, 403);
  assert.equal(usageRequests.length, 1);
  assert.equal(usageRequests[0].get("authorization"), "Bearer test-token");
  assert.equal(savedConnection.isActive, true);
  assert.equal(savedConnection.testStatus, "unavailable");
  assert.equal(savedConnection.rateLimitedUntil, resetAt);
});

test("kimi-coding-apikey: a short-window 403 checks usage and sets the cooldown to its reset", async () => {
  const resetAt = new Date(Date.now() + 30 * 60 * 1000).toISOString();
  const { result, usageRequests, savedConnection } = await quotaErrorOn(
    "kimi-coding-apikey",
    "14",
    resetAt
  );
  assert.equal(result.status, 403);
  assert.equal(usageRequests.length, 1);
  assert.equal(usageRequests[0].get("x-api-key"), "test-key-14");
  assert.equal(savedConnection.isActive, true);
  assert.equal(savedConnection.testStatus, "unavailable");
  assert.equal(savedConnection.rateLimitedUntil, resetAt);
});

test("kimi-coding-apikey: a depleted weekly quota remains credits exhausted despite a short-window reset", async () => {
  const resetAt = new Date(Date.now() + 30 * 60 * 1000).toISOString();
  const { result, usageRequests, savedConnection } = await quotaErrorOn(
    "kimi-coding-apikey",
    "0",
    resetAt
  );
  assert.equal(result.status, 403);
  assert.equal(usageRequests.length, 1);
  assert.equal(savedConnection.isActive, true);
  assert.equal(savedConnection.testStatus, "credits_exhausted");
  assert.equal(savedConnection.rateLimitedUntil ?? null, null);
});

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

async function quotaErrorOn(provider: "kimi-coding" | "kimi-coding-apikey") {
  const connection = (await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    apiKey: "test-key",
    name: `${provider}-quota`,
    isActive: true,
    testStatus: "active",
  })) as { id: string };

  const usageRequests: string[] = [];
  globalThis.fetch = (async (url: unknown) => {
    const href = String(url);
    if (href.includes("/usages")) {
      usageRequests.push(href);
      return Response.json({ usage: { limit: "100", remaining: "14" } });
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
    credentials: { apiKey: "test-key", connectionId: connection.id, providerSpecificData: {} },
    connectionId: connection.id,
    log: noopLog,
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: structuredClone(body),
      headers: new Headers({ accept: "application/json" }),
    },
    userAgent: "test-client/1.0",
  } as never)) as { success?: boolean; status?: number };
  return { result, usageRequests };
}

test("kimi-coding: a billing-cycle 403 consults the Kimi usage endpoint before the connection is parked", async () => {
  const { result, usageRequests } = await quotaErrorOn("kimi-coding");
  assert.equal(result.status, 403);
  assert.equal(usageRequests.length, 1);
});

test("kimi-coding-apikey: a billing-cycle 403 consults the Kimi usage endpoint too", async () => {
  const { result, usageRequests } = await quotaErrorOn("kimi-coding-apikey");
  assert.equal(result.status, 403);
  assert.equal(usageRequests.length, 1);
});

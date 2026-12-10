import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "codex-banked-reset-expirations-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.OMNIROUTE_QUOTA_FETCH_MIN_INTERVAL_MS = "0";
process.env.OMNIROUTE_QUOTA_FETCH_JITTER_MS = "0";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { getProviderLimitsCache } = await import("../../src/lib/db/providerLimits.ts");
const { fetchAndPersistProviderLimits } = await import("../../src/lib/usage/providerLimits.ts");

const USAGE_URL = "https://chatgpt.com/backend-api/wham/usage";
const CREDIT_LIST_URL = "https://chatgpt.com/backend-api/wham/rate-limit-reset-credits";
const EARLY_EXPIRATION = "2099-01-02T00:00:00.000Z";
const LATE_EXPIRATION = "2099-02-01T00:00:00.000Z";

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function refreshCodexLimits(
  t: TestContext,
  options: {
    count: number;
    includeResetCredits?: boolean;
    listResponse?: Response;
    authType?: "oauth" | "access_token";
  }
) {
  const { id } = await createProviderConnection({
    provider: "codex",
    authType: options.authType ?? "oauth",
    name: t.name,
    accessToken: "synthetic-codex-access",
    isActive: true,
    providerSpecificData: {
      workspaceId: "synthetic-workspace",
      workspaceInfoFetchedAt: new Date().toISOString(),
    },
  });
  assert.ok(typeof id === "string");

  const listRequests: RequestInit[] = [];
  t.mock.method(globalThis, "fetch", async (input: string, init: RequestInit) => {
    if (input === USAGE_URL) {
      return Response.json({
        plan_type: "plus",
        rate_limit: {
          allowed: true,
          primary_window: { used_percent: 10, limit_window_seconds: 18000 },
          secondary_window: { used_percent: 20, limit_window_seconds: 604800 },
        },
        rate_limit_reset_credits: { available_count: options.count },
      });
    }
    assert.equal(input, CREDIT_LIST_URL);
    listRequests.push(init);
    return options.listResponse ?? Response.json({ credits: [] });
  });

  const result = options.includeResetCredits
    ? await fetchAndPersistProviderLimits(id, "manual", { includeResetCredits: true })
    : await fetchAndPersistProviderLimits(id, "scheduled");
  return { id, cache: result.cache, listRequests };
}

for (const authType of ["oauth", "access_token"] as const) {
  test(`an on-demand Codex refresh persists sorted expirations for ${authType}`, async (t) => {
    const { id, cache, listRequests } = await refreshCodexLimits(t, {
      authType,
      count: 2,
      includeResetCredits: true,
      listResponse: Response.json({
        credits: [
          { id: "late", expires_at: LATE_EXPIRATION },
          { id: "early", expires_at: EARLY_EXPIRATION },
        ],
      }),
    });

    assert.equal(cache.bankedResetCredits, 2);
    assert.deepEqual(cache.bankedResetExpirations, [EARLY_EXPIRATION, LATE_EXPIRATION]);
    assert.deepEqual(getProviderLimitsCache(id)?.bankedResetExpirations, [
      EARLY_EXPIRATION,
      LATE_EXPIRATION,
    ]);
    assert.equal(listRequests.length, 1);
    assert.equal(listRequests[0].method, "GET");
    const headers = new Headers(listRequests[0].headers);
    assert.equal(headers.get("authorization"), "Bearer synthetic-codex-access");
    assert.equal(headers.get("chatgpt-account-id"), "synthetic-workspace");
    assert.ok(headers.get("originator"));
  });
}

test("an on-demand Codex refresh skips the credit list when the count is zero", async (t) => {
  const { cache, listRequests } = await refreshCodexLimits(t, {
    count: 0,
    includeResetCredits: true,
  });

  assert.equal(listRequests.length, 0);
  assert.equal(cache.bankedResetCredits, 0);
  assert.equal(Object.hasOwn(cache, "bankedResetExpirations"), false);
});

test("a background Codex poll skips the credit list even with banked credits", async (t) => {
  const { cache, listRequests } = await refreshCodexLimits(t, { count: 2 });

  assert.equal(listRequests.length, 0);
  assert.equal(cache.bankedResetCredits, 2);
  assert.equal(Object.hasOwn(cache, "bankedResetExpirations"), false);
});

test("a failed credit list does not fail the Codex refresh or discard the count", async (t) => {
  const { cache, listRequests } = await refreshCodexLimits(t, {
    count: 2,
    includeResetCredits: true,
    listResponse: new Response("Synthetic upstream failure", { status: 500 }),
  });

  assert.equal(listRequests.length, 1);
  assert.equal(cache.message, null);
  assert.equal(cache.bankedResetCredits, 2);
  assert.equal(Object.hasOwn(cache, "bankedResetExpirations"), false);
});

test("the Codex expiration array skips credits without a valid future expiration", async (t) => {
  const { cache } = await refreshCodexLimits(t, {
    count: 4,
    includeResetCredits: true,
    listResponse: Response.json({
      credits: [
        { id: "undated" },
        { id: "invalid", expires_at: "January 3, 2099" },
        { id: "expired", expires_at: "2000-01-01T00:00:00.000Z" },
        { id: "dated", expires_at: EARLY_EXPIRATION },
      ],
    }),
  });

  assert.equal(cache.bankedResetCredits, 4);
  assert.deepEqual(cache.bankedResetExpirations, [EARLY_EXPIRATION]);
});

test("a successful credit list with only undated credits produces an empty expiration array", async (t) => {
  const { cache } = await refreshCodexLimits(t, {
    count: 1,
    includeResetCredits: true,
    listResponse: Response.json({ credits: [{ id: "undated" }] }),
  });

  assert.equal(cache.bankedResetCredits, 1);
  assert.deepEqual(cache.bankedResetExpirations, []);
});

/**
 * A quota read that failed, or that only repeats an old answer, says nothing new about the account.
 * The background refresh must not write it: an account at 0% would look usable again.
 */
import test, { mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "quota-failed-read-"));

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const quotaCache = await import("../../src/domain/quotaCache.ts");

const originalFetch = globalThis.fetch;
test.afterEach(() => {
  globalThis.fetch = originalFetch;
  quotaCache.stopBackgroundRefresh();
  quotaCache.__clearForTests();
  mock.timers.reset();
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(process.env.DATA_DIR!, { recursive: true, force: true });
});

const settle = () => new Promise((resolve) => setTimeout(resolve, 100));

async function kiroAtZero() {
  const conn = await providersDb.createProviderConnection({
    provider: "kiro",
    authType: "oauth",
    name: "kiro-at-zero",
    accessToken: "test-token-0000",
    isActive: true,
    providerSpecificData: {
      authMethod: "google",
      profileArn: "arn:aws:codewhisperer:us-east-1:000000000000:profile/TEST",
    },
  });
  const id = String(conn.id);
  quotaCache.setQuotaCache(id, "kiro", {
    agentic_request: {
      used: 100,
      total: 100,
      remainingPercentage: 0,
      resetAt: "2099-01-01T00:00:00.000Z",
    },
  });
  assert.equal(quotaCache.isAccountQuotaExhausted(id), true);
  return id;
}

test("a refused quota read keeps the account exhausted", async () => {
  const id = await kiroAtZero();
  let calls = 0;
  globalThis.fetch = (async () => {
    calls += 1;
    return new Response("{}", { status: 401 });
  }) as typeof fetch;

  await quotaCache.__refreshEntryForTests(id);

  assert.ok(calls > 0, "the quota endpoint was asked");
  assert.equal(quotaCache.isAccountQuotaExhausted(id), true);
  assert.ok(quotaCache.getQuotaCache(id)?.quotas.agentic_request, "the known window is kept");
});

test("after a refused read the next one still waits five minutes", async () => {
  mock.timers.enable({ apis: ["setInterval", "Date"], now: Date.now() });
  await kiroAtZero();
  let calls = 0;
  globalThis.fetch = (async () => {
    calls += 1;
    return new Response("{}", { status: 401 });
  }) as typeof fetch;
  quotaCache.startBackgroundRefresh();
  const minute = async () => {
    mock.timers.tick(60_000);
    await settle();
  };

  for (let i = 0; i < 5; i++) await minute();
  const firstRead = calls;
  assert.ok(firstRead > 0, "read after five minutes");

  for (let i = 0; i < 4; i++) await minute();
  assert.equal(calls, firstRead, "no new read in the next four minutes");

  await minute();
  assert.ok(calls > firstRead, "read again after five minutes");
});

test("refused reads keep the windows for at most thirty minutes", async () => {
  mock.timers.enable({ apis: ["Date"], now: Date.now() });
  const id = await kiroAtZero();
  globalThis.fetch = (async () => new Response("{}", { status: 401 })) as typeof fetch;

  mock.timers.tick(29 * 60_000);
  await quotaCache.__refreshEntryForTests(id);
  assert.equal(quotaCache.getQuotaWindowStatus(id, "agentic_request")?.reachedThreshold, true);

  mock.timers.tick(60_000);
  await quotaCache.__refreshEntryForTests(id);
  assert.equal(quotaCache.getQuotaWindowStatus(id, "agentic_request"), null);
});

test("a stale Claude answer does not renew the age of the entry", async () => {
  mock.timers.enable({ apis: ["Date"], now: Date.now() });
  const conn = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name: "claude-stale",
    accessToken: "test-token-0001",
    isActive: true,
  });
  const id = String(conn.id);
  quotaCache.setQuotaCache(id, "claude", { "session (5h)": { remainingPercentage: 50 } });
  let status = 200;
  globalThis.fetch = (async () =>
    status === 200
      ? Response.json({ five_hour: { utilization: 100, resets_at: "2099-01-01T00:00:00.000Z" } })
      : new Response("{}", { status })) as typeof fetch;

  await quotaCache.__refreshEntryForTests(id);
  const freshAt = quotaCache.getQuotaCache(id)!.fetchedAt;

  status = 429;
  mock.timers.tick(20 * 60_000);
  await quotaCache.__refreshEntryForTests(id);

  assert.equal(quotaCache.getQuotaCache(id)!.fetchedAt, freshAt);
});

test("an API key moved to a server without quota drops the old windows", async (t) => {
  process.env.APIKEY_QUOTA_REFRESH_ENABLED = "true";
  t.after(() => delete process.env.APIKEY_QUOTA_REFRESH_ENABLED);
  const conn = await providersDb.createProviderConnection({
    provider: "firecrawl",
    authType: "apikey",
    name: "firecrawl-self-hosted",
    apiKey: "test-key-0000",
    isActive: true,
    providerSpecificData: { baseUrl: "http://192.168.1.50:3002" },
  });
  const id = String(conn.id);
  quotaCache.setQuotaCache(id, "firecrawl", {
    credits: {
      used: 100,
      total: 100,
      remainingPercentage: 0,
      resetAt: "2099-01-01T00:00:00.000Z",
    },
  });
  assert.equal(quotaCache.isAccountQuotaExhausted(id), true);

  await quotaCache.__refreshEntryForTests(id);

  assert.equal(quotaCache.isAccountQuotaExhausted(id), false);
  assert.deepEqual(quotaCache.getQuotaCache(id)?.quotas, {});
});

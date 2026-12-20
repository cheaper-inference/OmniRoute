/**
 * Antigravity / agy quota polling stays on the shape of the real clients:
 *  - the background refresh and the scheduled sweep skip a connection with no request in the last
 *    30 minutes (unless its cached quota is exhausted and the reset time has passed);
 *  - loadCodeAssist is read once per 24 h per connection;
 *  - quota RPCs go to the production host first and never to the daily or sandbox hosts;
 *  - retrieveUserQuotaSummary (weekly widget) runs only on a dashboard view.
 * ANTIGRAVITY_QUOTA_POLL_IDLE=1 restores the old polling of idle connections.
 */
import test, { afterEach, beforeEach, describe, mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ag-poll-gate-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-ag-poll-gate-secret";
process.env.PROVIDER_LIMITS_SYNC_SPACING_MS = "0";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const limits = await import("../../src/lib/usage/providerLimits.ts");
const quotaCache = await import("../../src/domain/quotaCache.ts");
const usageModule = await import("../../open-sse/services/usage.ts");
const upstream = await import("../../open-sse/config/antigravityUpstream.ts");
const gate = await import("../../src/domain/antigravityQuotaPollGate.ts");

const originalFetch = globalThis.fetch;
const IDLE_ENV = "ANTIGRAVITY_QUOTA_POLL_IDLE";
const PROD = "https://cloudcode-pa.googleapis.com";
const NOW = Date.parse("2026-12-08T12:00:00.000Z");
const MIN = 60_000;
const iso = (ms: number) => new Date(ms).toISOString();

let savedIdle: string | undefined;
beforeEach(() => {
  savedIdle = process.env[IDLE_ENV];
  delete process.env[IDLE_ENV];
});
afterEach(() => {
  globalThis.fetch = originalFetch;
  if (savedIdle === undefined) delete process.env[IDLE_ENV];
  else process.env[IDLE_ENV] = savedIdle;
  quotaCache.__clearForTests();
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type Call = { url: string; rpc: string };
function stubGoogle(calls: Call[]) {
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    const rpc = url.split(":").pop()?.split("?")[0] ?? url;
    if (!url.includes("googleapis.com/v1internal")) {
      return new Response("{}", { status: 200, headers: { "content-type": "application/json" } });
    }
    calls.push({ url, rpc });
    const body =
      rpc === "loadCodeAssist"
        ? { cloudaicompanionProject: { id: "proj-1" }, currentTier: { id: "free-tier" } }
        : rpc === "retrieveUserQuota"
          ? {
              buckets: [
                {
                  modelId: "gemini-3.8-flash-high",
                  remainingFraction: 0.5,
                  resetTime: iso(Date.now() + 3600_000),
                },
              ],
            }
          : rpc === "fetchAvailableModels"
            ? {
                models: {
                  "gemini-3.8-flash-high": {
                    quotaInfo: { remainingFraction: 0.9, resetTime: iso(Date.now() + 3600_000) },
                  },
                },
              }
            : { groups: [] };
    return new Response(JSON.stringify(body), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
}

const conn = (lastUsedAt: string | null, provider = "antigravity") => ({
  id: "c1",
  provider,
  lastUsedAt,
});
const exhaustedEntry = (resetAt: string | null) =>
  ({ exhausted: true, nextResetAt: resetAt, fetchedAt: NOW - 10 * MIN }) as never;

describe("activity gate", () => {
  test("a connection used in the last 30 minutes is active", () => {
    assert.equal(gate.shouldSkipIdleAntigravityPoll(conn(iso(NOW - 29 * MIN)), null, NOW), false);
  });

  test("a connection with no request in 30 minutes, or never used, is idle", () => {
    assert.equal(gate.shouldSkipIdleAntigravityPoll(conn(iso(NOW - 31 * MIN)), null, NOW), true);
    assert.equal(gate.shouldSkipIdleAntigravityPoll(conn(null), null, NOW), true);
    assert.equal(gate.shouldSkipIdleAntigravityPoll(conn("not a date"), null, NOW), true);
    assert.equal(
      gate.shouldSkipIdleAntigravityPoll(conn(iso(NOW - 31 * MIN), "agy"), null, NOW),
      true
    );
  });

  test("an idle connection whose exhausted quota has passed its reset time is polled once", () => {
    const idle = conn(iso(NOW - 5 * 60 * MIN));
    assert.equal(
      gate.shouldSkipIdleAntigravityPoll(idle, exhaustedEntry(iso(NOW - MIN)), NOW),
      false
    );
    assert.equal(
      gate.shouldSkipIdleAntigravityPoll(idle, exhaustedEntry(iso(NOW + MIN)), NOW),
      true
    );
    assert.equal(gate.shouldSkipIdleAntigravityPoll(idle, exhaustedEntry(null), NOW), true);
    const healthy = { exhausted: false, nextResetAt: iso(NOW - MIN) } as never;
    assert.equal(gate.shouldSkipIdleAntigravityPoll(idle, healthy, NOW), true);
  });

  test("other providers are never gated", () => {
    assert.equal(gate.shouldSkipIdleAntigravityPoll(conn(null, "claude"), null, NOW), false);
    assert.equal(gate.shouldSkipIdleAntigravityPoll(conn(null, "codex"), null, NOW), false);
  });

  test("ANTIGRAVITY_QUOTA_POLL_IDLE=1 restores idle polling", () => {
    process.env[IDLE_ENV] = "1";
    assert.equal(gate.shouldSkipIdleAntigravityPoll(conn(null), null, NOW), false);
  });
});

describe("hosts", () => {
  test("quota RPC hosts are the production host only; generation hosts are unchanged", () => {
    assert.deepEqual([...upstream.ANTIGRAVITY_QUOTA_BASE_URLS], [PROD]);
    assert.deepEqual(
      [...upstream.ANTIGRAVITY_GENERATION_BASE_URLS],
      ["https://daily-cloudcode-pa.googleapis.com"]
    );
    assert.deepEqual(
      [...upstream.ANTIGRAVITY_RUNTIME_BASE_URLS],
      ["https://daily-cloudcode-pa.googleapis.com", PROD]
    );
    for (const url of upstream.getAntigravityQuotaFetchAvailableModelsUrls()) {
      assert.ok(url.startsWith(PROD), url);
    }
    // model discovery keeps its own list (it is not a quota poll)
    assert.equal(upstream.getAntigravityFetchAvailableModelsUrls().length, 3);
  });

  test("a usage read sends the three quota RPCs and loadCodeAssist to the production host only", async () => {
    const calls: Call[] = [];
    stubGoogle(calls);
    const result = await usageModule.getUsageForProvider(
      { id: "host-1", provider: "antigravity", accessToken: "host-token-1", projectId: "proj-1" },
      { forceRefresh: true, includeWeeklySummary: true } as never
    );
    assert.ok(result && "quotas" in result);
    const rpcs = new Set(calls.map((c) => c.rpc));
    for (const rpc of [
      "loadCodeAssist",
      "retrieveUserQuota",
      "fetchAvailableModels",
      "retrieveUserQuotaSummary",
    ]) {
      assert.ok(rpcs.has(rpc), `${rpc} was sent`);
    }
    for (const call of calls) assert.ok(call.url.startsWith(PROD), call.url);
  });
});

describe("loadCodeAssist cache", () => {
  test("loadCodeAssist is read once for repeated usage reads, even with forceRefresh", async () => {
    const calls: Call[] = [];
    stubGoogle(calls);
    const read = () =>
      usageModule.getUsageForProvider(
        {
          id: "lca-1",
          provider: "antigravity",
          accessToken: "lca-token-0001",
          projectId: "proj-1",
        },
        { forceRefresh: true } as never
      );
    await read();
    await read();
    await read();
    assert.equal(calls.filter((c) => c.rpc === "loadCodeAssist").length, 1);
    assert.equal(calls.filter((c) => c.rpc === "retrieveUserQuota").length, 3);
  });
});

describe("weekly summary only on a dashboard view", () => {
  test("a background read (no includeWeeklySummary) never sends retrieveUserQuotaSummary", async () => {
    const calls: Call[] = [];
    stubGoogle(calls);
    await usageModule.getUsageForProvider(
      { id: "sum-1", provider: "antigravity", accessToken: "sum-token-0001", projectId: "proj-1" },
      { forceRefresh: true } as never
    );
    assert.equal(calls.filter((c) => c.rpc === "retrieveUserQuotaSummary").length, 0);
    assert.ok(calls.some((c) => c.rpc === "retrieveUserQuota"));
  });

  test("a dashboard read sends it once", async () => {
    const calls: Call[] = [];
    stubGoogle(calls);
    await usageModule.getUsageForProvider(
      { id: "sum-2", provider: "antigravity", accessToken: "sum-token-0002", projectId: "proj-1" },
      { forceRefresh: true, includeWeeklySummary: true } as never
    );
    assert.equal(calls.filter((c) => c.rpc === "retrieveUserQuotaSummary").length, 1);
  });
});

describe("weekly windows between dashboard views", () => {
  test("a background read reuses the last dashboard summary without a summary RPC", async () => {
    const calls: Call[] = [];
    const base = globalThis.fetch;
    stubGoogle(calls);
    const stub = globalThis.fetch;
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
      if (url.endsWith(":retrieveUserQuotaSummary")) {
        calls.push({ url, rpc: "retrieveUserQuotaSummary" });
        return Response.json({
          groups: [
            {
              displayName: "Gemini Models",
              buckets: [
                { bucketId: "gemini-weekly", displayName: "Weekly Quota", remainingFraction: 0.6 },
              ],
            },
          ],
        });
      }
      return stub(input, init);
    }) as typeof fetch;
    const connection = {
      id: "wk-1",
      provider: "antigravity",
      accessToken: "wk-token-000001",
      projectId: "proj-1",
    };
    const dashboard = (await usageModule.getUsageForProvider(connection, {
      forceRefresh: true,
      includeWeeklySummary: true,
    })) as { quotas: Record<string, { remainingPercentage?: number }> };
    assert.equal(dashboard.quotas.gemini_weekly?.remainingPercentage, 60);

    const before = calls.filter((c) => c.rpc === "retrieveUserQuotaSummary").length;
    const background = (await usageModule.getUsageForProvider(connection, {
      forceRefresh: true,
    })) as { quotas: Record<string, { remainingPercentage?: number }> };
    assert.equal(calls.filter((c) => c.rpc === "retrieveUserQuotaSummary").length, before);
    assert.equal(background.quotas.gemini_weekly?.remainingPercentage, 60);
    globalThis.fetch = base;
  });
});

describe("background refresh (P1) and scheduled sweep (P2)", () => {
  async function makeConnection(lastUsedAt: string | null, email = "bg@example.invalid") {
    const created = (await providers.createProviderConnection({
      provider: "antigravity",
      authType: "oauth",
      isActive: true,
      testStatus: "active",
      priority: 1,
      accessToken: `bg-token-${Math.random().toString(36).slice(2, 12)}`,
      email,
      projectId: "proj-1",
      expiresAt: new Date(Date.now() + 24 * 3600_000).toISOString(),
    })) as { id: string };
    if (lastUsedAt !== undefined) await providers.touchConnectionLastUsed(created.id, 1);
    if (lastUsedAt === null || lastUsedAt !== undefined) {
      const db = core.getDbInstance() as unknown as {
        prepare: (sql: string) => { run: (...a: unknown[]) => unknown };
      };
      db.prepare("UPDATE provider_connections SET last_used_at = ? WHERE id = ?").run(
        lastUsedAt,
        created.id
      );
    }
    return created.id;
  }

  async function tick(id: string) {
    // an old cache entry makes the 60 s tick want a refresh of this connection
    quotaCache.setQuotaCache(id, "antigravity", {
      "gemini-3.8-flash-high": { remainingPercentage: 50, resetAt: iso(Date.now() + 3600_000) },
    });
    const entry = quotaCache.getQuotaCache(id)!;
    entry.fetchedAt = Date.now() - 10 * MIN;
    mock.timers.enable({ apis: ["setInterval"] });
    try {
      quotaCache.startBackgroundRefresh();
      mock.timers.tick(60_000);
      await new Promise((resolve) => setTimeout(resolve, 1700));
    } finally {
      quotaCache.stopBackgroundRefresh();
      mock.timers.reset();
    }
  }

  test("P1: an idle connection gets no RPC, an active one gets the quota RPCs without the weekly summary", async () => {
    const calls: Call[] = [];
    stubGoogle(calls);
    const idle = await makeConnection(iso(Date.now() - 3 * 3600_000));
    await tick(idle);
    assert.equal(calls.length, 0, "idle connection: no Google call");

    const active = await makeConnection(iso(Date.now() - 2 * MIN));
    await tick(active);
    assert.ok(
      calls.some((c) => c.rpc === "retrieveUserQuota"),
      "active connection is polled"
    );
    assert.equal(calls.filter((c) => c.rpc === "retrieveUserQuotaSummary").length, 0);
  });

  test("P1: ANTIGRAVITY_QUOTA_POLL_IDLE=1 polls the idle connection again", async () => {
    process.env[IDLE_ENV] = "1";
    const calls: Call[] = [];
    stubGoogle(calls);
    const idle = await makeConnection(iso(Date.now() - 3 * 3600_000));
    await tick(idle);
    assert.ok(calls.some((c) => c.rpc === "retrieveUserQuota"));
  });

  test("P2: the scheduled sweep skips the idle connection and syncs the active one", async () => {
    const calls: Call[] = [];
    stubGoogle(calls);
    await makeConnection(iso(Date.now() - 3 * 3600_000));
    const result = await limits.syncAllProviderLimits({ source: "scheduled" });
    assert.equal(calls.length, 0, "no Google call for an idle account");
    assert.equal(result.total, 0);

    await makeConnection(iso(Date.now() - 2 * MIN));
    const next = await limits.syncAllProviderLimits({ source: "scheduled" });
    assert.ok(calls.some((c) => c.rpc === "retrieveUserQuota"));
    assert.equal(next.total, 1);
    assert.equal(calls.filter((c) => c.rpc === "retrieveUserQuotaSummary").length, 0);
  });

  test("a manual sync still reads every connection, idle or not", async () => {
    const calls: Call[] = [];
    stubGoogle(calls);
    await makeConnection(iso(Date.now() - 3 * 3600_000));
    const result = await limits.syncAllProviderLimits({ source: "manual" });
    assert.equal(result.total, 1);
    assert.ok(calls.some((c) => c.rpc === "retrieveUserQuota"));
  });

  // The default fill-first strategy never writes `last_used_at` (only round-robin and least-used do),
  // so a fill-first account that serves every request still has none. Its served requests are in
  // the usage history, which every strategy writes.
  function recordServedRequest(connectionId: string, at: string) {
    const db = core.getDbInstance() as unknown as {
      prepare: (sql: string) => { run: (...a: unknown[]) => unknown };
    };
    db.prepare(
      "INSERT INTO usage_history (provider, model, connection_id, timestamp) VALUES (?, ?, ?, ?)"
    ).run("antigravity", "gemini-3.8-flash-high", connectionId, at);
  }

  test("P2: a fill-first account with no last_used_at but a recent served request is synced", async () => {
    const calls: Call[] = [];
    stubGoogle(calls);
    const id = await makeConnection(null, "served-recent@example.invalid");
    recordServedRequest(id, iso(Date.now() - 2 * MIN));
    const result = await limits.syncAllProviderLimits({ source: "scheduled", connectionIds: [id] });
    assert.equal(result.total, 1);
    assert.ok(calls.some((c) => c.rpc === "retrieveUserQuota"));
  });

  test("P2: an account whose last served request is old is still skipped", async () => {
    const calls: Call[] = [];
    stubGoogle(calls);
    const id = await makeConnection(null, "served-old@example.invalid");
    recordServedRequest(id, iso(Date.now() - 3 * 3600_000));
    const result = await limits.syncAllProviderLimits({ source: "scheduled", connectionIds: [id] });
    assert.equal(result.total, 0);
    console.log("DBG calls", JSON.stringify(calls));
    assert.equal(calls.length, 0);
  });

  test("P1: a fill-first account with a recent served request gets the background refresh", async () => {
    const calls: Call[] = [];
    stubGoogle(calls);
    const id = await makeConnection(null, "served-bg@example.invalid");
    recordServedRequest(id, iso(Date.now() - 2 * MIN));
    await tick(id);
    assert.ok(calls.some((c) => c.rpc === "retrieveUserQuota"));
  });
});

describe("dashboard route", () => {
  test("GET /api/usage/[connectionId] asks for the weekly summary", () => {
    const source = fs.readFileSync(
      path.join(import.meta.dirname, "../../src/app/api/usage/[connectionId]/route.ts"),
      "utf8"
    );
    assert.match(source, /includeWeeklySummary:\s*true/);
  });
});

import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import type { CodexWreqWebSocket } from "../../open-sse/executors/codex/appServerClient.ts";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-codex-app-credits-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "test-app-server-credits-key";

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection, getProviderConnectionById, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const {
  getProviderLimitsCache,
  getAllProviderLimitsCache,
  setProviderLimitsCache,
  setProviderLimitsCacheBatch,
} = await import("../../src/lib/db/providerLimits.ts");
const { getUsageForProvider } = await import("../../open-sse/services/usage.ts");
const { setCodexUsageFetchForTests } = await import("../../open-sse/services/usage/codex.ts");
const { getAllModelLockouts, lockExactModel, lockModel } =
  await import("../../open-sse/services/accountFallback.ts");
const { RateLimitReason } = await import("../../open-sse/config/constants.ts");
const { codexAppServerQuotaBinding } =
  await import("../../open-sse/executors/codex/appServerTransport.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { GET: readUsage } = await import("../../src/app/api/usage/[connectionId]/route.ts");
const { GET: readCachedQuota } = await import("../../src/app/api/usage/provider-limits/route.ts");
const { __setCodexWebSocketTransportForTesting } =
  await import("../../open-sse/executors/codex.ts");
const { supportsProviderQuota } = await import("../../src/shared/utils/providerQuotaVisibility.ts");
const { GET, POST } = await import("../../src/app/api/usage/codex-reset-credit/route.ts");
const { parseQuotaData } =
  await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/quotaParsing.ts");
const { computeCanRedeemResetCredit } =
  await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/utils.tsx");

const config = {
  codexAppServerUrl: "ws://localhost:1456",
  codexAppServerToken: "fixture-app-server-capability",
};
const endpoint = "http://localhost/api/usage/codex-reset-credit";
const originals = { fetch: globalThis.fetch };
const lostReply = Symbol("response lost after provider commit");
let managementKey: string;
let inferenceKey: string;

const RELEASE_FLAG = "CODEX_APP_SERVER_RESET_RELEASES_COOLDOWN";
function releaseCooldown(t: { after: (fn: () => void) => void }, on = true) {
  const previous = process.env[RELEASE_FLAG];
  if (on) process.env[RELEASE_FLAG] = "true";
  else delete process.env[RELEASE_FLAG];
  t.after(() => {
    if (previous === undefined) delete process.env[RELEASE_FLAG];
    else process.env[RELEASE_FLAG] = previous;
  });
}

function snapshot(accountId: string | null = "fixture-account", resetCount = 1) {
  return {
    accountId,
    ordinaryUsageAllowed: true,
    rateLimits: {
      limitId: "codex",
      planType: "plus",
      primary: { usedPercent: 36, windowDurationMins: 300, resetsAt: null },
      secondary: null,
      credits: { hasCredits: true, unlimited: false, balance: "4.5" },
    },
    rateLimitResetCredits: {
      availableCount: resetCount,
      credits:
        resetCount > 0
          ? [
              {
                id: "fixture-credit",
                resetType: "codexRateLimits",
                status: "available",
                expiresAt: null,
              },
            ]
          : [],
    },
  };
}

function mockDaemon(read: () => unknown, consume?: () => unknown) {
  const methods: string[] = [];
  const selections: unknown[] = [];
  let closed = 0;
  __setCodexWebSocketTransportForTesting(async (url, opts) => {
    assert.equal(url, config.codexAppServerUrl);
    assert.deepEqual(opts?.headers, { Authorization: `Bearer ${config.codexAppServerToken}` });
    const socket: CodexWreqWebSocket = {
      send(data) {
        const request = JSON.parse(data);
        methods.push(request.method);
        if (request.id === undefined) return;
        const response = { jsonrpc: "2.0", id: request.id };
        if (request.method === "initialize") {
          queueMicrotask(() =>
            socket.onmessage?.({ data: JSON.stringify({ ...response, result: {} }) })
          );
        } else if (request.method === "account/rateLimits/read") {
          queueMicrotask(async () => {
            const result = await read();
            socket.onmessage?.({ data: JSON.stringify({ ...response, result }) });
          });
        } else if (request.method === "account/rateLimitResetCredit/consume") {
          selections.push(request.params);
          queueMicrotask(async () => {
            const result = await consume?.();
            if (result === lostReply) {
              socket.onerror?.({ message: "fixture connection interrupted" });
              return;
            }
            const reply =
              result === undefined
                ? { ...response, error: { code: -32601, message: "Unknown method" } }
                : { ...response, result };
            socket.onmessage?.({ data: JSON.stringify(reply) });
          });
        } else {
          assert.fail(`Unexpected fixture RPC ${request.method}`);
        }
      },
      close() {
        closed++;
      },
      onmessage: null,
      onerror: null,
      onclose: null,
    };
    return socket;
  });
  return { methods, selections, closed: () => closed };
}

async function newConnection(legacy = false) {
  const provider = legacy ? "codex" : "codex-app-server";
  const connection = await createProviderConnection({
    name: `fixture-${provider}-${Math.random()}`,
    provider,
    authType: legacy ? "oauth" : "apikey",
    providerSpecificData: { ...config, ...(legacy ? { codexTransport: "app-server" } : {}) },
  });
  assert.equal(typeof connection.id, "string");
  return { id: String(connection.id), provider };
}

async function fetchUsage(connectionId: string) {
  const response = await readUsage(new Request(`http://localhost/api/usage/${connectionId}`), {
    params: Promise.resolve({ connectionId }),
  });
  assert.equal(response.status, 200);
  return response.json();
}

async function cachedQuota(connectionId: string) {
  const response = await readCachedQuota();
  assert.equal(response.status, 200);
  return (await response.json()).caches[connectionId];
}

async function list(connectionId: string, authorization: string | null = managementKey) {
  return GET(
    new Request(`${endpoint}?connectionId=${encodeURIComponent(connectionId)}`, {
      headers: authorization ? { authorization: `Bearer ${authorization}` } : undefined,
    })
  );
}

async function redeem(
  connectionId: string,
  creditId: string,
  authorization: string | null = managementKey
) {
  const headers = new Headers({ "content-type": "application/json" });
  if (authorization) headers.set("authorization", `Bearer ${authorization}`);
  return POST(
    new Request(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({ connectionId, idempotencyKey: "fixture-attempt-id", creditId }),
    })
  );
}

test.before(async () => {
  await updateSettings({ requireLogin: false });
  managementKey = (await createApiKey("fixture manage", "codex-app-quota-fixture", ["manage"])).key;
  inferenceKey = (await createApiKey("fixture inference", "codex-app-quota-fixture")).key;
  globalThis.fetch = async () => {
    assert.fail("App Server usage must not fall through to direct HTTP");
  };
});

test.afterEach(() => {
  __setCodexWebSocketTransportForTesting(undefined);
});

test.after(() => {
  globalThis.fetch = originals.fetch;
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

test("the quota dashboard supports native and legacy App Server usage through the same daemon", async () => {
  const daemon = mockDaemon(() => snapshot());
  for (const legacy of [false, true]) {
    const connection = await newConnection(legacy);
    const response = await readUsage(new Request(`http://localhost/api/usage/${connection.id}`), {
      params: Promise.resolve({ connectionId: connection.id }),
    });
    assert.equal(response.status, 200);
    const usage = await response.json();
    assert.equal(usage.bankedResetCredits, 1);
    assert.deepEqual(usage.paidCredits, {
      hasCredits: true,
      unlimited: false,
      overageLimitReached: false,
      balance: 4.5,
    });
    assert.equal(supportsProviderQuota(connection.provider, connection), true);
    const cached = getAllProviderLimitsCache()[connection.id];
    assert.equal(usage.fetchedAt, cached.fetchedAt);
    assert.equal(cached.resetCreditRedemptionAvailable, true);
    const rows = parseQuotaData(connection.provider, cached);
    assert.equal(computeCanRedeemResetCredit(connection.provider, rows, { raw: cached }), true);
    assert.equal(rows.find((row: { name: string }) => row.name === "session")?.used, 36);
    assert.equal(
      rows.find((row: { name: string }) => row.name === "banked_reset_credits")?.creditCount,
      1
    );
  }
  assert.equal(daemon.closed(), 2);
  assert.equal(daemon.methods.filter((method) => method === "account/rateLimits/read").length, 2);
  assert.deepEqual(daemon.selections, []);
});

test("banked credit actions require a management credential even when dashboard login is optional", async () => {
  const daemon = mockDaemon(() => snapshot());
  for (const legacy of [false, true]) {
    const connection = await newConnection(legacy);
    const listAnonymous = await list(connection.id, null);
    assert.equal(listAnonymous.status, 401);
    const redeemAnonymous = await redeem(connection.id, "unbound-selection", null);
    assert.equal(redeemAnonymous.status, 401);
    assert.equal((await list(connection.id, inferenceKey)).status, 403);
    assert.equal((await redeem(connection.id, "unbound-selection", inferenceKey)).status, 403);
  }
  assert.deepEqual(daemon.methods, []);
});

test("the authorized reset route consumes a specifically selected banked credit and returns fresh usage", async () => {
  for (const legacy of [false, true]) {
    const connection = await newConnection(legacy);
    let remaining = 1;
    const daemon = mockDaemon(
      () => snapshot("fixture-account", remaining),
      () => {
        remaining = 0;
        return { outcome: "reset" };
      }
    );
    const listed = await list(connection.id);
    assert.equal(listed.status, 200);
    const detail = await listed.json();
    assert.equal(detail.availableCount, 1);
    const token = detail.credits[0].selectionToken;
    assert.equal(typeof token, "string");
    assert.notEqual(token, "fixture-credit");
    assert.equal(JSON.stringify(detail).includes("fixture-account"), false);
    const response = await redeem(connection.id, token);
    assert.equal(response.status, 200);
    const result = await response.json();
    assert.equal(result.outcome, "reset");
    assert.equal(result.usage.bankedResetCredits, 0);
    const persisted = getProviderLimitsCache(connection.id)!;
    assert.equal(persisted.fetchedAt, result.appServerCacheFloorAt);
    assert.equal(persisted.bankedResetCredits, 0);
    assert.equal(persisted.resetCreditRedemptionAvailable, false);
    const delayed = { ...persisted, fetchedAt: "2000-01-01T00:00:00.000Z", bankedResetCredits: 1 };
    setProviderLimitsCache(connection.id, delayed);
    const published = { [connection.id]: delayed };
    setProviderLimitsCacheBatch([{ connectionId: connection.id, entry: delayed }], published);
    assert.equal(published[connection.id].bankedResetCredits, 0);
    assert.equal(getProviderLimitsCache(connection.id)?.bankedResetCredits, 0);
    assert.deepEqual(daemon.selections, [
      { creditId: "fixture-credit", idempotencyKey: "fixture-attempt-id" },
    ]);
    assert.equal(daemon.closed(), 2);
  }
});

test("account changes, unbound selections and older daemon capabilities do not misreport a reset", async () => {
  const connection = await newConnection();
  let account = "fixture-account";
  const daemon = mockDaemon(() => snapshot(account));
  const listed = await list(connection.id);
  assert.equal(listed.status, 200);
  const currentToken = (await listed.json()).credits[0].selectionToken;
  account = "different-account";
  const mismatch = await redeem(connection.id, currentToken);
  assert.equal(mismatch.status, 409);
  assert.equal(getProviderLimitsCache(connection.id), null);
  assert.deepEqual(daemon.selections, []);

  account = "fixture-account";
  const response = await redeem(connection.id, currentToken);
  assert.equal(response.status, 501);
  assert.equal((await response.json()).code, "codex_app_server_method_unavailable");
  assert.equal(daemon.selections.length, 1);
});

test("a known balance with an unidentified account has no selectable reset credit", async () => {
  const connection = await newConnection();
  const daemon = mockDaemon(() => snapshot(null));
  const listed = await list(connection.id);
  assert.equal(listed.status, 200);
  const result = await listed.json();
  assert.equal(result.availableCount, 1);
  assert.deepEqual(result.credits, []);
  const response = await redeem(connection.id, "unbound-selection");
  assert.equal(response.status, 409);
  assert.deepEqual(daemon.selections, []);
});

test("a count without credit details or a bound account keeps the banked count read-only", async () => {
  for (const legacy of [false, true]) {
    const connection = await newConnection(legacy);
    const currentSnapshot = snapshot(legacy ? "fixture-account" : null);
    const daemon = mockDaemon(() => ({
      ...currentSnapshot,
      rateLimitResetCredits: { availableCount: 1, credits: null },
    }));
    const response = await readUsage(new Request(`http://localhost/api/usage/${connection.id}`), {
      params: Promise.resolve({ connectionId: connection.id }),
    });
    assert.equal(response.status, 200);
    const raw = await response.json();
    assert.equal(raw.bankedResetCredits, 1);
    const cached = getAllProviderLimitsCache()[connection.id];
    assert.equal(cached.resetCreditRedemptionAvailable, false);
    const rows = parseQuotaData(connection.provider, cached);
    assert.equal(computeCanRedeemResetCredit(connection.provider, rows, { raw: cached }), false);
    assert.deepEqual(daemon.selections, []);
  }
});

test("an ambiguous consume refreshes usage and refuses to spend a different credit on retry", async () => {
  const connection = await newConnection();
  let remaining = 1;
  const daemon = mockDaemon(
    () => snapshot("fixture-account", remaining),
    () => {
      remaining = 0;
      return lostReply;
    }
  );
  const detail = await (await list(connection.id)).json();
  const token = detail.credits[0].selectionToken;
  const first = await redeem(connection.id, token);
  assert.equal(first.status, 502);
  const unconfirmed = await first.json();
  assert.equal(unconfirmed.code, "codex_app_server_reset_unconfirmed");
  assert.equal(unconfirmed.usage.bankedResetCredits, 0);
  assert.equal(getProviderLimitsCache(connection.id)?.fetchedAt, unconfirmed.appServerCacheFloorAt);
  assert.equal(getProviderLimitsCache(connection.id)?.bankedResetCredits, 0);
  const retry = await redeem(connection.id, token);
  assert.equal(retry.status, 409);
  assert.equal((await retry.json()).usage.bankedResetCredits, 0);
  assert.deepEqual(daemon.selections, [
    { creditId: "fixture-credit", idempotencyKey: "fixture-attempt-id" },
  ]);
});

test(
  "a reset awaiting refresh hides the old count from persisted, delayed and fresh-tab reads",
  { timeout: 15_000 },
  async (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
    const connection = await newConnection();
    let current = snapshot("fixture-account", 2);
    let readFails = false;
    let holdNextRead = false;
    const lateRead = Promise.withResolvers<unknown>();
    const lateReadStarted = Promise.withResolvers<void>();
    mockDaemon(
      () => {
        if (holdNextRead) {
          holdNextRead = false;
          lateReadStarted.resolve();
          return lateRead.promise;
        }
        return readFails ? undefined : current;
      },
      () => {
        readFails = true;
        return { outcome: "reset" };
      }
    );
    const firstUsage = await fetchUsage(connection.id);
    assert.equal(firstUsage.bankedResetCredits, 2);
    const { credits } = await (await list(connection.id)).json();
    holdNextRead = true;
    const overlappingPoll = fetchUsage(connection.id);
    await lateReadStarted.promise;

    const receipt = await redeem(connection.id, credits[0].selectionToken);
    assert.equal(receipt.status, 200);
    const result = await receipt.json();
    try {
      assert.equal(result.outcome, "reset");
      assert.equal(result.refreshPending, true);
      assert.equal(result.usage?.bankedResetCredits, undefined);
      assert.equal(result.usage?.resetCreditRedemptionPending, true);
      assert.equal(JSON.stringify(result).includes("fixture-account"), false);
      for (const usage of [
        getProviderLimitsCache(connection.id),
        await cachedQuota(connection.id),
      ]) {
        assert.equal(usage.bankedResetCredits, undefined);
        assert.equal(usage.resetCreditRedemptionPending, true);
        assert.equal(usage.resetCreditRedemptionAvailable, false);
        assert.equal(usage.fetchedAt, result.appServerCacheFloorAt);
      }
    } finally {
      lateRead.resolve(current);
      await overlappingPoll;
    }
    assert.equal((await overlappingPoll).resetCreditRedemptionPending, true);
    assert.equal((await fetchUsage(connection.id)).bankedResetCredits, undefined);
    t.mock.timers.tick(100);
    readFails = false;
    current = snapshot(null, 2);
    assert.equal((await fetchUsage(connection.id)).resetCreditRedemptionPending, true);
    current = snapshot("fixture-account", 0);
    assert.equal((await fetchUsage(connection.id)).bankedResetCredits, 0);
    assert.equal((await cachedQuota(connection.id)).resetCreditRedemptionPending, undefined);
  }
);

test("matching quota refreshes can update windows without confirming an omitted balance", async (t) => {
  releaseCooldown(t);
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  const connection = await newConnection();
  await updateProviderConnection(connection.id, {
    testStatus: "rate_limited",
    lastErrorType: "quota_exhausted",
    lastErrorAt: new Date().toISOString(),
    rateLimitedUntil: new Date(Date.now() + 60_000).toISOString(),
    errorCode: 429,
  });
  let current = snapshot("fixture-account", 2);
  let includeBalance = true;
  mockDaemon(
    () => ({
      ...current,
      rateLimitResetCredits: includeBalance ? current.rateLimitResetCredits : undefined,
    }),
    () => {
      includeBalance = false;
      current.rateLimits.primary.usedPercent = 7;
      t.mock.timers.tick(100);
      return { outcome: "reset" };
    }
  );

  assert.equal((await fetchUsage(connection.id)).bankedResetCredits, 2);
  const { credits } = await (await list(connection.id)).json();
  const response = await redeem(connection.id, credits[0].selectionToken);
  assert.equal(response.status, 200);
  const result = await response.json();
  assert.equal(result.outcome, "reset");
  assert.equal(result.refreshPending, true);
  assert.equal(result.usage.bankedResetCredits, undefined);
  assert.equal(result.usage.resetCreditRedemptionPending, true);
  assert.equal((await getProviderConnectionById(connection.id))?.rateLimitedUntil ?? null, null);

  const readWindow = (usage: unknown) =>
    parseQuotaData(connection.provider, usage).find(
      (row: { name: string }) => row.name === "session"
    )?.used;
  assert.equal(readWindow(await cachedQuota(connection.id)), 7);
  t.mock.timers.tick(100);
  current.rateLimits.primary.usedPercent = 9;
  const partial = await fetchUsage(connection.id);
  assert.equal(partial.resetCreditRedemptionPending, true);
  assert.equal(partial.bankedResetCredits, undefined);
  assert.equal(readWindow(partial), 9);
  assert.equal(readWindow(await cachedQuota(connection.id)), 9);

  t.mock.timers.tick(100);
  includeBalance = true;
  current = snapshot("fixture-account", 0);
  assert.equal((await fetchUsage(connection.id)).bankedResetCredits, 0);
  assert.equal((await cachedQuota(connection.id)).resetCreditRedemptionPending, undefined);
});

test("a fresh observation for a different account clears only its connection's pending balance", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  const connection = await newConnection();
  let current = snapshot("old-account", 2);
  let readFails = false;
  mockDaemon(
    () => (readFails ? undefined : current),
    () => {
      readFails = true;
      return { outcome: "reset" };
    }
  );
  await fetchUsage(connection.id);
  const { credits } = await (await list(connection.id)).json();
  assert.equal((await redeem(connection.id, credits[0].selectionToken)).status, 200);
  assert.equal((await cachedQuota(connection.id)).resetCreditRedemptionPending, true);

  // An observation from the same millisecond as the pending one is not newer, so it is dropped.
  t.mock.timers.tick(100);
  readFails = false;
  current = snapshot("new-account", 3);
  assert.equal((await fetchUsage(connection.id)).bankedResetCredits, 3);
  const fresh = await cachedQuota(connection.id);
  assert.equal(fresh.bankedResetCredits, 3);
  assert.equal(fresh.resetCreditRedemptionPending, undefined);
  assert.equal(JSON.stringify(fresh).includes("new-account"), false);
});

test("a pending reset does not inherit quota data from another account", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  const connection = await newConnection();
  let current = snapshot("previous-account", 2);
  let interrupted = false;
  mockDaemon(
    () => (interrupted ? undefined : current),
    () => {
      interrupted = true;
      return { outcome: "reset" };
    }
  );
  assert.equal((await fetchUsage(connection.id)).paidCredits.balance, 4.5);
  t.mock.timers.tick(100);
  current = snapshot("current-account", 1);
  const { credits } = await (await list(connection.id)).json();
  assert.equal((await redeem(connection.id, credits[0].selectionToken)).status, 200);
  const pending = await cachedQuota(connection.id);
  assert.equal(pending.resetCreditRedemptionPending, true);
  assert.equal(pending.bankedResetCredits, undefined);
  assert.equal(pending.paidCredits, undefined);
  assert.equal(pending.quotas, null);
});

test(
  "a reset selected by a previous account cannot invalidate the newer account's balance",
  { timeout: 15_000 },
  async (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
    const connection = await newConnection();
    let current = snapshot("previous-account", 2);
    let failRead = false;
    const confirm = Promise.withResolvers<unknown>();
    const consumeStarted = Promise.withResolvers<void>();
    mockDaemon(
      () => (failRead ? undefined : current),
      () => {
        consumeStarted.resolve();
        return confirm.promise;
      }
    );
    await fetchUsage(connection.id);
    const { credits } = await (await list(connection.id)).json();
    const completion = redeem(connection.id, credits[0].selectionToken);
    await consumeStarted.promise;
    try {
      current = snapshot("newer-account", 3);
      t.mock.timers.tick(100);
      assert.equal((await fetchUsage(connection.id)).bankedResetCredits, 3);
      t.mock.timers.tick(100);
      failRead = true;
    } finally {
      confirm.resolve({ outcome: "reset" });
    }
    const response = await completion;
    assert.equal(response.status, 200);
    const result = await response.json();
    assert.equal(result.outcome, "reset");
    assert.equal(result.refreshPending, true);
    assert.equal(result.usage?.bankedResetCredits, 3);
    const currentCache = await cachedQuota(connection.id);
    assert.equal(currentCache.bankedResetCredits, 3);
    assert.equal(currentCache.resetCreditRedemptionPending, undefined);
    assert.equal(currentCache.fetchedAt, result.appServerCacheFloorAt);
  }
);

test("a committed reset with a changed account during refresh reports pending usage", async () => {
  const connection = await newConnection();
  let accountId = "fixture-account";
  const daemon = mockDaemon(
    () => snapshot(accountId),
    () => {
      accountId = "another-account";
      return { outcome: "reset" };
    }
  );
  const detail = await (await list(connection.id)).json();
  const response = await redeem(connection.id, detail.credits[0].selectionToken);
  assert.equal(response.status, 200);
  const result = await response.json();
  assert.equal(result.outcome, "reset");
  assert.equal(result.refreshPending, true);
  assert.equal(result.usage?.bankedResetCredits, undefined);
  assert.equal(result.usage?.resetCreditRedemptionPending, true);
  assert.ok(Number.isFinite(Date.parse(result.appServerCacheFloorAt)));
  assert.equal(getProviderLimitsCache(connection.id)?.resetCreditRedemptionPending, true);
  assert.equal(daemon.selections.length, 1);
});

test("legacy connections use ordinary OAuth usage when the App Server feature is disabled or lacks configuration", async () => {
  const daemon = mockDaemon(() => snapshot());
  const previous = process.env.OMNIROUTE_CODEX_APP_SERVER_ENABLED;
  const fallbackCalls: string[] = [];
  setCodexUsageFetchForTests(async (input) => {
    fallbackCalls.push(String(input));
    return Response.json({
      plan_type: "plus",
      rate_limit: { primary_window: { used_percent: 36 } },
    });
  });
  try {
    process.env.OMNIROUTE_CODEX_APP_SERVER_ENABLED = "false";
    await getUsageForProvider({
      provider: "codex",
      providerSpecificData: { ...config, codexTransport: "app-server" },
    });
    process.env.OMNIROUTE_CODEX_APP_SERVER_ENABLED = "true";
    await getUsageForProvider({
      provider: "codex",
      providerSpecificData: {
        codexTransport: "app-server",
        codexAppServerUrl: "invalid-fixture-url",
      },
    });
    await getUsageForProvider({ provider: "codex-app-server", providerSpecificData: config });
    assert.equal(fallbackCalls.length, 2);
    assert.ok(fallbackCalls.every((url) => new URL(url).pathname.endsWith("/wham/usage")));
    assert.equal(daemon.methods.filter((method) => method === "account/rateLimits/read").length, 1);
  } finally {
    setCodexUsageFetchForTests(null);
    if (previous === undefined) delete process.env.OMNIROUTE_CODEX_APP_SERVER_ENABLED;
    else process.env.OMNIROUTE_CODEX_APP_SERVER_ENABLED = previous;
  }
});

test("confirmed legacy reset releases only the captured ordinary quota scope and its family lock", async (t) => {
  releaseCooldown(t);
  const connection = await newConnection(true);
  const until = new Date(Date.now() + 60_000).toISOString();
  await updateProviderConnection(connection.id, {
    providerSpecificData: {
      ...config,
      codexTransport: "app-server",
      codexScopeRateLimitedUntil: { codex: until, spark: until },
      codexScopeRateLimitSource: { codex: "quota_reset", spark: "quota_reset" },
    },
  });
  lockModel("codex", connection.id, "gpt-5.3-codex", RateLimitReason.QUOTA_EXHAUSTED, 60_000);
  lockModel("codex", connection.id, "gpt-5.3-codex-spark", RateLimitReason.QUOTA_EXHAUSTED, 60_000);
  lockExactModel("codex", connection.id, "gpt-5.3-codex", "model_capacity", 60_000);
  mockDaemon(
    () => snapshot(),
    () => ({ outcome: "reset" })
  );
  const listed = await (await list(connection.id)).json();
  assert.equal((await redeem(connection.id, listed.credits[0].selectionToken)).status, 200);
  const data = (await getProviderConnectionById(connection.id))?.providerSpecificData as Record<
    string,
    unknown
  >;
  assert.deepEqual(data.codexScopeRateLimitedUntil, { spark: until });
  const remaining = getAllModelLockouts().filter((lock) => lock.connectionId === connection.id);
  assert.deepEqual(remaining.map(({ model, scope }) => [model, scope]).sort(), [
    ["gpt-5.3-codex", "exact"],
    ["spark", "quota_family"],
  ]);
});

test("native quota cooldown recovery requires affirmative matched evidence and preserves a newer failure", async (t) => {
  releaseCooldown(t);
  const priorUntil = new Date(Date.now() + 60_000).toISOString();
  const laterUntil = new Date(Date.now() + 120_000).toISOString();
  for (const [ordinaryUsageAllowed, newerFailure] of [
    [true, false],
    [null, false],
    [true, true],
  ] as const) {
    const connection = await newConnection();
    await updateProviderConnection(connection.id, {
      testStatus: "rate_limited",
      lastErrorType: "quota_exhausted",
      lastErrorAt: new Date().toISOString(),
      rateLimitedUntil: priorUntil,
      errorCode: 429,
    });
    mockDaemon(
      () => ({ ...snapshot(), ordinaryUsageAllowed }),
      () => {
        if (newerFailure) {
          getDbInstance()
            .prepare("UPDATE provider_connections SET rate_limited_until = ? WHERE id = ?")
            .run(laterUntil, connection.id);
        }
        return { outcome: "reset" };
      }
    );
    const listed = await (await list(connection.id)).json();
    assert.equal((await redeem(connection.id, listed.credits[0].selectionToken)).status, 200);
    const current = await getProviderConnectionById(connection.id);
    assert.equal(
      current?.rateLimitedUntil ?? null,
      newerFailure ? laterUntil : ordinaryUsageAllowed ? null : priorUntil
    );
  }
});

test("with the release flag off a confirmed reset keeps the native and legacy cooldowns", async (t) => {
  releaseCooldown(t, false);
  const priorUntil = new Date(Date.now() + 60_000).toISOString();
  const native = await newConnection();
  await updateProviderConnection(native.id, {
    testStatus: "rate_limited",
    lastErrorType: "quota_exhausted",
    lastErrorAt: new Date().toISOString(),
    rateLimitedUntil: priorUntil,
    errorCode: 429,
  });
  mockDaemon(
    () => snapshot(),
    () => ({ outcome: "reset" })
  );
  const nativeListed = await (await list(native.id)).json();
  const nativeResponse = await redeem(native.id, nativeListed.credits[0].selectionToken);
  assert.equal(nativeResponse.status, 200);
  assert.equal((await nativeResponse.json()).outcome, "reset");
  assert.equal((await getProviderConnectionById(native.id))?.rateLimitedUntil ?? null, priorUntil);

  const legacy = await newConnection(true);
  const until = new Date(Date.now() + 60_000).toISOString();
  await updateProviderConnection(legacy.id, {
    providerSpecificData: {
      ...config,
      codexTransport: "app-server",
      codexScopeRateLimitedUntil: { codex: until },
      codexScopeRateLimitSource: { codex: "quota_reset" },
    },
  });
  lockModel("codex", legacy.id, "gpt-5.3-codex", RateLimitReason.QUOTA_EXHAUSTED, 60_000);
  mockDaemon(
    () => snapshot(),
    () => ({ outcome: "reset" })
  );
  const legacyListed = await (await list(legacy.id)).json();
  assert.equal((await redeem(legacy.id, legacyListed.credits[0].selectionToken)).status, 200);
  const data = (await getProviderConnectionById(legacy.id))?.providerSpecificData as Record<
    string,
    unknown
  >;
  assert.deepEqual(data.codexScopeRateLimitedUntil, { codex: until });
  assert.ok(
    getAllModelLockouts().some(
      (lock) =>
        lock.connectionId === legacy.id && lock.model === "codex" && lock.scope === "quota_family"
    )
  );
});

function replaceDaemon(connectionId: string) {
  getDbInstance()
    .prepare(
      `UPDATE provider_connections SET provider_specific_data = json_set(
      provider_specific_data, '$.codexAppServerUrl', ?
    ) WHERE id = ?`
    )
    .run("ws://replacement-fixture:1456", connectionId);
}

test("a matched reset refresh cannot publish old usage after the configured daemon changes", async () => {
  const connection = await newConnection();
  mockDaemon(
    () => snapshot(),
    () => {
      replaceDaemon(connection.id);
      return { outcome: "reset" };
    }
  );
  const listed = await (await list(connection.id)).json();
  const response = await redeem(connection.id, listed.credits[0].selectionToken);
  assert.equal(response.status, 200);
  const result = await response.json();
  assert.equal(result.outcome, "reset");
  assert.equal(result.refreshPending, true);
  assert.equal(result.usage, undefined);
  assert.equal(getProviderLimitsCache(connection.id), null);
});

test("an in-flight read and a delayed batch cannot publish data for a replaced daemon", async () => {
  const connection = await newConnection();
  const appServerBinding = codexAppServerQuotaBinding(
    await getProviderConnectionById(connection.id)
  );
  assert.ok(appServerBinding);
  mockDaemon(() => {
    replaceDaemon(connection.id);
    return snapshot();
  });
  const result = await readUsage(new Request(`http://localhost/api/usage/${connection.id}`), {
    params: Promise.resolve({ connectionId: connection.id }),
  });
  assert.equal(result.status, 409);
  const entry = {
    quotas: { session: {} },
    plan: null,
    message: null,
    fetchedAt: new Date().toISOString(),
    resetCreditRedemptionAvailable: true,
  };
  const published = { [connection.id]: entry };
  setProviderLimitsCacheBatch(
    [{ connectionId: connection.id, entry, appServerBinding }],
    published
  );
  assert.equal(published[connection.id], undefined);
  assert.equal(getProviderLimitsCache(connection.id), null);
});

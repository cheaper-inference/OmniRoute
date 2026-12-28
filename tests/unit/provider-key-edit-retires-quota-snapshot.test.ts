// Editing a connection's API key in the dashboard (PUT/PATCH /api/providers/[id]) must retire the
// quota snapshots the OLD key produced, like `omniroute providers rotate` does. The quota cache
// rehydrates from the latest snapshot of each window, so without it the new key inherits the old
// key's exhausted pause. History rows stay: retirement appends a record, it deletes nothing.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-key-edit-quota-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.APP_LOG_TO_FILE = "false";
process.env.JWT_SECRET = "test-jwt-secret-key-edit-quota";
process.env.INITIAL_PASSWORD = "admin-secret";
delete process.env.STORAGE_ENCRYPTION_KEY;

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { saveQuotaSnapshot } = await import("../../src/lib/db/quotaSnapshots.ts");
const quotaCache = await import("../../src/domain/quotaCache.ts");
const providerByIdRoute = await import("../../src/app/api/providers/[id]/route.ts");
const providerLimits = await import("../../src/lib/usage/providerLimits.ts");

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  quotaCache.__clearForTests();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function exhaustedConnection(name: string) {
  const connection = (await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name,
    apiKey: `sk-old-key-${name}`,
    priority: 1,
    isActive: true,
    testStatus: "active",
  })) as { id: string };
  saveQuotaSnapshot({
    provider: "openai",
    connection_id: connection.id,
    window_key: "weekly",
    remaining_percentage: 0,
    is_exhausted: 1,
    next_reset_at: null,
    window_duration_ms: null,
    raw_data: JSON.stringify({ source: "old-key" }),
  });
  return connection.id;
}

async function put(id: string, payload: Record<string, unknown>) {
  const request = await makeManagementSessionRequest(`http://localhost/api/providers/${id}`, {
    method: "PUT",
    body: payload,
  });
  const response = await providerByIdRoute.PUT(request, { params: Promise.resolve({ id }) });
  assert.equal(response.status, 200, `expected the save to succeed, got ${response.status}`);
}

const exhaustedRows = (id: string) =>
  (
    core
      .getDbInstance()
      .prepare(
        "SELECT COUNT(*) AS n FROM quota_snapshots WHERE connection_id = ? AND is_exhausted = 1"
      )
      .get(id) as { n: number }
  ).n;

test("a dashboard key change stops the old key's exhausted snapshot from pausing the connection after a restart", async () => {
  const id = await exhaustedConnection("Edited");
  const otherId = await exhaustedConnection("Untouched");
  assert.equal(quotaCache.isAccountQuotaExhausted(id), true, "precondition: the old key is paused");

  await put(id, { apiKey: "sk-new-key" });

  quotaCache.__clearForTests(); // a cold cache, as after a server start
  assert.equal(
    quotaCache.isAccountQuotaExhausted(id),
    false,
    "the new key must not inherit the old key's exhausted snapshot"
  );
  assert.equal(
    quotaCache.isAccountQuotaExhausted(otherId),
    true,
    "another connection keeps its pause"
  );
  assert.equal(exhaustedRows(id), 1, "the earlier snapshot row stays for utilization history");
});

test("a dashboard key change lifts the old key's pause in the running process", async () => {
  const id = await exhaustedConnection("Live");
  assert.equal(quotaCache.isAccountQuotaExhausted(id), true, "precondition: the old key is paused");

  await put(id, { apiKey: "sk-new-key" }); // the cache stays warm

  assert.equal(quotaCache.isAccountQuotaExhausted(id), false);
});

test("an edit that keeps the same API key keeps the connection's quota pause", async () => {
  const id = await exhaustedConnection("Renamed");
  assert.equal(quotaCache.isAccountQuotaExhausted(id), true);

  await put(id, { name: "Renamed again" });
  await put(id, { apiKey: "sk-old-key-Renamed" });

  quotaCache.__clearForTests();
  assert.equal(quotaCache.isAccountQuotaExhausted(id), true);
});

// A usage fetch that began under the old key can finish after the edit. Its exhausted reading
// belongs to the old key: it must not refill the cache or write a new snapshot for the new key.
test("a usage fetch started under the old key cannot restore its pause after a key edit", async () => {
  const connection = (await createProviderConnection({
    provider: "glm",
    authType: "apikey",
    name: "Racing",
    apiKey: "sk-old-key-for-race-test",
    priority: 1,
    isActive: true,
    testStatus: "active",
  })) as { id: string };
  const id = connection.id;

  let release!: () => void;
  const gate = new Promise<void>((resolve) => (release = resolve));
  let started!: () => void;
  const fetchStarted = new Promise<void>((resolve) => (started = resolve));
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => {
    started();
    await gate;
    return new Response(
      JSON.stringify({
        code: 200,
        success: true,
        data: {
          planName: "max",
          limits: [{ type: "TOKENS_LIMIT", unit: 3, number: 5, percentage: 100, models: [] }],
        },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  }) as typeof fetch;
  try {
    const inflight = providerLimits.fetchAndPersistProviderLimits(id, "manual");
    await fetchStarted;
    await put(id, { apiKey: "sk-new-key-for-race-test" });
    release();
    await inflight;
  } finally {
    globalThis.fetch = originalFetch;
  }

  assert.equal(quotaCache.isAccountQuotaExhausted(id), false, "the running process stays clear");
  quotaCache.__clearForTests(); // a cold cache, as after a server start
  assert.equal(quotaCache.isAccountQuotaExhausted(id), false, "no snapshot of the old key remains");
});

const evrenGeneric = await import("../../open-sse/services/genericQuotaFetcher.ts");
const dbLimits = await import("../../src/lib/db/providerLimits.ts");
const { formatEvrenUsage, retainEvrenTokenWindows } =
  await import("../../open-sse/services/usage/evren.ts");

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => {
    resolve = done;
  });
  return { promise, resolve };
}

const future = "2099-01-01T00:00:00Z";
const exhaustedDaily = {
  daily_limit_tokens: 100,
  daily_remaining_tokens: 0,
  daily_reset_at: future,
};
const healthyRolling = { cap: 40, used_tokens: 2, reset_at: future };

async function evrenConnection(tag: string) {
  return createProviderConnection({
    provider: "evren",
    authType: "apikey",
    name: "evren-" + tag,
    apiKey: "unit-evren-" + tag,
    isActive: true,
    testStatus: "active",
  });
}

test("EVREN partial token evidence stays consistent across dashboard, warm and cold cache, and preflight", async () => {
  const connection = await evrenConnection("partial");
  const id = String(connection.id);
  let report: Record<string, unknown> = { ...exhaustedDaily, ...healthyRolling };
  const original = globalThis.fetch;
  globalThis.fetch = async (url) => {
    assert.match(String(url), /evren-llmapi\.ssyz\.org\.tr\/v1\/quota$/);
    return Response.json(report);
  };
  try {
    await providerLimits.fetchAndPersistProviderLimits(id);
    const first = await evrenGeneric.fetchGenericQuota(id, connection);
    assert.equal(first?.windows?.daily.percentUsed, 1);
    const deferredResponse = deferred<Response>();
    const started = deferred<void>();
    globalThis.fetch = async () => {
      started.resolve();
      return deferredResponse.promise;
    };
    evrenGeneric.invalidateGenericQuotaCache("evren", id);
    const inflight = evrenGeneric.fetchGenericQuota(id, connection);
    await started.promise;
    assert.equal(quotaCache.getQuotaWindowStatus(id, "daily", 100)?.reachedThreshold, true);
    deferredResponse.resolve(Response.json(healthyRolling));
    const partial = await inflight;
    assert.equal(partial?.windows?.daily.percentUsed, 1);
    assert.equal(partial?.limitReached, true);

    report = healthyRolling;
    globalThis.fetch = async () => Response.json(report);
    const result = await providerLimits.fetchAndPersistProviderLimits(id);
    assert.ok((result.usage.quotas as Record<string, unknown>)?.daily);
    assert.equal(quotaCache.getQuotaWindowStatus(id, "daily", 100)?.reachedThreshold, true);
    quotaCache.__clearForTests();
    assert.equal(quotaCache.getQuotaWindowStatus(id, "daily", 100)?.reachedThreshold, true);

    report = { ...exhaustedDaily, daily_remaining_tokens: 90, ...healthyRolling };
    evrenGeneric.invalidateGenericQuotaCache("evren", id);
    const recovered = await evrenGeneric.fetchGenericQuota(id, connection);
    assert.equal(recovered?.limitReached, false);
    await providerLimits.fetchAndPersistProviderLimits(id);
    assert.equal(quotaCache.getQuotaWindowStatus(id, "daily", 100)?.reachedThreshold, false);
    assert.deepEqual(
      retainEvrenTokenWindows({}, formatEvrenUsage(exhaustedDaily).quotas, Date.parse(future) + 1),
      {}
    );
  } finally {
    globalThis.fetch = original;
    evrenGeneric.__resetGenericQuotaFetcherForTests();
  }
});

test("EVREN manual quota fetch under the old key cannot restore the cache, recovery or snapshot after rotation", async () => {
  const connection = await evrenConnection("manual-old");
  const id = String(connection.id);
  const original = globalThis.fetch;
  const started = deferred<void>();
  const release = deferred<Response>();
  globalThis.fetch = async () => {
    started.resolve();
    return release.promise;
  };
  try {
    const operation = providerLimits.fetchAndPersistProviderLimits(id);
    const rejected = assert.rejects(operation, /EVREN API key changed/);
    await started.promise;
    await put(id, { apiKey: "unit-evren-manual-new" });
    release.resolve(Response.json(exhaustedDaily));
    await rejected;
    assert.equal(quotaCache.getQuotaCache(id), null);
    assert.equal(dbLimits.getProviderLimitsCache(id), null);
    quotaCache.__clearForTests();
    assert.equal(quotaCache.getQuotaWindowStatus(id, "daily", 100), null);
  } finally {
    release.resolve(Response.json(exhaustedDaily));
    globalThis.fetch = original;
    evrenGeneric.__resetGenericQuotaFetcherForTests();
  }
});

test("EVREN preflight rejects an in-flight old-key result and does not inherit its quota after rotation", async () => {
  const connection = await evrenConnection("generic-old");
  const id = String(connection.id);
  const original = globalThis.fetch;
  const started = deferred<void>();
  const release = deferred<Response>();
  globalThis.fetch = async () => {
    started.resolve();
    return release.promise;
  };
  try {
    const operation = evrenGeneric.fetchGenericQuota(id, connection);
    await started.promise;
    await put(id, { apiKey: "unit-evren-generic-new" });
    release.resolve(Response.json(exhaustedDaily));
    assert.equal(await operation, null);
    globalThis.fetch = async (_url, init) => {
      assert.equal(
        new Headers(init?.headers).get("authorization"),
        "Bearer unit-evren-generic-new"
      );
      return Response.json(healthyRolling);
    };
    const fresh = await evrenGeneric.fetchGenericQuota(id, {
      ...connection,
      apiKey: "unit-evren-generic-new",
    });
    assert.equal(fresh?.windows?.daily, undefined);
    assert.equal(fresh?.limitReached, false);
  } finally {
    release.resolve(Response.json(exhaustedDaily));
    globalThis.fetch = original;
    evrenGeneric.__resetGenericQuotaFetcherForTests();
  }
});

test("EVREN background refresh cannot resurrect an old key's snapshot", async () => {
  const connection = await evrenConnection("background-old");
  const id = String(connection.id);
  quotaCache.setQuotaCache(id, "evren", formatEvrenUsage(healthyRolling).quotas!);
  const originalFlag = process.env.APIKEY_QUOTA_REFRESH_ENABLED;
  process.env.APIKEY_QUOTA_REFRESH_ENABLED = "true";
  const original = globalThis.fetch;
  const started = deferred<void>();
  const release = deferred<Response>();
  globalThis.fetch = async () => {
    started.resolve();
    return release.promise;
  };
  try {
    const operation = quotaCache.__refreshEntryForTests(id);
    await Promise.race([
      started.promise,
      operation.then(() => assert.fail("Expected a quota read")),
    ]);
    await put(id, { apiKey: "unit-evren-background-new" });
    release.resolve(Response.json(exhaustedDaily));
    await operation;
    assert.equal(quotaCache.getQuotaCache(id), null);
    quotaCache.__clearForTests();
    assert.equal(quotaCache.getQuotaWindowStatus(id, "daily", 100), null);
  } finally {
    globalThis.fetch = original;
    release.resolve(Response.json(exhaustedDaily));
    if (originalFlag === undefined) delete process.env.APIKEY_QUOTA_REFRESH_ENABLED;
    else process.env.APIKEY_QUOTA_REFRESH_ENABLED = originalFlag;
  }
});

test("EVREN batch drops a completed read if its key changes before deferred batch persistence", async () => {
  const first = await evrenConnection("batch-old");
  const second = await evrenConnection("batch-hold");
  const firstId = String(first.id);
  const secondId = String(second.id);
  const original = globalThis.fetch;
  const started = deferred<void>();
  const release = deferred<Response>();
  globalThis.fetch = async (_url, init) => {
    const auth = new Headers(init?.headers).get("authorization");
    if (auth === "Bearer unit-evren-batch-old") return Response.json(exhaustedDaily);
    assert.equal(auth, "Bearer unit-evren-batch-hold");
    started.resolve();
    return release.promise;
  };
  try {
    const operation = providerLimits.syncAllProviderLimits({
      source: "manual",
      concurrency: 2,
      connectionIds: [firstId, secondId],
    });
    await Promise.race([
      started.promise,
      operation.then(() => assert.fail("Expected deferred read")),
    ]);
    // Both requests are in flight; wait for first's authoritative cache write.
    for (let i = 0; i < 100 && !quotaCache.getQuotaWindowStatus(firstId, "daily", 100); i++) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    assert.equal(quotaCache.getQuotaWindowStatus(firstId, "daily", 100)?.reachedThreshold, true);
    await put(firstId, { apiKey: "unit-evren-batch-new" });
    release.resolve(Response.json(healthyRolling));
    const result = await operation;
    assert.equal(dbLimits.getProviderLimitsCache(firstId), null);
    assert.equal(result.caches[firstId], undefined);
    assert.match(result.errors[firstId], /changed/);
    assert.ok(result.caches[secondId]);
    quotaCache.__clearForTests();
    assert.equal(quotaCache.getQuotaWindowStatus(firstId, "daily", 100), null);
  } finally {
    globalThis.fetch = original;
    release.resolve(Response.json(healthyRolling));
  }
});

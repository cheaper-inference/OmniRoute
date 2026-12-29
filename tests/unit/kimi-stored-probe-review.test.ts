/**
 * Review follow-ups for stored Kimi connection tests (#23119): the probe keeps the account's wire
 * slot and its cap, and its verdict only lands on the connection it tested.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kimi-stored-probe-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.OMNIROUTE_DISABLE_CREDENTIAL_HEALTH_CHECK = "true";
process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = "true";
// Synthetic key, set before the encryption module derives it: health writes then read the stored
// key encrypted, as they do in production.
process.env.STORAGE_ENCRYPTION_KEY = "synthetic-kimi-stored-probe-storage-key-0001";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { testSingleConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");
const { acquire, getStats, resetAll } = await import("../../open-sse/services/accountSemaphore.ts");
const { kimiWireSlotKey } = await import("../../open-sse/services/kimiConcurrency.ts");

test.after(() => {
  resetAll();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const KIMI_REPLY = { type: "message", role: "assistant", content: [{ type: "text", text: "ok" }] };

function isSend(init?: RequestInit): boolean {
  return (init?.method ?? "GET") === "POST";
}

async function createKimi(name: string, fields: Record<string, unknown> = {}): Promise<string> {
  const created = await providersDb.createProviderConnection({
    provider: "kimi-coding-apikey",
    authType: "apikey",
    name,
    apiKey: `synthetic-kimi-key-${name.replaceAll(" ", "-")}`,
    isActive: true,
    testStatus: "active",
    maxConcurrent: 1,
    ...fields,
  });
  return String(created.id);
}

async function readRow(id: string): Promise<Record<string, unknown>> {
  return (await providersDb.getProviderConnectionById(id)) as Record<string, unknown>;
}

test("a key saved during a stored Kimi probe keeps the old key's verdict off the new key", async (t) => {
  const id = await createKimi("key replaced mid-probe");
  t.mock.method(globalThis, "fetch", async (_input: unknown, init?: RequestInit) => {
    if (!isSend(init)) return Response.json({ data: [] });
    await providersDb.updateProviderConnection(id, { apiKey: "synthetic-kimi-key-b" });
    return new Response(null, { status: 401 });
  });

  const result = await testSingleConnection(id);

  assert.equal(result.skipped, true);
  assert.equal(result.diagnosis?.code, "connection_changed");
  const row = await readRow(id);
  assert.equal(row.apiKey, "synthetic-kimi-key-b");
  assert.equal(row.testStatus, "active");
  assert.equal(row.lastError ?? null, null);
});

test("an unchanged key still records the stored Kimi probe's rejection", async (t) => {
  const id = await createKimi("key kept");
  t.mock.method(globalThis, "fetch", async (_input: unknown, init?: RequestInit) =>
    isSend(init) ? new Response(null, { status: 401 }) : Response.json({ data: [] })
  );

  const result = await testSingleConnection(id);

  assert.equal(result.valid, false);
  assert.notEqual(result.skipped, true);
  assert.notEqual((await readRow(id)).testStatus, "active");
});

test("a stored Kimi probe keeps its wire slot when an unreachable proxy would fail fast", async (t) => {
  const { setProxyForLevel } = await import("../../src/lib/db/settings.ts");
  const { invalidateProxyHealth, isProxyReachable, __setProxyHealthTcpCheckForTesting } =
    await import("../../src/lib/proxyHealth.ts");
  const id = await createKimi("proxy fast-fail");
  const proxyUrl = "http://127.0.0.1:18080/";
  await setProxyForLevel("key", id, { type: "http", host: "127.0.0.1", port: "18080" });
  __setProxyHealthTcpCheckForTesting(async () => false);
  invalidateProxyHealth(proxyUrl);
  t.after(async () => {
    __setProxyHealthTcpCheckForTesting(null);
    invalidateProxyHealth(proxyUrl);
    await setProxyForLevel("key", id, null);
  });
  assert.equal(await isProxyReachable(proxyUrl), false);

  const sending = Promise.withResolvers<void>();
  const reply = Promise.withResolvers<void>();
  t.mock.method(globalThis, "fetch", async (_input: unknown, init?: RequestInit) => {
    if (!isSend(init)) return Response.json({ data: [] });
    sending.resolve();
    await reply.promise;
    return Response.json(KIMI_REPLY);
  });

  const probe = testSingleConnection(id).then(
    () => null,
    (error: unknown) => error
  );
  await Promise.race([sending.promise, probe]);
  let userSent = false;
  const user = acquire(kimiWireSlotKey(id), { maxConcurrency: 1 }).then((release) => {
    userSent = true;
    release();
  });
  await new Promise((resolve) => setTimeout(resolve, 50));
  try {
    assert.equal(userSent, false, "the user request must wait while the probe's send is in flight");
  } finally {
    reply.resolve();
  }
  assert.equal(await probe, null);
  await user;
});

async function waitUntil(predicate: () => boolean, timeoutMs = 2000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (!predicate()) {
    if (Date.now() > deadline) throw new Error("condition not reached");
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
}

test("a stored Kimi probe with an older, larger cap cannot release queued sends", async () => {
  const { withStoredConnectionValidationGuard } =
    await import("../../src/lib/providers/validation/transport.ts");
  const id = "kimi-cap-fixture";
  const key = kimiWireSlotKey(id);
  const live = await acquire(key, { maxConcurrency: 1 });
  let queuedSent = false;
  const queued = acquire(key, { maxConcurrency: 1 }).then((release) => {
    queuedSent = true;
    return release;
  });
  await waitUntil(() => getStats()[key]?.queued === 1);
  try {
    await assert.rejects(
      withStoredConnectionValidationGuard(
        { id, provider: "kimi-coding", maxConcurrent: 2 },
        async () => {},
        async () => "sent"
      ),
      { code: "connection_busy" }
    );
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(queuedSent, false, "the operator's live cap of 1 must still hold the queue");
  } finally {
    live();
    (await queued)();
  }
});

function declineKimiSends(t: TestContext) {
  t.mock.method(globalThis, "fetch", async (_input: unknown, init?: RequestInit) =>
    isSend(init)
      ? Response.json({ error: { type: "rate_limit_error" } }, { status: 429 })
      : Response.json({ data: [] })
  );
}

test("a never-tested Kimi connection whose stored probe is deferred still switches on", async (t) => {
  const id = await createKimi("first probe deferred", { isActive: false, testStatus: "unknown" });
  declineKimiSends(t);

  const result = await testSingleConnection(id);

  assert.equal(result.skipped, true);
  assert.equal(result.diagnosis?.code, "provider_busy");
  const row = await readRow(id);
  assert.equal(row.isActive, true);
  assert.equal(row.testStatus, "unknown");
  assert.equal(row.lastTested ?? null, null);
});

test("a deferred stored Kimi probe leaves a tested, inactive connection off", async (t) => {
  const id = await createKimi("tested and off", { isActive: false, testStatus: "expired" });
  declineKimiSends(t);

  const result = await testSingleConnection(id);

  assert.equal(result.skipped, true);
  const row = await readRow(id);
  assert.equal(row.isActive, false);
  assert.equal(row.testStatus, "expired");
});

test("a declined stored Kimi probe waits for the connection's own check interval", async (t) => {
  const scheduler = await import("../../src/lib/credentialHealth/scheduler.ts");
  const id = await createKimi("declined probe pacing");
  core
    .getDbInstance()
    .prepare("UPDATE provider_connections SET health_check_interval = 60 WHERE id = ?")
    .run(id);
  declineKimiSends(t);
  t.after(() => scheduler.stopCredentialHealthCheck());

  await scheduler.forceSweep();

  const timing = globalThis.__omnirouteCredentialHC?.perConnTiming.get(id);
  assert.ok(timing, "a declined probe must establish per-connection pacing");
  assert.equal(timing.nextAttemptAt - timing.lastAttemptAt, 60 * 60_000);
});

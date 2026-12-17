/**
 * Review follow-ups for stored Kimi connection tests (#23119): the probe keeps the account's wire
 * slot and its cap, and its verdict only lands on the connection it tested.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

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
const { resetAll } = await import("../../open-sse/services/accountSemaphore.ts");

test.after(() => {
  resetAll();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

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

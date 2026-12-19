/**
 * #23146: a stored connection test writes its verdict only to the credential it probed. When an
 * operator saves a new key (or the row's provider changes) while the probe is in flight, the
 * result is inconclusive and no health state is written, for every provider, not only Kimi
 * Coding (#23119).
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-key-change-mid-probe-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.OMNIROUTE_DISABLE_CREDENTIAL_HEALTH_CHECK = "true";
// Synthetic key, set before the encryption module derives it: health writes then read the stored
// key encrypted, as they do in production.
process.env.STORAGE_ENCRYPTION_KEY = "synthetic-key-change-mid-probe-storage-key-01";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { testSingleConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");
const accountFallback = await import("../../open-sse/services/accountFallback.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/**
 * Creates an active OpenAI API-key connection with a synthetic key.
 * @param name Connection name, also used to derive the synthetic key.
 * @returns The new connection id.
 */
async function createOpenAi(name: string): Promise<string> {
  const created = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name,
    apiKey: `sk-synthetic-${name.replaceAll(" ", "-")}`,
    isActive: true,
    testStatus: "active",
  });
  return String(created.id);
}

/**
 * Reads a connection row with its key decrypted.
 * @param id Connection id.
 * @returns The stored row.
 */
async function readRow(id: string): Promise<Record<string, unknown>> {
  return (await providersDb.getProviderConnectionById(id)) as Record<string, unknown>;
}

/**
 * Answers every probe request with the given status after running an optional side effect,
 * the way an operator edit lands while the upstream call is in flight.
 * @param status HTTP status the upstream answers with.
 * @param duringProbe Side effect run before the answer.
 * @returns A fetch replacement.
 */
function probeAnswering(status: number, duringProbe?: () => Promise<unknown>): typeof fetch {
  return (async () => {
    await duringProbe?.();
    return status === 200
      ? Response.json({ data: [{ id: "gpt-synthetic" }] })
      : new Response(JSON.stringify({ error: { message: "Incorrect API key" } }), { status });
  }) as typeof fetch;
}

test("a key saved during a non-Kimi probe keeps the old key's rejection off the new key", async (t) => {
  const id = await createOpenAi("key replaced mid-probe");
  t.mock.method(
    globalThis,
    "fetch",
    probeAnswering(401, () =>
      providersDb.updateProviderConnection(id, { apiKey: "sk-synthetic-replacement" })
    )
  );

  const result = await testSingleConnection(id);

  assert.equal(result.skipped, true);
  assert.equal(result.diagnosis?.code, "connection_changed");
  const row = await readRow(id);
  assert.equal(row.apiKey, "sk-synthetic-replacement");
  assert.equal(row.testStatus, "active");
  assert.equal(row.lastError ?? null, null);
  assert.equal(row.rateLimitedUntil ?? null, null);
  assert.equal(row.lastTested ?? null, null);
});

test("a key saved during a passing non-Kimi probe records no health for the new key", async (t) => {
  const id = await createOpenAi("key replaced mid-pass");
  await providersDb.updateProviderConnection(id, { testStatus: "error", lastError: "old failure" });
  t.mock.method(
    globalThis,
    "fetch",
    probeAnswering(200, () =>
      providersDb.updateProviderConnection(id, { apiKey: "sk-synthetic-unverified" })
    )
  );

  const result = await testSingleConnection(id);

  assert.equal(result.skipped, true);
  assert.equal(result.diagnosis?.code, "connection_changed");
  const row = await readRow(id);
  assert.equal(row.testStatus, "error");
  assert.equal(row.lastError, "old failure");
  assert.equal(row.lastTested ?? null, null);
});

test("an unchanged key still records the non-Kimi probe's rejection", async (t) => {
  const id = await createOpenAi("key kept");
  t.mock.method(globalThis, "fetch", probeAnswering(401));

  const result = await testSingleConnection(id);

  assert.equal(result.valid, false);
  assert.notEqual(result.skipped, true);
  const row = await readRow(id);
  assert.equal(row.testStatus, "error");
  assert.ok(row.lastTested);
});

test("an unrelated edit during the probe still records its verdict", async (t) => {
  const id = await createOpenAi("renamed mid-probe");
  t.mock.method(
    globalThis,
    "fetch",
    probeAnswering(401, () => providersDb.updateProviderConnection(id, { name: "renamed" }))
  );

  const result = await testSingleConnection(id);

  assert.equal(result.valid, false);
  assert.notEqual(result.skipped, true);
  const row = await readRow(id);
  assert.equal(row.name, "renamed");
  assert.equal(row.testStatus, "error");
});

test("a per-model 402 from a replaced key does not lock the model for the new key", async (t) => {
  const provider = "openai-compatible-chat-key-change-402";
  const model = "paid-upstream-model";
  const created = await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: "compatible key replaced mid-probe",
    apiKey: "sk-synthetic-compatible-old",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {
      baseUrl: "https://gateway.key-change.example.test/v1",
      validationModelId: model,
    },
  });
  const id = String(created.id);
  t.mock.method(globalThis, "fetch", (async (input: unknown) => {
    if (String(input).endsWith("/models")) {
      return new Response(JSON.stringify({ error: "Not Found" }), { status: 404 });
    }
    await providersDb.updateProviderConnection(id, { apiKey: "sk-synthetic-compatible-new" });
    return new Response(JSON.stringify({ error: "Add credits to continue" }), { status: 402 });
  }) as typeof fetch);

  const result = await testSingleConnection(id, model);

  assert.equal(result.skipped, true);
  assert.equal(result.diagnosis?.code, "connection_changed");
  assert.equal(accountFallback.getModelLockoutInfo(provider, id, model), null);
  assert.equal((await readRow(id)).lastTested ?? null, null);
});

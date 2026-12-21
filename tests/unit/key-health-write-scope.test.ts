// recordKeyHealthStatus() persisted `{ ...creds.providerSpecificData, apiKeyHealth }`. In the
// chat path those credentials are a per-request copy carrying request-local keys
// (`ccSessionId`, `targetFormat`, `apiType`, the rotated `selectedKeyId`), so one request's
// values became stored connection state, and the stale snapshot overwrote concurrent edits.
// Only the apiKeyHealth slice may be written. A persisted sticky key in cooldown must also not
// be handed back by the rotator.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-key-health-scope-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection, getProviderConnectionById, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const {
  captureApiKeyDispatch,
  markApiKeyDispatch,
  recordDispatchedKeyHealth,
  recordKeyHealthStatus,
} = await import("../../open-sse/handlers/chatCore/keyHealth.ts");
const { getAllKeyHealth, recordKeyCooldown, resolveKeyForRequest, removeConnectionHealth } =
  await import("../../open-sse/services/apiKeyRotator.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const K0 = "sk-primary-key-health";
const K1 = "sk-extra-key-health";

async function seedConnection(extra: Record<string, unknown> = {}) {
  const conn = (await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: `key-health-${Math.random().toString(36).slice(2)}`,
    apiKey: K0,
    providerSpecificData: { extraApiKeys: [K1], ...extra },
  })) as { id: string };
  return conn.id;
}

async function storedPsd(id: string): Promise<Record<string, unknown>> {
  const row = (await getProviderConnectionById(id)) as {
    providerSpecificData?: Record<string, unknown>;
  };
  return row?.providerSpecificData ?? {};
}

// The write is fire-and-forget; give it a turn of the event loop and a DB round trip.
const settle = () => new Promise((resolve) => setTimeout(resolve, 150));

function requestCreds(id: string, psd: Record<string, unknown>) {
  return {
    connectionId: id,
    apiKey: K0,
    providerSpecificData: {
      ...psd,
      ccSessionId: "session-of-another-caller",
      targetFormat: "claude",
      apiType: "responses",
      selectedKeyId: "extra_0",
    },
  } as Record<string, unknown>;
}

test("a key-health write stores apiKeyHealth only, not request-local keys", async () => {
  const id = await seedConnection();
  recordKeyHealthStatus(429, requestCreds(id, await storedPsd(id)));
  await settle();
  const psd = await storedPsd(id);
  assert.ok(psd.apiKeyHealth, "apiKeyHealth was persisted");
  for (const key of ["ccSessionId", "targetFormat", "apiType", "selectedKeyId"]) {
    assert.equal(psd[key], undefined, `${key} leaked into the stored connection`);
  }
  removeConnectionHealth(id);
});

test("a key-health write keeps a concurrent change to providerSpecificData", async () => {
  const id = await seedConnection({ note: "old" });
  const snapshot = await storedPsd(id);
  await updateProviderConnection(id, { providerSpecificData: { ...snapshot, note: "new" } });
  recordKeyHealthStatus(429, requestCreds(id, snapshot));
  await settle();
  assert.equal((await storedPsd(id)).note, "new");
  removeConnectionHealth(id);
});

test("a sticky key in cooldown is not handed back by the rotator", () => {
  const id = "key-health-sticky-cooldown";
  recordKeyCooldown(id, "extra_0", 60_000);
  const resolved = resolveKeyForRequest(id, K0, [K1], "extra_0");
  assert.notEqual(resolved?.keyId, "extra_0");
  removeConnectionHealth(id);
});

function dispatchedExtraKey(id: string, psd: Record<string, unknown>) {
  const creds = { ...requestCreds(id, psd), authType: "apikey", provider: "openai" };
  const dispatch = captureApiKeyDispatch(creds);
  assert.ok(dispatch);
  markApiKeyDispatch(dispatch);
  return { dispatch, creds };
}

async function storedExtraKey(id: string) {
  const health = (await storedPsd(id)).apiKeyHealth as
    Record<string, { cooldownUntil?: string; failures?: number }> | undefined;
  return health?.extra_0;
}

test("the second dispatched 429 commits its new cooldown and preserves current provider data", async () => {
  const id = await seedConnection({ note: "old" });
  const first = dispatchedExtraKey(id, await storedPsd(id));
  recordDispatchedKeyHealth(first.dispatch, 429, first.creds, null, undefined, "", 1_000);
  const firstUntil = Date.parse((await storedExtraKey(id))?.cooldownUntil ?? "");
  assert.ok(Number.isFinite(firstUntil));

  const second = dispatchedExtraKey(id, await storedPsd(id));
  await updateProviderConnection(id, {
    providerSpecificData: { ...(await storedPsd(id)), note: "new" },
  });
  const before = Date.now();
  recordDispatchedKeyHealth(second.dispatch, 429, second.creds, null, undefined, "", 15_000);
  const after = Date.now();
  const written = await storedExtraKey(id);
  const secondUntil = Date.parse(written?.cooldownUntil ?? "");
  assert.ok(secondUntil >= before + 15_000 && secondUntil <= after + 15_000);
  assert.ok(secondUntil > firstUntil);
  assert.equal(getAllKeyHealth()[`${id}:extra_0`]?.cooldownUntil, written?.cooldownUntil);
  assert.equal((await storedPsd(id)).note, "new");
  assert.equal((await storedPsd(id)).selectedKeyId, undefined);
  removeConnectionHealth(id);
});

test("removing the rotator entry does not let an older dispatched success clear a newer rejection", async () => {
  const id = await seedConnection();
  const older = dispatchedExtraKey(id, await storedPsd(id));
  const newer = dispatchedExtraKey(id, await storedPsd(id));
  recordDispatchedKeyHealth(newer.dispatch, 401, newer.creds);
  const committed = await storedExtraKey(id);
  assert.equal(committed?.failures, 1);
  removeConnectionHealth(id);

  recordDispatchedKeyHealth(older.dispatch, 200, older.creds);
  assert.deepEqual(await storedExtraKey(id), committed);
  assert.equal(getAllKeyHealth()[`${id}:extra_0`], undefined);
});

test("only actual rejection wording scopes a dispatched key verdict, not code or metadata", async () => {
  const id = await seedConnection();
  for (const [status, reply] of [
    [401, { error: { message: "API key invalid for this endpoint", code: "invalid_api_key" } }],
    [403, { error: { code: "invalid_api_key" }, hint: "Invalid API key" }],
    [403, { error: { message: "Access denied on the selected model" } }],
  ] as const) {
    const attempt = dispatchedExtraKey(id, await storedPsd(id));
    recordDispatchedKeyHealth(
      attempt.dispatch,
      status,
      attempt.creds,
      null,
      undefined,
      JSON.stringify(reply)
    );
    assert.equal(await storedExtraKey(id), undefined);
    assert.equal(getAllKeyHealth()[`${id}:extra_0`], undefined);
  }

  const actual = dispatchedExtraKey(id, await storedPsd(id));
  recordDispatchedKeyHealth(
    actual.dispatch,
    403,
    actual.creds,
    null,
    undefined,
    JSON.stringify({
      error: { code: "for this endpoint", message: "Invalid API key" },
      request_id: "on the selected model",
    })
  );
  assert.equal((await storedExtraKey(id))?.failures, 1);
  removeConnectionHealth(id);
});

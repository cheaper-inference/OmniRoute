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
  bindDispatchedApiKeyFailure,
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

async function seedConnection(extra: Record<string, unknown> = {}, provider = "openai") {
  const conn = (await createProviderConnection({
    provider,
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

function dispatchedExtraKey(id: string, psd: Record<string, unknown>, provider = "openai") {
  const creds = { ...requestCreds(id, psd), authType: "apikey", provider };
  const dispatch = captureApiKeyDispatch(creds);
  assert.ok(dispatch);
  markApiKeyDispatch(dispatch);
  return { dispatch, creds };
}

async function storedExtraKey(id: string) {
  const health = (await storedPsd(id)).apiKeyHealth as
    Record<string, { cooldownUntil?: string; failures?: number; status?: string }> | undefined;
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
    [403, { error: { msg: "Invalid API key for this endpoint" } }],
    [403, { error: { code: "invalid_api_key" }, metadata: { msg: "Invalid API key" } }],
    [403, { error: { msg: "Forbidden", code: "unsupported_model" } }],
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

for (const [status, reply] of [
  [
    401,
    {
      error: {
        message: "The model `x` does not exist or you do not have access to it.",
        code: "model_not_found",
      },
    },
  ],
  [401, { error: { type: "model_not_found", message: "Unauthorized" } }],
  [403, { error: { message: "Forbidden", code: "unsupported_model" } }],
] as const) {
  test(`structured model signal on ${status} keeps the dispatched key healthy (${JSON.stringify(reply)})`, async () => {
    const id = await seedConnection();
    const { dispatch, creds } = dispatchedExtraKey(id, await storedPsd(id));
    const response = Response.json(reply, { status });
    bindDispatchedApiKeyFailure(response, dispatch, creds);
    recordDispatchedKeyHealth(dispatch, status, creds, null, undefined, await response.text());
    assert.equal(await storedExtraKey(id), undefined);
    assert.equal(getAllKeyHealth()[`${id}:extra_0`], undefined);
    removeConnectionHealth(id);
  });
}

for (const reply of [
  { errors: [{ code: 10000, message: "Authentication error" }], success: false },
  [{ code: 10000, message: "Authentication error" }],
]) {
  test(`array credential rejection marks the dispatched key (${JSON.stringify(reply)})`, async () => {
    const provider = "cloudflare-ai";
    const id = await seedConnection({}, provider);
    const { dispatch, creds } = dispatchedExtraKey(id, await storedPsd(id), provider);
    const response = Response.json(reply, { status: 403 });
    bindDispatchedApiKeyFailure(response, dispatch, creds);
    recordDispatchedKeyHealth(
      dispatch,
      response.status,
      creds,
      null,
      undefined,
      await response.text()
    );
    assert.equal((await storedExtraKey(id))?.failures, 1);
    assert.equal(getAllKeyHealth()[`${id}:extra_0`]?.failures, 1);
    removeConnectionHealth(id);
  });
}

for (const reply of [
  { msg: "Invalid API key" },
  { msg: "Authentication error" },
  { error: { msg: "Authentication error" } },
]) {
  test(`explicit msg rejection marks the dispatched key (${JSON.stringify(reply)})`, async () => {
    const id = await seedConnection();
    const { dispatch, creds } = dispatchedExtraKey(id, await storedPsd(id));
    const response = Response.json(reply, { status: 403 });
    bindDispatchedApiKeyFailure(response, dispatch, creds);
    recordDispatchedKeyHealth(
      dispatch,
      response.status,
      creds,
      null,
      undefined,
      await response.text()
    );
    assert.equal((await storedExtraKey(id))?.failures, 1);
    assert.equal(getAllKeyHealth()[`${id}:extra_0`]?.failures, 1);
    removeConnectionHealth(id);
  });
}

for (const [reply, failures] of [
  [{ title: "Forbidden", status: 403 }, 1],
  [{ title: "Invalid API key", detail: "Contact support." }, 1],
  [{ error: [{ message: "Invalid API key" }] }, 1],
  [{ detail: { message: "Invalid API key" } }, 1],
  [{ detail: [{ msg: "Invalid API key" }] }, 1],
  // Once a field explains the refusal, neither a bare status title nor the raw body counts.
  [{ title: "Forbidden", detail: "Your plan does not include this resource." }, undefined],
  [{ detail: { message: "Upgrade your plan" }, hint: "Invalid API key" }, undefined],
] as const) {
  test(`403 wording ${failures ? "marks" : "does not mark"} the dispatched key (${JSON.stringify(reply)})`, async () => {
    const id = await seedConnection();
    const { dispatch, creds } = dispatchedExtraKey(id, await storedPsd(id));
    recordDispatchedKeyHealth(dispatch, 403, creds, null, undefined, JSON.stringify(reply));
    assert.equal((await storedExtraKey(id))?.failures, failures);
    assert.equal(getAllKeyHealth()[`${id}:extra_0`]?.failures, failures);
    removeConnectionHealth(id);
  });
}

test("a dispatched 402 invalidates only its key on a single-credential-quota provider", async () => {
  const id = await seedConnection();
  const { dispatch, creds } = dispatchedExtraKey(id, await storedPsd(id));
  recordDispatchedKeyHealth(dispatch, 402, creds);
  assert.equal((await storedExtraKey(id))?.status, "invalid");
  assert.equal(getAllKeyHealth()[`${id}:extra_0`]?.status, "invalid");
  assert.equal(resolveKeyForRequest(id, K0, [K1], "extra_0")?.keyId, "primary");
  removeConnectionHealth(id);
});
test("a dispatched per-model 402 leaves the key unchanged", async () => {
  const provider = "qoder";
  const id = await seedConnection({}, provider);
  const { dispatch, creds } = dispatchedExtraKey(id, await storedPsd(id), provider);
  recordDispatchedKeyHealth(dispatch, 402, creds);
  assert.equal(await storedExtraKey(id), undefined);
  assert.equal(getAllKeyHealth()[`${id}:extra_0`], undefined);
  removeConnectionHealth(id);
});

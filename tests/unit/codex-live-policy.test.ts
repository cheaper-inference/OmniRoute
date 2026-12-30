import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-codex-live-policy-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = randomBytes(32).toString("hex");
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.DEFAULT_RATE_LIMIT_PER_DAY = "0";

const { authorizeCodexLiveCall, authorizeCodexLiveControl } =
  await import("../../src/server/realtime/codexLivePolicy.ts");
const { createApiKey, updateApiKeyPermissions, revokeApiKey } =
  await import("../../src/lib/db/apiKeys.ts");
const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection, getProviderConnectionById } =
  await import("../../src/lib/db/providers.ts");
const { updateProviderConnection } = await import("../../src/lib/db/providers.ts");
const { acquireExclusiveConnectionLease } =
  await import("../../src/lib/db/exclusiveConnectionLeases.ts");
const { upsertKeyQuotaLimits } = await import("../../src/lib/db/keyQuota.ts");
const { upsertTokenLimit } = await import("../../src/lib/db/tokenLimits.ts");
const { setBudget } = await import("../../src/domain/costRules.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { setProxyForLevel } = await import("../../src/lib/db/settings.ts");
const { configureIPFilter } = await import("../../open-sse/services/ipFilter.ts");
const { isDirectFetchContext } = await import("../../open-sse/utils/proxyFetch.ts");
const { OAUTH_ENDPOINTS } = await import("../../open-sse/config/constants.ts");
const { CODEX_LIVE_MODEL_ID } = await import("../../open-sse/config/codexLiveRegistry.ts");
const { AUTHZ_HEADER_TRUSTED_CLIENT_IP } = await import("../../src/server/authz/headers.ts");
const { checkRateLimit } = await import("../../src/shared/utils/rateLimiter.ts");

const validExpiry = () => new Date(Date.now() + 3_600_000).toISOString();
const request = (
  key?: string,
  headers: HeadersInit = {},
  model = CODEX_LIVE_MODEL_ID,
  prefix = ""
) => {
  const requestHeaders = new Headers(headers);
  if (key) requestHeaders.set("authorization", `Bearer ${key}`);
  return new Request(`http://localhost${prefix}/v1/realtime/calls?model=${model}`, {
    headers: requestHeaders,
    method: "POST",
  });
};

const connection = async (overrides: Record<string, unknown> = {}) => {
  const workspaceId = randomUUID();
  const persisted = await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    email: `${workspaceId}@example.invalid`,
    name: workspaceId,
    accessToken: `test-access-${workspaceId}`,
    refreshToken: `test-refresh-${workspaceId}`,
    isActive: true,
    expiresAt: validExpiry(),
    testStatus: "active",
    providerSpecificData: { workspaceId, quotaPreflightEnabled: false },
    ...overrides,
  });
  assert.ok(persisted);
  return { id: String(persisted.id), workspaceId };
};

type Authorization = Awaited<ReturnType<typeof authorizeCodexLiveCall>>;
async function rejected(result: Authorization, status: number) {
  if (result.ok) result.release();
  assert.equal(result.ok, false);
  assert.equal(result.response.status, status, await result.response.text());
}

async function admitted(result: Authorization) {
  if (!result.ok) assert.fail(await result.response.text());
  return result;
}

const scopedKey = (...connections: string[]) =>
  createApiKey(`webrtc-${randomUUID()}`, "machine", [], {
    allowedConnections: connections,
  });

function controllerKey(key: string, headers: HeadersInit = {}): Request {
  const controlHeaders = new Headers(headers);
  controlHeaders.set("authorization", `Bearer ${key}`);
  return new Request("http://localhost/v1/realtime/calls/opaque-handle", {
    headers: controlHeaders,
  });
}

after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

test("requires a valid Authorization bearer and a single canonical Codex Live model", async () => {
  const account = await connection();
  const key = await scopedKey(account.id);
  await rejected(await authorizeCodexLiveCall(request(undefined, { "x-api-key": key.key })), 401);
  await rejected(await authorizeCodexLiveCall(request("unknown")), 401);
  await rejected(await authorizeCodexLiveCall(request(key.key, {}, "gpt-live-1.1-codex")), 400);
  await rejected(
    await authorizeCodexLiveCall(
      request(key.key, {}, `${CODEX_LIVE_MODEL_ID}&model=${CODEX_LIVE_MODEL_ID}`)
    ),
    400
  );

  await updateApiKeyPermissions(key.id, { allowedEndpoints: ["chat"] });
  await rejected(await authorizeCodexLiveCall(request(key.key)), 403);
  await rejected(
    await authorizeCodexLiveCall(request(key.key, {}, CODEX_LIVE_MODEL_ID, "/api")),
    403
  );
  await updateApiKeyPermissions(key.id, {
    allowedEndpoints: ["realtime"],
    allowedModels: ["codex/gpt-5.6"],
  });
  await rejected(await authorizeCodexLiveCall(request(key.key)), 403);
  await updateApiKeyPermissions(key.id, { allowedModels: [CODEX_LIVE_MODEL_ID] });
  const call = await admitted(
    await authorizeCodexLiveCall(request(key.key, {}, CODEX_LIVE_MODEL_ID, "/api"))
  );
  assert.equal(await call.checkBeforeDispatch(), null);
  call.release();
});

test("applies only the authorized account scope and keeps a submitted connection pin exact", async () => {
  const account = await connection();
  const other = await connection();
  const pat = await connection({
    providerSpecificData: { workspaceId: randomUUID(), authMethod: "personal_access_token" },
  });
  await replaceSyncedAvailableModelsForConnection("codex", account.id, [
    { id: "gpt-5.6", name: "GPT-5.6" },
  ]);
  await replaceSyncedAvailableModelsForConnection("codex", pat.id, [
    { id: "gpt-live-1.1-codex", name: "Codex Live" },
  ]);
  const key = await scopedKey(account.id, pat.id);
  await updateApiKeyPermissions(key.id, { preferredConnections: [pat.id] });
  await rejected(
    await authorizeCodexLiveCall(request(key.key, { "x-omniroute-connection": other.id })),
    403
  );
  await rejected(
    await authorizeCodexLiveCall(request(key.key, { "x-omniroute-connection": pat.id })),
    503
  );
  const call = await admitted(await authorizeCodexLiveCall(request(key.key)));
  assert.equal(call.account.connectionId, account.id);
  assert.equal(call.account.accountId, account.workspaceId);
  await updateApiKeyPermissions(key.id, { allowedConnections: [other.id] });
  assert.equal((await call.checkBeforeDispatch())?.status, 403);
  call.release();
});

test("blocks concurrent signaling for one key and rechecks revocation before dispatch", async () => {
  const account = await connection();
  const key = await scopedKey(account.id);
  const [first, second] = await Promise.all([
    authorizeCodexLiveCall(request(key.key)),
    authorizeCodexLiveCall(request(key.key)),
  ]);
  assert.notEqual(first.ok, second.ok);
  await rejected(first.ok ? second : first, 429);
  const call = await admitted(first.ok ? first : second);
  call.releaseSignaling();
  const current = await admitted(await authorizeCodexLiveCall(request(key.key)));
  // The earlier call can finish after the next negotiation has started.
  call.release();
  await rejected(await authorizeCodexLiveCall(request(key.key)), 429);
  await revokeApiKey(key.id);
  assert.equal((await current.checkBeforeDispatch())?.status, 401);
  current.release();
});

test("rechecks the original key, endpoint, and account for control after signaling is released", async () => {
  const account = await connection();
  const differentAccount = await connection();
  const key = await scopedKey(account.id);
  const differentKey = await scopedKey(account.id);
  const call = await admitted(await authorizeCodexLiveCall(request(key.key)));
  call.releaseSignaling();
  try {
    const authorize = (bearer = key.key) =>
      authorizeCodexLiveControl(controllerKey(bearer), call.controlGrant);
    assert.equal(await authorize(), null);
    assert.equal((await authorize(differentKey.key))?.status, 403);
    await updateApiKeyPermissions(key.id, { allowedEndpoints: ["chat"] });
    assert.equal((await authorize())?.status, 403);
    await updateApiKeyPermissions(key.id, {
      allowedEndpoints: ["realtime"],
      allowedConnections: [differentAccount.id],
    });
    assert.equal((await authorize())?.status, 403);
    await updateApiKeyPermissions(key.id, { allowedConnections: [account.id] });
    assert.equal(await authorize(), null);
    await updateProviderConnection(account.id, { accessToken: "test-rotated-token" });
    assert.equal((await authorize())?.status, 503);
    await revokeApiKey(key.id);
    assert.equal((await authorize())?.status, 401);
  } finally {
    call.release();
  }
});

test("refuses existing key and account limits the direct media path cannot enforce", async () => {
  const account = await connection();
  const key = await scopedKey(account.id);
  await updateApiKeyPermissions(key.id, { maxSessions: 2 });
  await rejected(await authorizeCodexLiveCall(request(key.key)), 403);
  await updateApiKeyPermissions(key.id, { maxSessions: 0 });
  upsertKeyQuotaLimits(key.id, { tpmLimit: 100 });
  await rejected(await authorizeCodexLiveCall(request(key.key)), 403);
  const capped = await connection({ rateLimitOverrides: { maxConcurrent: 2 } });
  const cappedKey = await scopedKey(capped.id);
  await rejected(await authorizeCodexLiveCall(request(cappedKey.key)), 503);
});

test("refusing a rate-limited key for WebRTC leaves its request allowance intact", async () => {
  const account = await connection();
  const key = await scopedKey(account.id);
  await updateApiKeyPermissions(key.id, { maxRequestsPerMinute: 1 });

  await rejected(await authorizeCodexLiveCall(request(key.key)), 403);
  assert.equal((await checkRateLimit(key.id, [{ limit: 1, window: 60 }])).allowed, true);
});

test("distinguishes no-op quotas from hard-zero token limits and metered dollar caps", async () => {
  const account = await connection();
  const key = await scopedKey(account.id);
  upsertKeyQuotaLimits(key.id, { tpmLimit: 0, rpmLimit: 0, monthlyAmountUsd: 0 });
  upsertTokenLimit({
    apiKeyId: key.id,
    scopeType: "model",
    scopeValue: "codex/gpt-5.6",
    metric: "input",
    tokenLimit: 0,
  });
  const call = await admitted(await authorizeCodexLiveCall(request(key.key)));
  call.release();

  const budgetKey = await scopedKey(account.id);
  setBudget(budgetKey.id, { dailyLimitUsd: 10 });
  await rejected(await authorizeCodexLiveCall(request(budgetKey.key)), 403);

  upsertTokenLimit({
    apiKeyId: key.id,
    scopeType: "model",
    scopeValue: CODEX_LIVE_MODEL_ID,
    metric: "input",
    tokenLimit: 0,
  });
  await rejected(await authorizeCodexLiveCall(request(key.key)), 429);
});

test("honors trusted client IPs and ignores spoofed forwarding headers", async () => {
  const account = await connection();
  const key = await scopedKey(account.id);
  getDbInstance()
    .prepare("UPDATE api_keys SET ip_allowlist = ? WHERE id = ?")
    .run(JSON.stringify(["203.0.113.0/24"]), key.id);
  configureIPFilter({ enabled: true, mode: "blacklist", blacklist: ["203.0.113.7"] });
  try {
    await rejected(
      await authorizeCodexLiveCall(request(key.key, { "x-forwarded-for": "203.0.113.5" })),
      403
    );
    await rejected(
      await authorizeCodexLiveCall(
        request(key.key, { [AUTHZ_HEADER_TRUSTED_CLIENT_IP]: "203.0.113.7" })
      ),
      403
    );
    await rejected(
      await authorizeCodexLiveCall(
        request(key.key, { [AUTHZ_HEADER_TRUSTED_CLIENT_IP]: "198.51.100.8" })
      ),
      403
    );
    const call = await admitted(
      await authorizeCodexLiveCall(
        request(key.key, { [AUTHZ_HEADER_TRUSTED_CLIENT_IP]: "203.0.113.5" })
      )
    );
    try {
      const authorize = (headers: HeadersInit) =>
        authorizeCodexLiveControl(controllerKey(key.key, headers), call.controlGrant);
      assert.equal((await authorize({ "x-forwarded-for": "203.0.113.5" }))?.status, 403);
      assert.equal(
        (await authorize({ [AUTHZ_HEADER_TRUSTED_CLIENT_IP]: "203.0.113.7" }))?.status,
        403
      );
      assert.equal(await authorize({ [AUTHZ_HEADER_TRUSTED_CLIENT_IP]: "203.0.113.5" }), null);
    } finally {
      call.release();
    }
  } finally {
    configureIPFilter({ enabled: false, blacklist: [] });
  }
});

test("refuses lease keys and rechecks whether the selected account was leased", async () => {
  const account = await connection();
  const key = await scopedKey(account.id);
  const leaseKey = await createApiKey("webrtc-lease", "machine", ["lease:exclusive"], {
    allowedConnections: [account.id],
  });
  await rejected(await authorizeCodexLiveCall(request(leaseKey.key)), 403);
  const call = await admitted(await authorizeCodexLiveCall(request(key.key)));
  try {
    const lease = acquireExclusiveConnectionLease({
      leaseOwnerId: `vlo_${randomBytes(32).toString("base64url")}`,
      apiKeyId: leaseKey.id,
      provider: "codex",
      connectionId: account.id,
    });
    assert.equal(lease.kind, "ACQUIRED");
    assert.equal((await call.checkBeforeDispatch())?.status, 503);
  } finally {
    call.release();
  }
  await rejected(await authorizeCodexLiveCall(request(key.key)), 503);
});

test("honors the assigned signaling proxy and refuses incompatible relay routing", async () => {
  const account = await connection();
  const key = await scopedKey(account.id);
  await setProxyForLevel("key", account.id, {
    type: "http",
    host: "proxy.example.invalid",
    port: 3128,
  });
  const call = await admitted(await authorizeCodexLiveCall(request(key.key)));
  try {
    assert.match(call.account.proxyConfig ?? "", /^http:\/\/proxy\.example\.invalid:3128\/?$/);
    await setProxyForLevel("key", account.id, {
      type: "cloudflare",
      host: "relay.example.invalid",
    });
    assert.equal((await call.checkBeforeDispatch())?.status, 503);
  } finally {
    call.release();
  }
  await rejected(await authorizeCodexLiveCall(request(key.key)), 503);
});

test("refreshes expiring Codex OAuth through the trusted rotation path before signaling", async (t) => {
  const account = await connection({
    expiresAt: new Date(Date.now() - 1_000).toISOString(),
    proxyEnabled: false,
  });
  const key = await scopedKey(account.id);
  const exchange = t.mock.method(globalThis, "fetch", (url: string, options: RequestInit) => {
    assert.equal(url, OAUTH_ENDPOINTS.openai.token);
    assert.equal(options.method, "POST");
    assert.equal(isDirectFetchContext(), true);
    return Promise.resolve(
      Response.json({
        access_token: "rotated-access",
        refresh_token: "rotated-refresh",
        expires_in: 3600,
      })
    );
  });
  const call = await admitted(await authorizeCodexLiveCall(request(key.key)));
  try {
    assert.equal(exchange.mock.callCount(), 1);
    assert.equal(call.account.accessToken, "rotated-access");
    assert.equal(call.account.proxyConfig, null);
    assert.equal(await call.checkBeforeDispatch(), null);
    assert.equal((await getProviderConnectionById(account.id))?.refreshToken, "rotated-refresh");
  } finally {
    call.release();
  }
});

test("resolves proxy exemptions against the signaling and sideband hosts independently", async () => {
  const account = await connection();
  const key = await scopedKey(account.id);
  const previous = { HTTPS_PROXY: process.env.HTTPS_PROXY, NO_PROXY: process.env.NO_PROXY };
  process.env.HTTPS_PROXY = "http://proxy.example.invalid:3128";
  process.env.NO_PROXY = "chatgpt.com";
  try {
    const call = await admitted(await authorizeCodexLiveCall(request(key.key)));
    try {
      assert.equal(call.account.proxyConfig, null);
      assert.match(
        call.account.sidebandProxyConfig ?? "",
        /^http:\/\/proxy\.example\.invalid:3128\/?$/
      );
    } finally {
      call.release();
    }
  } finally {
    for (const [name, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
});

test("Live 1.2 and cx share canonical key, connection and control checks without granting 1.1", async () => {
  const account = await connection();
  const key = await scopedKey(account.id);
  const model = "gpt-live-1.2-codex";
  const id = "codex/" + model;
  const alias = "cx/" + model;
  await updateApiKeyPermissions(key.id, { allowedModels: [id], allowedEndpoints: ["realtime"] });
  for (const malformed of [
    model,
    "codex/gpt-live-1.3-codex",
    alias + "-high",
    id + "&model=" + alias,
    "openai/" + model,
  ]) {
    await rejected(await authorizeCodexLiveCall(request(key.key, {}, malformed)), 400);
  }
  await rejected(await authorizeCodexLiveCall(request(key.key)), 403);
  for (const requested of [id, alias]) {
    const call = await admitted(await authorizeCodexLiveCall(request(key.key, {}, requested)));
    try {
      assert.equal(call.model, model);
      assert.equal(await call.checkBeforeDispatch(), null);
      call.releaseSignaling();
      await updateApiKeyPermissions(key.id, { allowedModels: [CODEX_LIVE_MODEL_ID] });
      assert.equal(
        (await authorizeCodexLiveControl(controllerKey(key.key), call.controlGrant))?.status,
        403
      );
    } finally {
      call.release();
    }
    await rejected(await authorizeCodexLiveCall(request(key.key, {}, requested)), 403);
    await updateApiKeyPermissions(key.id, { allowedModels: [id] });
  }
  await updateApiKeyPermissions(key.id, { allowedModels: [alias] });
  const byAlias = await admitted(await authorizeCodexLiveCall(request(key.key, {}, alias)));
  byAlias.release();
  await updateApiKeyPermissions(key.id, { allowedModels: [id], blockedModels: [alias] });
  await rejected(await authorizeCodexLiveCall(request(key.key, {}, id)), 403);
  await updateApiKeyPermissions(key.id, { blockedModels: [] });
  await updateProviderConnection(account.id, {
    providerSpecificData: { workspaceId: account.workspaceId, excludedModels: [id] },
  });
  await rejected(await authorizeCodexLiveCall(request(key.key, {}, alias)), 503);
  await updateApiKeyPermissions(key.id, { allowedModels: [CODEX_LIVE_MODEL_ID] });
  const previous = await admitted(
    await authorizeCodexLiveCall(request(key.key, {}, "cx/gpt-live-1.1-codex"))
  );
  assert.equal(previous.model, "gpt-live-1.1-codex");
  previous.release();
});

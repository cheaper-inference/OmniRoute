import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-kimi-terminal-"));
process.env.DATA_DIR = dataDir;
const originalFetch = globalThis.fetch;
const unexpectedFetch = async () => assert.fail("unexpected upstream request");
globalThis.fetch = unexpectedFetch;

const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { KimiExecutor } = await import("../../open-sse/executors/kimi.ts");
const { PATCH: bulkUpdate } = await import("../../src/app/api/providers/route.ts");
const { PUT: updateSingle } = await import("../../src/app/api/providers/[id]/route.ts");
const { POST: applyHealthAction } =
  await import("../../src/app/api/providers/health-autopilot/actions/route.ts");
const { testSingleConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const {
  createProviderConnection,
  getProviderConnectionById,
  resetConnectionBackoff,
  updateProviderConnection,
} = await import("../../src/lib/db/providers.ts");
const { clearConnectionErrorIfUnchanged } = await import("../../src/lib/db/providers/rateLimit.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { buildProviderHealthAutopilotReport } =
  await import("../../src/lib/monitoring/providerHealthAutopilot.ts");
const { buildOAuthConnectionCreatePayload } =
  await import("../../src/lib/oauth/connectionPersistence.ts");
const { applyOperatorActivationIntent, isBanDisabled, isOperatorDisabled } =
  await import("../../src/lib/providers/operatorDisable.ts");
const { checkConnection } = await import("../../src/lib/tokenHealthCheck.ts");
const { runAsProbe } = await import("../../src/shared/utils/probeOrigin.ts");
const { clearAccountError, getProviderCredentials } =
  await import("../../src/sse/services/auth.ts");
const { updateProviderCredentials } = await import("../../src/sse/services/tokenRefresh.ts");
const { makeManagementSessionRequest, TEST_MANAGEMENT_JWT_SECRET } =
  await import("../helpers/managementSession.ts");

test.after(() => {
  globalThis.fetch = originalFetch;
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const model = "k3.1-pro";
const forbidden = "Access denied for this account.";
const deactivated = "Your account has been suspended.";
const offlineTest = { allowLocalRuntimeProbe: false, allowLocalSpawn: false };

async function account(
  name: string,
  authType: "oauth" | "apikey" = "oauth",
  requestedProvider?: "kimi-coding" | "kimi-coding-apikey"
) {
  const storedProvider = authType === "oauth" ? "kimi-coding" : "kimi-coding-apikey";
  const provider = requestedProvider ?? storedProvider;
  const email = name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "@example.invalid";
  const conn = await createProviderConnection({
    provider: storedProvider,
    authType,
    name,
    ...(authType === "oauth" ? { email } : {}),
    expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
    isActive: true,
    testStatus: "active",
    [authType === "oauth" ? "accessToken" : "apiKey"]: `fixture-${name}`,
  });
  const id = String(conn.id);
  const select = () => getProviderCredentials(provider, null, [id], model);
  const credentials = await select();
  assert.equal(credentials?.connectionId, id, "the new connection must initially be routable");

  async function refuse(
    refusal: string | { type: string; message: string },
    beforeResponse?: () => Promise<unknown>
  ) {
    let wireAttempts = 0;
    const previousFetch = globalThis.fetch;
    globalThis.fetch = async () => {
      wireAttempts++;
      await beforeResponse?.();
      const error =
        typeof refusal === "string" ? { type: "permission_error", message: refusal } : refusal;
      return Response.json({ error }, { status: 403 });
    };
    try {
      const body = { model, stream: false, messages: [{ role: "user", content: name }] };
      const result = await handleChatCore({
        body,
        modelInfo: { provider, model, targetFormat: "claude" },
        credentials,
        connectionId: id,
        forcedConnectionId: id,
        skipUpstreamRetry: true,
        clientRawRequest: { endpoint: "/v1/chat/completions", headers: new Headers(), body },
        log: { debug() {}, info() {}, warn() {}, error() {} },
      } as Parameters<typeof handleChatCore>[0]);
      assert.equal(result.response.status, 403);
      assert.equal(wireAttempts, 1);
    } finally {
      globalThis.fetch = previousFetch;
    }
    const state = await getProviderConnectionById(id);
    assert.ok(state);
    return state;
  }
  return { id, email, provider, credentials, select, refuse };
}

for (const [label, enabled, scope, authType, message, status, active] of [
  ["switch off, forbidden", false, "all", "oauth", forbidden, "banned", true],
  ["switch off, deactivation", false, "all", "oauth", deactivated, "deactivated", true],
  ["all accounts, API key", true, "all", "apikey", deactivated, "deactivated", false],
  ["subscriptions, OAuth", true, "subscription", "oauth", forbidden, "banned", false],
  ["subscriptions, API key", true, "subscription", "apikey", deactivated, "deactivated", true],
] as const) {
  test(`Kimi permanent refusal respects auto-disable (${label})`, async () => {
    await updateSettings({ autoDisableBannedAccounts: enabled, autoDisableBannedScope: scope });
    const connection = await account(label, authType);
    const state = await connection.refuse(message);
    assert.equal(state.testStatus, status);
    assert.equal(String(state.errorCode), "403");
    assert.equal(state.isActive, active, "only the configured policy may switch the account off");
    assert.equal(
      isBanDisabled(state),
      !active,
      "permanent auto-disables must survive health retests"
    );
    const next = await connection.select();
    assert.equal(next?.allExpired, true, "the refused account must be excluded from selection");
    assert.equal(next?.connectionId, undefined);
  });
}

test("an isolated Kimi probe records the refusal and leaves the connection routable", async () => {
  await updateSettings({
    autoDisableBannedAccounts: true,
    autoDisableBannedScope: "all",
    probeCanDisable: false,
  });
  const connection = await account("isolated probe");
  const state = await runAsProbe(() => connection.refuse(forbidden));
  assert.equal(String(state.errorCode), "403");
  assert.equal(state.testStatus, "active");
  assert.equal(state.isActive, true);
  assert.equal(isBanDisabled(state), false);
  assert.equal((await connection.select())?.connectionId, connection.id);
});

test("an in-flight Kimi refusal preserves an operator switch-off", async () => {
  await updateSettings({ autoDisableBannedAccounts: false, autoDisableBannedScope: "all" });
  const connection = await account("operator switch-off");
  const state = await connection.refuse(forbidden, () =>
    updateProviderConnection(connection.id, {
      isActive: false,
      providerSpecificData: applyOperatorActivationIntent({}, false),
    })
  );
  assert.equal(state.isActive, false);
  assert.equal(isOperatorDisabled(state), true);
  assert.equal(isBanDisabled(state), false);
  assert.equal((await connection.select())?.connectionId, undefined);
});

type Connection = NonNullable<Awaited<ReturnType<typeof getProviderConnectionById>>>;

function recordedRefusal(row: Connection) {
  return {
    isActive: row.isActive,
    operatorDisabled: isOperatorDisabled(row),
    banDisabled: isBanDisabled(row),
    testStatus: row.testStatus,
    errorCode: row.errorCode,
    lastError: row.lastError,
    lastErrorType: row.lastErrorType,
    lastErrorAt: row.lastErrorAt,
  };
}

async function persistedRefusal(id: string) {
  const row = await getProviderConnectionById(id);
  assert.ok(row);
  return recordedRefusal(row);
}

for (const [authType, manuallyDisabled] of [
  ["oauth", false],
  ["apikey", false],
  ["oauth", true],
] as const) {
  test(`credential retest preserves a refused Kimi ${authType} account (manually disabled=${manuallyDisabled})`, async (t) => {
    await updateSettings({ autoDisableBannedAccounts: false });
    const connection = await account(`retest-${authType}-${manuallyDisabled}`, authType);
    await connection.refuse(deactivated);
    if (manuallyDisabled) {
      await updateProviderConnection(connection.id, {
        isActive: false,
        providerSpecificData: applyOperatorActivationIntent({}, false),
      });
    }
    const before = await persistedRefusal(connection.id);
    const validation = t.mock.method(globalThis, "fetch", async () => Response.json({}));
    const result = await testSingleConnection(connection.id, undefined, offlineTest);
    assert.deepEqual(
      {
        valid: result.valid,
        wireAttempts: validation.mock.callCount(),
        ...(await persistedRefusal(connection.id)),
      },
      { valid: false, wireAttempts: 0, ...before }
    );
    assert.equal((await connection.select())?.connectionId, undefined);
  });
}

test("a passing credential retest still activates an unrelated recoverable account", async () => {
  const conn = await createProviderConnection({
    provider: "cursor",
    authType: "oauth",
    accessToken: "fixture-recoverable-cursor",
    expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
    isActive: false,
    testStatus: "unavailable",
  });
  assert.equal((await testSingleConnection(conn.id, undefined, offlineTest)).valid, true);
  const after = await getProviderConnectionById(conn.id);
  assert.equal(after?.isActive, true);
  assert.equal(after?.testStatus, "active");
});

for (const operation of [
  "refresh callback",
  "deduplicated sign-in",
  "backoff reset",
  "conditional error reset",
] as const) {
  test(`a ${operation} preserves a production Kimi refusal`, async () => {
    await updateSettings({ autoDisableBannedAccounts: true, autoDisableBannedScope: "all" });
    const connection = await account(operation);
    const before = await connection.refuse(forbidden);
    switch (operation) {
      case "refresh callback":
        await updateProviderCredentials(connection.id, {
          accessToken: "fixture-renewed",
          testStatus: "active",
        });
        break;
      case "deduplicated sign-in": {
        const signedIn = await createProviderConnection(
          buildOAuthConnectionCreatePayload(
            connection.provider,
            { email: connection.email, accessToken: "fixture-signed-in" },
            new Date(Date.now() + 3_600_000).toISOString()
          )
        );
        assert.equal(signedIn.id, connection.id, "sign-in must converge on the existing account");
        break;
      }
      case "backoff reset":
        await resetConnectionBackoff(connection.id);
        break;
      case "conditional error reset":
        await clearConnectionErrorIfUnchanged(connection.id, {
          testStatus: before.testStatus,
          lastErrorAt: before.lastErrorAt,
          rateLimitedUntil: before.rateLimitedUntil,
        });
        break;
    }
    assert.deepEqual(await persistedRefusal(connection.id), recordedRefusal(before));
    assert.equal((await connection.select())?.connectionId, undefined);
  });
}

test(
  "a health refresh already in flight when Kimi refuses the account retains the refusal",
  { timeout: 10_000 },
  async () => {
    await updateSettings({ autoDisableBannedAccounts: false });
    const connection = await account("late health refresh");
    const expired = new Date(Date.now() - 3_600_000).toISOString();
    const row = await updateProviderConnection(connection.id, {
      refreshToken: "fixture-old-refresh",
      tokenExpiresAt: expired,
      expiresAt: expired,
      healthCheckInterval: 60,
    });
    const started = Promise.withResolvers<void>();
    const response = Promise.withResolvers<Response>();
    globalThis.fetch = async () => {
      started.resolve();
      return response.promise;
    };
    const health = checkConnection(row);
    try {
      await Promise.race([
        started.promise,
        health.then(() => assert.fail("health refresh did not run")),
      ]);
      const before = await connection.refuse(deactivated);
      response.resolve(Response.json({ access_token: "fixture-late-refresh", expires_in: 3600 }));
      await health;
      assert.deepEqual(await persistedRefusal(connection.id), recordedRefusal(before));
    } finally {
      response.resolve(new Response(null, { status: 503 }));
      await health;
      globalThis.fetch = unexpectedFetch;
    }
  }
);

async function directKimiRequest(connection: Awaited<ReturnType<typeof account>>) {
  const result = await new KimiExecutor(connection.provider).execute({
    model,
    stream: false,
    credentials: connection.credentials,
    body: { model, messages: [{ role: "user", content: "stale call" }] },
  });
  return result instanceof Response ? result : result.response;
}

for (const [authType, requestedProvider] of [
  ["apikey", "kimi-coding"],
  ["oauth", "kimi-coding-apikey"],
] as const) {
  test(`the pooled ${requestedProvider} route honors the selected ${authType} account and its subscription policy`, async (t) => {
    await updateSettings({
      autoDisableBannedAccounts: true,
      autoDisableBannedScope: "subscription",
    });
    const connection = await account(`pooled-${authType}`, authType, requestedProvider);
    assert.notEqual(connection.credentials.provider, requestedProvider);
    assert.equal(connection.credentials.authType, authType);
    const wire = t.mock.method(globalThis, "fetch", async () => Response.json({}));
    assert.equal((await directKimiRequest(connection)).status, 200);
    assert.equal(wire.mock.callCount(), 1);
    const blocked = await connection.refuse(deactivated);
    assert.equal(blocked.testStatus, "deactivated");
    assert.equal(blocked.isActive, authType === "apikey");
    assert.equal(isBanDisabled(blocked), authType === "oauth");
    assert.equal((await connection.select())?.connectionId, undefined);
    const retry = await directKimiRequest(connection).catch(() => null);
    assert.equal(retry?.ok ?? false, false);
    assert.equal(wire.mock.callCount(), 1, "the stale pooled selection must never send again");
  });
}

for (const [authType, requestedProvider, scope, active] of [
  ["apikey", "kimi-coding", "subscription", true],
  ["oauth", "kimi-coding-apikey", "subscription", false],
  ["apikey", "kimi-coding-apikey", "all", false],
  ["apikey", "kimi-coding-apikey", "subscription", true],
] as const) {
  test(`Kimi account_banned 403 excludes a stored ${authType} on ${requestedProvider} (${scope})`, async (t) => {
    await updateSettings({ autoDisableBannedAccounts: true, autoDisableBannedScope: scope });
    const connection = await account(
      `typed-ban-${authType}-${requestedProvider}-${scope}`,
      authType,
      requestedProvider
    );
    const banned = await connection.refuse({
      type: "account_banned",
      message: "This account is permanently banned.",
    });
    const selected = (await connection.select())?.connectionId === connection.id;
    const wire = t.mock.method(globalThis, "fetch", async () => Response.json({}));
    const retry = await directKimiRequest(connection).catch(() => null);
    assert.deepEqual({ selected, sends: wire.mock.callCount() }, { selected: false, sends: 0 });
    assert.equal(retry?.ok ?? false, false);
    assert.match(String(banned.testStatus), /^(banned|deactivated)$/);
    assert.equal(String(banned.errorCode), "403");
    assert.equal(banned.isActive, active);
    assert.equal(isBanDisabled(banned), !active);
  });
}

test("a generic Kimi API-key permission error keeps its existing routing behavior", async (t) => {
  await updateSettings({ autoDisableBannedAccounts: true, autoDisableBannedScope: "all" });
  const connection = await account("generic permission 403", "apikey");
  const state = await connection.refuse({
    type: "permission_error",
    message: "Permission denied.",
  });
  assert.equal(state.testStatus, "active");
  assert.equal(state.isActive, true);
  assert.equal(isBanDisabled(state), false);
  assert.equal((await connection.select())?.connectionId, connection.id);
  const wire = t.mock.method(globalThis, "fetch", async () => Response.json({}));
  assert.equal((await directKimiRequest(connection)).status, 200);
  assert.equal(wire.mock.callCount(), 1);
});

test("a physical Kimi retry using credentials selected before refusal cannot send with no account cap", async (t) => {
  await updateSettings({ autoDisableBannedAccounts: false });
  const connection = await account("uncapped wire");
  const send = t.mock.method(globalThis, "fetch", async () => Response.json({}));
  assert.equal((await directKimiRequest(connection)).status, 200);
  assert.equal(send.mock.callCount(), 1);
  const before = await connection.refuse(deactivated);
  assert.equal(before.maxConcurrent ?? null, null);
  const retry = await directKimiRequest(connection).catch(() => null);
  assert.equal(send.mock.callCount(), 1, "the physical retry must not make a second upstream call");
  if (retry) assert.ok(!retry.ok);
});

function recordConcurrentRefusal(id: string) {
  return updateProviderConnection(id, {
    testStatus: "deactivated",
    lastError: deactivated,
    lastErrorType: "account_deactivated",
    errorCode: "403",
    lastErrorAt: new Date().toISOString(),
  });
}

for (const restrict of [false, true]) {
  test(`the Kimi executor rechecks the account before its short-hinted 429 retry (restricted=${restrict})`, async (t) => {
    const connection = await account(`inline-retry-${restrict}`);
    let attempts = 0;
    t.mock.method(globalThis, "fetch", async () => {
      if (++attempts > 1) return Response.json({});
      if (restrict) await recordConcurrentRefusal(connection.id);
      return Response.json(
        { error: { message: "Too many requests" } },
        {
          status: 429,
          headers: { "retry-after": "0.01" },
        }
      );
    });
    const response = await directKimiRequest(connection).catch(() => null);
    assert.equal(attempts, restrict ? 1 : 2);
    assert.equal(response?.ok ?? false, !restrict);
  });
}

test("a Kimi operator-disable marker blocks selection and uncapped sends even when isActive is true", async (t) => {
  const connection = await account("legacy operator marker");
  const row = await updateProviderConnection(connection.id, {
    providerSpecificData: applyOperatorActivationIntent({}, false),
  });
  assert.ok(row?.isActive && isOperatorDisabled(row));
  assert.equal(row.maxConcurrent ?? null, null);
  const wire = t.mock.method(globalThis, "fetch", async () => Response.json({}));
  const result = await directKimiRequest(connection).catch(() => null);
  assert.equal(wire.mock.callCount(), 0);
  assert.equal(result?.ok ?? false, false);
  assert.equal((await connection.select())?.connectionId, undefined);
});

test("a failed stored Kimi API-key validation GET cannot retry after a concurrent restriction", async (t) => {
  const connection = await account("validation interrupted", "apikey");
  const methods: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    methods.push((init?.method || (input instanceof Request ? input.method : "GET")).toUpperCase());
    if (methods.length === 1) {
      await recordConcurrentRefusal(connection.id);
      throw new TypeError("fixture network failure during GET");
    }
    return Response.json({});
  });
  const result = await testSingleConnection(connection.id, undefined, offlineTest);
  assert.deepEqual(methods, ["GET"]);
  assert.equal(result.valid, false);
  assert.equal((await persistedRefusal(connection.id)).lastError, deactivated);
});

test("a stale automatic Kimi clear preserves an independent future hold and allows its extension", async () => {
  const connection = await account("independent future hold");
  await connection.refuse(deactivated);
  const now = Date.now();
  const hold = new Date(now + 60_000).toISOString();
  const longer = new Date(now + 120_000).toISOString();
  await updateProviderConnection(connection.id, { rateLimitedUntil: hold, backoffLevel: 4 });
  await clearAccountError(connection.id, {
    testStatus: "unavailable",
    lastError: "earlier failure",
  });
  const retained = await getProviderConnectionById(connection.id);
  assert.equal(retained?.rateLimitedUntil, hold);
  assert.equal(retained?.backoffLevel, 4);
  const extended = await updateProviderConnection(connection.id, {
    rateLimitedUntil: longer,
    backoffLevel: 5,
  });
  assert.equal(extended?.rateLimitedUntil, longer);
  assert.equal(extended?.backoffLevel, 5);
  assert.equal(extended?.lastError, deactivated);
});

async function enableAdminSession() {
  process.env.JWT_SECRET = TEST_MANAGEMENT_JWT_SECRET;
  process.env.INITIAL_PASSWORD = "fixture-kimi-management";
  await updateSettings({ requireLogin: true, autoDisableBannedAccounts: false });
}

async function saveConnection(id: string, body: Record<string, unknown>) {
  const request = await makeManagementSessionRequest(`http://localhost/api/providers/${id}`, {
    method: "PUT",
    body,
  });
  const response = await updateSingle(request, { params: Promise.resolve({ id }) });
  assert.equal(response.status, 200, await response.text());
}

test("an authenticated bulk switch changes active state without releasing a Kimi refusal", async () => {
  await enableAdminSession();
  const restricted = await account("bulk restricted");
  const healthy = await account("bulk healthy");
  const evidence = recordedRefusal(await restricted.refuse(deactivated));
  const url = "http://localhost/api/providers";
  const ids = [restricted.id, healthy.id];
  const anonymous = await bulkUpdate(new Request(url, { method: "PATCH" }));
  assert.equal(anonymous.status, 401);
  for (const isActive of [false, true]) {
    const response = await bulkUpdate(
      await makeManagementSessionRequest(url, {
        method: "PATCH",
        body: { ids, isActive },
      })
    );
    assert.equal(response.status, 200);
    assert.equal((await response.json()).updated, 2);
    assert.deepEqual(await persistedRefusal(restricted.id), {
      ...evidence,
      isActive,
      operatorDisabled: !isActive,
    });
    const other = await getProviderConnectionById(healthy.id);
    assert.ok(other);
    assert.equal(other.isActive, isActive);
    assert.equal(isOperatorDisabled(other), !isActive);
    assert.equal((await healthy.select())?.connectionId, isActive ? healthy.id : undefined);
    assert.equal((await restricted.select())?.connectionId, undefined);
  }
});

for (const authType of ["apikey", "oauth"] as const) {
  test(`an authenticated ${authType} Save with active and clear fields retains the original refusal`, async () => {
    await enableAdminSession();
    const connection = await account(`mixed save ${authType}`, authType);
    const previous = await connection.refuse(deactivated);
    const evidence = recordedRefusal(previous);
    if (authType === "oauth") {
      await updateProviderCredentials(connection.id, {
        accessToken: "fixture-refreshed-before-save",
      });
    }
    await saveConnection(connection.id, {
      name: "edited connection",
      ...(authType === "apikey" && { apiKey: previous.apiKey }),
      isActive: true,
      testStatus: "active",
      lastError: null,
      lastErrorType: null,
      lastErrorAt: null,
      errorCode: null,
      rateLimitedUntil: null,
    });
    const edited = await getProviderConnectionById(connection.id);
    assert.ok(edited);
    assert.equal(edited.name, "edited connection");
    assert.deepEqual(recordedRefusal(edited), evidence);
    await saveConnection(connection.id, { testStatus: "active", lastError: null });
    assert.deepEqual(await persistedRefusal(connection.id), evidence);
    assert.equal((await connection.select())?.connectionId, undefined);
  });
}

test("the authenticated status-only reset restores Kimi eligibility after operator confirmation", async () => {
  await enableAdminSession();
  const connection = await account("explicit reinstatement");
  await connection.refuse(deactivated);
  assert.equal((await connection.select())?.connectionId, undefined);
  await saveConnection(connection.id, { testStatus: "active" });
  const state = await getProviderConnectionById(connection.id);
  assert.equal(state?.testStatus, "active");
  assert.equal(state?.isActive, true);
  assert.equal((await connection.select())?.connectionId, connection.id);
});

test("a confirmed health autopilot action can restore a manually disabled healthy Kimi account", async () => {
  await enableAdminSession();
  const connection = await account("healthy monitoring switch");
  await saveConnection(connection.id, { isActive: false });
  const off = await getProviderConnectionById(connection.id);
  assert.ok(off && !off.isActive && isOperatorDisabled(off));
  const report = await buildProviderHealthAutopilotReport({
    provider: connection.provider,
    includeHealthy: true,
    includeActions: true,
  });
  const action = report.providers
    .flatMap((provider) => provider.issues)
    .flatMap((issue) => issue.actions)
    .find(
      (item) => item.type === "reactivate_connection" && item.target.connectionId === connection.id
    );
  assert.ok(action);
  const request = await makeManagementSessionRequest(
    "http://localhost/api/providers/health-autopilot/actions",
    {
      method: "POST",
      body: {
        type: action.type,
        target: action.target,
        preconditionsHash: action.preconditionsHash,
        confirm: true,
      },
    }
  );
  const response = await applyHealthAction(request);
  assert.equal(response.status, 200, await response.text());
  const active = await getProviderConnectionById(connection.id);
  assert.ok(active);
  assert.equal(active.isActive, true);
  assert.equal(isOperatorDisabled(active), false);
  assert.equal((await connection.select())?.connectionId, connection.id);
});

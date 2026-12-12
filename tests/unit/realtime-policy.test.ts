import { randomBytes } from "node:crypto";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-realtime-policy-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = randomBytes(32).toString("hex");
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const { authorizeRealtimeSession } = await import("../../src/server/realtime/policy.ts");
const { createApiKey, updateApiKeyPermissions } = await import("../../src/lib/db/apiKeys.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { upsertKeyQuotaLimits, getKeyQuotaStatus } = await import("../../src/lib/db/keyQuota.ts");
const { upsertTokenLimit } = await import("../../src/lib/db/tokenLimits.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { setProxyForLevel } = await import("../../src/lib/db/settings.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { setRateLimiterTestMode } = await import("../../src/shared/utils/rateLimiter.ts");

setRateLimiterTestMode(true);
after(() => {
  setRateLimiterTestMode(false);
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

function request(key?: string, model = "openai/gpt-realtime", path = "/v1/realtime") {
  return new Request(`http://localhost${path}?model=${encodeURIComponent(model)}`, {
    headers: key ? { authorization: `Bearer ${key}` } : {},
  });
}

async function connection(name: string, providerSpecificData?: Record<string, unknown>) {
  return createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name,
    apiKey: `local-test-upstream-${name}`,
    isActive: true,
    testStatus: "active",
    providerSpecificData,
  });
}

async function rejected(
  result: Awaited<ReturnType<typeof authorizeRealtimeSession>>,
  status: number
) {
  assert.ok(result instanceof Response);
  assert.equal(result.status, status, await result.text());
}

test("requires a real bearer before selecting a native Realtime target", async () => {
  const key = await createApiKey("realtime-validation", "machine");
  await rejected(await authorizeRealtimeSession(request()), 401);
  await rejected(await authorizeRealtimeSession(request("unknown")), 401);
  await rejected(await authorizeRealtimeSession(request(key.key, "openai/gpt-4o-mini")), 400);
  await rejected(await authorizeRealtimeSession(request(key.key, "combo/voice")), 400);
  await rejected(await authorizeRealtimeSession(request(key.key, "kt/gpt-realtime")), 400);
});

test("refuses exclusive-lease keys before establishing a Realtime session", async () => {
  const account = await connection("exclusive-lease");
  const key = await createApiKey("realtime-exclusive-lease", "machine", ["lease:exclusive"], {
    allowedConnections: [String(account.id)],
  });

  await rejected(await authorizeRealtimeSession(request(key.key)), 403);
});

test("applies endpoint and model restrictions on both path spellings", async () => {
  const account = await connection("endpoint-policy");
  const key = await createApiKey("realtime-endpoint", "machine", [], {
    allowedConnections: [String(account.id)],
  });
  await updateApiKeyPermissions(key.id, { allowedEndpoints: ["chat"] });
  await rejected(await authorizeRealtimeSession(request(key.key)), 403);
  await rejected(
    await authorizeRealtimeSession(request(key.key, "gpt-realtime", "/api/v1/realtime")),
    403
  );
  await updateApiKeyPermissions(key.id, {
    allowedEndpoints: ["realtime"],
    allowedModels: ["openai/gpt-4o-mini"],
  });
  await rejected(await authorizeRealtimeSession(request(key.key)), 403);
  await updateApiKeyPermissions(key.id, { allowedModels: ["openai/gpt-realtime"] });
  const result = await authorizeRealtimeSession(
    request(key.key, "gpt-realtime", "/api/v1/realtime")
  );
  assert.ok(!(result instanceof Response), result instanceof Response ? await result.text() : "");
  result.close();
});

test("pins the scoped account and releases the API key session cap on close", async () => {
  const first = await connection("session-first");
  const allowed = await connection("session-allowed");
  const key = await createApiKey("realtime-scoped", "machine", [], {
    allowedConnections: [String(allowed.id)],
  });
  await updateApiKeyPermissions(key.id, { maxSessions: 1 });
  const session = await authorizeRealtimeSession(request(key.key));
  assert.ok(
    !(session instanceof Response),
    session instanceof Response ? await session.text() : ""
  );
  try {
    assert.equal(session.apiKey, "local-test-upstream-session-allowed");
    assert.equal(session.allowAutomaticResponses, true);
    await rejected(await authorizeRealtimeSession(request(key.key)), 429);
    await updateApiKeyPermissions(key.id, { allowedConnections: [String(first.id)] });
    assert.equal((await session.authorizeResponse())?.status, 403);
  } finally {
    session.close();
  }
  const next = await authorizeRealtimeSession(request(key.key));
  assert.ok(!(next instanceof Response), next instanceof Response ? await next.text() : "");
  assert.equal(next.apiKey, "local-test-upstream-session-first");
  next.close();
});

test("rechecks quota and token caps between turns without counting a handshake as a request", async () => {
  const account = await connection("quota-metering");
  const key = await createApiKey("realtime-metered", "machine", [], {
    allowedConnections: [String(account.id)],
  });
  await updateApiKeyPermissions(key.id, { maxRequestsPerMinute: 3 });
  upsertKeyQuotaLimits(key.id, { rpmLimit: 2 });
  const session = await authorizeRealtimeSession(request(key.key));
  assert.ok(
    !(session instanceof Response),
    session instanceof Response ? await session.text() : ""
  );
  try {
    assert.equal(session.allowAutomaticResponses, false);
    assert.equal(await session.authorizeResponse(), null);
    await session.recordUsage({
      responseId: "test-response",
      status: "completed",
      inputTokens: 10,
      outputTokens: 2,
      totalTokens: 12,
    });
    await session.recordUsage({
      responseId: "test-response",
      inputTokens: 10,
      outputTokens: 2,
      totalTokens: 12,
    });
    assert.equal(getKeyQuotaStatus(key.id).rpmExceeded, false);
    assert.equal(await session.authorizeResponse(), null);
    assert.equal(getKeyQuotaStatus(key.id).rpmExceeded, true);
    assert.equal((await session.authorizeResponse())?.status, 429);
  } finally {
    session.close();
  }

  const tokenCapped = await createApiKey("realtime-token-capped", "machine");
  upsertTokenLimit({
    apiKeyId: tokenCapped.id,
    scopeType: "provider",
    scopeValue: "openai",
    metric: "input",
    tokenLimit: 0,
    resetInterval: "daily",
  });
  await rejected(await authorizeRealtimeSession(request(tokenCapped.key)), 429);
});

test("peeks at request limits on connect and charges admitted generations", async () => {
  const account = await connection("request-rate");
  const key = await createApiKey("realtime-rate", "machine", [], {
    allowedConnections: [String(account.id)],
  });
  await updateApiKeyPermissions(key.id, { maxRequestsPerMinute: 1 });
  const result = await authorizeRealtimeSession(request(key.key));
  assert.ok(!(result instanceof Response), result instanceof Response ? await result.text() : "");
  try {
    assert.equal(await result.authorizeResponse(), null);
    await result.recordUsage({
      responseId: "rate-limit",
      inputTokens: 1,
      outputTokens: 1,
      totalTokens: 2,
    });
    assert.equal((await result.authorizeResponse())?.status, 429);
    await rejected(await authorizeRealtimeSession(request(key.key)), 429);
  } finally {
    result.close();
  }
});

test("prevents simultaneous responses across sessions for capped keys and rechecks auto eligibility", async () => {
  const account = await connection("concurrent");
  const key = await createApiKey("realtime-concurrent", "machine", [], {
    allowedConnections: [String(account.id)],
  });
  const first = await authorizeRealtimeSession(request(key.key));
  const second = await authorizeRealtimeSession(request(key.key));
  assert.ok(!(first instanceof Response), first instanceof Response ? await first.text() : "");
  assert.ok(!(second instanceof Response), second instanceof Response ? await second.text() : "");
  try {
    assert.equal(first.allowAutomaticResponses, true);
    upsertKeyQuotaLimits(key.id, { rpmLimit: 5 });
    assert.equal((await first.checkResponseAdmission())?.status, 403);
    assert.equal(await first.authorizeResponse(), null);
    assert.equal((await second.authorizeResponse())?.status, 429);
    await first.recordUsage({
      responseId: "terminal",
      inputTokens: 1,
      outputTokens: 1,
      totalTokens: 2,
    });
    assert.equal(await second.authorizeResponse(), null);
  } finally {
    first.close();
    second.close();
  }
});

test("refuses a credential assigned to a different upstream origin", async () => {
  const account = await connection("non-native", { baseUrl: "https://example.test/v1" });
  const key = await createApiKey("realtime-non-native", "machine", [], {
    allowedConnections: [String(account.id)],
  });
  await rejected(await authorizeRealtimeSession(request(key.key)), 503);
});

test("uses a configured CONNECT proxy and refuses an assigned relay", async () => {
  const account = await connection("proxy-config");
  const key = await createApiKey("realtime-proxy", "machine", [], {
    allowedConnections: [String(account.id)],
  });
  await setProxyForLevel("global", null, { type: "http", host: "proxy.example.test", port: 8080 });
  try {
    const session = await authorizeRealtimeSession(request(key.key));
    assert.ok(
      !(session instanceof Response),
      session instanceof Response ? await session.text() : ""
    );
    assert.equal(session.proxy, "http://proxy.example.test:8080");
    session.close();
    await setProxyForLevel("global", null, { type: "vercel", host: "relay.example.test" });
    await rejected(await authorizeRealtimeSession(request(key.key)), 503);
  } finally {
    await setProxyForLevel("global", null, null);
  }
});

test("does not interpret a stored combo as a native model", async () => {
  const key = await createApiKey("realtime-collision", "machine");
  await createCombo({ id: "realtime-test-combo", name: "gpt-realtime", models: [] });
  await rejected(await authorizeRealtimeSession(request(key.key, "gpt-realtime")), 400);
});

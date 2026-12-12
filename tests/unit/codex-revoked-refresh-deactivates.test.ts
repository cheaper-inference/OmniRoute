import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// A Codex request gets a 401, the refresh call is rejected with
// refresh_token_invalidated (the account's grant was revoked upstream). The
// connection can never serve again until the owner re-authenticates, so the
// real request path must park it as expired + inactive instead of leaving it
// active and re-selecting it after every short cooldown.
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "codex-revoked-refresh-"));
process.env.DATA_DIR = dataDir;
const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const settings = await import("../../src/lib/db/settings.ts");
await import("../../src/sse/services/tokenRefresh.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const originalFetch = globalThis.fetch;
const safeLog = { debug() {}, info() {}, warn() {}, error() {} };

// Warn lines the handler logs; the revoked-refresh deactivation logs one right after its
// write (or one "deactivation failed" line when the write throws), so an empty match means
// the write was never attempted.
function captureLog() {
  const warnings: string[] = [];
  return {
    warnings,
    log: { ...safeLog, warn: (...args: unknown[]) => warnings.push(args.map(String).join(" ")) },
  };
}
const DEACTIVATION_ATTEMPT =
  /deactivated, re-authentication required|Revoked-refresh deactivation failed/;

test.beforeEach(async () => {
  await settings.updateSettings({ hideAutoCombos: true, blockedProviders: ["aihorde"] });
});
test.afterEach(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
  fs.mkdirSync(dataDir, { recursive: true });
});
test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
});

async function run(
  refreshStatus: number,
  refreshBody: unknown,
  rotateMeanwhile = false,
  keepFenceCurrent = false
) {
  const connection = await providers.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "revoked refresh test",
    isActive: true,
    testStatus: "active",
    accessToken: "synthetic-access-revoked",
    refreshToken: "synthetic-refresh-revoked",
    email: "revoked@example.invalid",
    providerSpecificData: { workspaceId: "workspace-revoked", autoFetchModels: false },
  });
  const calls: string[] = [];
  globalThis.fetch = async (input: RequestInfo | URL) => {
    const url = String(input instanceof Request ? input.url : input);
    calls.push(url);
    if (url.includes("auth.openai.com/oauth/token")) {
      // A concurrent refresh or a re-login stored a newer token while ours was in flight.
      if (rotateMeanwhile) {
        const db = core.getDbInstance();
        const fenceRow = () =>
          db
            .prepare(
              "SELECT credential_revision FROM codex_connection_fences WHERE connection_id = ?"
            )
            .get(connection.id) as { credential_revision: number };
        const revisionBefore = fenceRow().credential_revision;
        await providers.updateProviderConnection(connection.id, {
          refreshToken: "synthetic-refresh-newer",
        });
        // The rotation bumps the Codex write fence, which on its own already refuses the
        // deactivation write. Put the revision back so only the rotated-token guard in
        // chatCore can keep the connection active.
        if (keepFenceCurrent) {
          assert.ok(fenceRow().credential_revision > revisionBefore, "rotation bumps the fence");
          db.prepare(
            "UPDATE codex_connection_fences SET credential_revision = ? WHERE connection_id = ?"
          ).run(revisionBefore, connection.id);
        }
      }
      return Response.json(refreshBody, { status: refreshStatus });
    }
    return Response.json(
      {
        error: {
          message: "Your authentication token has been invalidated.",
          code: "token_invalidated",
        },
      },
      { status: 401 }
    );
  };
  const { warnings, log } = captureLog();
  const result = await handleChatCore({
    body: { model: "gpt-5.6-sol", input: "offline test", stream: false },
    modelInfo: { provider: "codex", model: "gpt-5.6-sol", extendedContext: false },
    credentials: {
      connectionId: connection.id,
      accessToken: connection.accessToken,
      refreshToken: connection.refreshToken,
      providerSpecificData: connection.providerSpecificData,
    },
    log,
    connectionId: connection.id,
    userAgent: "unit-test",
    clientRawRequest: { endpoint: "/v1/responses", headers: new Headers(), body: {} },
    onCredentialsRefreshed: async (creds: Record<string, unknown>) => {
      await providers.updateProviderConnection(connection.id, {
        ...(creds.testStatus ? { testStatus: creds.testStatus } : {}),
        ...(creds.isActive !== undefined ? { isActive: creds.isActive } : {}),
      });
    },
  });
  if (result.response && !result.response.bodyUsed) await result.response.text();
  return {
    after: await providers.getProviderConnectionById(connection.id),
    refreshCalls: calls.filter((u) => u.includes("oauth/token")).length,
    deactivationAttempts: warnings.filter((w) => DEACTIVATION_ATTEMPT.test(w)).length,
  };
}

// A non-Codex OAuth connection (Claude) on the non-streaming path: the upstream answers 401,
// the refresh endpoint rejects the token. The owner kept the deactivation Codex-only, so
// these connections must stay exactly as the base leaves them (active).
async function runClaude(refreshStatus: number, refreshBody: unknown) {
  const connection = await providers.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name: "claude revoked refresh test",
    isActive: true,
    testStatus: "active",
    accessToken: "synthetic-claude-access",
    refreshToken: "synthetic-claude-refresh",
    email: "claude-revoked@example.invalid",
  });
  const calls: string[] = [];
  globalThis.fetch = async (input: RequestInfo | URL) => {
    const url = String(input instanceof Request ? input.url : input);
    calls.push(url);
    if (url.includes("/oauth/token")) {
      return Response.json(refreshBody, { status: refreshStatus });
    }
    return Response.json(
      { type: "error", error: { type: "authentication_error", message: "invalid x-api-key" } },
      { status: 401 }
    );
  };
  const body = {
    model: "claude-opus-5",
    max_tokens: 16,
    messages: [{ role: "user", content: "offline test" }],
    stream: false,
  };
  const { warnings, log } = captureLog();
  const result = await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider: "claude", model: "claude-opus-5", extendedContext: false },
    credentials: {
      connectionId: connection.id,
      accessToken: connection.accessToken,
      refreshToken: connection.refreshToken,
      providerSpecificData: {},
    },
    log,
    connectionId: connection.id,
    userAgent: "unit-test",
    clientRawRequest: {
      endpoint: "/v1/messages",
      headers: new Headers({ "content-type": "application/json" }),
      body: structuredClone(body),
    },
    onCredentialsRefreshed: async (creds: Record<string, unknown>) => {
      await providers.updateProviderConnection(connection.id, {
        ...(creds.testStatus ? { testStatus: creds.testStatus } : {}),
        ...(creds.isActive !== undefined ? { isActive: creds.isActive } : {}),
      });
    },
  });
  if (result.response && !result.response.bodyUsed) await result.response.text();
  return {
    after: await providers.getProviderConnectionById(connection.id),
    refreshCalls: calls.filter((u) => u.includes("/oauth/token")).length,
    deactivationAttempts: warnings.filter((w) => DEACTIVATION_ATTEMPT.test(w)).length,
  };
}

test("revoked refresh token (refresh_token_invalidated) deactivates the Codex connection", async () => {
  const { after, refreshCalls } = await run(401, {
    error: {
      code: "refresh_token_invalidated",
      message: "Your refresh token has been invalidated.",
    },
  });
  assert.equal(refreshCalls, 1);
  assert.equal(after?.isActive, false);
  assert.equal(after?.testStatus, "expired");
});

test("transient refresh failure (503) keeps the Codex connection active", async () => {
  const { after } = await run(503, { error: "temporarily_unavailable" });
  assert.equal(after?.isActive, true);
});

test("revoked refresh keeps the connection active when a newer token was stored meanwhile", async () => {
  const { after } = await run(
    401,
    {
      error: {
        code: "refresh_token_invalidated",
        message: "Your refresh token has been invalidated.",
      },
    },
    true
  );
  assert.equal(after?.isActive, true);
  assert.notEqual(after?.testStatus, "expired");
});

test("rotated refresh token: the guard alone keeps the Codex connection active (write fence isolated)", async () => {
  const { after, refreshCalls, deactivationAttempts } = await run(
    401,
    {
      error: {
        code: "refresh_token_invalidated",
        message: "Your refresh token has been invalidated.",
      },
    },
    true,
    true
  );
  assert.equal(refreshCalls, 1);
  assert.equal(after?.isActive, true);
  assert.equal(deactivationAttempts, 0, "the deactivation write must not be attempted");
  assert.notEqual(after?.testStatus, "expired");
});

test("non-Codex provider, non-streaming: refresh invalid_request keeps the connection active", async () => {
  const { after, refreshCalls, deactivationAttempts } = await runClaude(400, {
    error: "invalid_request",
    error_description: "Invalid request",
  });
  assert.ok(refreshCalls >= 1, "the refresh endpoint was called");
  assert.equal(after?.isActive, true);
  assert.equal(deactivationAttempts, 0);
  assert.notEqual(after?.testStatus, "expired");
});

test("non-Codex provider, non-streaming: refresh invalid_grant 400 keeps the connection active (base behavior)", async () => {
  const { after, refreshCalls, deactivationAttempts } = await runClaude(400, {
    error: "invalid_grant",
    error_description: "Refresh token not found or invalid",
  });
  assert.ok(refreshCalls >= 1, "the refresh endpoint was called");
  assert.equal(after?.isActive, true);
  assert.equal(deactivationAttempts, 0);
  assert.notEqual(after?.testStatus, "expired");
});

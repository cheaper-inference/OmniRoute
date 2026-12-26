// A re-login on an existing OAuth connection replaced its providerSpecificData with the fresh
// token payload. #20620 kept the quota controls (limitPolicy, ...), but every other operator
// setting was still dropped: a Codex account re-authenticated from the dashboard lost its
// customUserAgent, custom headers, codexFingerprintMode, codexPromptCacheKeyScope, request
// defaults and routing tags, while a connection edit that omits one of those settings must
// still clear it.

import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const data = fs.mkdtempSync(path.join(os.tmpdir(), "omni-relogin-keeps-settings-"));
process.env.DATA_DIR = data;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
process.env.JWT_SECRET = "synthetic-relogin-settings-management";
process.env.STORAGE_ENCRYPTION_KEY = "synthetic-relogin-settings-storage";

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const persistence = await import("../../src/lib/oauth/connectionPersistence.ts");
const route = await import("../../src/app/api/oauth/[provider]/[action]/route.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
await updateSettings({ requireLogin: true, password: "synthetic-configured-password-hash" });

const WORKSPACE = "ws-relogin-fixture";
const USER = "user-relogin-fixture";

// Everything an operator sets on the connection and no Codex login ever returns.
const operatorSettings = {
  customUserAgent: "fixture-agent/1.0",
  customHeaders: { "X-Fixture-Tenant": "fixture-tenant" },
  codexFingerprintMode: "device",
  codexPromptCacheKeyScope: "thread",
  requestDefaults: { reasoningEffort: "high", serviceTier: "priority" },
  openaiStoreEnabled: true,
  disableCooling: true,
  tags: ["fixture-pool"],
  excludedModels: ["fixture-excluded-model"],
};

type Row = Record<string, unknown>;

function metadata(connection: unknown): Row {
  assert.ok(connection && typeof connection === "object", "connection must exist");
  const value = (connection as Row).providerSpecificData;
  assert.ok(value && typeof value === "object" && !Array.isArray(value));
  return value as Row;
}

function assertOperatorSettingsKept(stored: Row) {
  for (const [key, value] of Object.entries(operatorSettings)) {
    assert.deepEqual(stored[key], value, `${key} must survive the re-login`);
  }
}

/** What codex.mapTokens returns for a login: identity only, no operator settings. */
function freshCodexPayload(planType: string): Row {
  return {
    autoSync: true,
    workspaceId: WORKSPACE,
    workspacePlanType: planType,
    chatgptUserId: USER,
    organizations: null,
  };
}

async function createCodexWithSettings(email: string) {
  const created = await providers.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    email,
    name: email,
    accessToken: "codex-access-1",
    refreshToken: "codex-refresh-1",
    providerSpecificData: {
      ...freshCodexPayload("plus"),
      codexQuotaState: { stale: true },
      ...operatorSettings,
    },
  });
  assert.ok(created && typeof created.id === "string");
  const seed = metadata(created).codexFingerprintSeed;
  assert.equal(typeof seed, "string", "device mode stores a fingerprint seed");
  return { id: created.id as string, seed };
}

function unsignedJwt(claims: Row): string {
  const encode = (value: Row) => Buffer.from(JSON.stringify(value)).toString("base64url");
  return `${encode({ alg: "none" })}.${encode(claims)}.signature`;
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(data, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("Codex re-login through the OAuth exchange route keeps the operator settings", async (t) => {
  const email = "route-relogin@example.invalid";
  const original = await createCodexWithSettings(email);
  const idToken = unsignedJwt({
    email,
    "https://api.openai.com/auth": {
      chatgpt_account_id: WORKSPACE,
      chatgpt_user_id: USER,
      chatgpt_plan_type: "pro",
    },
  });
  t.mock.method(globalThis, "fetch", async (url: unknown) => {
    if (String(url).includes("/oauth/token")) {
      return Response.json({
        access_token: "codex-access-2",
        refresh_token: "codex-refresh-2",
        id_token: idToken,
        expires_in: 3600,
      });
    }
    return new Response("{}", { status: 404 });
  });

  const response = await route.POST(
    await makeManagementSessionRequest("http://localhost/api/oauth/codex/exchange", {
      method: "POST",
      body: {
        code: "synthetic-code",
        redirectUri: "http://localhost:1455/auth/callback",
        codeVerifier: "synthetic-verifier",
        state: "synthetic-state",
      },
    }),
    { params: Promise.resolve({ provider: "codex", action: "exchange" }) }
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { connection: { id: string } };
  assert.equal(body.connection.id, original.id, "the re-login must update the same connection");

  const saved = await providers.getProviderConnectionById(original.id);
  const stored = metadata(saved);
  assertOperatorSettingsKept(stored);
  assert.equal(stored.codexFingerprintSeed, original.seed, "the device seed is not re-minted");
  // Credentials and identity come from the fresh login.
  assert.equal(saved?.accessToken, "codex-access-2");
  assert.equal(stored.workspacePlanType, "pro");
  // State outside the operator settings is not carried over from the old row.
  assert.equal(stored.codexQuotaState, undefined);
});

test("Codex re-login through persistOAuthConnection keeps the operator settings", async () => {
  const email = "persist-relogin@example.invalid";
  const original = await createCodexWithSettings(email);

  const connection = await persistence.persistOAuthConnection("codex", {
    email,
    accessToken: "codex-access-2",
    refreshToken: "codex-refresh-2",
    expiresIn: 3600,
    providerSpecificData: freshCodexPayload("pro"),
  });

  assert.equal(connection.id, original.id);
  const stored = metadata(await providers.getProviderConnectionById(original.id));
  assertOperatorSettingsKept(stored);
  assert.equal(stored.codexFingerprintSeed, original.seed);
  assert.equal(stored.workspacePlanType, "pro");
});

test("A re-login that upserts through createProviderConnection keeps the operator settings", async () => {
  const email = "create-relogin@example.invalid";
  const original = await createCodexWithSettings(email);

  const relogin = await providers.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    email,
    name: email,
    accessToken: "codex-access-2",
    refreshToken: "codex-refresh-2",
    providerSpecificData: freshCodexPayload("pro"),
  });

  assert.equal(relogin?.id, original.id);
  const stored = metadata(await providers.getProviderConnectionById(original.id));
  assertOperatorSettingsKept(stored);
  assert.equal(stored.workspacePlanType, "pro");
});

test("A setting in the fresh payload still replaces the stored one on re-login", async () => {
  const original = await createCodexWithSettings("explicit-relogin@example.invalid");

  await providers.updateProviderConnection(
    original.id,
    {
      providerSpecificData: { ...freshCodexPayload("pro"), customUserAgent: "fixture-agent/2.0" },
    },
    persistence.OAUTH_RELOGIN_UPDATE_OPTS
  );

  const stored = metadata(await providers.getProviderConnectionById(original.id));
  assert.equal(stored.customUserAgent, "fixture-agent/2.0");
  assert.equal(stored.codexPromptCacheKeyScope, "thread", "omitted settings are still kept");
});

test("A connection edit that omits a setting still clears it", async () => {
  const original = await createCodexWithSettings("edit-clears@example.invalid");
  const existing = metadata(await providers.getProviderConnectionById(original.id));
  // The PUT route sends the merged object and deletes a key the operator cleared with null.
  const edited = { ...existing };
  delete edited.customUserAgent;
  delete edited.customHeaders;
  delete edited.codexPromptCacheKeyScope;

  await providers.updateProviderConnection(original.id, { providerSpecificData: edited });

  const stored = metadata(await providers.getProviderConnectionById(original.id));
  assert.equal(stored.customUserAgent, undefined);
  assert.equal(stored.customHeaders, undefined);
  assert.equal(stored.codexPromptCacheKeyScope, undefined);
  assert.equal(stored.codexFingerprintMode, "device", "untouched settings stay as they were");
});

test("providerSpecificData: null still clears the settings on a re-login write", async () => {
  const original = await createCodexWithSettings("null-relogin@example.invalid");

  const cleared = await providers.updateProviderConnection(
    original.id,
    { providerSpecificData: null },
    persistence.OAUTH_RELOGIN_UPDATE_OPTS
  );

  const stored = metadata(cleared);
  for (const key of Object.keys(operatorSettings)) {
    assert.equal(stored[key], undefined, `${key} must be cleared`);
  }
});

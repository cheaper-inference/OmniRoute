import test from "node:test";
import assert from "node:assert/strict";

import { claude } from "../../src/lib/oauth/providers/claude.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import {
  buildClaudeAuthFile,
  buildClaudeAuthPayload,
} from "../../src/lib/oauth/utils/claudeAuthFile.ts";
import { createConnectionFromAuthFile } from "../../src/lib/oauth/utils/claudeAuthImport.ts";

test.after(() => resetDbInstance());

// Claude Code treats a credentials file with an empty `scopes` list as "not logged in".
const inOneHour = () => new Date(Date.now() + 60 * 60 * 1000).toISOString();
const connection = (extra: Record<string, unknown>) => ({
  id: "c1",
  provider: "claude",
  authType: "oauth",
  accessToken: "access",
  refreshToken: "refresh",
  expiresAt: inOneHour(),
  ...extra,
});
const scopesOf = (extra: Record<string, unknown>) =>
  buildClaudeAuthPayload(connection(extra)).claudeAiOauth.scopes;

test("export of a browser login keeps the scopes the login was granted", async () => {
  const mapped = claude.mapTokens(
    {
      access_token: "access",
      refresh_token: "refresh",
      expires_in: 3600,
      scope: "user:inference user:profile",
    },
    null
  );
  const row = (await createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name: "browser-login",
    email: "browser-login@example.invalid",
    accessToken: mapped.accessToken,
    refreshToken: mapped.refreshToken,
    expiresAt: inOneHour(),
    scope: mapped.scope,
    providerSpecificData: mapped.providerSpecificData,
  })) as { id: string };

  const built = await buildClaudeAuthFile(row.id);
  assert.deepEqual(built.payload.claudeAiOauth.scopes, ["user:inference", "user:profile"]);
  assert.deepEqual(JSON.parse(built.content).claudeAiOauth.scopes, [
    "user:inference",
    "user:profile",
  ]);
});

test("export of an imported login keeps the imported scopes", () => {
  assert.deepEqual(
    scopesOf({
      scope: "user:profile",
      providerSpecificData: { scopes: ["user:inference", "user:mcp_servers"] },
    }),
    ["user:inference", "user:mcp_servers"]
  );
});

test("an empty imported list falls back to the granted scope string", () => {
  assert.deepEqual(
    scopesOf({ scope: " user:inference  user:profile ", providerSpecificData: { scopes: [] } }),
    ["user:inference", "user:profile"]
  );
});

test("a connection with no recorded scope still exports a list", () => {
  assert.deepEqual(scopesOf({ providerSpecificData: null }), []);
  assert.deepEqual(scopesOf({ scope: null }), []);
});

test("an import over a browser login does not export the old login's scopes", async () => {
  const accountUUID = "00000000-0000-4000-8000-0000000000c1";
  const row = (await createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name: "overwritten-login",
    email: "overwritten-login@example.invalid",
    accessToken: "old-access",
    refreshToken: "old-refresh",
    expiresAt: inOneHour(),
    scope: "user:inference user:profile",
    providerSpecificData: { accountUUID },
  })) as { id: string };

  const { connection: updated, created } = await createConnectionFromAuthFile(
    {
      accessToken: "new-access",
      refreshToken: "new-refresh",
      expiresAt: inOneHour(),
      scopes: [],
      subscriptionType: null,
      rateLimitTier: null,
      email: "overwritten-login@example.invalid",
      accountUUID,
      organizationUUID: null,
      organizationName: null,
      organizationType: null,
      seatTier: null,
    },
    { overwriteExisting: true }
  );
  assert.equal(created, false);
  assert.equal(updated.id, row.id);

  const { claudeAiOauth } = (await buildClaudeAuthFile(row.id)).payload;
  assert.equal(claudeAiOauth.accessToken, "new-access");
  assert.deepEqual(claudeAiOauth.scopes, []);
});

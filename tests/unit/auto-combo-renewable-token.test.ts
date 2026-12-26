/**
 * #23976: an `auto/<family>` route now refuses instead of switching models, so an account whose
 * access token has just expired must stay in the pool when this server renews the token itself.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createComboRoutingHarness } from "../integration/_comboRoutingHarness.ts";

const PASSIVE_ENV = "OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS";
const ORIGINAL_PASSIVE = process.env[PASSIVE_ENV];
delete process.env[PASSIVE_ENV];

const h = await createComboRoutingHarness("auto-renewable-token");
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { createVirtualAutoCombo } =
  await import("../../open-sse/services/autoCombo/virtualFactory.ts");
const { resolveFreeAccessState, __testing: quota } =
  await import("../../open-sse/services/autoCombo/freeAccessQuota.ts");
const { canRenewOAuthToken } = await import("../../open-sse/services/autoCombo/oauthCredential.ts");

const MINUTE = 60_000;
const OPUS = { family: "claude-opus" } as const;

async function addClaudeAccount(name: string, expiresInMs: number, refreshToken?: string) {
  const connection = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name,
    email: `${name}@example.com`,
    accessToken: `access-${name}`,
    refreshToken,
    tokenExpiresAt: new Date(Date.now() + expiresInMs).toISOString(),
    isActive: true,
    testStatus: "active",
  });
  return String(connection.id);
}

test.beforeEach(async () => {
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.resetStorage();
  quota.cache.clear();
  // Keyless providers join these routes on their own; keep the pool to the accounts below.
  await h.settingsDb.updateSettings({ blockedProviders: Object.keys(NOAUTH_PROVIDERS) });
});

test.after(async () => {
  await h.cleanup();
  if (ORIGINAL_PASSIVE === undefined) delete process.env[PASSIVE_ENV];
  else process.env[PASSIVE_ENV] = ORIGINAL_PASSIVE;
});

test("an expired token this server can renew keeps the account in the pool", async () => {
  const id = await addClaudeAccount("expired", -MINUTE, "refresh-fixture");
  const route = await createVirtualAutoCombo(undefined, OPUS);
  assert.ok(route.models.length > 0, "the account must still serve its family");
  for (const step of route.models) assert.deepEqual(step.allowedConnectionIds, [id], step.model);
});

test("an expired token without a refresh token leaves the pool", async () => {
  await addClaudeAccount("expired", -MINUTE);
  assert.equal((await createVirtualAutoCombo(undefined, OPUS)).models.length, 0);
});

test("a provider this server cannot renew leaves the pool", () => {
  assert.equal(canRenewOAuthToken({ provider: "devin-cli", refreshToken: "x" }), false);
  assert.equal(canRenewOAuthToken({ provider: "claude", refreshToken: " " }), false);
});

test("passive Codex leaves the pool", (t) => {
  process.env[PASSIVE_ENV] = "codex";
  t.after(() => delete process.env[PASSIVE_ENV]);
  assert.equal(canRenewOAuthToken({ provider: "codex", refreshToken: "x" }), false);
  assert.equal(canRenewOAuthToken({ provider: "claude", refreshToken: "x" }), true);
});

test("the first request after a restart renews the token and keeps the family", async () => {
  await addClaudeAccount("expired", -MINUTE, "refresh-fixture");
  await h.seedConnection("openai");
  h.installRecordingFetch(({ url }) =>
    url.endsWith("/oauth/token")
      ? Response.json({ access_token: "access-renewed", expires_in: 3600 })
      : undefined
  );
  const response = await h.handleChat(
    h.buildRequest({
      body: { model: "auto/claude-opus", messages: [{ role: "user", content: "hi" }] },
    })
  );
  assert.equal(response.status, 200, await response.text());
  const served = h.calls.filter((call) => call.model);
  assert.equal(served.length, 1, JSON.stringify(h.calls));
  assert.match(served[0].model ?? "", /opus/);
  assert.equal(served[0].authorization, "Bearer access-renewed");
});

test("an expired token is not used to read the quota", async () => {
  const expired = await addClaudeAccount("expired", -MINUTE, "refresh-fixture");
  const live = await addClaudeAccount("live", 60 * MINUTE);
  h.installRecordingFetch(() => Response.json({ five_hour: { utilization: 10 } }));
  resolveFreeAccessState("claude", expired);
  resolveFreeAccessState("claude", live);
  // Both reads start together, so the expired one is settled once the live one is stored.
  assert.ok(await h.waitFor(() => quota.cache.has(`claude::${live}`)));
  assert.deepEqual([...new Set(h.authKeysSeen())], ["Bearer access-live"]);
  assert.equal(quota.cache.has(`claude::${expired}`), false);
});

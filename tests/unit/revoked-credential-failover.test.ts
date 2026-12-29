// Opt-in `revokedCredentialFailover` setting.
//
// Operators running several ChatGPT Business/Team seats behind OmniRoute can see a seat's
// token revoked mid-conversation. By default the router then replays the request on the next
// seat, which for seats of the same workspace means continuing a conversation that started on
// the revoked seat (previous response ids, encrypted reasoning, session ids) on a sibling.
// The setting lets them keep that failover (default), limit it to other workspaces, or turn it
// off for the provider and return the 401.
//
// The end-to-end tests drive the real request path (handleChat → handleSingleModelChat →
// markAccountUnavailable, and the combo loop) with an offline upstream.
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("revoked-credential-failover");
const providers = await import("../../src/lib/db/providers.ts");
const {
  DEFAULT_REVOKED_CREDENTIAL_FAILOVER_MODE,
  REVOKED_CREDENTIAL_FAILOVER_MAX_PROVIDER_OVERRIDES,
  resolveRevokedCredentialFailoverMode,
} = await import("../../src/shared/constants/revokedCredentialFailover.ts");
const guardModule = await import("../../src/sse/handlers/chat/revokedCredentialFailover.ts");
const { updateSettingsSchema } = await import("../../src/shared/validation/settingsSchemas.ts");
const { isRequestScopedUpstreamFailure } =
  await import("../../open-sse/services/combo/comboPredicates.ts");
const { recordRefreshSuccess } =
  await import("../../open-sse/services/tokenRefresh/circuitBreaker.ts");

const {
  REVOKED_CREDENTIAL_FAILOVER_BLOCKED_CODE,
  blockedConnectionIds,
  createRevokedCredentialFailoverGuard,
  isProviderFailoverBlocked,
  isRevokedCredentialFailure,
  recordRevokedCredential,
  revokedCredentialFailoverBlockedResponse,
} = guardModule;

const originalFetch = globalThis.fetch;
const IN_AN_HOUR = () => new Date(Date.now() + 3_600_000).toISOString();
const REVOKED_MESSAGE =
  "Your authentication token has been invalidated. Please try signing in again.";

// ── Pure helpers ────────────────────────────────────────────────────────────

test("mode: absent or unknown settings keep the default failover", () => {
  assert.equal(DEFAULT_REVOKED_CREDENTIAL_FAILOVER_MODE, "any-account");
  assert.equal(resolveRevokedCredentialFailoverMode({}, "codex"), "any-account");
  assert.equal(resolveRevokedCredentialFailoverMode(null, "codex"), "any-account");
  assert.equal(
    resolveRevokedCredentialFailoverMode({ revokedCredentialFailover: { mode: "bogus" } }, "codex"),
    "any-account",
    "an unknown stored value never makes routing stricter"
  );
});

test("mode: the provider override wins over the global mode", () => {
  const settings = {
    revokedCredentialFailover: { mode: "none", providers: { codex: "other-workspace" } },
  };
  assert.equal(resolveRevokedCredentialFailoverMode(settings, "codex"), "other-workspace");
  assert.equal(resolveRevokedCredentialFailoverMode(settings, "claude"), "none");
  const onlyOverride = { revokedCredentialFailover: { providers: { codex: "none" } } };
  assert.equal(resolveRevokedCredentialFailoverMode(onlyOverride, "codex"), "none");
  assert.equal(resolveRevokedCredentialFailoverMode(onlyOverride, "claude"), "any-account");
  const badOverride = { revokedCredentialFailover: { mode: "none", providers: { codex: "x" } } };
  assert.equal(resolveRevokedCredentialFailoverMode(badOverride, "codex"), "none");
});

test("classifier: revocation-class 401s only", () => {
  // Codex's own body: the code alone, the message alone, or the parsed upstream body.
  assert.equal(isRevokedCredentialFailure({ status: 401, errorCode: "token_invalidated" }), true);
  assert.equal(isRevokedCredentialFailure({ status: 401, errorCode: "token_revoked" }), true);
  assert.equal(isRevokedCredentialFailure({ status: 401, rawMessage: REVOKED_MESSAGE }), true);
  assert.equal(
    isRevokedCredentialFailure({
      status: 401,
      upstreamErrorBody: { error: { code: "refresh_token_reused", message: "x" } },
    }),
    true
  );
  assert.equal(
    isRevokedCredentialFailure({ status: 401, error: "Your account has been deactivated" }),
    true
  );
  // Not revocation: other statuses, a routine expiry, or a bare unauthorized.
  assert.equal(isRevokedCredentialFailure({ status: 403, errorCode: "token_invalidated" }), false);
  assert.equal(isRevokedCredentialFailure({ status: 401, errorCode: "token_expired" }), false);
  assert.equal(isRevokedCredentialFailure({ status: 401, error: "Unauthorized" }), false);
  assert.equal(isRevokedCredentialFailure({ status: 401, error: "invalid token" }), false);
  assert.equal(isRevokedCredentialFailure(null), false);
});

test("guard: other-workspace closes the revoked account and its workspace only", () => {
  const guard = createRevokedCredentialFailoverGuard();
  recordRevokedCredential(guard, {
    provider: "codex",
    mode: "any-account",
    connectionId: "a",
    providerSpecificData: { workspaceId: "ws-1" },
  });
  assert.equal(guard.size, 0, "the default mode records nothing");

  recordRevokedCredential(guard, {
    provider: "codex",
    mode: "other-workspace",
    connectionId: "a",
    providerSpecificData: { workspaceId: "ws-1" },
  });
  const connections = [
    { id: "a", providerSpecificData: { workspaceId: "ws-1" } },
    { id: "b", providerSpecificData: { workspaceId: "ws-1" } },
    // The account id Codex sends as chatgpt-account-id identifies the workspace too.
    { id: "b2", providerSpecificData: { chatgptAccountId: "ws-1" } },
    { id: "c", providerSpecificData: { workspaceId: "ws-2" } },
    { id: "d", providerSpecificData: {} },
  ];
  assert.deepEqual(blockedConnectionIds(guard, "codex", connections), ["a", "b", "b2"]);
  assert.deepEqual(blockedConnectionIds(guard, "claude", connections), []);
  assert.equal(isProviderFailoverBlocked(guard, "codex"), false);

  // A later "none" for the same provider (settings changed mid-request) is the stricter one.
  recordRevokedCredential(guard, {
    provider: "codex",
    mode: "none",
    connectionId: "c",
    providerSpecificData: { workspaceId: "ws-2" },
  });
  assert.equal(isProviderFailoverBlocked(guard, "codex"), true);
  assert.deepEqual(blockedConnectionIds(guard, "codex", connections), ["a", "b", "b2", "c", "d"]);
});

test("guard: an account without a workspace id closes only itself", () => {
  const guard = createRevokedCredentialFailoverGuard();
  recordRevokedCredential(guard, {
    provider: "codex",
    mode: "other-workspace",
    connectionId: "a",
    providerSpecificData: {},
  });
  assert.deepEqual(
    blockedConnectionIds(guard, "codex", [
      { id: "a", providerSpecificData: {} },
      { id: "b", providerSpecificData: {} },
    ]),
    ["a"]
  );
});

test("the local refusal is request-scoped and keeps its code in the client body", async () => {
  assert.equal(
    isRequestScopedUpstreamFailure({ status: 401, code: REVOKED_CREDENTIAL_FAILOVER_BLOCKED_CODE }),
    true,
    "a blocked combo target must not cool or disable the account it never dialed"
  );
  const response = revokedCredentialFailoverBlockedResponse("codex");
  assert.equal(response.status, 401);
  const body = await response.json();
  assert.equal(body.error.code, REVOKED_CREDENTIAL_FAILOVER_BLOCKED_CODE);
  assert.match(body.error.message, /revokedCredentialFailover/);
});

test("settings schema: accepts the modes, rejects anything else", () => {
  const ok = updateSettingsSchema.safeParse({
    revokedCredentialFailover: { mode: "other-workspace", providers: { codex: "none" } },
  });
  assert.equal(ok.success, true);
  for (const bad of [
    { revokedCredentialFailover: { mode: "sometimes" } },
    { revokedCredentialFailover: { providers: { codex: "maybe" } } },
    { revokedCredentialFailover: { mode: "none", extra: true } },
    {
      revokedCredentialFailover: {
        providers: Object.fromEntries(
          Array.from({ length: REVOKED_CREDENTIAL_FAILOVER_MAX_PROVIDER_OVERRIDES + 1 }, (_, i) => [
            `p${i}`,
            "none",
          ])
        ),
      },
    },
  ]) {
    assert.equal(updateSettingsSchema.safeParse(bad).success, false, JSON.stringify(bad));
  }
});

// ── Request path ────────────────────────────────────────────────────────────

function success() {
  return Response.json({
    id: "resp_ok",
    object: "response",
    status: "completed",
    model: "gpt-5.6-sol",
    output: [
      {
        id: "msg_ok",
        type: "message",
        role: "assistant",
        content: [{ type: "output_text", text: "ok", annotations: [] }],
      },
    ],
    usage: { input_tokens: 4, output_tokens: 2, total_tokens: 6 },
  });
}

function revoked401() {
  return Response.json(
    {
      error: {
        message: REVOKED_MESSAGE,
        type: "invalid_request_error",
        code: "token_invalidated",
        param: null,
      },
      status: 401,
    },
    { status: 401 }
  );
}

function plain401() {
  return Response.json({ error: { message: "Unauthorized" } }, { status: 401 });
}

/**
 * Seeds a Codex seat. The token is valid on paper and there is no refresh token unless one is
 * given, so a 401 goes straight to the router (no proactive or in-line refresh).
 */
async function seat(
  name: string,
  workspaceId: string,
  priority: number,
  refreshToken: string | null = null
) {
  const row = await providers.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name,
    email: `${name}@example.invalid`,
    accessToken: `synthetic-access-${name}`,
    refreshToken,
    expiresAt: IN_AN_HOUR(),
    tokenExpiresAt: IN_AN_HOUR(),
    isActive: true,
    testStatus: "active",
    priority,
    providerSpecificData: { workspaceId, autoFetchModels: false },
  });
  return String(row.id);
}

/**
 * Offline upstream: answers per seat (by bearer token) and records which seats were dialed.
 * `refresh` answers the token endpoint; null = it must not be called.
 */
function upstream(
  respond: (seatName: string) => Response,
  refresh: (() => Response) | null = null
): string[] {
  const dialed: string[] = [];
  globalThis.fetch = async (input, init) => {
    const url = String(input instanceof Request ? input.url : input);
    if (url.includes("/oauth/token")) {
      assert.ok(refresh, `unexpected token refresh call: ${url}`);
      return refresh();
    }
    assert.ok(url.includes("/codex/responses"), `unexpected upstream call: ${url}`);
    const token = new Headers(init?.headers).get("authorization") ?? "";
    const seatName = token.replace(/^Bearer synthetic-access-/, "");
    dialed.push(seatName);
    return respond(seatName);
  };
  return dialed;
}

function chat(model = "codex/gpt-5.6-sol") {
  return harness.handleChat(
    harness.buildRequest({
      url: "http://localhost/v1/responses",
      body: { model, input: "synthetic", stream: false },
    })
  );
}

async function setMode(value: unknown) {
  await harness.settingsDb.updateSettings({ revokedCredentialFailover: value });
}

async function assertUntouched(id: string) {
  const row = await providers.getProviderConnectionById(id);
  assert.equal(row?.testStatus, "active");
  assert.equal(row?.isActive, true);
  assert.equal(row?.rateLimitedUntil ?? null, null);
  assert.equal(row?.lastError ?? null, null);
}

test.beforeEach(async () => {
  await harness.resetStorage();
  await harness.settingsDb.updateSettings({
    requestRetry: 0,
    maxRetryIntervalSec: 0,
    hideAutoCombos: true,
    blockedProviders: ["aihorde"],
    fallbackStrategy: "fill-first",
    revokedCredentialFailover: null,
  });
});
test.afterEach(async () => {
  globalThis.fetch = originalFetch;
  await harness.callLogsDb.waitForCallLogSaves(10_000);
});
test.after(async () => {
  globalThis.fetch = originalFetch;
  await harness.cleanup();
});

test("default: a revoked seat fails over to the next seat, same workspace included", async () => {
  await seat("a", "ws-1", 1);
  await seat("b", "ws-1", 2);
  await seat("c", "ws-2", 3);
  const dialed = upstream((name) => (name === "a" ? revoked401() : success()));
  const response = await chat();
  assert.equal(response.status, 200);
  await response.text();
  assert.deepEqual(dialed, ["a", "b"]);
});

test("other-workspace: the revoked seat's workspace siblings are skipped", async () => {
  await setMode({ mode: "other-workspace" });
  await seat("a", "ws-1", 1);
  const b = await seat("b", "ws-1", 2);
  await seat("c", "ws-2", 3);
  const dialed = upstream((name) => (name === "a" ? revoked401() : success()));
  const response = await chat();
  assert.equal(response.status, 200);
  await response.text();
  assert.deepEqual(dialed, ["a", "c"]);
  await assertUntouched(b);
});

test("other-workspace: with no other workspace left, the client gets the revoked seat's 401", async () => {
  await setMode({ providers: { codex: "other-workspace" } });
  await seat("a", "ws-1", 1);
  const b = await seat("b", "ws-1", 2);
  const dialed = upstream((name) => (name === "a" ? revoked401() : success()));
  const response = await chat();
  assert.equal(response.status, 401);
  const body = await response.json();
  assert.match(body.error.message, /invalidated/);
  assert.deepEqual(dialed, ["a"]);
  await assertUntouched(b);
});

test("none: the revoked seat's 401 is returned and no other seat is dialed", async () => {
  await setMode({ providers: { codex: "none" } });
  await seat("a", "ws-1", 1);
  const b = await seat("b", "ws-1", 2);
  const c = await seat("c", "ws-2", 3);
  const dialed = upstream((name) => (name === "a" ? revoked401() : success()));
  const response = await chat();
  assert.equal(response.status, 401);
  const body = await response.json();
  assert.match(body.error.message, /invalidated/);
  assert.deepEqual(dialed, ["a"]);
  await assertUntouched(b);
  await assertUntouched(c);
});

test("none: a 401 that is not a revocation keeps the default failover", async () => {
  await setMode({ mode: "none" });
  await seat("a", "ws-1", 1);
  await seat("b", "ws-1", 2);
  const dialed = upstream((name) => (name === "a" ? plain401() : success()));
  const response = await chat();
  assert.equal(response.status, 200);
  await response.text();
  assert.deepEqual(dialed, ["a", "b"]);
});

test("a provider override of any-account keeps the default under a strict global mode", async () => {
  await setMode({ mode: "none", providers: { codex: "any-account" } });
  await seat("a", "ws-1", 1);
  await seat("b", "ws-1", 2);
  const dialed = upstream((name) => (name === "a" ? revoked401() : success()));
  const response = await chat();
  assert.equal(response.status, 200);
  await response.text();
  assert.deepEqual(dialed, ["a", "b"]);
});

test("other-workspace: still applies after the in-line refresh is rejected", async () => {
  await setMode({ mode: "other-workspace" });
  await seat("a", "ws-1", 1, `synthetic-refresh-a-${crypto.randomUUID()}`);
  const b = await seat("b", "ws-1", 2);
  await seat("c", "ws-2", 3);
  const dialed = upstream(
    (name) => (name === "a" ? revoked401() : success()),
    () => Response.json({ error: { code: "refresh_token_reused" } }, { status: 400 })
  );
  const response = await chat();
  assert.equal(response.status, 200);
  await response.text();
  assert.deepEqual(dialed, ["a", "c"]);
  await assertUntouched(b);
});

test("other-workspace: a plain 401 whose refresh is then rejected counts as a revocation", async () => {
  // The upstream 401 alone says nothing about revocation; the token endpoint's rejection of
  // the refresh token does. The request path returns the original 401, so the guard must still
  // learn that this seat's credential is dead and keep its workspace siblings out.
  await setMode({ mode: "other-workspace" });
  // The rejected refresh of the test above counts against the provider's refresh breaker.
  recordRefreshSuccess("codex");
  await seat("a", "ws-1", 1, `synthetic-refresh-a-${crypto.randomUUID()}`);
  const b = await seat("b", "ws-1", 2);
  await seat("c", "ws-2", 3);
  const dialed = upstream(
    (name) => (name === "a" ? plain401() : success()),
    () => Response.json({ error: { code: "refresh_token_reused" } }, { status: 400 })
  );
  const response = await chat();
  assert.equal(response.status, 200);
  await response.text();
  assert.deepEqual(dialed, ["a", "c"]);
  await assertUntouched(b);
});

test("none: a plain 401 whose refresh is then rejected returns the 401 and dials no other seat", async () => {
  await setMode({ providers: { codex: "none" } });
  recordRefreshSuccess("codex");
  await seat("a", "ws-1", 1, `synthetic-refresh-a-${crypto.randomUUID()}`);
  const b = await seat("b", "ws-1", 2);
  const c = await seat("c", "ws-2", 3);
  const dialed = upstream(
    (name) => (name === "a" ? plain401() : success()),
    () => Response.json({ error: { code: "refresh_token_reused" } }, { status: 400 })
  );
  const response = await chat();
  assert.equal(response.status, 401);
  await response.text();
  assert.deepEqual(dialed, ["a"]);
  await assertUntouched(b);
  await assertUntouched(c);
});

test("other-workspace: closes the account that received the 401 after an in-attempt rotation", async () => {
  // A codex 429 rotates a -> b inside one attempt; b answers the revoked 401. The guard must
  // close b's workspace (ws-2), not the workspace of a, the account selected first.
  await setMode({ mode: "other-workspace" });
  await seat("a", "ws-1", 1);
  await seat("b", "ws-2", 2);
  const c = await seat("c", "ws-2", 3);
  await seat("d", "ws-1", 4);
  const dialed = upstream((name) => {
    if (name === "a") {
      return Response.json(
        { error: { type: "usage_limit_reached", message: "limit reached" } },
        { status: 429, headers: { "Retry-After": "60" } }
      );
    }
    return name === "b" ? revoked401() : success();
  });
  const response = await chat();
  assert.equal(response.status, 200);
  await response.text();
  assert.deepEqual(dialed, ["a", "b", "d"]);
  await assertUntouched(c);
});

// ── Combos: one guard per combo request, shared by every target ─────────────

async function pinnedCombo(name: string, ids: string[]) {
  await harness.combosDb.createCombo({
    name,
    strategy: "priority",
    models: ids.map((connectionId) => ({
      model: "codex/gpt-5.6-sol",
      providerId: "codex",
      connectionId,
    })),
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
  });
  return name;
}

test("combo default: a later target pinned to a same-workspace seat is still dialed", async () => {
  const a = await seat("a", "ws-1", 1);
  const b = await seat("b", "ws-1", 2);
  const combo = await pinnedCombo("revoked-default", [a, b]);
  const dialed = upstream((name) => (name === "a" ? revoked401() : success()));
  const response = await chat(combo);
  assert.equal(response.status, 200);
  await response.text();
  assert.deepEqual(dialed, ["a", "b"]);
});

test("combo other-workspace: a target pinned to a same-workspace seat is skipped", async () => {
  await setMode({ mode: "other-workspace" });
  const a = await seat("a", "ws-1", 1);
  const b = await seat("b", "ws-1", 2);
  const c = await seat("c", "ws-2", 3);
  const combo = await pinnedCombo("revoked-other-workspace", [a, b, c]);
  const dialed = upstream((name) => (name === "a" ? revoked401() : success()));
  const response = await chat(combo);
  assert.equal(response.status, 200);
  await response.text();
  assert.deepEqual(dialed, ["a", "c"]);
  await assertUntouched(b);
});

test("combo none: no later target of the provider is dialed, the client gets a 401", async () => {
  await setMode({ mode: "none" });
  const a = await seat("a", "ws-1", 1);
  const b = await seat("b", "ws-1", 2);
  const c = await seat("c", "ws-2", 3);
  const combo = await pinnedCombo("revoked-none", [a, b, c]);
  const dialed = upstream((name) => (name === "a" ? revoked401() : success()));
  const response = await chat(combo);
  assert.equal(response.status, 401);
  await response.text();
  assert.deepEqual(dialed, ["a"]);
  await assertUntouched(b);
  await assertUntouched(c);
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { getExecutor } from "../../open-sse/executors/index.ts";

// The Claude OAuth identity sent upstream (metadata.user_id: device id, account uuid, session id) is
// cached per seed. The seed was the access token, so every token refresh looked like a new account
// and the session id and device id changed with it (the device id only for a connection with no
// persisted cliUserID). A connection with a stored account UUID is now seeded by the connection and
// that account, so a refresh keeps the identity and a new account on the same connection gets a
// fresh one. Without a stored account UUID, or without a connection id, the token is still the seed.
type Body = Record<string, unknown>;
type Bootstrap = (accessToken: string) => Promise<Response>;

const ACCOUNT_A = "11111111-1111-4111-8111-111111111111";
const ACCOUNT_B = "22222222-2222-4222-8222-222222222222";

function tokenFor(label: string): string {
  // Build the token from parts: no credential-shaped literal in the source.
  return ["sk", "ant", "oat01", label, crypto.randomUUID()].join("-");
}

// A bootstrap (GET /api/claude_cli/bootstrap) that answers only when the test says so.
function deferredBootstrap() {
  const pending = new Map<string, (accountUuid: string) => void>();
  const handler: Bootstrap = (accessToken) =>
    new Promise((resolve) => {
      pending.set(accessToken, (accountUuid) =>
        resolve(
          new Response(JSON.stringify({ oauth_account: { account_uuid: accountUuid } }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          })
        )
      );
    });
  return {
    handler,
    resolve(accessToken: string, accountUuid: string) {
      pending.get(accessToken)?.(accountUuid);
    },
  };
}

async function identityOf(
  credentials: Record<string, unknown>,
  bootstrap?: Bootstrap
): Promise<Record<string, string>> {
  const executor = await getExecutor("claude");
  const originalFetch = globalThis.fetch;
  let sent: Body | null = null;
  globalThis.fetch = async (url: string | URL | Request, init: RequestInit = {}) => {
    if (bootstrap && String(url).includes("/api/claude_cli/bootstrap")) {
      const authorization = String((init.headers as Record<string, string>).Authorization);
      return bootstrap(authorization.replace(/^Bearer /, ""));
    }
    sent = JSON.parse(String(init.body));
    return new Response(JSON.stringify({ id: "msg_1", type: "message", content: [] }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };
  try {
    await executor.execute({
      model: "claude-opus-4-8",
      body: {
        model: "claude-opus-4-8",
        max_tokens: 64,
        messages: [{ role: "user", content: "hi" }],
      },
      stream: false,
      credentials,
      clientHeaders: { "x-app": "cli", "x-omniroute-effort": "off" },
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.ok(sent, "the executor must have called fetch");
  const userId = ((sent as Body).metadata as Body).user_id;
  return JSON.parse(String(userId)) as Record<string, string>;
}

test("the session id and device id survive a token refresh on the same connection", async () => {
  const connectionId = `conn-${crypto.randomUUID()}`;
  const providerSpecificData = { accountUUID: ACCOUNT_A };
  const before = await identityOf({
    connectionId,
    accessToken: tokenFor("before"),
    providerSpecificData,
  });
  const after = await identityOf({
    connectionId,
    accessToken: tokenFor("after"),
    providerSpecificData,
  });
  assert.equal(after.session_id, before.session_id);
  assert.equal(after.device_id, before.device_id);
  assert.equal(after.account_uuid, ACCOUNT_A);
});

test("a new stored account on the same connection gets a new session id and device id", async () => {
  const connectionId = `conn-${crypto.randomUUID()}`;
  const a = await identityOf({
    connectionId,
    accessToken: tokenFor("account-a"),
    providerSpecificData: { accountUUID: ACCOUNT_A },
  });
  const b = await identityOf({
    connectionId,
    accessToken: tokenFor("account-b"),
    providerSpecificData: { accountUUID: ACCOUNT_B },
  });
  assert.equal(b.account_uuid, ACCOUNT_B);
  assert.notEqual(b.session_id, a.session_id);
  assert.notEqual(b.device_id, a.device_id);
});

test("an account swapped in without a stored account never inherits the old account's late bootstrap", async () => {
  const connectionId = `conn-${crypto.randomUUID()}`;
  const bootstrap = deferredBootstrap();
  const tokenA = tokenFor("swap-a");
  const tokenB = tokenFor("swap-b");

  // Account A has no stored account UUID yet, so its bootstrap starts and stays pending.
  const a = await identityOf({ connectionId, accessToken: tokenA }, bootstrap.handler);
  // The management route puts account B's token on the same connection.
  const b = await identityOf({ connectionId, accessToken: tokenB }, bootstrap.handler);
  // A's bootstrap answers only after the swap.
  bootstrap.resolve(tokenA, ACCOUNT_A);
  bootstrap.resolve(tokenB, ACCOUNT_B);
  await new Promise((resolve) => setTimeout(resolve, 20));
  const bLater = await identityOf({ connectionId, accessToken: tokenB }, bootstrap.handler);

  assert.equal(bLater.account_uuid, ACCOUNT_B, "account B must not carry account A's UUID");
  assert.notEqual(b.session_id, a.session_id);
  assert.notEqual(b.device_id, a.device_id);
  assert.equal(bLater.session_id, b.session_id);
});

test("two connections keep two identities", async () => {
  const a = await identityOf({
    connectionId: `conn-${crypto.randomUUID()}`,
    accessToken: tokenFor("a"),
  });
  const b = await identityOf({
    connectionId: `conn-${crypto.randomUUID()}`,
    accessToken: tokenFor("b"),
  });
  assert.notEqual(a.session_id, b.session_id);
  assert.notEqual(a.device_id, b.device_id);
  assert.notEqual(a.account_uuid, b.account_uuid);
});

test("a persisted cliUserID and account uuid still win over the seed", async () => {
  const cliUserID = "a".repeat(64);
  const accountUUID = "123e4567-e89b-42d3-a456-426614174000";
  const identity = await identityOf({
    connectionId: `conn-${crypto.randomUUID()}`,
    accessToken: tokenFor("persisted"),
    providerSpecificData: { cliUserID, accountUUID },
  });
  assert.equal(identity.device_id, cliUserID);
  assert.equal(identity.account_uuid, accountUUID);
});

test("without a connection id the token is still the seed", async () => {
  const token = tokenFor("keyless");
  const first = await identityOf({ accessToken: token });
  const again = await identityOf({ accessToken: token });
  const other = await identityOf({ accessToken: tokenFor("keyless-other") });
  assert.equal(again.session_id, first.session_id);
  assert.notEqual(other.session_id, first.session_id);
});

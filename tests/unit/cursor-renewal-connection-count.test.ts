// With one Cursor connection, a renewal follows the login on this host, whatever the account. With
// two or more, it takes only a login of the connection's own account.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cursor-count-"));
const ORIGINAL_HOME = process.env.HOME;
const ORIGINAL_USERPROFILE = process.env.USERPROFILE;
process.env.NODE_ENV = "test";
process.env.DATA_DIR = path.join(ROOT, "data");
process.env.HOME = path.join(ROOT, "home");
process.env.USERPROFILE = process.env.HOME;

// A cursor-agent that reports no session, so no real one on the machine is ever started.
const agentBinary = path.join(process.env.HOME, ".local", "bin", "cursor-agent");
fs.mkdirSync(path.dirname(agentBinary), { recursive: true });
fs.writeFileSync(
  agentBinary,
  '#!/bin/sh\necho \'{"status":"unauthenticated","isAuthenticated":false}\'\n',
  { mode: 0o755 }
);

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { buildRefreshFailureUpdate } = await import("../../src/lib/tokenHealthCheck.ts");
const { checkCursorConnectionIfNeeded } = await import("../../src/lib/tokenHealthCheckCursor.ts");
const { renewCursorConnection } = await import("../../src/lib/cursor/renewal.ts");
const { POST } = await import("../../src/app/api/providers/[id]/refresh-cursor/route.ts");

test.after(() => {
  core.resetDbInstance();
  if (ORIGINAL_HOME === undefined) delete process.env.HOME;
  else process.env.HOME = ORIGINAL_HOME;
  if (ORIGINAL_USERPROFILE === undefined) delete process.env.USERPROFILE;
  else process.env.USERPROFILE = ORIGINAL_USERPROFILE;
  fs.rmSync(ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test.beforeEach(async () => {
  for (const row of await providersDb.getProviderConnections({ provider: "cursor" })) {
    await providersDb.deleteProviderConnection(String(row.id));
  }
});

const encode = (value: unknown) => Buffer.from(JSON.stringify(value)).toString("base64url");
let serial = 0;
/** A made-up token; every call gives a different one. */
const token = (claims: Record<string, unknown>) =>
  `${encode({ alg: "none" })}.${encode({ ...claims, serial: ++serial })}.sig`;

async function connect(accessToken: string, providerSpecificData: Record<string, unknown>) {
  const row = await providersDb.createProviderConnection({
    provider: "cursor",
    authType: "oauth",
    email: `cursor-${++serial}@example.com`,
    accessToken,
    refreshToken: null,
    isActive: true,
    testStatus: "active",
    providerSpecificData,
  });
  return String(row.id);
}

const stored = async (id: string) => {
  const row = await providersDb.getProviderConnectionById(id);
  assert.ok(row);
  return row;
};

const silent = () => {};

/** One background check, with `ide` as the login found on this host. */
async function sweep(id: string, ide: string) {
  await checkCursorConnectionIfNeeded({
    conn: await stored(id),
    now: new Date().toISOString(),
    buildRefreshFailureUpdate,
    log: silent,
    logWarn: silent,
    logError: silent,
    getConnectionLogLabel: () => "cursor",
    logPrefix: "[test]",
    deps: {
      tryIdeAuth: async () => ({ found: true, accessToken: ide }),
      tryAgentAuth: async () => ({ found: false }),
      checkCursorAgentAvailability: async () => ({ available: false, binaryPath: null }),
    },
  } as Parameters<typeof checkCursorConnectionIfNeeded>[0]);
  return stored(id);
}

/** One manual refresh, with `agent` as the login found on this host. */
async function refresh(id: string, agent: string) {
  const authPath = path.join(String(process.env.HOME), ".config", "cursor", "auth.json");
  fs.mkdirSync(path.dirname(authPath), { recursive: true });
  fs.writeFileSync(authPath, JSON.stringify({ accessToken: agent }));
  const response = await POST(new Request("http://localhost/", { method: "POST" }), {
    params: Promise.resolve({ id }),
  });
  return { body: (await response.json()) as Record<string, unknown>, row: await stored(id) };
}

test("the background check moves a single connection to the login of another account", async () => {
  const id = await connect(token({ sub: "user-a" }), { accountId: "user-a" });
  const login = token({ sub: "user-b" });
  assert.equal((await sweep(id, login)).accessToken, login);
  const next = token({ sub: "user-b" });
  assert.equal((await sweep(id, next)).accessToken, next, "and keeps renewing it");
});

test("a connection that moved keeps its new account when a second one is added", async () => {
  const id = await connect(token({ sub: "user-a" }), { accountId: "user-a" });
  await sweep(id, token({ sub: "user-b" }));
  await connect(token({ sub: "user-a" }), { accountId: "user-a" });
  const own = token({ sub: "user-b" });
  assert.equal((await sweep(id, own)).accessToken, own);
  assert.equal((await sweep(id, token({ sub: "user-a" }))).accessToken, own);
});

test("the manual refresh moves a single connection to the login of another account", async () => {
  const id = await connect(token({ sub: "user-a" }), { accountId: "user-a" });
  const login = token({ sub: "user-b" });
  assert.equal((await refresh(id, login)).row.accessToken, login);
});

test("with two connections, the background check leaves the login of the other account", async () => {
  await connect(token({ sub: "user-a" }), { accountId: "user-a" });
  const own = token({ sub: "user-b" });
  const id = await connect(own, { accountId: "user-b" });
  const row = await sweep(id, token({ sub: "user-a" }));
  assert.equal(row.accessToken, own);
  assert.match(String(row.lastError), /no newer token for this account/);
});

test("with two connections, the manual refresh leaves the login of the other account", async () => {
  await connect(token({ sub: "user-a" }), { accountId: "user-a" });
  const own = token({ sub: "user-b" });
  const id = await connect(own, { accountId: "user-b" });
  const { body, row } = await refresh(id, token({ sub: "user-a" }));
  assert.equal(row.accessToken, own);
  assert.equal(body.unchanged, true);
  assert.match(String(body.message), /no newer token for this account/);
});

test("an older import that stored only userId gets its own account back", async () => {
  await connect(token({ sub: "user-a" }), { accountId: "user-a" });
  const id = await connect(token({ sub: "user-a" }), { userId: "user-b" });
  const login = token({ sub: "user-b" });
  assert.equal((await sweep(id, login)).accessToken, login);
});

test("a numeric account id and a token that names it in user_id still match", async () => {
  const none = { tryAgentAuth: async () => ({ found: false }) };
  const host = (accessToken: string) =>
    ({
      ...none,
      tryIdeAuth: async () => ({ found: true, accessToken }),
      checkCursorAgentAvailability: async () => ({ available: false, binaryPath: null }),
    }) as Parameters<typeof renewCursorConnection>[1];
  const numeric = token({ sub: 77 });
  assert.equal(
    (await renewCursorConnection({ accessToken: token({ sub: 77 }), accountId: 77 }, host(numeric)))
      .status,
    "renewed"
  );
  const byUserId = token({ user_id: "u9" });
  assert.equal(
    (
      await renewCursorConnection(
        { accessToken: token({ user_id: "u9" }), accountId: "u9" },
        host(byUserId)
      )
    ).status,
    "renewed"
  );
});

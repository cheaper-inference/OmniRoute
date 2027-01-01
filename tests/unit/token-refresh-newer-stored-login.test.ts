/**
 * The rotation cache answers a caller that still holds a used refresh token. When the same login
 * rotated again after that, the cached answer is old: saving it would put a used token back.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-newer-login-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getAccessToken, _clearTokenRotationMap } =
  await import("../../open-sse/services/tokenRefresh.ts");

type Tokens = { accessToken?: string; refreshToken?: string; expiresIn?: number };

const realFetch = globalThis.fetch;
let sent: string[] = [];

test.beforeEach(() => {
  _clearTokenRotationMap();
  sent = [];
  // A token endpoint where each refresh token works once: refresh-0 → refresh-1 → refresh-2 …
  globalThis.fetch = (async (_url: unknown, init?: { body?: unknown }) => {
    const refreshToken = String(new URLSearchParams(String(init?.body)).get("refresh_token"));
    if (sent.includes(refreshToken)) {
      return Response.json({ error: "invalid_grant" }, { status: 400 });
    }
    sent.push(refreshToken);
    const next = Number(refreshToken.split("-")[1]) + 1;
    return Response.json({
      access_token: `access-${next}`,
      refresh_token: `refresh-${next}`,
      expires_in: 3600,
    });
  }) as typeof fetch;
});

test.afterEach(() => {
  globalThis.fetch = realFetch;
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

async function createLogin(name: string): Promise<string> {
  const connection = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name,
    accessToken: "access-0",
    refreshToken: "refresh-0",
    expiresAt: new Date(Date.now() - 60_000).toISOString(),
    isActive: true,
  });
  return (connection as { id: string }).id;
}

/** A refresh as the request path does it: the result is saved on the connection. */
function refresh(connectionId: string, refreshToken: string) {
  return getAccessToken(
    "claude",
    { connectionId, accessToken: "access-old", refreshToken },
    null,
    null,
    async (tokens: Tokens) => {
      await providersDb.updateProviderConnection(connectionId, {
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        ...(tokens.expiresIn
          ? { expiresAt: new Date(Date.now() + tokens.expiresIn * 1000).toISOString() }
          : {}),
      });
    }
  ) as Promise<Tokens | null>;
}

test("a late caller gets the stored login when it rotated twice, and does not undo it", async () => {
  const id = await createLogin("rotated twice");
  await refresh(id, "refresh-0");
  await refresh(id, "refresh-1");

  const late = await refresh(id, "refresh-0");

  assert.equal(late?.accessToken, "access-2");
  const stored = await providersDb.getProviderConnectionById(id);
  assert.equal(stored?.refreshToken, "refresh-2");
  assert.equal(stored?.accessToken, "access-2");
  assert.deepEqual(sent, ["refresh-0", "refresh-1"], "the late caller sends nothing");
});

test("a late caller refreshes the stored login when its access token already expired", async () => {
  const id = await createLogin("rotated twice, expired");
  await refresh(id, "refresh-0");
  await refresh(id, "refresh-1");
  await providersDb.updateProviderConnection(id, {
    expiresAt: new Date(Date.now() - 1_000).toISOString(),
  });

  const late = await refresh(id, "refresh-0");

  assert.equal(late?.accessToken, "access-3");
  const stored = await providersDb.getProviderConnectionById(id);
  assert.equal(stored?.refreshToken, "refresh-3");
  assert.deepEqual(sent, ["refresh-0", "refresh-1", "refresh-2"]);
});

test("after one rotation a late caller still gets the cached tokens", async () => {
  const id = await createLogin("rotated once");
  await refresh(id, "refresh-0");

  const late = await refresh(id, "refresh-0");

  assert.equal(late?.refreshToken, "refresh-1");
  assert.equal((await providersDb.getProviderConnectionById(id))?.refreshToken, "refresh-1");
  assert.deepEqual(sent, ["refresh-0"]);
});

test("cached tokens that were never saved are saved by the late caller", async () => {
  const id = await createLogin("not saved yet");
  await getAccessToken("claude", { refreshToken: "refresh-0" }, null);
  assert.equal((await providersDb.getProviderConnectionById(id))?.refreshToken, "refresh-0");

  await refresh(id, "refresh-0");

  assert.equal((await providersDb.getProviderConnectionById(id))?.refreshToken, "refresh-1");
  assert.deepEqual(sent, ["refresh-0"]);
});

test("a stored login that the cache already saw used does not win over the cached tokens", async () => {
  const id = await createLogin("old save landed late");
  const first = await refresh(id, "refresh-0");
  await refresh(id, "refresh-1");
  await refresh(id, "refresh-2");
  // A slow writer puts the first rotation back on the row after two newer ones.
  await providersDb.updateProviderConnection(id, {
    accessToken: first?.accessToken,
    refreshToken: first?.refreshToken,
  });

  const late = await refresh(id, "refresh-2");

  assert.equal(late?.accessToken, "access-3");
  assert.equal((await providersDb.getProviderConnectionById(id))?.refreshToken, "refresh-3");
  assert.deepEqual(sent, ["refresh-0", "refresh-1", "refresh-2"]);
});

test("the newer stored login is read once, so a failing second read cannot send a used token", async () => {
  const id = await createLogin("second read fails");
  await refresh(id, "refresh-0");
  await refresh(id, "refresh-1");
  const db = core.getDbInstance();
  const prepare = db.prepare;
  let reads = 0;
  db.prepare = ((sql: string) => {
    if (/from\s+provider_connections/i.test(sql) && ++reads > 1) throw new Error("read failed");
    return prepare.call(db, sql);
  }) as typeof db.prepare;

  let late: Tokens | null;
  try {
    late = (await getAccessToken(
      "claude",
      { connectionId: id, accessToken: "access-old", refreshToken: "refresh-0" },
      null
    )) as Tokens | null;
  } finally {
    db.prepare = prepare;
  }

  assert.equal(late?.accessToken, "access-2");
  assert.deepEqual(sent, ["refresh-0", "refresh-1"]);
});

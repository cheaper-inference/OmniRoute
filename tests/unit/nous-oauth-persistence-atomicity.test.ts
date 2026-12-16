import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// The rotated refresh token is single use: if the replacement is not persisted
// before the new access token is handed back, the connection dies on the next
// refresh. These tests pin the ordering inside the per-connection mutex.
const dataDir = mkdtempSync(join(tmpdir(), "omniroute-nous-atomic-"));
process.env.DATA_DIR = dataDir;
process.env.STORAGE_ENCRYPTION_KEY = "nous-atomic-test-encryption-key";
process.env.JWT_SECRET = "nous-atomic-test-dashboard-secret";

const { getAccessToken } = await import("../../open-sse/services/tokenRefresh.ts");
const db = await import("../../src/lib/db/providers.ts");
const core = await import("../../src/lib/db/core.ts");

test.after(() => {
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

async function nousConnection(name: string, refreshToken: string) {
  const row = await db.createProviderConnection({
    provider: "nous-oauth",
    authType: "oauth",
    name,
    accessToken: "old-access",
    refreshToken,
    expiresAt: "2020-01-01T00:00:00Z",
  });
  return await db.getProviderConnectionById(row.id);
}

function mockRefresh(t: import("node:test").TestContext) {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      access_token: "new-access",
      refresh_token: "new-refresh",
      expires_in: 3600,
    })
  );
}

test("nous-oauth: the rotated pair is persisted before the access token is returned", async (t) => {
  const row = await nousConnection("nous atomic ordering", "nous-refresh-ordering");
  mockRefresh(t);

  let releasePersist!: () => void;
  const persistGate = new Promise<void>((resolve) => {
    releasePersist = resolve;
  });
  let markPersistStarted!: () => void;
  const persistStarted = new Promise<void>((resolve) => {
    markPersistStarted = resolve;
  });
  let persistFinished = false;
  let tokenResolved = false;

  const pending = getAccessToken(
    "nous-oauth",
    { ...row, connectionId: row.id },
    null,
    null,
    async () => {
      markPersistStarted();
      await persistGate;
      persistFinished = true;
    }
  );
  pending.then(() => {
    tokenResolved = true;
  });

  // A fixed sleep does not establish that the callback has started — it only
  // makes the race less likely to be observed. Wait for the callback to enter.
  await Promise.race([
    persistStarted,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("persist callback never started")), 2_000)
    ),
  ]);
  assert.equal(persistFinished, false, "the persist callback is still held open by the test");
  assert.equal(tokenResolved, false, "no token may be returned while the persist is still running");

  releasePersist();
  const token = (await pending) as { accessToken?: string; refreshToken?: string } | null;
  assert.equal(persistFinished, true);
  assert.equal(token?.accessToken, "new-access");
  assert.equal(token?.refreshToken, "new-refresh");
});

test("nous-oauth: a failed persist rejects instead of handing back an unsaved token", async (t) => {
  const row = await nousConnection("nous atomic failure", "nous-refresh-failure");
  mockRefresh(t);

  await assert.rejects(
    getAccessToken("nous-oauth", { ...row, connectionId: row.id }, null, null, async () => {
      throw new Error("persist failed");
    }),
    /persist failed/,
    "a persist failure must surface, never resolve with a token whose rotation was lost"
  );
});

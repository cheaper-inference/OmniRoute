import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const data = mkdtempSync(join(tmpdir(), "grok-refresh-"));
process.env.DATA_DIR = data;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.CODEX_REFRESH_SPACING_MS = "0";
const db = await import("../../../src/lib/db/providers.ts");
const { resetDbInstance } = await import("../../../src/lib/db/core.ts");
const { grokBotToken } =
  await import("../../../src/app/api/providers/[id]/grok-bot/tokenSource.ts");
const { getAccessToken, getConnectionRefreshMutexStatus } =
  await import("../../../open-sse/services/tokenRefresh.ts");
const { resolvePublicCred } = await import("../../../open-sse/utils/publicCreds.ts");

test.after(() => {
  resetDbInstance();
  rmSync(data, { recursive: true, force: true });
});

async function expired(name: string, accessToken = "spent") {
  const connection = await db.createProviderConnection({
    name,
    provider: "grok-bot",
    authType: "oauth",
    accessToken,
    refreshToken: name + "-initial",
    expiresAt: new Date(1).toISOString(),
  });
  const row = await db.getProviderConnectionById(connection.id);
  assert.ok(row);
  return row;
}

test("the agent page and executor share one exchange and publish one rotation", async (t) => {
  const row = await expired("shared");
  let requests = 0;
  let shared = false;
  let matchesClient = false;
  let redirect: RequestRedirect | undefined;
  let joined: Promise<unknown> | undefined;
  t.mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit) => {
    requests++;
    if (requests === 1) {
      shared = Boolean(getConnectionRefreshMutexStatus()[row.id]);
      matchesClient = JSON.parse(String(init.body)).client_id === resolvePublicCred("cursor_id");
      redirect = init.redirect;
      joined = getAccessToken("grok-bot", { ...row, connectionId: row.id }, undefined);
    }
    return Response.json({ access_token: "updated", refresh_token: "rotated", expires_in: 3600 });
  });
  const result = await grokBotToken(row);
  assert.ok(joined);
  const other = await joined;
  assert.ok(other && typeof other === "object" && "accessToken" in other);
  assert.ok("accessToken" in result);
  assert.equal(result.accessToken, other.accessToken);
  assert.equal(result.accessToken, "updated");
  assert.equal(requests, 1);
  assert.equal(shared, true);
  assert.equal(matchesClient, true);
  assert.equal(redirect, "error");
  const saved = await db.getProviderConnectionById(row.id);
  assert.equal(saved?.refreshToken, "rotated");
  assert.equal(saved?.accessToken, "updated");
  assert.equal(saved?.expiresAt, saved?.tokenExpiresAt);
  assert.ok(Date.parse(String(saved?.expiresAt)) > Date.now());
  assert.deepEqual(await grokBotToken(row), { accessToken: "updated" });
  assert.equal(requests, 1);
});

test("a changed subject cannot replace the agent's saved account", async (t) => {
  const token = (sub: string) =>
    "fixture." + Buffer.from(JSON.stringify({ sub })).toString("base64url") + ".only";
  const row = await expired("mismatch", token("first"));
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ access_token: token("different") })
  );
  assert.deepEqual(await grokBotToken(row), { error: "reauth_required" });
  const saved = await db.getProviderConnectionById(row.id);
  assert.equal(saved?.accessToken, row.accessToken);
  assert.equal(saved?.refreshToken, row.refreshToken);
});

test("a new login supersedes a pending page refresh", async (t) => {
  const row = await expired("relogin");
  t.mock.method(globalThis, "fetch", async () => {
    await db.updateProviderConnection(row.id, {
      accessToken: "signed-in",
      refreshToken: "latest",
      expiresAt: new Date(Date.now() + 3600000).toISOString(),
    });
    return Response.json({ access_token: "obsolete", refresh_token: "discarded" });
  });
  assert.deepEqual(await grokBotToken(row), { error: "reauth_required" });
  const saved = await db.getProviderConnectionById(row.id);
  assert.equal(saved?.refreshToken, "latest");
  assert.equal(saved?.accessToken, "signed-in");
});

test("two page requests for one connection share one call", async (t) => {
  const row = await expired("together");
  let calls = 0;
  t.mock.method(globalThis, "fetch", async () => {
    calls++;
    return Response.json({ access_token: "joined", expires_in: 3600 });
  });
  const pair = await Promise.all([grokBotToken(row), grokBotToken(row)]);
  assert.equal(calls, 1);
  assert.deepEqual(pair, [{ accessToken: "joined" }, { accessToken: "joined" }]);
});

test("a different connection refreshes on its own", async (t) => {
  const first = await expired("first");
  const second = await expired("second");
  let calls = 0;
  t.mock.method(globalThis, "fetch", async () => {
    calls++;
    return Response.json({ access_token: "value-" + calls, expires_in: 3600 });
  });
  const [a, b] = await Promise.all([grokBotToken(first), grokBotToken(second)]);
  assert.equal(calls, 2);
  assert.ok("accessToken" in a && "accessToken" in b);
  assert.notEqual(a.accessToken, b.accessToken);
});

test("a finished refresh is not replayed after a second expiry", async (t) => {
  const row = await expired("again");
  let calls = 0;
  t.mock.method(globalThis, "fetch", async () => {
    calls++;
    return Response.json({ access_token: "again-" + calls, expires_in: 3600 });
  });
  assert.deepEqual(await grokBotToken(row), { accessToken: "again-1" });
  const later = Date.now() + 7200000;
  assert.deepEqual(await grokBotToken(row, later), { accessToken: "again-2" });
  assert.equal(calls, 2);
});

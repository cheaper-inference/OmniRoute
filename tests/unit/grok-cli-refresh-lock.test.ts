/**
 * One Grok Build login has one refresh token that works once. Chat requests (the executor) and
 * the token health check must share one refresh, and both must send the principal fields.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-grok-refresh-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const tokenHealthCheck = await import("../../src/lib/tokenHealthCheck.ts");
const { GrokCliExecutor } = await import("../../open-sse/executors/grok-cli.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

const TEAM = { principalType: "Team", principalId: "team-123" };

/** Records each POST body and answers like the token endpoint. */
function fakeTokenEndpoint(t: { after: (fn: () => void) => void }, failures = 0) {
  const realFetch = globalThis.fetch;
  t.after(() => {
    globalThis.fetch = realFetch;
  });
  const posts: URLSearchParams[] = [];
  globalThis.fetch = (async (_url: unknown, init?: { body?: unknown }) => {
    posts.push(new URLSearchParams(String(init?.body ?? "")));
    await new Promise((resolve) => setTimeout(resolve, 100));
    if (posts.length <= failures) return Response.json({ error: "busy" }, { status: 503 });
    return Response.json({
      access_token: "access-next",
      refresh_token: `refresh-next-${posts.length}`,
      expires_in: 3600,
    });
  }) as typeof fetch;
  return posts;
}

async function createConnection(name: string) {
  const connection = await providersDb.createProviderConnection({
    provider: "grok-cli",
    authType: "oauth",
    name,
    accessToken: `access-${name}`,
    refreshToken: `refresh-${name}`,
    expiresAt: new Date(Date.now() - 60_000).toISOString(),
    providerSpecificData: { ...TEAM },
    isActive: true,
  });
  return (connection as { id: string }).id;
}

function assertTeamPost(post: URLSearchParams, refreshToken: string) {
  assert.equal(post.get("grant_type"), "refresh_token");
  assert.equal(post.get("refresh_token"), refreshToken);
  assert.equal(post.get("principal_type"), "Team");
  assert.equal(post.get("principal_id"), "team-123");
}

test("5 parallel refreshes of one login send 1 POST with the principal fields", async (t) => {
  const posts = fakeTokenEndpoint(t);
  const executor = new GrokCliExecutor();
  const results = await Promise.all(
    Array.from({ length: 5 }, () =>
      executor.refreshCredentials({
        connectionId: "grok-parallel",
        refreshToken: "single-use",
        providerSpecificData: { ...TEAM },
      })
    )
  );
  assert.equal(posts.length, 1);
  assertTeamPost(posts[0], "single-use");
  for (const result of results) {
    assert.deepEqual(Object.keys(result ?? {}).sort(), [
      "accessToken",
      "expiresAt",
      "refreshToken",
    ]);
    assert.equal(result?.refreshToken, "refresh-next-1");
  }
});

test("the health check sends the principal fields and saves the new tokens", async (t) => {
  const posts = fakeTokenEndpoint(t);
  const id = await createConnection("sweep");
  await tokenHealthCheck.checkConnection(await providersDb.getProviderConnectionById(id));
  assert.equal(posts.length, 1);
  assertTeamPost(posts[0], "refresh-sweep");
  const stored = await providersDb.getProviderConnectionById(id);
  assert.equal(stored?.refreshToken, "refresh-next-1");
  assert.equal(stored?.accessToken, "access-next");
});

test("the health check and a chat request at the same time send 1 POST", async (t) => {
  const posts = fakeTokenEndpoint(t);
  const id = await createConnection("both");
  const [, fromRequest] = await Promise.all([
    tokenHealthCheck.checkConnection(await providersDb.getProviderConnectionById(id)),
    new GrokCliExecutor().refreshCredentials({
      connectionId: id,
      refreshToken: "refresh-both",
      providerSpecificData: { ...TEAM },
    }),
  ]);
  assert.equal(posts.length, 1);
  assertTeamPost(posts[0], "refresh-both");
  assert.equal(fromRequest?.refreshToken, "refresh-next-1");
  const stored = await providersDb.getProviderConnectionById(id);
  assert.equal(stored?.refreshToken, "refresh-next-1");
});

test("the health check also tries a temporary failure again", async (t) => {
  const posts = fakeTokenEndpoint(t, 2);
  const id = await createConnection("retry");
  await tokenHealthCheck.checkConnection(await providersDb.getProviderConnectionById(id));
  assert.equal(posts.length, 3);
  const stored = await providersDb.getProviderConnectionById(id);
  assert.equal(stored?.refreshToken, "refresh-next-3");
});

test("a temporary failure is tried 3 times, then the request gets null", async (t) => {
  const posts = fakeTokenEndpoint(t, 3);
  const result = await new GrokCliExecutor().refreshCredentials({
    connectionId: "grok-down",
    refreshToken: "still-good",
  });
  assert.equal(result, null);
  assert.equal(posts.length, 3);
});

test("a rejected login is a plain null for the request and is not sent twice", async (t) => {
  const realFetch = globalThis.fetch;
  t.after(() => {
    globalThis.fetch = realFetch;
  });
  let posts = 0;
  globalThis.fetch = (async () => {
    posts += 1;
    return Response.json({ error: "invalid_grant" }, { status: 400 });
  }) as typeof fetch;
  const executor = new GrokCliExecutor();
  const dead = { connectionId: "grok-dead", refreshToken: "revoked" };
  assert.equal(await executor.refreshCredentials({ ...dead }), null);
  assert.equal(await executor.refreshCredentials({ ...dead }), null);
  assert.equal(posts, 1);
});

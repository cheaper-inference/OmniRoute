/**
 * The health check refreshes with whatever refresh token is stored when its turn
 * on the rotation lane comes: a newer stored token replaces the one the sweep
 * read. The checks that guard the write must expect the token the refresh
 * actually presented, or the rotated tokens are dropped and the stored token
 * stays the one the upstream just consumed.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-healthcheck-presented-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.CODEX_REFRESH_SPACING_MS = "0";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const tokenHealthCheck = await import("../../src/lib/tokenHealthCheck.ts");
const { serializeRefresh } = await import("../../open-sse/services/refreshSerializer.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

test("the health check saves the rotation of the token it presented, not the sweep's", async () => {
  const expired = new Date(Date.now() - 60_000).toISOString();
  const connection = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name: "Health check after a newer stored token",
    accessToken: "access-sweep",
    refreshToken: "refresh-sweep",
    expiresAt: expired,
    isActive: true,
  });
  const connectionId = (connection as { id: string }).id;

  const realFetch = globalThis.fetch;
  const presented: string[] = [];
  globalThis.fetch = (async (_url: unknown, init?: { body?: unknown }) => {
    presented.push(String(init?.body ?? ""));
    return new Response(
      JSON.stringify({
        access_token: "access-next",
        refresh_token: "refresh-next",
        expires_in: 3600,
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  }) as typeof fetch;

  // Hold the claude rotation lane so the health check waits for its turn.
  let releaseLane!: () => void;
  const laneHeld = serializeRefresh(
    "claude",
    () => new Promise<void>((resolve) => (releaseLane = resolve))
  );
  try {
    const check = tokenHealthCheck.checkConnection(
      await providersDb.getProviderConnectionById(connectionId)
    );
    await new Promise((resolve) => setTimeout(resolve, 300));
    // Another writer stores a newer, already expired token while the check waits.
    await providersDb.updateProviderConnection(connectionId, {
      accessToken: "access-db",
      refreshToken: "refresh-db",
      expiresAt: expired,
    });
    releaseLane();
    await laneHeld;
    await check;
  } finally {
    globalThis.fetch = realFetch;
  }

  assert.equal(presented.length, 1, "the health check refreshes once");
  assert.match(presented[0], /refresh-db/, "the refresh presents the stored token");
  const stored = await providersDb.getProviderConnectionById(connectionId);
  assert.equal(stored?.refreshToken, "refresh-next");
  assert.equal(stored?.accessToken, "access-next");
});

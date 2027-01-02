/**
 * "Test connection" on an expired sign-in asks the provider for a new token. When no token comes
 * back, the test must fail and leave the stored access token alone. The hourly credential check
 * runs this same code.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-rejected-refresh-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection, getProviderConnectionById } =
  await import("../../src/lib/db/providers.ts");
const { testSingleConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");

const originalFetch = globalThis.fetch;

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

async function testExpiredConnection(provider: string, name: string, reply: () => Response) {
  globalThis.fetch = (async () => reply()) as typeof fetch;
  const connection = (await createProviderConnection({
    provider,
    authType: "oauth",
    name,
    email: `${name}@example.com`,
    accessToken: "old-access",
    // Muse Code only accepts a refresh token with this prefix.
    refreshToken: `${provider === "muse-code" ? "dca:" : ""}refresh-${name}`,
    expiresAt: new Date(Date.now() - 60_000).toISOString(),
    isActive: true,
    testStatus: "active",
  })) as { id: string };
  const result = await testSingleConnection(connection.id);
  const stored = await getProviderConnectionById(connection.id);
  return { result, stored };
}

const REFUSALS: Array<[provider: string, status: number]> = [
  ["grok-cli", 400],
  ["copilot-m365-web", 400],
  ["muse-code", 401],
];

for (const [provider, status] of REFUSALS) {
  test(`${provider}: a refresh token the provider refused fails the connection test`, async () => {
    const { result, stored } = await testExpiredConnection(provider, `dead-${provider}`, () =>
      Response.json({ error: "invalid_grant" }, { status })
    );
    assert.equal(result.valid, false);
    assert.equal(result.error, "Token expired and refresh failed");
    assert.notEqual(stored?.testStatus, "active");
    assert.equal(stored?.accessToken, "old-access");
  });
}

test("a provider outage during the renewal does not erase the stored access token", async () => {
  const { result, stored } = await testExpiredConnection(
    "copilot-m365-web",
    "outage",
    () => new Response("unavailable", { status: 503 })
  );
  assert.equal(result.valid, false);
  assert.equal(stored?.accessToken, "old-access");
});

test("an expired sign-in the provider renews still passes the connection test", async () => {
  const { result, stored } = await testExpiredConnection("grok-cli", "renewed", () =>
    Response.json({ access_token: "new-access", refresh_token: "new-refresh", expires_in: 3600 })
  );
  assert.equal(result.valid, true);
  assert.equal(stored?.accessToken, "new-access");
  assert.equal(stored?.testStatus, "active");
});

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-auth-moved-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { pickByLastUsed } = await import("../../src/sse/services/lastUsedOrder.ts");
const { getConnectionQuotaHeadroomPercent } =
  await import("../../src/sse/services/connectionQuotaHeadroom.ts");
const noAuth = await import("../../src/sse/services/noAuthSyntheticCredentials.ts");
const { setQuotaCache } = await import("../../src/domain/quotaCache.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("pickByLastUsed takes the oldest account without backoff, or the newest one", () => {
  const list = [
    { id: "recent", lastUsedAt: "2026-01-03T00:00:00Z" },
    { id: "oldest-in-backoff", lastUsedAt: "2026-01-01T00:00:00Z", backoffLevel: 2 },
    { id: "older", lastUsedAt: "2026-01-02T00:00:00Z" },
  ];
  assert.equal(pickByLastUsed(list).id, "older");
  assert.equal(pickByLastUsed(list, true).id, "recent");
  assert.equal(pickByLastUsed([...list, { id: "never-used", lastUsedAt: null }]).id, "never-used");
});

test("getConnectionQuotaHeadroomPercent returns the lowest window, or null without quota data", () => {
  const connection = { id: "headroom-account", provider: "openai", providerSpecificData: {} };
  assert.equal(getConnectionQuotaHeadroomPercent("openai", connection as never), null);

  const resetAt = new Date(Date.now() + 3_600_000).toISOString();
  setQuotaCache("headroom-account", "openai", {
    "window-a": { remainingPercentage: 70, resetAt },
    "window-b": { remainingPercentage: 35, resetAt },
  });
  assert.equal(getConnectionQuotaHeadroomPercent("openai", connection as never), 35);
});

test("synthetic credentials carry the saved proxies and no secret", () => {
  const saved: Record<string, unknown> = {};
  noAuth.mergeNoAuthProviderSpecificData(saved, {
    providerSpecificData: { fingerprints: ["first"], accountProxies: ["proxy-a"] },
  });
  noAuth.mergeNoAuthProviderSpecificData(saved, {
    providerSpecificData: { fingerprints: ["second"], accountProxies: ["proxy-b"] },
  });
  const credentials = noAuth.buildSyntheticNoAuthCredentials(saved);
  assert.equal(credentials.connectionId, noAuth.SYNTHETIC_NOAUTH_CONNECTION_ID);
  assert.equal(credentials.authType, "none");
  assert.equal(credentials.apiKey, null);
  assert.equal(credentials.accessToken, null);
  assert.deepEqual(credentials.providerSpecificData, {
    fingerprints: ["first"],
    accountProxies: ["proxy-a"],
  });
});

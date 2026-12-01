// L-01 (IAF-2818 R3): the setup-token `lastRateLimit` and probe stamps must go through the
// atomic `mergeConnectionProviderSpecificData` (#13389): a key written by another writer is
// never lost, and the /v1/models catalog cache is not invalidated by these routine writes.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-claude-psd-atomic-"));

import test from "node:test";
import assert from "node:assert/strict";

import {
  createProviderConnection,
  getProviderConnectionById,
  mergeConnectionProviderSpecificData,
} from "../../src/lib/db/providers.ts";
import { getModelCatalogCacheVersion } from "../../src/lib/db/readCache.ts";
import {
  clearClaudeHeaderQuota,
  recordClaudeHeaderQuota,
} from "../../src/lib/quota/claudeHeaderQuota.ts";
import { probeClaudeSetupTokenConnection } from "../../src/lib/oauth/utils/claudeSetupTokenProbe.ts";

const TOKEN = ["sk", "ant", "oat01", "TESTEatomicabcdefghijklmnop"].join("-");
const PSD = {
  authMethod: "setup_token",
  ownerKeyId: "key-A",
  scopes: ["user:inference"],
  linkedAt: "2026-05-01T10:00:00.000Z",
};

async function makeConnection(name: string) {
  return (await createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name,
    accessToken: TOKEN,
    refreshToken: null,
    expiresAt: null,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { ...PSD },
  })) as { id: string };
}

async function psdOf(id: string) {
  const row = (await getProviderConnectionById(id)) as {
    providerSpecificData: Record<string, unknown>;
  };
  return row.providerSpecificData;
}

test("probe stamp keeps a key written by another writer and does not bust the catalog cache", async () => {
  const created = await makeConnection("psd-atomic-probe");
  const stale = (await getProviderConnectionById(created.id)) as Record<string, unknown>;
  // Another writer adds a key AFTER the probe's snapshot was taken.
  await mergeConnectionProviderSpecificData(created.id, { parallelKey: "kept" });
  const versionBefore = getModelCatalogCacheVersion();

  const outcome = await probeClaudeSetupTokenConnection(stale as never, {
    fetch: (async () => new Response("{}", { status: 200 })) as unknown as typeof fetch,
    getConnection: async () => stale,
    recordQuota: (() => null) as never,
    log: () => {},
    now: () => Date.parse("2026-11-20T12:00:00Z"),
  });
  assert.equal(outcome, "ok");

  const psd = await psdOf(created.id);
  assert.equal(psd.lastProbeStatus, 200);
  assert.ok(psd.lastProbeAt);
  assert.equal(psd.parallelKey, "kept", "the stamp must not overwrite a concurrent key");
  assert.equal(psd.authMethod, "setup_token");
  assert.equal(getModelCatalogCacheVersion(), versionBefore, "catalog cache must survive");
});

test("lastRateLimit persist merges only its key and does not bust the catalog cache", async () => {
  clearClaudeHeaderQuota();
  const created = await makeConnection("psd-atomic-quota");
  await mergeConnectionProviderSpecificData(created.id, { parallelKey: "kept" });
  const versionBefore = getModelCatalogCacheVersion();
  const now = Date.now();

  recordClaudeHeaderQuota(
    created.id,
    new Headers({
      "anthropic-ratelimit-unified-5h-utilization": "0.25",
      "anthropic-ratelimit-unified-5h-reset": String(Math.floor(now / 1000) + 3600),
      "anthropic-ratelimit-unified-5h-status": "allowed",
    }),
    now,
    { providerSpecificData: PSD, feedCache: () => {} }
  );

  let psd = await psdOf(created.id);
  for (let i = 0; i < 50 && !psd.lastRateLimit; i++) {
    await new Promise((r) => setTimeout(r, 20));
    psd = await psdOf(created.id);
  }
  assert.ok(psd.lastRateLimit, "lastRateLimit persisted");
  assert.equal(psd.parallelKey, "kept");
  assert.equal(psd.ownerKeyId, "key-A");
  assert.equal(getModelCatalogCacheVersion(), versionBefore, "catalog cache must survive");
});

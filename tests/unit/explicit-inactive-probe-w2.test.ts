import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-explicit-inactive-w2-"));

process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "explicit-inactive-w2-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const auth = await import("../../src/sse/services/auth.ts");
const { maybeReactivateAfterExplicitProbe, resetExplicitProbeMapForTests } =
  await import("../../src/sse/services/explicitInactiveProbe.ts");

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function seedInactiveSiliconflow(testStatus: "active" | "credits_exhausted") {
  const row = await providersDb.createProviderConnection({
    provider: "siliconflow",
    authType: "apikey",
    name: "sf-inactive",
    apiKey: "sf-inactive-test-key",
    isActive: false,
    testStatus,
  });
  assert.ok(typeof row?.id === "string" && row.id.length > 0);
  return { id: row.id };
}

function asPinnedCreds(creds: unknown) {
  assert.ok(creds);
  return creds as { connectionId?: string; reactivatedFromInactive?: boolean };
}

test.beforeEach(async () => {
  resetExplicitProbeMapForTests();
  await resetStorage();
});

test.after(async () => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("W-2 pin + inactive returns credentials after wiring (was null)", async () => {
  const row = await seedInactiveSiliconflow("active");
  const creds = asPinnedCreds(
    await auth.getProviderCredentials("siliconflow", null, null, "siliconflow/m", {
      forcedConnectionId: row.id,
    })
  );
  assert.equal(creds.connectionId, row.id);
  assert.equal(creds.reactivatedFromInactive, true);
});

test("W-2 pin + credits_exhausted returns credentials after wiring", async () => {
  const row = await seedInactiveSiliconflow("credits_exhausted");
  const creds = asPinnedCreds(
    await auth.getProviderCredentials("siliconflow", null, null, "siliconflow/m", {
      forcedConnectionId: row.id,
    })
  );
  assert.equal(creds.connectionId, row.id);
  assert.equal(creds.reactivatedFromInactive, true);
});

test("W-1 successful probe re-enables inactive pin in SQLite", async () => {
  const row = await seedInactiveSiliconflow("active");
  const before = await providersDb.getProviderConnectionById(row.id);
  assert.equal(before?.isActive, false);
  await maybeReactivateAfterExplicitProbe({
    reactivatedFromInactive: true,
    connectionId: row.id,
  });
  const after = await providersDb.getProviderConnectionById(row.id);
  assert.equal(after?.isActive, true);
});

test("an operator switch-off while the probe is in flight keeps the pin off", async () => {
  const row = await seedInactiveSiliconflow("active");
  const creds = asPinnedCreds(
    await auth.getProviderCredentials("siliconflow", null, null, "siliconflow/m", {
      forcedConnectionId: row.id,
    })
  );
  assert.equal(creds.reactivatedFromInactive, true, "the gateway-disabled pin is probed");

  // The operator switches the connection off before the probe request succeeds.
  const operatorDisabledAt = new Date().toISOString();
  await providersDb.updateProviderConnection(row.id, {
    isActive: false,
    providerSpecificData: { operatorDisabledAt },
  });

  await maybeReactivateAfterExplicitProbe({
    reactivatedFromInactive: true,
    connectionId: row.id,
  });

  const after = await providersDb.getProviderConnectionById(row.id);
  assert.equal(after?.isActive, false, "the probe's success must not undo the switch-off");
  assert.equal(
    (after?.providerSpecificData as Record<string, unknown> | undefined)?.operatorDisabledAt,
    operatorDisabledAt
  );
});

test("a pinned anthropic-compatible connection switched off by the operator is not used", async () => {
  const provider = "anthropic-compatible-1111aaaa-0000-4000-8000-000000000000";
  const row = (await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: "relay-off",
    apiKey: "sk-relay-off",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl: "https://relay.example.test/v1" },
  })) as { id: string };
  // The dashboard / management API toggle: isActive=false + operatorDisabledAt.
  await providersDb.updateProviderConnection(row.id, {
    isActive: false,
    providerSpecificData: {
      baseUrl: "https://relay.example.test/v1",
      operatorDisabledAt: new Date().toISOString(),
    },
  });

  const creds = (await auth.getProviderCredentials(provider, null, null, "claude-opus-5-5", {
    forcedConnectionId: row.id,
  })) as { connectionId?: string; reactivatedFromInactive?: boolean } | null;
  assert.notEqual(creds?.connectionId, row.id, "a combo pin must not route to it");
  assert.notEqual(creds?.reactivatedFromInactive, true);

  const after = await providersDb.getProviderConnectionById(row.id);
  assert.equal(after?.isActive, false, "it stays switched off");
});

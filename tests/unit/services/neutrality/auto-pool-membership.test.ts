// Guard credentialed sponsor membership in both pools built by autoCombo/virtualFactory.ts.
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { SPONSOR_PROVIDER_IDS } from "./_invariance.ts";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-neutrality-auto-pool-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const { resetDbInstance } = await import("@/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

const { getRegistryEntry } = await import("@omniroute/open-sse/config/providerRegistry.ts");
const { prepareVirtualAutoComboInputs } =
  await import("@omniroute/open-sse/services/autoCombo/virtualFactory.ts");
const { createProviderConnection, updateProviderConnection } =
  await import("@/lib/db/providers.ts");

const sponsorIds = new Set<string>(SPONSOR_PROVIDER_IDS);
const fixtureModel = "neutrality-fixture-model";

async function assertPools(expectedSponsorConnections: ReadonlyMap<string, string>) {
  const { regularCandidates, familyCandidates } = await prepareVirtualAutoComboInputs();
  for (const [name, candidates] of [
    ["regular", regularCandidates],
    ["family", familyCandidates],
  ] as const) {
    assert.ok(
      candidates.some(({ provider, model }) => provider === "openai" && model === fixtureModel),
      name
    );
    const sponsors = candidates.filter(
      ({ provider, modelStr }) =>
        sponsorIds.has(provider) || sponsorIds.has(modelStr.split("/", 1)[0])
    );
    for (const candidate of sponsors) {
      const connectionId = expectedSponsorConnections.get(candidate.provider);
      assert.ok(connectionId, `${name}: unexpected sponsor candidate ${candidate.modelStr}`);
      assert.deepEqual(candidate.allowedConnectionIds, [connectionId], candidate.modelStr);
    }
    for (const [provider] of expectedSponsorConnections) {
      assert.ok(
        sponsors.some(
          (candidate) => candidate.provider === provider && candidate.model === fixtureModel
        ),
        `${name}: missing the configured model for ${provider}`
      );
    }
  }
}

test("auto pools admit sponsors only through active connections with credentials", async () => {
  const providers = new Set(
    SPONSOR_PROVIDER_IDS.map((id) => {
      const entry = getRegistryEntry(id);
      assert.ok(entry, id);
      return entry.id;
    })
  );
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "synthetic-neutrality-peer",
    defaultModel: fixtureModel,
    isActive: true,
    testStatus: "active",
  });
  await assertPools(new Map());

  const credentialedConnections = new Map<string, string>();
  for (const provider of providers) {
    const authType = provider === "kimi-coding" ? "oauth" : "apikey";
    const credential =
      provider === "kimi-coding"
        ? { accessToken: "synthetic-neutrality-oauth" }
        : { apiKey: `synthetic-neutrality-${provider}` };
    const base = { provider, authType, defaultModel: fixtureModel, testStatus: "active" };
    const disabled = await createProviderConnection({
      ...base,
      ...credential,
      name: "Disabled credentialed fixture",
      isActive: false,
    });
    assert.ok(typeof disabled?.id === "string", provider);
    const uncredentialed = await createProviderConnection({
      ...base,
      name: "Active uncredentialed fixture",
      isActive: true,
    });
    assert.ok(typeof uncredentialed?.id === "string", provider);
    assert.notEqual(uncredentialed.id, disabled.id, provider);
    credentialedConnections.set(provider, disabled.id);
  }
  await assertPools(new Map());

  for (const id of credentialedConnections.values()) {
    assert.ok(await updateProviderConnection(id, { isActive: true }), id);
  }
  await assertPools(credentialedConnections);

  for (const id of credentialedConnections.values()) {
    assert.ok(await updateProviderConnection(id, { isActive: false }), id);
  }
  await assertPools(new Map());
});

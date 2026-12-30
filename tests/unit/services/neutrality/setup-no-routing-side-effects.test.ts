// Guard routing state across connection creation in db/providers.ts and api/providers/route.ts.
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { SPONSOR_PROVIDER_IDS } from "./_invariance.ts";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-neutrality-setup-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES = "true";

const { resetDbInstance } = await import("@/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

const { getRegistryEntry } = await import("@omniroute/open-sse/config/providerRegistry.ts");
const { createCombo, getCombos } = await import("@/lib/db/combos.ts");
const { getModelAliases, setModelAlias } = await import("@/lib/db/models.ts");
const { createProviderConnection, getProviderConnections, updateProviderConnection } =
  await import("@/lib/db/providers.ts");
const { getSettings, updateSettings } = await import("@/lib/db/settings.ts");

async function routingSnapshot(addedId?: string) {
  return {
    combos: await getCombos(),
    aliases: await getModelAliases(),
    settings: await getSettings(),
    priorities: (await getProviderConnections())
      .filter(({ id }) => id !== addedId)
      .map(({ id, provider, priority, globalPriority }) => ({
        id,
        provider,
        priority,
        globalPriority,
      }))
      .sort((a, b) => String(a.id).localeCompare(String(b.id))),
  };
}

test("adding a sponsor leaves saved routes and existing providers' priorities intact", async () => {
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "User's preferred connection",
    apiKey: "synthetic-neutrality-openai",
    globalPriority: 3,
  });
  const peer = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "User's fallback connection",
    apiKey: "synthetic-neutrality-openai-fallback",
    globalPriority: 7,
  });
  assert.ok(typeof peer?.id === "string");
  const updated = await updateProviderConnection(peer.id, { priority: 9 });
  assert.equal(updated?.priority, 9);
  await createCombo({
    name: "neutrality-user-combo",
    strategy: "weighted",
    models: [
      { kind: "model", model: "openai/gpt-4o", weight: 80 },
      { kind: "model", model: "openai/gpt-4o-mini", weight: 20 },
    ],
  });
  await setModelAlias("neutrality-user-alias", "openai/gpt-4o");
  await updateSettings({
    comboStrategy: "round-robin",
    fallbackStrategy: "least-used",
    providerStrategies: { openai: { fallbackStrategy: "priority" } },
  });

  const providers = new Set(
    SPONSOR_PROVIDER_IDS.map((id) => {
      const entry = getRegistryEntry(id);
      assert.ok(entry, id);
      return entry.id;
    })
  );
  for (const provider of providers) {
    const before = await routingSnapshot();
    const connection = await createProviderConnection({
      provider,
      name: "Sponsor setup fixture",
      ...(provider === "kimi-coding"
        ? { authType: "oauth", accessToken: "synthetic-neutrality-oauth" }
        : { authType: "apikey", apiKey: `synthetic-neutrality-${provider}` }),
    });
    assert.ok(typeof connection?.id === "string", provider);
    assert.deepEqual(await routingSnapshot(connection.id), before, provider);
  }
});

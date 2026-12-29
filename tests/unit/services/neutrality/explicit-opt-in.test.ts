// Guard opt-in in db/core.ts, modelAliasSeed.ts, providers/noauth.ts and autoCombo/virtualFactory.ts.
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { SPONSOR_PROVIDER_IDS } from "./_invariance.ts";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-neutrality-opt-in-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const { resetDbInstance } = await import("@/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

const { getProviderConnections } = await import("@/lib/db/providers.ts");
const { getCombos } = await import("@/lib/db/combos.ts");
const { getModelAliases } = await import("@/lib/db/models.ts");
const { getProviderAliases } = await import("@/lib/db/models/aliases.ts");
const { getComboModelProvider, getComboModelString } = await import("@/lib/combos/steps.ts");
const { DEFAULT_MODEL_ALIAS_SEED, seedDefaultModelAliases } =
  await import("@/lib/modelAliasSeed.ts");
const { NOAUTH_PROVIDERS } = await import("@/shared/constants/providers.ts");
const { getAutoRoutableEmulatedNoAuthProviders } =
  await import("@omniroute/open-sse/services/autoCombo/emulatedNoAuthAllowlist.ts");
const { prepareVirtualAutoComboInputs } =
  await import("@omniroute/open-sse/services/autoCombo/virtualFactory.ts");

const sponsorIds = new Set<string>(SPONSOR_PROVIDER_IDS);

function assertNoSponsor(value: unknown, context: string) {
  if (typeof value === "string") {
    const prefix = value.trim().toLowerCase().split("/", 1)[0];
    assert.ok(!sponsorIds.has(prefix), `${context} points to ${value}`);
  }
}

function assertNeutralAliases(aliases: Record<string, unknown>) {
  for (const [alias, target] of Object.entries(aliases)) {
    assertNoSponsor(alias, "Alias name");
    assertNoSponsor(target, alias);
    if (target && typeof target === "object") {
      if ("provider" in target) assertNoSponsor(target.provider, alias);
      if ("model" in target) assertNoSponsor(target.model, alias);
    }
  }
}

function assertNeutralCandidatePool(config: unknown, comboName: string) {
  if (!config || typeof config !== "object" || !("candidatePool" in config)) return;
  if (!Array.isArray(config.candidatePool)) return;
  for (const candidate of config.candidatePool) assertNoSponsor(candidate, comboName);
}

test("fresh migrations and startup alias seeds do not configure sponsors", async () => {
  // The first DB read initializes SQLite and applies the production migrations.
  const [connections, combos, aliases] = await Promise.all([
    getProviderConnections(),
    getCombos(),
    getModelAliases(),
  ]);
  for (const connection of connections) assertNoSponsor(connection.provider, "Connection");
  for (const combo of combos) {
    assertNoSponsor(combo.name, "Combo name");
    const name = String(combo.name);
    assert.ok(Array.isArray(combo.models), name);
    for (const step of combo.models) {
      assertNoSponsor(getComboModelProvider(step), name);
      assertNoSponsor(getComboModelString(step), name);
    }
    assertNeutralCandidatePool(combo.autoConfig, name);
    assertNeutralCandidatePool(combo.config, name);
    if (combo.config && typeof combo.config === "object" && "auto" in combo.config) {
      assertNeutralCandidatePool(combo.config.auto, name);
    }
  }
  assertNeutralAliases(aliases);
  for (const id of sponsorIds) assert.deepEqual(getProviderAliases(id), {}, id);
  assertNeutralAliases(DEFAULT_MODEL_ALIAS_SEED);

  const seed = await seedDefaultModelAliases();
  assert.deepEqual(seed.failed, []);
  const seededAliases = await getModelAliases();
  assertNeutralAliases(seededAliases);
  for (const [alias, target] of Object.entries(DEFAULT_MODEL_ALIAS_SEED)) {
    assert.match(target, /^(?:gemini|agy)\//);
    assert.equal(seededAliases[alias], target, alias);
  }
});

test("sponsor IDs and aliases stay out of no-auth registration and fresh auto pools", async () => {
  const autoNoAuthIds = getAutoRoutableEmulatedNoAuthProviders();
  for (const [key, provider] of Object.entries(NOAUTH_PROVIDERS)) {
    assertNoSponsor(key, "No-auth registry key");
    assertNoSponsor(provider.id, "No-auth provider ID");
    if ("alias" in provider) assertNoSponsor(provider.alias, "No-auth provider alias");
  }
  for (const provider of autoNoAuthIds) assertNoSponsor(provider, "Keyless auto allowlist");

  const { regularCandidates, familyCandidates } = await prepareVirtualAutoComboInputs();
  for (const pool of [regularCandidates, familyCandidates]) {
    for (const candidate of pool) {
      assertNoSponsor(candidate.provider, "Fresh auto candidate");
      assertNoSponsor(candidate.modelStr, "Fresh auto routing prefix");
    }
  }
});

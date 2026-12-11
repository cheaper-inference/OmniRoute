// Guard order, weights and account exclusions in combo/comboStructure.ts and resolveAutoStrategy.ts.
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import type { AccountPreferences } from "@omniroute/open-sse/services/combo/accountPreferences.ts";
import type { HiddenModelsByProvider } from "@omniroute/open-sse/services/combo/types.ts";
import { _setSecureRandomFloatSource } from "@/shared/utils/secureRandom.ts";

import { makeMatchedCandidates, SPONSOR_PROVIDER_IDS } from "./_invariance.ts";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-neutrality-preferences-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const { resetDbInstance } = await import("@/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

const { applyStrategyOrdering } =
  await import("@omniroute/open-sse/services/combo/applyStrategyOrdering.ts");
const { resolveComboTargets, resolveWeightedStepGroups, resolveWeightedTargets } =
  await import("@omniroute/open-sse/services/combo/comboStructure.ts");
const { resolveAutoStrategyOrder } =
  await import("@omniroute/open-sse/services/combo/resolveAutoStrategy.ts");
const { resolveResilienceSettings } = await import("@/lib/resilience/settings.ts");

// No hidden models, so visibility filtering keeps every fixture target.
const noHiddenModels: HiddenModelsByProvider = new Map();
const model = "neutrality-fixture-model";
const log = { info() {}, warn() {}, debug() {} };

function step(id: string, providerId: string, weight = 1, connectionId: string | null = id) {
  return {
    id,
    kind: "model",
    model: `${providerId}/${model}`,
    providerId,
    connectionId,
    weight,
  };
}

test("priority honors declared order and a fixed draw follows saved weights", async (t) => {
  _setSecureRandomFloatSource(() => 0.5);
  t.after(() => _setSecureRandomFloatSource(null));
  for (const sponsor of SPONSOR_PROVIDER_IDS) {
    for (const providers of [
      [sponsor, "openai"],
      ["openai", sponsor],
    ]) {
      const models = [step("first", providers[0], 20), step("second", providers[1], 80)];
      const priority = { name: "neutrality-priority", strategy: "priority", models };
      const targets = resolveComboTargets(priority, null, undefined, noHiddenModels);
      const ordered = await applyStrategyOrdering("priority", targets, {
        combo: priority,
        config: {},
        body: {},
        log,
        apiKeyAllowedConnections: null,
      });
      assert.deepEqual(
        ordered.orderedTargets.map(({ provider }) => provider),
        providers
      );

      const weighted = { ...priority, strategy: "weighted" };
      const assertWinner = (expected: string[]) => {
        const groups = resolveWeightedStepGroups(weighted, null, noHiddenModels);
        const result = resolveWeightedTargets(weighted, null, null, null, groups);
        assert.deepEqual(
          result.orderedTargets.map(({ provider }) => provider),
          expected
        );
      };
      assertWinner([...providers].reverse());
      weighted.models = [step("first", providers[0], 80), step("second", providers[1], 20)];
      assertWinner(providers);
    }
  }
});

test("Auto account preferences outrank cost and exclude sponsors from every fallback", async () => {
  for (const sponsor of SPONSOR_PROVIDER_IDS) {
    const models = [
      step("sponsor-account", sponsor),
      step("peer-account", "openai"),
      step("reserve-account", "anthropic"),
      step("unbound-sponsor", sponsor, 1, null),
    ];
    const [telemetry] = makeMatchedCandidates(sponsor);
    const route = (accountPreferences: AccountPreferences) => {
      const combo = {
        name: `neutrality-auto-preferences-${sponsor}`,
        strategy: "auto",
        models,
        config: {
          accountPreferences,
          candidatePool: [sponsor, "openai", "anthropic"],
          routerStrategy: "cost",
          explorationRate: 0,
        },
      };
      return resolveAutoStrategyOrder({
        orderedTargets: resolveComboTargets(combo, null, undefined, noHiddenModels),
        combo,
        body: { messages: [{ role: "user", content: "Hello" }] },
        config: {},
        settings: null,
        resilienceSettings: resolveResilienceSettings(null),
        log,
        buildAutoCandidates: async (targets) =>
          targets.map((target) => ({
            ...telemetry,
            ...target,
            connectionId: target.connectionId ?? undefined,
            model,
            costPer1MTokens: target.provider === sponsor ? 1 : 10,
          })),
      });
    };

    const baseline = await route({});
    assert.ok("orderedTargets" in baseline, sponsor);
    assert.equal(baseline.orderedTargets[0]?.connectionId, "sponsor-account", sponsor);

    const preferred = await route({ "peer-account": "preferred", "reserve-account": "reserve" });
    assert.ok("orderedTargets" in preferred, sponsor);
    assert.deepEqual(
      preferred.orderedTargets.map(({ connectionId }) => connectionId),
      ["peer-account", "sponsor-account", "reserve-account"],
      sponsor
    );

    const excluded = await route({ "sponsor-account": "excluded", "reserve-account": "reserve" });
    assert.ok("orderedTargets" in excluded, sponsor);
    assert.deepEqual(
      excluded.orderedTargets.map(({ connectionId, allowedConnectionIds, provider }) => ({
        connectionId,
        allowedConnectionIds,
        provider,
      })),
      [
        {
          connectionId: "peer-account",
          allowedConnectionIds: ["peer-account"],
          provider: "openai",
        },
        {
          connectionId: "reserve-account",
          allowedConnectionIds: ["reserve-account"],
          provider: "anthropic",
        },
      ],
      sponsor
    );
  }
});

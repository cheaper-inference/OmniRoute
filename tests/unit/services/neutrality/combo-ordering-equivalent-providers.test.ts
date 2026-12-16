// Guard provider-ID symmetry in combo/applyStrategyOrdering.ts and its strategy selection helpers.
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import {
  getStickyRoundRobinStartIndex,
  recordStickyRoundRobinSuccess,
  rotateWithinVisionTiers,
  rrCounters,
  rrStickyTargets,
} from "@omniroute/open-sse/services/combo/rrState.ts";
import type {
  ComboLike,
  HiddenModelsByProvider,
  ResolvedComboTarget,
} from "@omniroute/open-sse/services/combo/types.ts";
import {
  ROUTING_STRATEGY_VALUES,
  type RoutingStrategyValue,
} from "@/shared/constants/routingStrategies.ts";
import { _setSecureRandomFloatSource } from "@/shared/utils/secureRandom.ts";
import { _resetAllDecks } from "@/shared/utils/shuffleDeck.ts";

import { makeMatchedCandidates, SPONSOR_PROVIDER_IDS } from "./_invariance.ts";

// Auto scoring can read persisted task fitness even with injected telemetry.
const dataDir = mkdtempSync(join(tmpdir(), "omniroute-neutrality-ordering-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const { resetDbInstance } = await import("@/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

const { DEFAULT_WEIGHTS } = await import("@omniroute/open-sse/services/autoCombo/scoring.ts");
const { applyStrategyOrdering } =
  await import("@omniroute/open-sse/services/combo/applyStrategyOrdering.ts");
const { scoreAutoTargets } = await import("@omniroute/open-sse/services/combo/autoStrategy.ts");
const { resolveComboTargets, resolveWeightedStepGroups, resolveWeightedTargets } =
  await import("@omniroute/open-sse/services/combo/comboStructure.ts");
const { extractFusionPanelSpec } =
  await import("@omniroute/open-sse/services/combo/fusionPanel.ts");
const { orderJevComboTargets } = await import("@omniroute/open-sse/services/combo/jevOrdering.ts");
const { applyPromptCacheAffinity } =
  await import("@omniroute/open-sse/services/combo/promptCacheAffinity.ts");
const { orderTargetsByPowerOfTwoChoices } =
  await import("@omniroute/open-sse/services/combo/targetSorters.ts");

// No hidden models, so visibility filtering keeps every fixture target.
const noHiddenModels: HiddenModelsByProvider = new Map();
const model = "neutrality-fixture-model";
const stepIds = ["user-first", "user-second"];
const log = { info() {}, warn() {}, debug() {} };

const externalState: Partial<Record<RoutingStrategyValue, string>> = {
  // These orderers read provider-specific pricing/capability data or persisted pins.
  "cost-optimized": "needs equivalent catalog or saved token prices",
  "context-optimized": "needs equivalent resolved context limits",
  lkgp: "needs a persisted last-known-good provider and account",
  // The live orderers read quota, cooldown, expiration or in-flight account state.
  "reset-aware": "needs matched quota and reset snapshots",
  "reset-window": "needs matched reset windows",
  "expiry-first": "needs matched expiry and quota state",
  headroom: "needs matched account capacity",
  "quota-weighted": "needs matched quota and in-flight account state",
};

async function order(
  strategy: RoutingStrategyValue,
  combo: ComboLike,
  targets: ResolvedComboTarget[]
): Promise<string[]> {
  switch (strategy) {
    case "weighted": {
      const groups = resolveWeightedStepGroups(combo, null, noHiddenModels);
      return resolveWeightedTargets(combo, null, null, null, groups).orderedTargets.map(
        ({ modelStr }) => modelStr
      );
    }
    case "round-robin": {
      const { startIndex } = getStickyRoundRobinStartIndex(combo.name, targets, 1);
      const attempts = targets.map(
        (_, offset) => targets[rotateWithinVisionTiers(offset, startIndex, targets.length, 0)]
      );
      recordStickyRoundRobinSuccess(combo.name, attempts[0], 1, targets);
      const next = getStickyRoundRobinStartIndex(combo.name, targets, 1);
      assert.equal(next.startIndex, 1);
      return attempts.map(({ modelStr }) => modelStr);
    }
    case "p2c":
      // The dispatch wrapper reads account caps. Compare the draw with equivalent cold targets.
      return orderTargetsByPowerOfTwoChoices(targets, combo.name).map(({ modelStr }) => modelStr);
    case "auto": {
      const [telemetry] = makeMatchedCandidates(targets[0].provider);
      const candidates = targets.map((target) => ({
        ...telemetry,
        ...target,
        connectionId: target.connectionId ?? undefined,
        model,
      }));
      return scoreAutoTargets(targets, candidates, "default", DEFAULT_WEIGHTS).map(
        ({ target }) => target.modelStr
      );
    }
    case "cache-optimized": {
      // Hash the same concrete account IDs with a supplied cache key, without DB expansion.
      const affinity = applyPromptCacheAffinity(targets, {
        prompt_cache_key: "neutrality-fixture",
      });
      assert.equal(affinity.applied, true);
      return affinity.targets.map(({ modelStr }) => modelStr);
    }
    case "fusion":
      // Panel declaration order precedes concurrent dispatch and judge synthesis.
      return extractFusionPanelSpec(combo.models, combo.name, null).panel;
    case "pipeline":
      // The dispatch prelude consumes these resolved steps in order, threading the output.
      return targets.map(({ modelStr }) => modelStr);
    case "jev": {
      const result = await orderJevComboTargets(targets, "neutrality-fixture", {
        sessionPinned: false,
        ask: async () => ({ ok: false, reason: "unavailable" }),
      });
      assert.equal(result.fellOpen, true);
      return result.targets.map(({ modelStr }) => modelStr);
    }
    default: {
      const result = await applyStrategyOrdering(strategy, targets, {
        combo,
        config: {},
        body: {},
        log,
        apiKeyAllowedConnections: null,
      });
      return result.orderedTargets.map(({ modelStr }) => modelStr);
    }
  }
}

for (const strategy of ROUTING_STRATEGY_VALUES) {
  const skip = externalState[strategy];
  test(`${strategy} order mirrors an exchange of equivalent provider IDs`, { skip }, async (t) => {
    t.after(() => {
      _setSecureRandomFloatSource(null);
      _resetAllDecks();
      rrCounters.clear();
      rrStickyTargets.clear();
    });
    _setSecureRandomFloatSource(() => 0.25);

    for (const sponsor of SPONSOR_PROVIDER_IDS) {
      const run = async (providers: string[], variant: string) => {
        const combo = {
          name: `neutrality-${strategy}-${sponsor}-${variant}`,
          strategy,
          models: providers.map((providerId, index) => ({
            id: stepIds[index],
            kind: "model",
            model: `${providerId}/${model}`,
            providerId,
            connectionId: stepIds[index],
            weight: 1,
          })),
        };
        const targets = resolveComboTargets(combo, null, undefined, noHiddenModels);
        assert.deepEqual(
          targets.map(({ provider }) => provider),
          providers
        );
        const ordered = await order(strategy, combo, targets);
        const declared = combo.models.map((step) => step.model);
        assert.deepEqual([...ordered].sort(), [...declared].sort(), combo.name);
        return ordered.map((modelStr) => declared.indexOf(modelStr));
      };

      const original = await run([sponsor, "openai"], "original");
      const swapped = await run(["openai", sponsor], "swapped");
      assert.deepEqual(swapped, original, sponsor);
      if (strategy !== "cache-optimized") {
        const shufflesFirst = strategy === "random" || strategy === "strict-random";
        assert.deepEqual(original, shufflesFirst ? [1, 0] : [0, 1], sponsor);
      }
    }
  });
}

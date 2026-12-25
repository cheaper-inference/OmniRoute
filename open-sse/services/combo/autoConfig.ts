import {
  DEFAULT_WEIGHTS,
  normalizeScoringWeights,
  type ScoringWeights,
} from "../autoCombo/scoring.ts";
import { getModePack } from "../autoCombo/modePacks.ts";
import { resolveNadirRoutingConfig } from "../autoCombo/nadirStrategy.ts";
import { resolveDecisionRoutingConfig } from "../decision/schema.ts";
import { resolveEmissaryRoutingConfig, type EmissaryConfigResolution } from "../emissary/schema.ts";
import { isRecord } from "./comboData.ts";
import { readAccountPreferences } from "./accountPreferences.ts";
import { resolveAutoResetWindowConfig, resolveSlaRoutingPolicy } from "./quotaScoring.ts";
import type { ComboLike, ResolvedComboTarget } from "./types.ts";

/** The object holding a combo's router knobs, and the router strategy it names. */
function readAutoConfigSource(combo: ComboLike) {
  const rawAutoConfigSource =
    combo?.autoConfig ||
    (isRecord(combo?.config?.auto) ? combo.config.auto : null) ||
    combo?.config ||
    {};
  const autoConfigSource: Record<string, unknown> = isRecord(rawAutoConfigSource)
    ? rawAutoConfigSource
    : {};
  const routingStrategy =
    typeof autoConfigSource.routerStrategy === "string"
      ? autoConfigSource.routerStrategy
      : typeof autoConfigSource.routingStrategy === "string"
        ? autoConfigSource.routingStrategy
        : typeof autoConfigSource.strategyName === "string"
          ? autoConfigSource.strategyName
          : "rules";
  return { autoConfigSource, routingStrategy };
}

/** `null` when the combo does not use the `emissary` router strategy. */
export function readEmissaryConfig(combo: ComboLike): EmissaryConfigResolution | null {
  const { autoConfigSource, routingStrategy } = readAutoConfigSource(combo);
  return routingStrategy === "emissary"
    ? resolveEmissaryRoutingConfig(autoConfigSource.emissary)
    : null;
}

/**
 * Resolve the auto-strategy routing configuration for a combo.
 *
 * Pure function of `(combo, eligibleTargets)`: derives the router strategy name,
 * candidate provider pool, scoring weights, exploration rate, budget cap, mode
 * pack, reset-window config, SLA policy, Nadir and decision config from the combo's
 * `autoConfig`/`config`.
 * No side effects, no early returns — extracted verbatim from `handleComboChat`
 * so its behavior is byte-identical to the previous inline block.
 */
export function parseAutoConfig(combo: ComboLike, eligibleTargets: ResolvedComboTarget[]) {
  const { autoConfigSource, routingStrategy } = readAutoConfigSource(combo);

  const candidatePool = Array.isArray(autoConfigSource.candidatePool)
    ? autoConfigSource.candidatePool
    : [...new Set(eligibleTargets.map((target) => target.provider))];

  const configuredWeights =
    autoConfigSource.weights && typeof autoConfigSource.weights === "object"
      ? (autoConfigSource.weights as ScoringWeights)
      : DEFAULT_WEIGHTS;
  const explorationRate = Number.isFinite(Number(autoConfigSource.explorationRate))
    ? Number(autoConfigSource.explorationRate)
    : 0.05;
  const budgetCap = Number.isFinite(Number(autoConfigSource.budgetCap))
    ? Number(autoConfigSource.budgetCap)
    : undefined;
  // #3470: persisted fallback policy for when EVERY candidate exceeds budgetCap.
  // Any other value (including absent) falls through to the engine's "cheapest" default.
  const budgetFallback: "strict" | "cheapest" | undefined =
    autoConfigSource.budgetFallback === "strict" || autoConfigSource.budgetFallback === "cheapest"
      ? (autoConfigSource.budgetFallback as "strict" | "cheapest")
      : undefined;
  const modePack =
    typeof autoConfigSource.modePack === "string" ? autoConfigSource.modePack : undefined;
  const weights = normalizeScoringWeights(
    modePack ? getModePack(modePack) || configuredWeights : configuredWeights
  );
  const resetWindowConfig = resolveAutoResetWindowConfig(autoConfigSource);
  const slaPolicy = resolveSlaRoutingPolicy(autoConfigSource);
  const nadirConfig = resolveNadirRoutingConfig(autoConfigSource.nadir);
  const decisionConfig = resolveDecisionRoutingConfig(autoConfigSource.decision);

  return {
    routingStrategy,
    candidatePool,
    weights,
    explorationRate,
    budgetCap,
    budgetFallback,
    modePack,
    resetWindowConfig,
    slaPolicy,
    nadirConfig,
    decisionConfig,
    accountPreferences: readAccountPreferences(autoConfigSource.accountPreferences),
  };
}

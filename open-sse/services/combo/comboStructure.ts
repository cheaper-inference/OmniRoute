/**
 * Combo structure resolution extracted from combo.ts.
 *
 * Runtime-step normalization, nested-combo / DAG expansion, weighted/direct
 * target resolution, and request-compatibility filtering moved out of the
 * combo.ts god-file (Quality Gate v2 / Fase 9). Logic unchanged; the public
 * entry points (resolveComboTargets, resolveNestedComboTargets, getComboFromData,
 * getComboModelsFromData, validateComboDAG, resolveNestedComboModels,
 * filterTargetsByRequestCompatibility) are re-exported from combo.ts for the
 * ~20 external consumers (chatCore.ts, the /api/combos routes, embeddings, etc.).
 * Context-window metadata is advisory: known-fitting targets are ordered first,
 * while catalog-too-small targets remain available for runtime fallback.
 * No barrel import — depends only on sibling leaves.
 */

import { getModelContextLimit } from "../../../src/lib/modelCapabilities";
import { getHiddenModelsByProvider } from "../../../src/lib/db/models";
import {
  getComboModelString,
  implicitPinAllowlist,
  normalizeComboStep,
} from "../../../src/lib/combos/steps.ts";
import { getProviderByAlias, getProviderById } from "../../../src/shared/constants/providers.ts";
import { resolveSearchProvider } from "../../config/searchRegistry.ts";
import { estimateTokens } from "../contextManager.ts";
import { containsMediaKind } from "../../utils/mediaParts.ts";
import {
  requestMediaRequirements,
  nonImageMediaFailures,
  hasMediaRequirements,
  type MediaRequirements,
} from "./mediaCompatibility.ts";
import { getResolvedModelCapabilities } from "../modelCapabilities.ts";
import { parseModel, stripContextWindowSuffix } from "../model.ts";
import { dedupeTargetsByExecutionKey, isRecord } from "./comboData.ts";
import { isComboModelVisible } from "./comboVisibility.ts";
import { getTargetProvider, MAX_COMBO_DEPTH } from "./comboPredicates.ts";
import {
  evaluateContextLimit,
  getModelContextOverrideSource,
  getModelContextOverrideValue,
} from "./contextOverrideGate.ts";
import {
  contextRequirementsForTarget,
  exceedsKnownOutputLimit,
  hasKnownCompatibleContextLimit,
  getAutomaticOutputCapFallback,
  type CompatFilterOptions,
} from "./outputLimitPolicy.ts";
import {
  normalizeModelEntry,
  orderTargetsForWeightedFallback,
  selectWeightedTarget,
} from "./targetSorters.ts";
import type {
  ComboCollectionLike,
  ComboInput,
  ComboLike,
  ComboLogger,
  ComboRuntimeStep,
  HiddenModelsByProvider,
  NestedComboMode,
  ResolvedComboTarget,
  ResolvedComboUnit,
} from "./types.ts";

export { getComboModelString, normalizeComboStep };
export type { CompatFilterOptions } from "./outputLimitPolicy.ts";
export type { ComboStep } from "../../../src/lib/combos/steps.ts";

/** Resolve a provider alias to the id used by the capability registries. */
export function resolveComboProviderId(raw: string): string {
  return (
    (getProviderById(raw) || getProviderByAlias(raw))?.id || resolveSearchProvider(raw)?.id || raw
  );
}

/**
 * #8488 / #5240: web-cookie (and similar) providers honestly advertise
 * registry toolCalling:false but still run the prompt-emulated tool shim.
 * Combo tools filters must keep those targets eligible so fail-closed does
 * not regress emulation-only web-provider combos.
 */
export function providerSupportsEmulatedToolCalling(
  providerIdOrAlias: string | null | undefined
): boolean {
  if (!providerIdOrAlias) return false;
  const provider =
    getProviderById(providerIdOrAlias) || getProviderByAlias(providerIdOrAlias) || null;
  if (!provider || typeof provider !== "object") return false;
  return (provider as { toolCalling?: unknown }).toolCalling === "emulated";
}

function toTrimmedString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function toComboLike(combo: ComboInput): ComboLike {
  return {
    ...combo,
    id: toTrimmedString(combo.id) || undefined,
    name: toTrimmedString(combo.name) || "",
    models: Array.isArray(combo.models) ? combo.models : [],
    config: isRecord(combo.config) ? combo.config : null,
    autoConfig: isRecord(combo.autoConfig) ? combo.autoConfig : null,
    context_cache_protection:
      typeof combo.context_cache_protection === "boolean" ||
      typeof combo.context_cache_protection === "number"
        ? combo.context_cache_protection
        : undefined,
    system_message: typeof combo.system_message === "string" ? combo.system_message : null,
  };
}

function getCombosArray(allCombos: ComboCollectionLike): ComboLike[] {
  const combos = Array.isArray(allCombos) ? allCombos : allCombos?.combos || [];
  return combos.map((combo) => toComboLike(combo));
}

function buildExecutionKey(path: string[], stepId: string): string {
  return [...path, stepId].join(">");
}

function normalizeRuntimeStep(
  entry: unknown,
  comboName: string,
  index: number,
  allCombos: ComboCollectionLike,
  path: string[] = []
): ComboRuntimeStep | null {
  const step = normalizeComboStep(entry, {
    comboName,
    index,
    allCombos,
  });
  if (!step) return null;

  const executionKey = buildExecutionKey(path, step.id);
  const label = typeof step.label === "string" ? step.label : null;
  const weight = step.weight || 0;

  if (step.kind === "combo-ref") {
    return {
      kind: "combo-ref",
      stepId: step.id,
      executionKey,
      comboName: step.comboName,
      weight,
      label,
      ...(step.fallbackOnlyOnQuotaExhaustion ? { fallbackOnlyOnQuotaExhaustion: true } : {}),
    };
  }

  const modelStr = getComboModelString(step);
  if (!modelStr) return null;

  const connectionId = toTrimmedString(step.connectionId);
  const allowedConnectionIds = implicitPinAllowlist(connectionId, step.allowedConnectionIds);

  return {
    kind: "model",
    stepId: step.id,
    executionKey,
    modelStr,
    provider: getTargetProvider(modelStr, step.providerId),
    providerId: step.providerId || null,
    connectionId,
    // #3266: a per-step account allowlist scopes round-robin/weighted selection
    // to a subset of the provider's connections. This is the second writer of
    // `allowedConnectionIds` (tag routing is the first); both feed the existing
    // credential-selection filter in auth.ts.
    ...(allowedConnectionIds && allowedConnectionIds.length > 0 ? { allowedConnectionIds } : {}),
    weight,
    label,
    // `prompt` is a per-step pipeline input and only exists on a model step —
    // #8894 widened the union with ComboProviderWildcardStep, which has no prompt.
    prompt: (step.kind === "model" ? step.prompt : null) || null,
    ...(step.kind === "model" && step.fallbackOnlyOnQuotaExhaustion
      ? { fallbackOnlyOnQuotaExhaustion: true }
      : {}),
  } satisfies ResolvedComboTarget;
}

function isComboTargetVisible(
  target: ResolvedComboTarget,
  hiddenModelsByProvider: HiddenModelsByProvider
): boolean {
  return isComboModelVisible(
    target.modelStr,
    target.providerId || target.provider,
    hiddenModelsByProvider
  );
}

export function filterVisibleComboTargets(
  targets: ResolvedComboTarget[],
  hiddenModelsByProvider: HiddenModelsByProvider = getHiddenModelsByProvider()
): ResolvedComboTarget[] {
  return targets.filter((target) => isComboTargetVisible(target, hiddenModelsByProvider));
}

function getTopLevelRuntimeSteps(
  combo: ComboLike,
  allCombos: ComboCollectionLike,
  path: string[] = []
): ComboRuntimeStep[] {
  return (combo.models || [])
    .map((entry, index) => normalizeRuntimeStep(entry, combo.name, index, allCombos, path))
    .filter((entry): entry is ComboRuntimeStep => entry !== null);
}

function getCompositeTierStepOrder(combo: ComboLike): string[] {
  const compositeTiers = isRecord(combo?.config) ? combo.config.compositeTiers : null;
  if (!isRecord(compositeTiers)) return [];

  const defaultTier = toTrimmedString(compositeTiers.defaultTier);
  const tiers = isRecord(compositeTiers.tiers) ? compositeTiers.tiers : null;
  if (!defaultTier || !tiers) return [];

  const orderedStepIds: string[] = [];
  const visitedTiers = new Set<string>();
  const seenStepIds = new Set<string>();
  type CompositeTierEntry = readonly [
    string,
    { readonly stepId: string; readonly fallbackTier: string | null },
  ];
  const tierEntries = new Map(
    Object.entries(tiers)
      .map(([tierName, rawTier]) => {
        if (!isRecord(rawTier)) return null;
        const normalizedTierName = toTrimmedString(tierName);
        const stepId = toTrimmedString(rawTier.stepId);
        const fallbackTier = toTrimmedString(rawTier.fallbackTier);
        if (!normalizedTierName || !stepId) return null;
        return [normalizedTierName, { stepId, fallbackTier }] as const;
      })
      .filter((entry): entry is CompositeTierEntry => entry !== null)
  );

  let currentTier: string | null = defaultTier;
  while (currentTier && tierEntries.has(currentTier) && !visitedTiers.has(currentTier)) {
    visitedTiers.add(currentTier);
    const entry = tierEntries.get(currentTier);
    if (!entry) break;
    if (!seenStepIds.has(entry.stepId)) {
      orderedStepIds.push(entry.stepId);
      seenStepIds.add(entry.stepId);
    }
    currentTier = entry.fallbackTier;
  }

  for (const entry of tierEntries.values()) {
    if (!seenStepIds.has(entry.stepId)) {
      orderedStepIds.push(entry.stepId);
      seenStepIds.add(entry.stepId);
    }
  }

  return orderedStepIds;
}

function hasCompositeTierRuntimeOrder(combo: ComboLike): boolean {
  return getCompositeTierStepOrder(combo).length > 0;
}

function orderRuntimeStepsByCompositeTiers(
  steps: ComboRuntimeStep[],
  combo: ComboLike
): ComboRuntimeStep[] {
  const orderedStepIds = getCompositeTierStepOrder(combo);
  if (orderedStepIds.length === 0) return steps;

  const byStepId = new Map(steps.map((step) => [step.stepId, step]));
  const seen = new Set<string>();
  const ordered: ComboRuntimeStep[] = [];

  for (const stepId of orderedStepIds) {
    const step = byStepId.get(stepId);
    if (!step || seen.has(step.stepId)) continue;
    ordered.push(step);
    seen.add(step.stepId);
  }

  for (const step of steps) {
    if (seen.has(step.stepId)) continue;
    ordered.push(step);
    seen.add(step.stepId);
  }

  return ordered;
}

function getOrderedTopLevelRuntimeSteps(
  combo: ComboLike,
  allCombos: ComboCollectionLike,
  path: string[] = []
): ComboRuntimeStep[] {
  return orderRuntimeStepsByCompositeTiers(getTopLevelRuntimeSteps(combo, allCombos, path), combo);
}

function expandRuntimeStep(
  step: ComboRuntimeStep,
  allCombos: ComboCollectionLike,
  visited = new Set<string>(),
  depth = 0,
  path: string[] = [],
  maxDepth: number = MAX_COMBO_DEPTH
): ResolvedComboTarget[] {
  if (step.kind === "model") return [step];
  if (depth > maxDepth) return [];

  const combos = getCombosArray(allCombos);
  const nestedCombo = combos.find((combo) => combo.name === step.comboName);
  if (!nestedCombo || visited.has(step.comboName)) return [];

  return resolveNestedComboTargets(
    nestedCombo,
    combos,
    new Set(visited),
    depth + 1,
    [...path, step.stepId],
    maxDepth
  );
}

export function resolveNestedComboTargets(
  combo: ComboLike,
  allCombos: ComboCollectionLike,
  visited = new Set<string>(),
  depth = 0,
  path: string[] = [],
  maxDepth: number = MAX_COMBO_DEPTH
): ResolvedComboTarget[] {
  const directTargets = (combo.models || [])
    .map((entry, index) => normalizeRuntimeStep(entry, combo.name, index, null, path))
    .filter((entry): entry is ResolvedComboTarget => entry?.kind === "model");

  if (depth > maxDepth) return directTargets;
  if (visited.has(combo.name)) return [];
  visited.add(combo.name);

  const runtimeSteps = getOrderedTopLevelRuntimeSteps(combo, allCombos, path);
  const resolved: ResolvedComboTarget[] = [];

  for (const step of runtimeSteps) {
    if (step.kind === "combo-ref") {
      resolved.push(...expandRuntimeStep(step, allCombos, new Set(visited), depth, path, maxDepth));
      continue;
    }
    resolved.push(step);
  }

  return resolved;
}

/**
 * Get combo models from combos data (for open-sse standalone use)
 * @param {string} modelStr - Model string to check
 * @param {Array|Object} combosData - Array of combos or object with combos
 * @returns {Object|null} Full combo object or null if not a combo
 */
export function getComboFromData(
  modelStr: string,
  combosData: ComboCollectionLike
): ComboLike | null {
  const combos = getCombosArray(combosData);
  const combo = combos.find((c) => c.name === modelStr);
  if (combo?.models && combo.models.length > 0) {
    return combo;
  }
  return null;
}

/**
 * Legacy: Get combo models as string array (backward compat)
 */
export function getComboModelsFromData(
  modelStr: string,
  combosData: ComboCollectionLike
): string[] | null {
  const baseModelStr = stripContextWindowSuffix(modelStr);
  const combo = getComboFromData(baseModelStr || modelStr, combosData);
  if (!combo) return null;
  return combo.models.map((m) => normalizeModelEntry(m).model);
}

/**
 * Validate combo DAG — detect circular references and enforce max depth
 * @param {string} comboName - Name of the combo to validate
 * @param {Array} allCombos - All combos in the system
 * @param {Set} [visited] - Set of already visited combo names (for cycle detection)
 * @param {number} [depth] - Current depth level
 * @throws {Error} If circular reference or max depth exceeded
 */
export function validateComboDAG(
  comboName: string,
  allCombos: ComboCollectionLike,
  visited = new Set<string>(),
  depth = 0,
  maxDepth: number = MAX_COMBO_DEPTH
): void {
  if (depth > maxDepth) {
    throw new Error(`Max combo nesting depth (${maxDepth}) exceeded at "${comboName}"`);
  }
  if (visited.has(comboName)) {
    throw new Error(`Circular combo reference detected: ${comboName}`);
  }
  visited.add(comboName);

  const combos = getCombosArray(allCombos);
  const combo = combos.find((c) => c.name === comboName);
  if (!combo?.models) return;

  for (const entry of combo.models) {
    const modelName = normalizeModelEntry(entry).model;
    // Check if this model name is itself a combo (not a provider/model pattern)
    const nestedCombo = combos.find((c) => c.name === modelName);
    if (nestedCombo) {
      validateComboDAG(modelName, combos, new Set(visited), depth + 1, maxDepth);
    }
  }
}

/**
 * Resolve nested combos by expanding inline to a flat model list
 * Respects max depth and detects cycles
 * @param {Object} combo - The combo object
 * @param {Array} allCombos - All combos in the system
 * @param {Set} [visited] - For cycle detection
 * @param {number} [depth] - Current depth
 * @returns {Array} Flat array of model strings
 */
export function resolveNestedComboModels(
  combo: ComboLike,
  allCombos: ComboCollectionLike,
  visited = new Set<string>(),
  depth = 0,
  maxDepth: number = MAX_COMBO_DEPTH
): string[] {
  if (depth > maxDepth) return combo.models.map((m) => normalizeModelEntry(m).model);
  if (visited.has(combo.name)) return []; // cycle safety
  visited.add(combo.name);

  const combos = getCombosArray(allCombos);
  const resolved: string[] = [];

  for (const entry of combo.models || []) {
    const modelName = normalizeModelEntry(entry).model;
    const nestedCombo = combos.find((c) => c.name === modelName);

    if (nestedCombo) {
      // Recursively expand the nested combo
      const nested = resolveNestedComboModels(
        nestedCombo,
        combos,
        new Set(visited),
        depth + 1,
        maxDepth
      );
      resolved.push(...nested);
    } else {
      resolved.push(modelName);
    }
  }

  return resolved;
}

/**
 * Sort models by context window size (largest first) for context-optimized strategy.
 * Uses models.dev synced capabilities to get context limits.
 * @param {Array<string>} models - Model strings in "provider/model" format
 * @returns {Array<string>} Sorted model strings (largest context first)
 */
function sortModelsByContextSize(models: string[]): string[] {
  const withContext = models.map((modelStr) => {
    return { modelStr, context: getModelContextLimitForModelString(modelStr) ?? 0 };
  });
  withContext.sort((a, b) => b.context - a.context);
  return withContext.map((e) => e.modelStr);
}

export function getModelContextLimitForModelString(modelStr: string) {
  const parsed = parseModel(modelStr);
  const provider = parsed.provider || parsed.providerAlias || "unknown";
  const model = parsed.model || modelStr;
  return getModelContextLimit(provider, model);
}

export type RequestCompatibilityRequirements = MediaRequirements & {
  requiresTools: boolean;
  requiresVision: boolean;
  requiresStructuredOutput: boolean;
  estimatedInputTokens: number;
  requestedOutputTokens: number;
  requiredContextTokens: number;
};

function getPositiveTokenCount(value: unknown): number {
  const count = Number(value);
  return Number.isFinite(count) && count > 0 ? Math.ceil(count) : 0;
}

function requestRequiresTools(body: Record<string, unknown>): boolean {
  if (Array.isArray(body.tools) && body.tools.length > 0) return true;
  if (Array.isArray(body.functions) && body.functions.length > 0) return true;
  return false;
}

function requestRequiresStructuredOutput(body: Record<string, unknown>): boolean {
  const responseFormat = isRecord(body.response_format) ? body.response_format : null;
  const type = typeof responseFormat?.type === "string" ? responseFormat.type : null;
  return type === "json_object" || type === "json_schema";
}

export function hasEstimableContent(value: unknown): boolean {
  if (value === undefined || value === null) return false;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value).length > 0;
  return true;
}

function estimateRequestInputTokens(body: Record<string, unknown>): number {
  const estimatePayload: Record<string, unknown> = {};
  for (const key of ["messages", "input", "tools", "functions", "response_format"]) {
    if (hasEstimableContent(body[key])) estimatePayload[key] = body[key];
  }
  return Object.keys(estimatePayload).length > 0 ? estimateTokens(estimatePayload) : 0;
}

function valueContainsImagePart(value: unknown): boolean {
  return containsMediaKind([{ content: [value] }], "image");
}

export function deriveRequestCompatibilityRequirements(
  body: Record<string, unknown>
): RequestCompatibilityRequirements {
  const estimatedInputTokens = estimateRequestInputTokens(body);
  const requestedOutputTokens = Math.max(
    getPositiveTokenCount(body.max_tokens),
    getPositiveTokenCount(body.max_completion_tokens)
  );
  return {
    requiresTools: requestRequiresTools(body),
    ...requestMediaRequirements(body),
    requiresVision: valueContainsImagePart(body.messages) || valueContainsImagePart(body.input),
    requiresStructuredOutput: requestRequiresStructuredOutput(body),
    estimatedInputTokens,
    requestedOutputTokens,
    requiredContextTokens: estimatedInputTokens + requestedOutputTokens,
  };
}

/**
 * #13870: how far the required-token estimate exceeds an operator-set
 * `model_context_override` before that override is no longer trusted as
 * "probably a chars/4 overestimate, not a real overflow." The issue's own
 * reproduction measured chars/4 overstating real tokenizer usage ~3.7x on a
 * repetitive agent-session body; this margin covers that plus headroom while
 * still bounding how far off an override-rejected target can be trusted.
 */
const OVERRIDE_REJECT_TRUST_MARGIN = 5;

/**
 * A target with an explicit `model_context_override` that fails the context
 * check, but only because the required-token estimate is within
 * `OVERRIDE_REJECT_TRUST_MARGIN`x of the override. This is the #13870 case:
 * the override is operator-verified real capacity, while the chars/4 estimate
 * that rejected it is a heuristic known to overstate repetitive content by a
 * similar multiple — so a near-boundary override rejection is more likely
 * estimate noise than a genuine overflow.
 *
 * Only a `manual` (operator-declared) override carries that trust. An
 * `auto:discovery` override is a machine measurement of the same upstream
 * window a catalog entry describes, so it must not outrank a sibling that is
 * known to FIT the request: doing so routed a measured 465k-token request to a
 * 262k-window target (1.78x over, inside the 5x trust margin), which then had to
 * purge 66% of the conversation via `purify_history` to fit (#21027).
 */
function isNearBoundaryOverrideReject(
  target: ResolvedComboTarget,
  requirements: RequestCompatibilityRequirements
): boolean {
  if (requirements.requiredContextTokens <= 0) return false;
  const override = getModelContextOverrideValue(target.modelStr);
  if (override == null || override <= 0) return false;
  if (getModelContextOverrideSource(target.modelStr) !== "manual") return false;
  if (override >= requirements.requiredContextTokens) return false;
  return requirements.requiredContextTokens <= override * OVERRIDE_REJECT_TRUST_MARGIN;
}

const HARD_COMPAT_REASONS = new Set([
  "tools",
  "vision",
  "audio",
  "video",
  "pdf",
  "file",
  "structured_output",
  "output_tokens",
]);

/**
 * #8332: rejected fallback tiers must never resurrect a target whose vision
 * support was not confirmed. #17289 allows unknown support only in the initial
 * eligible pool, AFTER proven vision targets, not in a rejected-target bypass.
 * Explicitly unsupported models are never eligible for an image request.
 * This predicate stays strict (`!== true`) on purpose: it also gates the fusion
 * panel (dispatchPrelude.ts), which still requires confirmed vision.
 */
export function isVisionIncompatibleTarget(
  target: Pick<ResolvedComboTarget, "provider" | "providerId" | "modelStr" | "connectionId">,
  requirements: RequestCompatibilityRequirements
): boolean {
  if (nonImageMediaFailures(target, requirements).length > 0) return true;
  if (!requirements.requiresVision) return false;
  const capabilities = getResolvedModelCapabilities({
    provider: target.providerId || target.provider || null,
    model: target.modelStr,
  });
  return capabilities.supportsVision !== true;
}

/**
 * Builds the #6238 last-resort fallback candidate set: ranked targets the compat
 * pre-filter rejected, minus anything rejected for vision (#8332 — see
 * isVisionIncompatibleTarget).
 */
export function computeCompatRejectedTargets(
  rankedTargets: ResolvedComboTarget[],
  compatKeptTargets: ResolvedComboTarget[],
  body: Record<string, unknown>
): ResolvedComboTarget[] {
  const requirements = deriveRequestCompatibilityRequirements(body);
  const keptSet = new Set(compatKeptTargets);
  return rankedTargets.filter(
    (target) => !keptSet.has(target) && !isVisionIncompatibleTarget(target, requirements)
  );
}

/** Collect capability mismatches for a target, including required media inputs. */
function getTargetCompatibilityFailures(
  target: ResolvedComboTarget,
  requirements: RequestCompatibilityRequirements
): string[] {
  const capabilities = getResolvedModelCapabilities({
    provider: target.providerId || target.provider || null,
    model: target.modelStr,
  });
  const failures: string[] = nonImageMediaFailures(target, requirements);

  if (
    requirements.requiresTools &&
    (capabilities.supportsTools === false || !capabilities.toolCalling) &&
    // #5240: prompt-emulated tool providers remain eligible under fail-closed.
    !providerSupportsEmulatedToolCalling(target.provider)
  ) {
    failures.push("tools");
  }

  // #17289: metadata gaps are not proof of incompatibility. Explicit false
  // remains a hard exclusion; null (unknown) can be tried only after confirmed
  // vision models, so a provider that accepts images is not wrongly vetoed.
  if (requirements.requiresVision && capabilities.supportsVision === false) {
    failures.push("vision");
  }

  if (requirements.requiresStructuredOutput && capabilities.structuredOutput === false) {
    failures.push("structured_output");
  }

  if (exceedsKnownOutputLimit(requirements.requestedOutputTokens, capabilities.maxOutputTokens)) {
    failures.push("output_tokens");
  }

  const contextVerdict = evaluateContextLimit(capabilities, requirements, target.modelStr);
  if (requirements.requiredContextTokens > 0 && contextVerdict === false) {
    failures.push("context_window");
  }

  return failures;
}

function highestKnownOutputLimit(targets: ResolvedComboTarget[]): number {
  let ceiling = 0;
  for (const target of targets) {
    const limit = getResolvedModelCapabilities({
      provider: target.providerId || target.provider || null,
      model: target.modelStr,
    }).maxOutputTokens;
    if (typeof limit === "number" && limit > ceiling) ceiling = limit;
  }
  return ceiling;
}

export function hasHardCapabilityFailure(reasons: string[]): boolean {
  return reasons.some((reason) => HARD_COMPAT_REASONS.has(reason));
}

/**
 * Summarize a capability-filter exhaustion for a 400-class combo error (#8488).
 * Returns null when the empty pool is not attributable to hard requirements.
 */
export function describeCapabilityFilterExhaustion(
  targets: ResolvedComboTarget[],
  body: Record<string, unknown>,
  comboName?: string
): {
  unmet: string[];
  excluded: Array<{ provider: string; model: string; reason: string }>;
  message: string;
  terminalReason: string;
} | null {
  if (targets.length === 0) return null;
  const requirements = deriveRequestCompatibilityRequirements(body);
  const rejected = targets.map((target) => ({
    target,
    reasons: getTargetCompatibilityFailures(target, requirements),
  }));
  const unmet = Array.from(
    new Set(rejected.flatMap((entry) => entry.reasons.filter((r) => HARD_COMPAT_REASONS.has(r))))
  );
  if (unmet.length === 0) return null;

  const primary = unmet.includes("tools")
    ? "tools"
    : unmet.includes("vision")
      ? "vision"
      : unmet[0];
  const toolCount = Array.isArray(body.tools) ? body.tools.length : 0;
  const name = comboName && comboName.trim().length > 0 ? comboName : "this combo";
  let message: string;
  if (primary === "tools") {
    message = `No target in combo ${name} supports tool calling; request carried ${toolCount} tools`;
  } else if (primary === "vision") {
    message = `No target in combo ${name} accepts image input: every target is explicitly marked non-vision for this image request`;
  } else if (primary === "output_tokens") {
    // #12229: name the real reason. Collapsing this into the structured-output
    // message sent operators chasing response_format when the request's
    // max_tokens simply exceeded every target's known output ceiling.
    const ceiling = highestKnownOutputLimit(
      rejected.filter((entry) => entry.reasons.includes("output_tokens")).map((e) => e.target)
    );
    message =
      `No target in combo ${name} can produce the requested max_tokens=${requirements.requestedOutputTokens}; ` +
      `the highest known output limit in the pool is ${ceiling}`;
  } else {
    message = `No target in combo ${name} supports structured output for this request`;
  }

  return {
    unmet,
    excluded: rejected.map((entry) => ({
      provider: entry.target.provider,
      model: entry.target.modelStr,
      reason: entry.reasons.join("+") || primary,
    })),
    message,
    terminalReason: "capability_mismatch",
  };
}

/**
 * Stable split of an image request's targets into confirmed-vision (`=== true`)
 * and unknown-capability tiers (#17289). Neither tier includes explicitly
 * non-vision targets: the hard filter already removed those. `confirmedCount`
 * is the length of the confirmed prefix of `targets`, or 0 when no tiering
 * applies (not an image request, or one of the tiers is empty).
 */
export function partitionConfirmedVisionTargets<
  T extends Pick<ResolvedComboTarget, "provider" | "providerId" | "modelStr">,
>(
  targets: T[],
  requirements: RequestCompatibilityRequirements
): { targets: T[]; confirmedCount: number } {
  if (!requirements.requiresVision || targets.length <= 1) return { targets, confirmedCount: 0 };
  const confirmed: T[] = [];
  const unknown: T[] = [];
  for (const target of targets) {
    const verdict = getResolvedModelCapabilities({
      provider: target.providerId || target.provider || null,
      model: target.modelStr,
    }).supportsVision;
    if (verdict === true) confirmed.push(target);
    else unknown.push(target);
  }
  if (confirmed.length === 0 || unknown.length === 0) return { targets, confirmedCount: 0 };
  return { targets: [...confirmed, ...unknown], confirmedCount: confirmed.length };
}

/**
 * Keep image-capable targets ahead of unknown-capability fallbacks regardless
 * of strategy order or context-size tiering. Strategies that rotate the result
 * afterwards (round-robin) must rotate WITHIN each tier — see
 * `partitionConfirmedVisionTargets` and roundRobinCombo.ts.
 */
function preferConfirmedVisionTargets(
  targets: ResolvedComboTarget[],
  requirements: RequestCompatibilityRequirements
): ResolvedComboTarget[] {
  return partitionConfirmedVisionTargets(targets, requirements).targets;
}

const REASONING_OFF_EFFORTS = new Set(["none", "off", "disabled"]);

function isReasoningEffortOn(value: unknown): boolean {
  if (typeof value !== "string") return false;
  const effort = value.trim().toLowerCase();
  return effort !== "" && !REASONING_OFF_EFFORTS.has(effort);
}

/** reasoning_effort, reasoning.effort or an enabled/adaptive thinking block (#23630). */
function requestAsksForReasoning(body: Record<string, unknown>): boolean {
  if (isReasoningEffortOn(body.reasoning_effort)) return true;
  if (isRecord(body.reasoning) && isReasoningEffortOn(body.reasoning.effort)) return true;
  const thinkingType =
    isRecord(body.thinking) && typeof body.thinking.type === "string"
      ? body.thinking.type.trim().toLowerCase()
      : "";
  return thinkingType === "enabled" || thinkingType === "adaptive";
}

type OutputHeadroom = "exhausted" | "larger" | "other";

/**
 * "exhausted": a reasoning-capable target whose known output ceiling is all of
 * max_tokens. "larger": a known ceiling above max_tokens. Anything else (unknown
 * ceiling, or a target that does not reason) is "other" and never moves ahead.
 */
function outputHeadroomOf(
  target: ResolvedComboTarget,
  requestedOutputTokens: number
): OutputHeadroom {
  const { maxOutputTokens, supportsThinking } = getResolvedModelCapabilities({
    provider: target.providerId || target.provider || null,
    model: target.modelStr,
  });
  if (typeof maxOutputTokens !== "number" || maxOutputTokens <= 0) return "other";
  if (maxOutputTokens > requestedOutputTokens) return "larger";
  return supportsThinking === true ? "exhausted" : "other";
}

/**
 * Inside one context subtier, keep the order up to the first exhausted target.
 * From there on, the targets with a known larger ceiling go first and the rest
 * keep their relative order, so missing data never moves a target ahead.
 */
function demoteWithinSubtier(
  members: ResolvedComboTarget[],
  requestedOutputTokens: number
): ResolvedComboTarget[] {
  const headroom = members.map((target) => outputHeadroomOf(target, requestedOutputTokens));
  const firstExhausted = headroom.indexOf("exhausted");
  if (firstExhausted < 0) return members;
  const tail = members.slice(firstExhausted);
  const tailHeadroom = headroom.slice(firstExhausted);
  const larger = tail.filter((_, index) => tailHeadroom[index] === "larger");
  if (larger.length === 0) return members;
  const rest = tail.filter((_, index) => tailHeadroom[index] !== "larger");
  return [...members.slice(0, firstExhausted), ...larger, ...rest];
}

/**
 * Keep a target with no output headroom behind the targets of its context
 * subtier whose known ceiling is larger. A ceiling equal to the request may pass
 * the hard output-cap filter, but a reasoning model can spend the full budget
 * before it answers, so this applies only to a reasoning request on a target
 * that supports reasoning. The partition never crosses a context subtier (#13870).
 */
function demoteZeroHeadroomTargets(
  targets: ResolvedComboTarget[],
  requirements: RequestCompatibilityRequirements,
  asksForReasoning: boolean,
  contextSubtiers: ReadonlyArray<readonly ResolvedComboTarget[]>,
  log: ComboLogger,
  label: string,
  outputLimitAdvisory = false
): ResolvedComboTarget[] {
  // Advisory mode explicitly preserves the operator's saved target order even
  // when the request's generous max_tokens exceeds a target's dispatch cap.
  const requested = requirements.requestedOutputTokens;
  if (outputLimitAdvisory || !asksForReasoning || requested <= 0 || targets.length < 2) {
    return targets;
  }

  let reordered = targets;
  for (const subtier of contextSubtiers) {
    const slots = targets
      .map((target, index) => (subtier.includes(target) ? index : -1))
      .filter((index) => index >= 0);
    if (slots.length < 2) continue;
    const members = slots.map((slot) => targets[slot]);
    const demoted = demoteWithinSubtier(members, requested);
    if (demoted === members) continue;
    if (reordered === targets) reordered = [...targets];
    slots.forEach((slot, index) => {
      reordered[slot] = demoted[index];
    });
  }
  if (reordered === targets) return targets;
  log.info(
    "COMBO",
    `${label}: zero-output-headroom targets demoted behind viable context-preferred targets to ${reordered
      .map((target) => target.modelStr)
      .join(", ")}`
  );
  return reordered;
}

type RequestCompatibilityDetails = {
  contextRequirementsByTarget: Map<ResolvedComboTarget, RequestCompatibilityRequirements>;
  usedAutomaticOutputCapFallback: boolean;
};

/** Filter incompatible targets without restoring unsupported media through fail-open routing. */
export function filterTargetsByRequestCompatibility(
  targets: ResolvedComboTarget[],
  body: Record<string, unknown>,
  log: ComboLogger,
  label?: string,
  options?: CompatFilterOptions
): ResolvedComboTarget[] {
  return filterTargetsWithCompatibilityDetails(targets, body, log, label, options);
}

/** Keep the per-target reservation and any automatic fallback decision with the pool. */
export function resolveTargetRequestCompatibility(
  targets: ResolvedComboTarget[],
  body: Record<string, unknown>,
  log: ComboLogger,
  label?: string,
  options?: CompatFilterOptions
) {
  const details: RequestCompatibilityDetails = {
    contextRequirementsByTarget: new Map(),
    usedAutomaticOutputCapFallback: false,
  };
  return {
    targets: filterTargetsWithCompatibilityDetails(targets, body, log, label, options, details),
    ...details,
  };
}

function filterTargetsWithCompatibilityDetails(
  targets: ResolvedComboTarget[],
  body: Record<string, unknown>,
  log: ComboLogger,
  label = "Context-aware fallback",
  options?: CompatFilterOptions,
  details?: RequestCompatibilityDetails
): ResolvedComboTarget[] {
  if (targets.length === 0) return targets;
  const outputLimitAdvisory = options?.outputLimitAdvisory === true;
  const isHardReason = (reason: string) =>
    HARD_COMPAT_REASONS.has(reason) && !(outputLimitAdvisory && reason === "output_tokens");
  const requirements = deriveRequestCompatibilityRequirements(body);
  const needsFiltering =
    requirements.requiresTools ||
    hasMediaRequirements(requirements) ||
    requirements.requiresStructuredOutput ||
    requirements.requiredContextTokens > 0;
  if (!needsFiltering) return targets;
  const asksForReasoning = requestAsksForReasoning(body);

  const rejected: Array<{ target: ResolvedComboTarget; reasons: string[] }> = [];
  const targetReasons = new Map<ResolvedComboTarget, string[]>();
  const targetRequirements = details?.contextRequirementsByTarget ?? new Map();
  const requirementsFor = (target: ResolvedComboTarget) =>
    targetRequirements.get(target) ?? requirements;
  for (const target of targets) {
    const adjusted = contextRequirementsForTarget(target, requirements, outputLimitAdvisory);
    if (adjusted !== requirements) targetRequirements.set(target, adjusted);
    const reasons = getTargetCompatibilityFailures(target, adjusted);
    targetReasons.set(target, reasons);
    if (reasons.length > 0) rejected.push({ target, reasons });
  }

  // Context metadata is advisory. Keep every target that has no hard capability
  // mismatch, but prefer targets whose known limit fits. A stale catalog entry must
  // never remove the only target that could accept the request at runtime.
  const compatible = targets.filter((target) => {
    const reasons = targetReasons.get(target) || [];
    return !reasons.some(isHardReason);
  });
  const hadKnownTooSmallContextTarget = rejected.some((entry) =>
    entry.reasons.includes("context_window")
  );
  // #23630: output-headroom demotion stays inside these subtiers. When context
  // tiering does not run, the compatible pool is a single subtier.
  let contextSubtiers: ResolvedComboTarget[][] = [compatible];
  if (
    requirements.requiredContextTokens > 0 &&
    hadKnownTooSmallContextTarget &&
    compatible.length > 1
  ) {
    const knownContextCompatible = compatible.filter((target) =>
      hasKnownCompatibleContextLimit(target, requirementsFor(target))
    );
    // #13870: an operator-verified override must not be outranked by a
    // catalog-only "known compatible" target (e.g. a large but unconfirmed
    // emergency fallback) purely because the chars/4 estimate that rejected
    // the override is itself known to overstate repetitive content several
    // -fold. Split the known-compatible tier by override vs. catalog-only —
    // only the catalog-only subset can be leapfrogged by a near-boundary
    // override rejection; a target that is ALREADY known-compatible via its
    // own override (evaluateContextLimit resolves overrides first) keeps its
    // earned place ahead of every override-rejected target.
    const overrideVerifiedCompatible = knownContextCompatible.filter(
      (target) => getModelContextOverrideValue(target.modelStr) != null
    );
    const catalogOnlyCompatible = knownContextCompatible.filter(
      (target) => getModelContextOverrideValue(target.modelStr) == null
    );
    const overrideTrustedRejects = compatible.filter(
      (target) =>
        !knownContextCompatible.includes(target) &&
        (targetReasons.get(target) || []).includes("context_window") &&
        isNearBoundaryOverrideReject(target, requirementsFor(target))
    );
    // #19257: Auto keeps score order among confirmed-fitting targets unless a
    // near-boundary override reject needs the #13870 protection above.
    const keepFitOrder =
      options?.preserveStrategyOrder === true && overrideTrustedRejects.length === 0;
    const preferredSubtiers = keepFitOrder
      ? [knownContextCompatible]
      : [overrideVerifiedCompatible, overrideTrustedRejects, catalogOnlyCompatible];
    const preferredTier = preferredSubtiers.flat();
    contextSubtiers = preferredSubtiers;
    if (preferredTier.length > 0) {
      const preferredSet = new Set(preferredTier);
      const reordered = [
        ...preferredTier,
        ...compatible.filter((target) => !preferredSet.has(target)),
      ];
      // Only return when this tiering actually changes the order — e.g. when
      // every compatible target already lands in `preferredTier` in the same
      // relative order it started in, `compatible` (built by a single stable
      // filter over `targets`) is already correct and re-wrapping it would be
      // a no-op.
      const changedOrder = reordered.some((target, index) => target !== compatible[index]);
      if (changedOrder) {
        log.info(
          "COMBO",
          `${label}: ${keepFitOrder ? "context-fit" : "override-first context"} tiering reordered targets to ${reordered
            .map((target) => target.modelStr)
            .join(", ")}`
        );
        return preferConfirmedVisionTargets(
          demoteZeroHeadroomTargets(
            reordered,
            requirements,
            asksForReasoning,
            contextSubtiers,
            log,
            label,
            outputLimitAdvisory
          ),
          requirements
        );
      }
    }
  }

  if (compatible.length === targets.length) {
    return preferConfirmedVisionTargets(
      demoteZeroHeadroomTargets(
        compatible,
        requirements,
        asksForReasoning,
        contextSubtiers,
        log,
        label,
        outputLimitAdvisory
      ),
      requirements
    );
  }
  if (compatible.length === 0) {
    const capFallback = getAutomaticOutputCapFallback(body, rejected, requirements, options);
    if (capFallback?.size) {
      if (details) {
        details.usedAutomaticOutputCapFallback = true;
        for (const [target, adjusted] of capFallback) targetRequirements.set(target, adjusted);
      }
      log.debug?.(
        "COMBO",
        `${label}: using model output caps for the Anthropic max_tokens ceiling (${capFallback.size}/${targets.length} targets)`
      );
      return preferConfirmedVisionTargets([...capFallback.keys()], requirements);
    }
    // Do not let the legacy media-only recovery undo a failed safe-cap check.
    if (capFallback !== null) return [];
    const hardRejected = rejected.some((entry) => hasHardCapabilityFailure(entry.reasons));
    const failOpen = options?.failOpen === true;

    log.debug?.(
      "COMBO",
      `${label}: rejected targets ${rejected
        .map((entry) => `${entry.target.modelStr}(${entry.reasons.join("+")})`)
        .join(", ")}`
    );

    // #8332: vision is never safe to guess — never resurrect vision-rejected targets.
    if (hasMediaRequirements(requirements)) {
      const visionSafe = targets.filter(
        (target) => !isVisionIncompatibleTarget(target, requirements)
      );
      if (visionSafe.length === 0) {
        log.warn(
          "COMBO",
          `${label}: all ${targets.length} targets lack confirmed vision; failing closed (#8488)`
        );
        return [];
      }
      if (failOpen) {
        log.warn(
          "COMBO",
          `${label}: all targets filtered; compatFilterFailOpen restoring non-vision-rejected pool`
        );
        return visionSafe;
      }
      return visionSafe;
    }

    // Context/output-only exhaustion keeps the legacy fail-open path — the honest
    // answer is the existing context_length_exceeded gate, not a capability error.
    if (!hardRejected || failOpen) {
      log.warn(
        "COMBO",
        `${label}: all ${targets.length} targets were filtered by request requirements; preserving strategy order`
      );
      return targets;
    }

    // #8488: tools / structured_output — fail closed instead of dispatching to a
    // target already known to be incompatible.
    log.warn(
      "COMBO",
      `${label}: all ${targets.length} targets were filtered by hard request requirements; failing closed`
    );
    return [];
  }

  // #12273: a sole survivor whose catalog window is known-too-small is a
  // guaranteed context_length_exceeded. Restore the remaining pool so combo.ts
  // can still try larger-context targets. Unknown context (`null`) is advisory
  // and must not resurrect hard-rejected targets (vision / output / tools).
  if (
    compatible.length === 1 &&
    (targetReasons.get(compatible[0]) || []).includes("context_window")
  ) {
    // #8332: never restore a confirmed-non-vision target onto an image request.
    const restored = hasMediaRequirements(requirements)
      ? targets.filter((target) => !isVisionIncompatibleTarget(target, requirements))
      : targets;
    if (restored.length > compatible.length) {
      log.warn(
        "COMBO",
        `${label}: single compatible target ${compatible[0].modelStr} has known context too small for ${requirements.requiredContextTokens} token request; falling back to full pool (#12273)`
      );
      return restored;
    }
  }

  log.info(
    "COMBO",
    `${label}: kept ${compatible.length}/${targets.length} targets for request requirements`
  );
  // #12273: When pool collapses significantly, log rejection reasons at info
  // level so the cause is diagnosable without enabling debug logging.
  if (compatible.length <= 2 && targets.length > 4) {
    log.info(
      "COMBO",
      `${label}: rejected targets ${rejected
        .map((entry) => `${entry.target.modelStr}(${entry.reasons.join("+")})`)
        .join(", ")}`
    );
  } else {
    log.debug?.(
      "COMBO",
      `${label}: rejected targets ${rejected
        .map((entry) => `${entry.target.modelStr}(${entry.reasons.join("+")})`)
        .join(", ")}`
    );
  }
  return preferConfirmedVisionTargets(
    demoteZeroHeadroomTargets(
      compatible,
      requirements,
      asksForReasoning,
      contextSubtiers,
      log,
      label,
      outputLimitAdvisory
    ),
    requirements
  );
}

export function sortTargetsByContextSize(targets: ResolvedComboTarget[]) {
  const hasKnownContext = targets.some(
    (target) => getModelContextLimitForModelString(target.modelStr) != null
  );
  if (!hasKnownContext) return targets;

  const orderedModels = sortModelsByContextSize(targets.map((target) => target.modelStr));
  const byModel = new Map<string, ResolvedComboTarget[]>();
  for (const target of targets) {
    const queue = byModel.get(target.modelStr) || [];
    queue.push(target);
    byModel.set(target.modelStr, queue);
  }
  return orderedModels
    .map((modelStr) => {
      const queue = byModel.get(modelStr);
      return queue?.shift() || null;
    })
    .filter((target): target is ResolvedComboTarget => target !== null);
}

export function resolveComboTargets(
  combo: ComboLike,
  allCombos: ComboCollectionLike,
  maxDepth: number = MAX_COMBO_DEPTH,
  hiddenModelsByProvider: HiddenModelsByProvider = getHiddenModelsByProvider()
): ResolvedComboTarget[] {
  return filterVisibleComboTargets(
    allCombos
      ? resolveNestedComboTargets(combo, allCombos, new Set<string>(), 0, [], maxDepth)
      : getOrderedTopLevelRuntimeSteps(combo, null).filter(
          (entry): entry is ResolvedComboTarget => entry?.kind === "model"
        ),
    hiddenModelsByProvider
  );
}

export function resolveComboRuntimeUnits(
  combo: ComboLike,
  allCombos: ComboCollectionLike,
  mode: NestedComboMode,
  maxDepth: number = MAX_COMBO_DEPTH,
  hiddenModelsByProvider: HiddenModelsByProvider = getHiddenModelsByProvider()
): ResolvedComboUnit[] {
  if (mode === "flatten" || !allCombos)
    return resolveComboTargets(combo, allCombos, maxDepth, hiddenModelsByProvider);
  validateComboDAG(combo.name, allCombos, new Set<string>(), 0, maxDepth);
  return getOrderedTopLevelRuntimeSteps(combo, allCombos).filter(
    (unit) => unit.kind === "combo-ref" || isComboTargetVisible(unit, hiddenModelsByProvider)
  );
}

export function resolveWeightedStepGroups(
  combo: ComboLike,
  allCombos: ComboCollectionLike,
  hiddenModelsByProvider: HiddenModelsByProvider = getHiddenModelsByProvider()
): Array<{ step: ComboRuntimeStep; targets: ResolvedComboTarget[] }> {
  return getOrderedTopLevelRuntimeSteps(combo, allCombos)
    .map((step) => ({
      step,
      targets: filterVisibleComboTargets(
        !allCombos
          ? step.kind === "model"
            ? [step]
            : []
          : expandRuntimeStep(step, allCombos, new Set([combo.name])),
        hiddenModelsByProvider
      ),
    }))
    .filter((group) => group.targets.length > 0);
}

export function resolveWeightedTargets(
  combo: ComboLike,
  allCombos: ComboCollectionLike,
  preferredExecutionKey: string | null = null,
  eligibleExecutionKeys: ReadonlySet<string> | null = null,
  stepGroups?: Array<{ step: ComboRuntimeStep; targets: ResolvedComboTarget[] }>
): {
  orderedTargets: ResolvedComboTarget[];
  selectedStep: ComboRuntimeStep | null;
  orderedSteps: ComboRuntimeStep[];
} {
  const topLevelSteps = getOrderedTopLevelRuntimeSteps(combo, allCombos).filter((step) =>
    eligibleExecutionKeys ? eligibleExecutionKeys.has(step.executionKey) : true
  );
  if (topLevelSteps.length === 0) {
    return { orderedTargets: [], selectedStep: null, orderedSteps: [] };
  }

  const preferredStep = preferredExecutionKey
    ? topLevelSteps.find((step) => step.executionKey === preferredExecutionKey) || null
    : null;
  const selectedStep = preferredStep || selectWeightedTarget(topLevelSteps);
  if (!selectedStep) {
    return { orderedTargets: [], selectedStep: null, orderedSteps: [] };
  }

  const orderedSteps = orderTargetsForWeightedFallback(
    topLevelSteps,
    selectedStep.executionKey,
    hasCompositeTierRuntimeOrder(combo)
  );
  const targetsByStep = new Map(
    (stepGroups || resolveWeightedStepGroups(combo, allCombos)).map((group) => [
      group.step.executionKey,
      group.targets,
    ])
  );
  const expandedTargets = orderedSteps.flatMap(
    (step) => targetsByStep.get(step.executionKey) || []
  );

  return {
    orderedTargets: dedupeTargetsByExecutionKey(expandedTargets),
    selectedStep,
    orderedSteps,
  };
}

import {
  activeConnectionsForTarget,
  resolvePersistentTargetCapability,
} from "@omniroute/open-sse/services/persistentCapability.ts";
import type { PersistentConnectionLike } from "@omniroute/open-sse/services/persistentCapability.ts";
import { expandProviderWildcardsInCollection } from "@omniroute/open-sse/services/combo/providerWildcard.ts";
import type { ComboLike } from "@omniroute/open-sse/services/combo/types.ts";
import { getResolvedModelCapabilities } from "@/lib/modelCapabilities";
import {
  resolveConnectionRestrictions,
  resolveScopedConnectionRestrictions,
} from "@/sse/services/connectionRestrictions";
import {
  getComboModelString,
  normalizeComboStep,
  type ComboModelStep,
  type ComboStep,
} from "./steps";

export interface PersistentComboExclusion {
  provider: string;
  model: string;
  reason: string;
}

export interface PersistentComboKeyScope {
  allowedConnections?: string[] | null;
  allowedQuotas?: string[] | null;
  allowedModels?: string[] | null;
  blockedModels?: string[] | null;
  disableNonPublicModels?: boolean | null;
  modelAccessMode?: string | null;
  allowedCombos?: string[] | null;
  id?: string;
}

export interface FilterPersistentCombosInput {
  combo: ComboLike;
  allCombos: ComboLike[];
  connections: readonly PersistentConnectionLike[];
  keyScope?: PersistentComboKeyScope | null;
  /** Key-model authorization check for a concrete target model string. */
  isTargetAllowed?: (modelString: string) => Promise<boolean>;
  /** Resolve user aliases (for example `long-task` -> openai/gpt-6.3-astra) before eligibility checks. */
  resolveModelTarget?: (
    modelString: string
  ) => Promise<{ provider: string | null; model: string } | null>;
}

export interface FilterPersistentCombosResult {
  combo: ComboLike;
  allCombos: ComboLike[];
  eligibleCount: number;
  excluded: PersistentComboExclusion[];
  keyDeniedCount: number;
  /** No target survived because of Persistent capability/connection eligibility. */
  exhausted: boolean;
  /** No target survived and at least one was rejected by key model policy. */
  keyDenied: boolean;
}

interface FilterContext {
  allCombos: ComboLike[];
  byName: Map<string, ComboLike>;
  connections: readonly PersistentConnectionLike[];
  keyScope?: PersistentComboKeyScope | null;
  isTargetAllowed?: (modelString: string) => Promise<boolean>;
  resolveModelTarget?: (
    modelString: string
  ) => Promise<{ provider: string | null; model: string } | null>;
}

interface FilteredComboOutcome {
  combo: ComboLike;
  eligibleCount: number;
  keyDeniedCount: number;
  excluded: PersistentComboExclusion[];
}

function isComboRecord(value: unknown): value is ComboLike {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function defaultUnsupportedReason(provider: string, model: string): string {
  return `Target ${provider}/${model} does not support Persistent mode (requires GPT-6.3 Astra via an eligible OpenAI Responses or codex-app-server transport).`;
}

async function scopedAllowedConnections(
  keyScope: PersistentComboKeyScope | null | undefined,
  step: { connectionId?: string | null; allowedConnectionIds?: string[] | null }
): Promise<string[] | null> {
  const restrictions = resolveConnectionRestrictions(
    keyScope,
    {
      connectionId: step.connectionId ?? null,
      allowedConnectionIds: step.allowedConnectionIds ?? null,
    },
    true
  );
  const scoped = await resolveScopedConnectionRestrictions(restrictions, keyScope?.allowedQuotas);
  return (scoped.allowedConnections as string[] | null | undefined) ?? null;
}

interface ModelStepDecision {
  eligible: boolean;
  keyDenied?: boolean;
  exclusion?: PersistentComboExclusion;
}

async function resolveStepModelTarget(modelString: string, ctx: FilterContext) {
  if (!ctx.resolveModelTarget) return null;
  return ctx.resolveModelTarget(modelString).catch(() => null);
}

async function resolveKeyConnectionScope(
  ctx: FilterContext,
  step: ComboModelStep,
  targetProvider: string | null
): Promise<{ allowedConnections: string[] | null; keyDenied: boolean }> {
  const keyScope = ctx.keyScope;
  const allowedConnections = await scopedAllowedConnections(keyScope, {
    connectionId: step.connectionId ?? null,
    allowedConnectionIds: step.allowedConnectionIds ?? null,
  });
  const keyRestrictsConnections =
    Array.isArray(keyScope?.allowedConnections) ||
    (Array.isArray(keyScope?.allowedQuotas) && keyScope.allowedQuotas.length > 0);
  if (!keyRestrictsConnections || !Array.isArray(allowedConnections)) {
    return { allowedConnections, keyDenied: false };
  }
  const targetConnections = activeConnectionsForTarget(ctx.connections, {
    provider: targetProvider,
    connectionId: step.connectionId ?? null,
    allowedConnectionIds: step.allowedConnectionIds ?? null,
  });
  if (targetConnections.length === 0) {
    return { allowedConnections, keyDenied: false };
  }
  const keyAllowsAny = targetConnections.some(
    (connection) =>
      typeof connection.id === "string" && allowedConnections.includes(connection.id || "")
  );
  return { allowedConnections, keyDenied: !keyAllowsAny };
}

async function evaluateModelStep(
  step: ComboModelStep,
  modelString: string,
  ctx: FilterContext
): Promise<ModelStepDecision> {
  if (ctx.isTargetAllowed && !(await ctx.isTargetAllowed(modelString))) {
    return {
      eligible: false,
      keyDenied: true,
      exclusion: {
        provider: step.providerId || "unknown",
        model: modelString,
        reason: "Target is not allowed for this API key.",
      },
    };
  }
  const resolvedTarget = await resolveStepModelTarget(modelString, ctx);
  const targetProvider = resolvedTarget?.provider || step.providerId || null;
  const targetModel = resolvedTarget?.model || step.model;
  const providerLabel = targetProvider || "unknown";
  const connectionScope = await resolveKeyConnectionScope(ctx, step, targetProvider);
  if (connectionScope.keyDenied) {
    return {
      eligible: false,
      keyDenied: true,
      exclusion: {
        provider: providerLabel,
        model: modelString,
        reason: "No connection allowed for this API key can serve Persistent mode.",
      },
    };
  }
  const supportedThinkingEfforts = getResolvedModelCapabilities({
    provider: targetProvider,
    model: targetModel,
  }).supportedThinkingEfforts;
  const capability = resolvePersistentTargetCapability({
    provider: targetProvider,
    model: targetModel,
    connections: ctx.connections,
    connectionId: step.connectionId ?? null,
    allowedConnectionIds: step.allowedConnectionIds ?? null,
    allowedConnections: connectionScope.allowedConnections,
    supportedThinkingEfforts,
  });
  if (capability.supportsPersistent) return { eligible: true };
  return {
    eligible: false,
    keyDenied: false,
    exclusion: {
      provider: providerLabel,
      model: modelString,
      reason:
        capability.persistentUnavailableReason ||
        defaultUnsupportedReason(providerLabel, targetModel),
    },
  };
}

interface ComboStepOutcome {
  keepOriginal: boolean;
  eligibleCount: number;
  keyDeniedCount: number;
  exclusions: PersistentComboExclusion[];
}

async function filterOneComboStep(
  step: ComboStep,
  ctx: FilterContext,
  stack: Set<string>,
  memo: Map<string, FilteredComboOutcome>
): Promise<ComboStepOutcome> {
  if (step.kind === "combo-ref") {
    const nested = await filterComboByName(step.comboName, ctx, stack, memo);
    return {
      keepOriginal: nested.eligibleCount > 0,
      eligibleCount: nested.eligibleCount,
      keyDeniedCount: nested.keyDeniedCount,
      exclusions: nested.excluded,
    };
  }
  // Provider wildcards were materialized before filtering; an unexpanded
  // wildcard (no models/config) cannot be verified as Persistent-capable.
  if (step.kind !== "model") {
    return {
      keepOriginal: false,
      eligibleCount: 0,
      keyDeniedCount: 0,
      exclusions: [
        {
          provider: "provider-wildcard",
          model: `${step.providerId}/${step.modelPattern}`,
          reason: "Provider wildcard could not be resolved to Persistent-capable model targets.",
        },
      ],
    };
  }
  const modelString = getComboModelString(step) || step.model;
  const decision = await evaluateModelStep(step, modelString, ctx);
  if (decision.eligible) {
    return {
      keepOriginal: true,
      eligibleCount: 1,
      keyDeniedCount: 0,
      exclusions: [],
    };
  }
  return {
    keepOriginal: false,
    eligibleCount: 0,
    keyDeniedCount: decision.keyDenied === true ? 1 : 0,
    exclusions: decision.exclusion ? [decision.exclusion] : [],
  };
}

async function filterComboByName(
  name: string,
  ctx: FilterContext,
  stack: Set<string>,
  memo: Map<string, FilteredComboOutcome>
): Promise<FilteredComboOutcome> {
  const cached = memo.get(name);
  if (cached) return cached;
  const combo = ctx.byName.get(name);
  if (!combo || stack.has(name) || !Array.isArray(combo.models)) {
    return {
      combo: combo ?? ({ name, models: [] } as unknown as ComboLike),
      eligibleCount: 0,
      keyDeniedCount: 0,
      excluded: [],
    };
  }
  stack.add(name);
  const models: unknown[] = [];
  const excluded: PersistentComboExclusion[] = [];
  let eligibleCount = 0;
  let keyDeniedCount = 0;

  for (let index = 0; index < combo.models.length; index++) {
    const original = combo.models[index];
    const step = normalizeComboStep(original, {
      comboName: name,
      index,
      allCombos: ctx.allCombos,
    });
    if (!step) continue;
    const outcome = await filterOneComboStep(step, ctx, stack, memo);
    if (outcome.keepOriginal) models.push(original);
    eligibleCount += outcome.eligibleCount;
    keyDeniedCount += outcome.keyDeniedCount;
    excluded.push(...outcome.exclusions);
  }

  stack.delete(name);
  const outcome: FilteredComboOutcome = {
    combo: { ...combo, models },
    eligibleCount,
    keyDeniedCount,
    excluded,
  };
  memo.set(name, outcome);
  return outcome;
}

/**
 * Pre-routing Persistent eligibility filter for saved combos.
 *
 * Runs before any strategy (priority, weighted, round-robin, auto, fusion,
 * chaos) picks a target, so non-Persistent connections/models are never
 * attempted or resurrected by compatibility fallback. Returns the filtered
 * top-level combo and an updated nested-combo collection.
 */
export async function filterCombosForPersistentRequest(
  input: FilterPersistentCombosInput
): Promise<FilterPersistentCombosResult> {
  const originalCombos = Array.isArray(input.allCombos) ? input.allCombos : [];
  const hasRootName = typeof input.combo.name === "string" && input.combo.name.length > 0;
  const rootName = hasRootName ? input.combo.name : "__persistent_root__";
  // The caller may already have request-filtered the root combo (for example,
  // reasoning-compatibility filtering). Keep that definition authoritative and
  // use allCombos only for nested combo-ref resolution and wildcard expansion.
  const allCombosInput = [
    input.combo,
    ...originalCombos.filter(
      (candidate) =>
        !(hasRootName && isComboRecord(candidate) && candidate.name === input.combo.name)
    ),
  ];
  let allCombos: ComboLike[];
  try {
    allCombos = await expandProviderWildcardsInCollection(allCombosInput);
  } catch {
    allCombos = allCombosInput;
  }

  const byName = new Map<string, ComboLike>();
  for (const candidate of allCombos) {
    if (isComboRecord(candidate) && typeof candidate.name === "string") {
      byName.set(candidate.name, candidate);
    }
  }
  if (!byName.has(rootName)) byName.set(rootName, input.combo);

  const ctx: FilterContext = {
    allCombos,
    byName,
    connections: input.connections,
    keyScope: input.keyScope,
    isTargetAllowed: input.isTargetAllowed,
    resolveModelTarget: input.resolveModelTarget,
  };
  const memo = new Map<string, FilteredComboOutcome>();
  const rootOutcome = await filterComboByName(rootName, ctx, new Set<string>(), memo);
  const filteredRoot = hasRootName
    ? rootOutcome.combo
    : { ...input.combo, models: rootOutcome.combo.models };

  const filteredAll = allCombos.map((candidate) => {
    if (isComboRecord(candidate) && typeof candidate.name === "string") {
      return memo.get(candidate.name)?.combo ?? candidate;
    }
    return candidate;
  });
  const hadTargets = Array.isArray(input.combo.models) && input.combo.models.length > 0;
  const exhausted = hadTargets && rootOutcome.eligibleCount === 0;
  return {
    combo: filteredRoot,
    allCombos: filteredAll,
    eligibleCount: rootOutcome.eligibleCount,
    excluded: rootOutcome.excluded,
    keyDeniedCount: rootOutcome.keyDeniedCount,
    exhausted,
    keyDenied: exhausted && rootOutcome.keyDeniedCount > 0,
  };
}

/** Clear combo-level message naming why no saved-combo target can run Persistent. */
export function describePersistentComboExhaustion(
  comboName: string,
  result: Pick<FilterPersistentCombosResult, "excluded" | "keyDenied">
): string {
  const name = comboName || "this combo";
  if (result.keyDenied) {
    return `No target in combo ${name} that supports Persistent mode is allowed for this API key.`;
  }
  const reasons = [...new Set(result.excluded.map((entry) => entry.reason).filter(Boolean))];
  const detail = reasons.length > 0 ? `: ${reasons.slice(0, 3).join(" ")}` : "";
  return `No target in combo ${name} supports Persistent mode${detail}`;
}

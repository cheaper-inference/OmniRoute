// Re-export from open-sse with localDb integration
import { isReservedComboName } from "@/lib/combos/autoNames";
import { getStoredAutoComboByName, resolveStoredAutoCombo } from "@/lib/combos/storedAutoCombo";
import { isBuiltInAutoRoute } from "@omniroute/open-sse/services/autoCombo/builtinCatalog";
import { getModelAliases, getCustomModels } from "@/lib/db/models";
import { getComboById, getComboByNameInsensitive } from "@/lib/db/combos";
import { getCachedComboByName } from "@/lib/db/readCache";
import { getCachedProviderNodes, getCachedSettings } from "@/lib/db/readCache";

import { getSyncedAutoAliases } from "@/lib/providerModels/syncedAutoAliases.ts";
import { getActiveSyncedCatalog } from "@/lib/db/models/activeSyncedCatalog";
import { getModelCompatOverrides } from "@/lib/db/models/compat";
import type { SyncedAvailableModel } from "@/lib/db/models/synced";
import { getNoAuthHydrationProviderIds } from "./noAuthProviderSiblings";
import { inferGithubUnsyncedTargetFormat } from "./githubResponsesFallback";
import {
  parseModel,
  getModelInfoCore,
  splitSyncedEffortSuffix,
  stripContextWindowSuffix,
  resolveProviderAlias,
  isKnownCatalogModelId,
} from "@omniroute/open-sse/services/model.ts";
import { getLearnedReasoningEffortForModel } from "@omniroute/open-sse/services/learnedReasoningEffortCaps.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { splitGpt62ReasoningSelector } from "@omniroute/open-sse/config/gpt62Models.ts";
import { isUnverifiedCheaperInferenceBatchVariant } from "@omniroute/open-sse/config/providers/registry/cheaperinference/modelPolicy.ts";
import {
  ANTIGRAVITY_MODEL_ALIASES,
  getAntigravityOffCatalogLiveIds,
} from "@omniroute/open-sse/config/antigravityModelAliases.ts";
import {
  claudeEffortLevelsFor,
  shouldExposeClaudeEffortVariants,
} from "@omniroute/open-sse/utils/claudeEffortVariants.ts";
import { getRegisteredProviderEffortBaseModelId } from "@omniroute/open-sse/utils/registeredEffortVariants.ts";
import { canGrandfatherProviderPrefix } from "@/lib/providers/providerPrefixCollision";
import { getReservedProviderPrefixes } from "@/shared/constants/reservedProviderPrefixes";
import { getProviderByAlias } from "@/shared/constants/providers";
import { isDisableThinkingLevelVariantsEnabled } from "@/shared/utils/featureFlags";
import {
  assertMicrosoftDesignerWebProviderAvailable,
  isMicrosoftDesignerWebProviderRetiredError,
} from "@/shared/constants/designerWebRetirement";
import {
  assertRuntimeProviderAvailable,
  isRuntimeProviderRetirementError,
} from "@/shared/constants/providerRetirement";
import {
  assertCommonChatGptWebModelAvailable,
  assertCommonChatGptWebProviderAvailable,
  isCommonChatGptWebRetirementError,
} from "@/shared/constants/chatgptWebRetirement";
import { commonChatGptWebRetirementResponse } from "@/lib/providers/chatgptWebRetirementResponse";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";

export { parseModel, stripContextWindowSuffix };

/**
 * Fold `settings.wildcardAliases` ({pattern,target}[]) — the store the Settings
 * UI's "Wildcard Pattern" mode writes to (ModelAliasesUnified.tsx::addWildcardAlias
 * -> PATCH /api/settings) — into `pattern -> target` map entries so the T13
 * wildcard step in getModelInfoCore() (which treats every key of the merged alias
 * map as a candidate glob pattern) can see them (#7693). Without this the
 * feature persists but is never consulted at request time.
 */
function buildWildcardAliasMap(settings: Record<string, unknown>): Record<string, unknown> {
  const wildcardEntries = Array.isArray(settings.wildcardAliases)
    ? (settings.wildcardAliases as Array<{ pattern?: unknown; target?: unknown }>)
    : [];
  const wildcardMap: Record<string, unknown> = {};
  for (const entry of wildcardEntries) {
    if (entry && typeof entry.pattern === "string" && typeof entry.target === "string") {
      wildcardMap[entry.pattern] = entry.target;
    }
  }
  return wildcardMap;
}

/**
 * Build a combined model alias map that merges all alias stores:
 * 0. Auto-aliases derived from synced Antigravity-family discovery (lowest
 *    precedence — bare base name → default tier; see syncedAutoAliases.ts).
 * 1. DB-namespace aliases (key_value WHERE namespace='modelAliases') — set via
 *    /api/models/alias/ and seeded at startup.
 * 2. Settings-based exact aliases (settings.modelAliases) — set via the Settings UI and
 *    /api/settings/model-aliases/ (stored as a JSON blob in namespace='settings').
 * 3. Settings-based wildcard aliases (settings.wildcardAliases) — set via the Settings
 *    UI's "Wildcard Pattern" mode, PATCH /api/settings (#7693).
 *
 * Settings-based exact aliases take priority over DB-namespace aliases so that UI
 * configuration always wins. Without this merge, aliases configured via the Settings
 * UI were never consulted during provider routing, causing provider inference (e.g.
 * /^gpt-/ → openai) to silently override them (issue #2618 / #2208). Wildcard entries
 * are folded in last: they are keyed by pattern string (containing `*`/`?`), which
 * cannot collide with a real model id, so ordering never affects exact-alias lookups.
 */
export async function getCombinedModelAliases(): Promise<Record<string, unknown>> {
  const [dbAliases, settings, autoAliases] = await Promise.all([
    getModelAliases().catch(() => ({})),
    getCachedSettings().catch(() => ({}) as Record<string, unknown>),
    getSyncedAutoAliases().catch(() => ({}) as Record<string, string>),
  ]);

  const settingsAliases =
    settings.modelAliases &&
    typeof settings.modelAliases === "object" &&
    !Array.isArray(settings.modelAliases)
      ? (settings.modelAliases as Record<string, unknown>)
      : {};

  const wildcardMap = buildWildcardAliasMap(settings);

  // Auto-aliases (derived from synced discovery) merge first — lowest
  // precedence: any explicit DB/settings/wildcard alias always wins.
  return { ...autoAliases, ...dbAliases, ...settingsAliases, ...wildcardMap };
}

/**
 * Look up per-model metadata from custom and API-synced catalogs:
 *  - apiFormat: "responses" when the model is configured for the Responses API.
 *  - targetFormat: the optional per-model wire format override (#2905).
 */
type RuntimeModelMeta = {
  apiFormat?: string;
  targetFormat?: string;
  supportsThinking?: boolean;
  alwaysThinking?: boolean;
  supportedThinkingEfforts?: string[];
  defaultThinkingEffort?: string;
  // Set when a `-{effort}` suffix resolves against declared or generated catalog tiers.
  // Threaded through to `handleChatCore` -> `applyDefaultReasoningEffort` so the suffix
  // becomes `reasoning_effort` only when the request itself carries no reasoning field.
  resolvedThinkingEffort?: string;
};

// Providers that already own a native `-{effort}` suffix mechanism — never
// double-resolve the generic synced suffix on top of theirs (#7694, mirrors the
// catalog-side skip list in `open-sse/utils/syncedEffortVariants.ts`).
const SYNCED_EFFORT_SKIP_PROVIDER_PREFIXES = ["kimi"];

function isSyncedEffortSkippedProvider(providerId: string): boolean {
  return SYNCED_EFFORT_SKIP_PROVIDER_PREFIXES.some((prefix) => providerId.startsWith(prefix));
}

/**
 * C1: effective tier set for suffix validation = learned ?? sync. The catalog
 * advertises variants from the learned set; validating the suffix against raw
 * synced metadata would strand learned-only tiers (dead-on-arrival ids).
 * A candidate that declares no tiers is still worth consulting: its
 * effective set may come from the learned store alone.
 */
function effectiveKnownEfforts(candidate: {
  id?: unknown;
  supportedThinkingEfforts?: unknown;
}): string[] {
  const id = typeof candidate?.id === "string" ? candidate.id : "";
  const learned = id ? getLearnedReasoningEffortForModel(id) : null;
  if (learned) return [...learned];
  return Array.isArray(candidate?.supportedThinkingEfforts)
    ? [...(candidate.supportedThinkingEfforts as string[])]
    : [];
}

/** Resolve a suffix against an explicitly tiered static registry model. */
function resolveRegistryModelIdAndEffort(
  providerId: string,
  modelId: string
): { modelId: string; effort: string | null } {
  if (isSyncedEffortSkippedProvider(providerId)) return { modelId, effort: null };

  const registryModels = REGISTRY[providerId]?.models;
  if (!Array.isArray(registryModels)) return { modelId, effort: null };
  if (registryModels.some((candidate) => candidate?.id === modelId)) {
    return { modelId, effort: null };
  }

  const selector =
    providerId === "openai" || providerId === "codex" ? splitGpt62ReasoningSelector(modelId) : null;
  const lookupId = selector ? `${selector.baseModel}-${selector.effort}` : modelId;
  for (const candidate of registryModels) {
    if (typeof candidate?.id !== "string" || !lookupId.startsWith(candidate.id)) continue;
    const attempt = splitSyncedEffortSuffix(lookupId, effectiveKnownEfforts(candidate));
    if (attempt.effort && attempt.baseModel === candidate.id) {
      return { modelId: attempt.baseModel, effort: attempt.effort };
    }
  }

  return { modelId, effort: null };
}

function registryFoldDespiteLiveCatalog(
  providerId: string,
  modelId: string
): { modelId: string; effort: string } | null {
  const registryModels = REGISTRY[providerId]?.models;
  if (!Array.isArray(registryModels)) return null;
  for (const candidate of registryModels) {
    const folds = candidate?.effortSuffixesThatFoldDespiteLiveCatalog;
    if (!Array.isArray(folds) || typeof candidate?.id !== "string") continue;
    for (const effort of folds) {
      if (typeof effort !== "string" || !effort) continue;
      const suffix = `-${effort}`;
      if (modelId.length > suffix.length && modelId.endsWith(suffix)) {
        const baseModelId = modelId.slice(0, -suffix.length);
        if (baseModelId === candidate.id) return { modelId: baseModelId, effort };
      }
    }
  }
  return null;
}

function findRegistryModel(providerId: string, modelId: string): any {
  const registryModels = REGISTRY[providerId]?.models;
  return Array.isArray(registryModels)
    ? registryModels.find((candidate) => candidate?.id === modelId)
    : undefined;
}

/**
 * #7694: when `modelId` has no direct synced-model match, try stripping a trailing
 * `-{effort}` token by testing it against each candidate synced model's OWN declared
 * `supportedThinkingEfforts` (`splitSyncedEffortSuffix`) — never a blind/global effort
 * list, so a model id that legitimately ends in an effort-like token is left untouched
 * unless some synced model's real tier list says otherwise. Returns the original
 * `modelId` with `effort: null` when nothing matches or the provider already owns its
 * own suffix mechanism.
 */
export function resolveSyncedModelIdAndEffort(
  providerId: string,
  modelId: string,
  syncedModels: unknown
): { modelId: string; effort: string | null } {
  if (
    providerId === "codex" &&
    findRegistryModel(providerId, modelId) &&
    findSyncedModelMeta(syncedModels, modelId)
  ) {
    return { modelId, effort: null };
  }
  if (isSyncedEffortSkippedProvider(providerId) || !Array.isArray(syncedModels)) {
    return { modelId, effort: null };
  }
  if (findSyncedModelMeta(syncedModels, modelId)) return { modelId, effort: null };

  for (const candidate of syncedModels as Array<{
    id?: unknown;
    supportedThinkingEfforts?: unknown;
  }>) {
    if (typeof candidate?.id !== "string" || !modelId.startsWith(candidate.id)) {
      continue;
    }
    const attempt = splitSyncedEffortSuffix(modelId, effectiveKnownEfforts(candidate));
    if (attempt.effort && attempt.baseModel === candidate.id) {
      return { modelId: attempt.baseModel, effort: attempt.effort };
    }
  }
  return { modelId, effort: null };
}

function findCustomModelMeta(models: unknown, modelId: string): any {
  if (!Array.isArray(models)) return undefined;
  return (
    models.find((model: any) => model.id === modelId) ??
    models.find(
      (model: any) =>
        typeof model.id === "string" && model.id.toLowerCase() === modelId.toLowerCase()
    )
  );
}

function findSyncedModelMeta(models: unknown, modelId: string): any {
  return Array.isArray(models) ? models.find((model: any) => model.id === modelId) : undefined;
}

/**
 * The live ids a model may be listed under: declared on its registry entry, or, for a model
 * that left the static Antigravity catalog, kept next to the Antigravity aliases.
 */
function declaredLiveCatalogIds(
  providerId: string,
  requestedModelId: string,
  aliasTarget: string | undefined
): readonly string[] | undefined {
  const registryModel =
    findRegistryModel(providerId, requestedModelId) ??
    (aliasTarget ? findRegistryModel(providerId, aliasTarget) : undefined);
  if (registryModel?.liveCatalogIds) return registryModel.liveCatalogIds;
  if (providerId !== "antigravity" && providerId !== "agy") return undefined;
  return [requestedModelId, aliasTarget]
    .map((id) => (id ? getAntigravityOffCatalogLiveIds(id) : undefined))
    .find((liveIds) => liveIds !== undefined);
}

function findLiveCatalogModelMeta(
  providerId: string,
  requestedModelId: string,
  resolvedModelId: string,
  syncedModels: unknown
): any {
  const directMatch = findSyncedModelMeta(syncedModels, resolvedModelId);
  if (directMatch || !Array.isArray(syncedModels)) return directMatch;

  // #15659: Antigravity display ids ("gemini-3.7-flash", "gemini-3.8-flash") are aliases of an
  // upstream id. An account whose live catalog lists only the alias target (the shared
  // `-tiered` id) must still be able to call the display id.
  const aliasTarget =
    providerId === "antigravity" || providerId === "agy"
      ? (ANTIGRAVITY_MODEL_ALIASES as Record<string, string>)[requestedModelId]
      : undefined;
  if (aliasTarget) {
    const aliasMatch = findSyncedModelMeta(syncedModels, aliasTarget);
    if (aliasMatch) return aliasMatch;
  }

  const liveCatalogIds = declaredLiveCatalogIds(providerId, requestedModelId, aliasTarget);
  if (!Array.isArray(liveCatalogIds) || liveCatalogIds.length === 0) return undefined;

  return syncedModels.find(
    (model: any) => typeof model?.id === "string" && liveCatalogIds.includes(model.id)
  );
}

function resolveRuntimeFormats(
  customMatch: any,
  syncedMatch: any,
  compatOverrideMatch: any
): RuntimeModelMeta {
  const apiFormat =
    (typeof customMatch?.apiFormat === "string" ? customMatch.apiFormat : undefined) ||
    (typeof compatOverrideMatch?.apiFormat === "string"
      ? compatOverrideMatch.apiFormat
      : undefined) ||
    (syncedMatch?.apiFormat === "responses" ? "responses" : undefined);
  const targetFormat =
    typeof customMatch?.targetFormat === "string"
      ? customMatch.targetFormat
      : typeof compatOverrideMatch?.targetFormat === "string"
        ? compatOverrideMatch.targetFormat
        : typeof syncedMatch?.targetFormat === "string"
          ? syncedMatch.targetFormat
          : undefined;
  const supportsVision =
    typeof customMatch?.supportsVision === "boolean"
      ? customMatch.supportsVision
      : typeof compatOverrideMatch?.supportsVision === "boolean"
        ? compatOverrideMatch.supportsVision
        : typeof syncedMatch?.supportsVision === "boolean"
          ? syncedMatch.supportsVision
          : undefined;
  return {
    ...(apiFormat ? { apiFormat } : {}),
    ...(targetFormat ? { targetFormat } : {}),
    ...(supportsVision !== undefined ? { supportsVision } : {}),
  };
}

function copySyncedThinkingMetadata(metadata: RuntimeModelMeta, syncedMatch: any): void {
  if (typeof syncedMatch?.supportsThinking === "boolean") {
    metadata.supportsThinking = syncedMatch.supportsThinking;
  }
  if (syncedMatch?.alwaysThinking === true) metadata.alwaysThinking = true;
  // Only let a non-empty synced effort list override the static registry fallback;
  // an empty array from an incomplete synced discovery must not erase registry-declared
  // tiers (#9485 review).
  if (
    Array.isArray(syncedMatch?.supportedThinkingEfforts) &&
    syncedMatch.supportedThinkingEfforts.length > 0
  ) {
    metadata.supportedThinkingEfforts = syncedMatch.supportedThinkingEfforts;
  }
  if (typeof syncedMatch?.defaultThinkingEffort === "string") {
    metadata.defaultThinkingEffort = syncedMatch.defaultThinkingEffort;
  }
}

function copyRegistryThinkingMetadata(metadata: RuntimeModelMeta, registryMatch: any): void {
  if (typeof registryMatch?.supportsReasoning === "boolean") {
    metadata.supportsThinking = registryMatch.supportsReasoning;
  }
  if (Array.isArray(registryMatch?.supportedThinkingEfforts)) {
    metadata.supportedThinkingEfforts = [...registryMatch.supportedThinkingEfforts];
  }
}

function buildRuntimeModelMeta(
  customMatch: any,
  syncedMatch: any,
  registryMatch: any,
  compatOverrideMatch: any
): RuntimeModelMeta {
  const metadata = resolveRuntimeFormats(customMatch, syncedMatch, compatOverrideMatch);
  copyRegistryThinkingMetadata(metadata, registryMatch);
  copySyncedThinkingMetadata(metadata, syncedMatch);
  return metadata;
}

function applyInferredTargetFormat(
  metadata: RuntimeModelMeta,
  syncedMatch: SyncedAvailableModel | undefined,
  registryMatch: unknown,
  providerId: string,
  modelId: string
): void {
  const syncedDeclaresChatEndpoint =
    Array.isArray(syncedMatch?.supportedEndpoints) &&
    syncedMatch.supportedEndpoints.some(
      (ep: unknown) =>
        typeof ep === "string" &&
        (ep === "chat" || ep.includes("chat/completions") || ep.includes("chat-completions"))
    );
  if (!metadata.targetFormat && !syncedDeclaresChatEndpoint && !registryMatch) {
    const inferredTargetFormat = inferGithubUnsyncedTargetFormat(providerId, modelId);
    if (inferredTargetFormat) metadata.targetFormat = inferredTargetFormat;
  }
}

/**
 * #14393: some live/synced catalogs expose an upstream model id that itself
 * contains a "/" (e.g. logfare's "logfare/auto"). parseModel() unconditionally
 * splits the client-addressed model string on the FIRST "/", so a request
 * literally addressed as "logfare/auto" is split into provider "logfare" +
 * model "auto", which never matches the real synced row id "logfare/auto".
 *
 * Try the primary (already-split) synced-catalog match first. When it misses
 * and the caller supplied the pre-split original address, retry the SAME
 * provider's synced catalog using that original string as the candidate id
 * before declaring the model unavailable. This only adds a fallback match —
 * it cannot regress a provider/model combo that already resolves via the
 * primary lookup.
 */
function resolveSyncedMatch(
  providerId: string,
  requestedModelId: string,
  resolvedModelId: string,
  originalModelId: string | undefined,
  syncedModels: unknown
): { match: any; modelId: string } {
  const primaryMatch = findLiveCatalogModelMeta(
    providerId,
    requestedModelId,
    resolvedModelId,
    syncedModels
  );
  if (primaryMatch) return { match: primaryMatch, modelId: resolvedModelId };

  const canFallback = originalModelId !== undefined && originalModelId !== resolvedModelId;
  const fallbackMatch = canFallback ? findSyncedModelMeta(syncedModels, originalModelId) : null;
  if (fallbackMatch) return { match: fallbackMatch, modelId: originalModelId as string };

  return { match: undefined, modelId: resolvedModelId };
}

function resolveGeneratedClaudeEffortVariant(
  providerId: string,
  resolvedModelId: string,
  syncedModels: SyncedAvailableModel[]
): { baseModelId: string; level: string; liveBase: SyncedAvailableModel } | null {
  const suffixStart = resolvedModelId.lastIndexOf("-");
  if (suffixStart <= 0) return null;

  const baseModelId = resolvedModelId.slice(0, suffixStart);
  const level = resolvedModelId.slice(suffixStart + 1);
  const liveBase = syncedModels.find((model) => model.id === baseModelId);
  const bareBase = baseModelId.slice(baseModelId.lastIndexOf("/") + 1);
  if (
    liveBase &&
    shouldExposeClaudeEffortVariants({ id: `${providerId}/${baseModelId}` }) &&
    claudeEffortLevelsFor(providerId, bareBase).includes(level) &&
    !isDisableThinkingLevelVariantsEnabled()
  ) {
    return { baseModelId, level, liveBase };
  }
  return null;
}

async function lookupModelMeta(
  providerId: string,
  modelId: string,
  originalModelId?: string
): Promise<{
  modelId: string;
  metadata: RuntimeModelMeta;
  available: boolean;
  unavailableReason?: string;
}> {
  try {
    const [customModels, liveCatalog, compatOverrides] = await Promise.all([
      getCustomModels(providerId),
      getActiveSyncedCatalog(providerId),
      // #10898 / #7620: model-compat overrides (apiFormat/targetFormat/
      // supportsVision, isHidden, ...) are stored keyed on the id the operator
      // wrote them under. For a no-auth alias the model prefix can resolve to an
      // APIKEY gateway id while the override was written on the sibling no-auth
      // row (see noAuthProviderSiblings.ts). Merge overrides
      // across the provider AND its no-auth sibling ids (requested id first)
      // instead of canonicalizing the low-level compat key, which would break
      // paths that legitimately key on the raw id (e.g. getHiddenModelsByProvider).
      Promise.resolve(
        getNoAuthHydrationProviderIds(providerId).flatMap((id) => getModelCompatOverrides(id))
      ),
    ]);
    const syncedModels = liveCatalog.models;

    // A declared effort suffix folds even when the live catalog lists that
    // full id as its own SKU. An operator custom model of the same id still
    // wins: it is an explicit override, not a catalog accident.
    const foldedDespiteLiveCatalog = findCustomModelMeta(customModels, modelId)
      ? null
      : registryFoldDespiteLiveCatalog(providerId, modelId);
    let { modelId: resolvedModelId, effort } = foldedDespiteLiveCatalog
      ? foldedDespiteLiveCatalog
      : resolveSyncedModelIdAndEffort(providerId, modelId, syncedModels);
    // Short-circuit registry suffix resolution when the raw id is already a direct
    // custom or synced model — otherwise a model literally named
    // `deepseek-v4-flash-low` gets rewritten to `deepseek-v4-flash` + effort `low`
    // and its custom/synced metadata (apiFormat/targetFormat) is dropped (#9485 review).
    if (
      !effort &&
      resolvedModelId === modelId &&
      !findCustomModelMeta(customModels, modelId) &&
      !findSyncedModelMeta(syncedModels, modelId)
    ) {
      const registryResolution = resolveRegistryModelIdAndEffort(providerId, modelId);
      resolvedModelId = registryResolution.modelId;
      effort = registryResolution.effort;
    }
    // Custom models remain explicit operator overrides even when live discovery
    // is authoritative for the provider.
    let customMatch = findCustomModelMeta(customModels, resolvedModelId);
    const syncedResolution = resolveSyncedMatch(
      providerId,
      modelId,
      resolvedModelId,
      originalModelId,
      syncedModels
    );
    resolvedModelId = syncedResolution.modelId;
    let syncedMatch = syncedResolution.match;
    const effortBaseModelId = getRegisteredProviderEffortBaseModelId(providerId, modelId);

    const liveBackedEffortVariant =
      effortBaseModelId !== null && syncedModels.some((model) => model.id === effortBaseModelId);

    // The inverse: a registered base whose live catalog lists only per-effort
    // variants (agy). The caller's own effort decides the level, so the bare id
    // must resolve instead of failing against the authoritative variant rows.
    const liveEffortBase =
      !effort &&
      syncedModels.some(
        (model) =>
          model.id !== resolvedModelId &&
          getRegisteredProviderEffortBaseModelId(providerId, model.id) === resolvedModelId
      );

    let available =
      !liveCatalog.authoritative ||
      Boolean(customMatch || syncedMatch || liveBackedEffortVariant || liveEffortBase);

    // The catalog can generate Claude tiers even when the live row declares none.
    // Only try those tiers after the existing literal and declared tier lookups miss.
    const generatedVariant =
      !available && !effort
        ? resolveGeneratedClaudeEffortVariant(providerId, resolvedModelId, syncedModels)
        : null;
    if (generatedVariant) {
      const { baseModelId, level, liveBase } = generatedVariant;
      resolvedModelId = baseModelId;
      effort = level;
      syncedMatch = liveBase;
      customMatch = findCustomModelMeta(customModels, baseModelId);
      available = true;
    }

    const registryMatch = findRegistryModel(providerId, resolvedModelId);
    const compatOverrideMatch = Array.isArray(compatOverrides)
      ? compatOverrides.find((m) => m.id === resolvedModelId || m.id === modelId)
      : undefined;
    const metadata = buildRuntimeModelMeta(
      customMatch,
      syncedMatch,
      registryMatch,
      compatOverrideMatch
    );
    if (effort) metadata.resolvedThinkingEffort = effort;
    applyInferredTargetFormat(metadata, syncedMatch, registryMatch, providerId, resolvedModelId);

    const chatAvailable = isChatAvailable(available, providerId, resolvedModelId, syncedMatch);
    // Tell the caller WHY a live-catalog provider refused the id: a registered
    // model the account lacks is a plan/tier restriction, not a typo.
    const offeredIds = syncedModels
      .map((model) => model.id)
      .filter(Boolean)
      .slice(0, 10);
    const offeredText = offeredIds.length > 0 ? offeredIds.join(", ") : "no chat models";
    const unavailableReason =
      chatAvailable || !liveCatalog.authoritative
        ? undefined
        : registryMatch
          ? `It is a known ${providerId} model, but this account's live catalog reports it disabled (usually a paid-plan restriction). The account offers: ${offeredText}.`
          : `The account's live catalog only offers: ${offeredText}.`;
    return { modelId: resolvedModelId, metadata, available: chatAvailable, unavailableReason };
  } catch {
    return { modelId, metadata: {}, available: isChatAvailable(true, providerId, modelId) };
  }
}

/** A batch-only Cheaper Inference id is not routable for chat (KEA-9952). */
function isChatAvailable(
  available: boolean,
  providerId: string,
  modelId: string,
  syncedMatch?: { supportedInApi?: boolean } | null
): boolean {
  return (
    available &&
    !isUnverifiedCheaperInferenceBatchVariant(providerId, {
      id: modelId,
      supportedInApi: syncedMatch?.supportedInApi,
    })
  );
}

/**
 * When a custom provider node is matched by its raw internal `node.id` (e.g. a combo
 * step addressing `<connId>/...` — see #2778), `parsed.model` was never split on the
 * node's own identifiers, unlike the alias-addressing path where `parseModel` already
 * strips the prefix. If the caller naively concatenates routing segments with the raw
 * model id, the resulting model string carries redundant leading segments that the
 * upstream provider does not recognize, causing deterministic 404s (retried).
 *
 * Observed in production traffic: `<connId>/<connId>/<model>` — requests addressed
 * by the node's internal id (#2778) left a second `<connId>/` segment in parsed.model
 * that the historical strip (prefix alone, #6772) never saw, and the composite went
 * upstream verbatim. We now shed ANY of the matched node's routing identifiers (prefix AND internal id), repeatedly, until stable.
 * A legitimate namespace different from these identifiers is untouched (#493);
 * an operator naming their prefix identically to one of their catalog namespaces
 * sees that namespace shed — accepted limitation, precedent #6772.
 */
function stripRedundantNodeRoutingSegments(model: string, routingIds: unknown[]): string {
  let out = model;
  let changed = true;
  while (changed) {
    changed = false;
    for (const seg of routingIds) {
      if (typeof seg !== "string" || !seg) continue;
      const redundant = `${seg}/`;
      if (out.startsWith(redundant)) {
        out = out.slice(redundant.length);
        changed = true;
      }
    }
  }
  return out;
}

/**
 * Get full model info (parse or resolve)
 */
export async function getModelInfo(modelStr) {
  // Reject the raw common-provider identity before compatible-node lookup or
  // stripModelPrefix can erase/remap it. Ordinary bare model aliases remain
  // operator-owned; the two retired bare ids are intentionally blocked.
  assertCommonChatGptWebModelAvailable(modelStr);
  const parsed = parseModel(modelStr);
  // Fail before compatible-node lookup and stripModelPrefix can erase or remap
  // a retired provider identity. Executor/auth tombstones are later defenses;
  // they cannot see the original prefix after either remapping path.
  assertRuntimeProviderAvailable(parsed.providerAlias);
  assertRuntimeProviderAvailable(parsed.provider);
  const { extendedContext } = parsed;

  // Fail closed before a custom compatible node or stripModelPrefix can reinterpret
  // an exact retired provider id/alias as an unrelated live provider.
  assertMicrosoftDesignerWebProviderAvailable(parsed.providerAlias || parsed.provider);

  const assertResolvedModelAvailable = (info: any) => {
    assertCommonChatGptWebProviderAvailable(info?.provider);
    return info;
  };

  const attachRuntimeModelMeta = async (info: any) => {
    assertResolvedModelAvailable(info);
    if (!info?.provider || !info?.model) return info;

    const providerId = String(info.provider);
    const requestedModelId = String(info.model);
    const { modelId, metadata, available, unavailableReason } = await lookupModelMeta(
      providerId,
      requestedModelId,
      modelStr
    );

    if (!available) {
      return {
        provider: null,
        model: requestedModelId,
        extendedContext: info.extendedContext,
        errorType: "model_not_found",
        errorMessage: `Model '${requestedModelId}' is not available in the active live catalog for provider '${providerId}'.${unavailableReason ? ` ${unavailableReason}` : ""}`,
      };
    }

    const resolvedInfo = modelId !== info.model ? { ...info, model: modelId } : info;

    return Object.keys(metadata).length > 0 ? { ...resolvedInfo, ...metadata } : resolvedInfo;
  };

  // Check custom provider nodes first (for both alias and non-alias formats)
  if (parsed.providerAlias || parsed.provider) {
    // Ensure prefixToCheck is always a concise identifier, not a full model string
    const prefixToCheck = parsed.providerAlias || parsed.provider;

    // New nodes still cannot claim reserved prefixes. Persisted legacy nodes
    // keep a live builtin's prefix only while it has no active configured
    // connections (#17278). Retirement guards above always run first.
    const isReservedPrefix =
      typeof prefixToCheck === "string" && getReservedProviderPrefixes().has(prefixToCheck);

    if (!isReservedPrefix || (await canGrandfatherProviderPrefix(prefixToCheck))) {
      // Check OpenAI Compatible nodes
      // Match by node.prefix (user-defined alias) OR node.id (internal UUID id stored by
      // combo steps), so that combo targets using the internal node id still resolve
      // correctly (#2778).
      const openaiNodes = await getCachedProviderNodes({ type: "openai-compatible" });
      const matchedOpenAI = openaiNodes.find(
        (node) => node.prefix === prefixToCheck || node.id === prefixToCheck
      );
      if (matchedOpenAI) {
        const normalizedModel = stripRedundantNodeRoutingSegments(parsed.model as string, [
          matchedOpenAI.prefix,
          matchedOpenAI.id,
        ]);
        const { modelId, metadata } = await lookupModelMeta(
          matchedOpenAI.id as string,
          normalizedModel
        );
        return assertResolvedModelAvailable({
          provider: matchedOpenAI.id,
          model: modelId,
          extendedContext,
          ...metadata,
        });
      }

      // Check Anthropic Compatible nodes
      const anthropicNodes = await getCachedProviderNodes({ type: "anthropic-compatible" });
      const matchedAnthropic = anthropicNodes.find(
        (node) => node.prefix === prefixToCheck || node.id === prefixToCheck
      );
      if (matchedAnthropic) {
        const normalizedModel = stripRedundantNodeRoutingSegments(parsed.model as string, [
          matchedAnthropic.prefix,
          matchedAnthropic.id,
        ]);
        const { modelId, metadata } = await lookupModelMeta(
          matchedAnthropic.id as string,
          normalizedModel
        );
        return assertResolvedModelAvailable({
          provider: matchedAnthropic.id,
          model: modelId,
          extendedContext,
          ...metadata,
        });
      }
    }

    // stripModelPrefix: if enabled, strip provider prefix and re-resolve
    // the bare model name using existing heuristics (claude-* → anthropic, etc.)
    try {
      const settings = await getCachedSettings();
      if (settings.stripModelPrefix === true) {
        const strippedResult = await getModelInfoCore(parsed.model, getCombinedModelAliases);
        return assertResolvedModelAvailable({ ...strippedResult, extendedContext });
      }
    } catch {
      // If settings read fails, fall through to normal resolution
    }
  }

  if (!parsed.isAlias) {
    return await attachRuntimeModelMeta(await getModelInfoCore(modelStr, null));
  }

  return await attachRuntimeModelMeta(await getModelInfoCore(modelStr, getCombinedModelAliases));
}

export async function getModelInfoOrRetirementResponse(modelId: string) {
  try {
    return await getModelInfo(modelId);
  } catch (error) {
    if (isMicrosoftDesignerWebProviderRetiredError(error)) {
      return { error: errorResponse(HTTP_STATUS.GONE, error.message) };
    }
    if (isRuntimeProviderRetirementError(error)) {
      return {
        error: errorResponse(error.status, error.message, {
          type: "provider_error",
          code: error.code,
        }),
      };
    }
    if (isCommonChatGptWebRetirementError(error)) {
      return { error: commonChatGptWebRetirementResponse() };
    }
    throw error;
  }
}

function hasComboModels(models: unknown): boolean {
  return Array.isArray(models) && models.length > 0;
}

/**
 * Check if model is a combo and return the full combo object
 * @returns {Promise<Object|null>} Full combo object or null if not a combo
 */
export async function getCombo(modelStr) {
  if (typeof modelStr !== "string" || isBuiltInAutoRoute(modelStr)) return null;
  if (isReservedComboName(modelStr)) return getStoredAutoComboByName(modelStr);
  // Try exact match first (supports combos actually named "combo/ANY")
  let combo = await getCachedComboByName(modelStr);
  if (hasComboModels(combo?.models)) {
    return combo;
  }

  // Fallback: Strip combo/ prefix if present
  if (modelStr.startsWith("combo/")) {
    const nameToSearch = modelStr.substring(6);
    combo = await getCachedComboByName(nameToSearch);
    if (hasComboModels(combo?.models)) {
      return combo;
    }
  }

  // #4446: the opencode-plugin publishes combos as ModelV2 `id: combo.id`, and
  // the OpenCode `--model` dispatch path forwards a lowercased bare slug. The
  // exact, case-sensitive name match above misses both a combo addressed by its
  // stored id (UUID/slug) and a lowercased display name (e.g. "master-light" for
  // a combo named "MASTER-LIGHT"). These two fallbacks only run after the exact
  // match fails, so they never re-route a combo that already resolves today.
  combo = await getComboById(modelStr);
  if (hasComboModels(combo?.models)) {
    return combo;
  }

  combo = await getComboByNameInsensitive(modelStr);
  if (hasComboModels(combo?.models)) {
    return combo;
  }

  return await getComboByClientNamespacedName(modelStr);
}

/**
 * True when `segment` names a provider the router would dispatch to: a built-in
 * registry id/alias (incl. retired tombstones), a provider-catalog id/alias, a manual
 * alias (`xiaomi`, `llamacpp`, …) or a custom compatible-node prefix/internal id.
 * Compared as typed and lowercased, so `OpenAI/…` is still treated as a provider pin.
 */
async function isKnownProviderSegment(segment: string): Promise<boolean> {
  const candidates = Array.from(new Set([segment, segment.toLowerCase()]));
  const reserved = getReservedProviderPrefixes();
  for (const candidate of candidates) {
    if (reserved.has(candidate)) return true;
    if (getProviderByAlias(candidate)) return true;
    if (resolveProviderAlias(candidate) !== candidate) return true;
  }
  const nodes = await getCachedProviderNodes();
  return nodes.some(
    (node) =>
      !!node && candidates.some((candidate) => node.prefix === candidate || node.id === candidate)
  );
}

/**
 * Last-resort combo lookup for client-namespaced names (`<namespace>/<comboName>`):
 * clients such as OpenCode register an OmniRoute combo under their own provider key
 * and send `<thatKey>/<comboName>`. The bare name (after the last `/`) is tried only
 * when NO namespace segment is a known provider and the full string is not a
 * catalogued model id — an explicit `provider/model` pin always reaches the provider,
 * even when a combo shares the model's bare name (#6940 per-model fallback combos).
 * `combo/<name>` or a model-combo mapping remain the way to target a combo under a
 * provider-named namespace.
 */
async function getComboByClientNamespacedName(modelStr: unknown) {
  if (typeof modelStr !== "string") return null;
  const lastSlash = modelStr.lastIndexOf("/");
  if (lastSlash <= 0) return null;
  const baseName = modelStr.slice(lastSlash + 1).trim();
  if (!baseName) return null;
  if (isKnownCatalogModelId(modelStr)) return null;

  const namespaceSegments = modelStr
    .slice(0, lastSlash)
    .split("/")
    .map((segment) => segment.trim())
    .filter(Boolean);
  if (namespaceSegments.length === 0) return null;
  for (const segment of namespaceSegments) {
    if (await isKnownProviderSegment(segment)) return null;
  }

  let combo = await getCachedComboByName(baseName);
  if (!combo || !Array.isArray(combo.models) || combo.models.length === 0) {
    combo = await getComboByNameInsensitive(baseName);
  }
  if (combo && Array.isArray(combo.models) && combo.models.length > 0) {
    console.info(`[MODEL] "${modelStr}" → combo "${combo.name}" (client namespace stripped)`);
    return combo;
  }
  return null;
}

/**
 * Check if model matches a combo by name OR by model-combo mapping pattern.
 * This augments getCombo() with glob-based model-to-combo resolution (#563).
 *
 * Resolution order:
 * 1. Exact combo name match (existing behavior)
 * 2. Model-combo mapping pattern match (new — glob patterns by priority)
 * 3. null (no combo — single-model request)
 */
export async function getComboForModel(modelStr) {
  if (typeof modelStr !== "string") return null;
  if (isReservedComboName(modelStr)) return resolveStoredAutoCombo(modelStr);
  // 1. Existing behavior — exact combo name match
  let combo = await getCombo(modelStr);
  if (combo) return combo;

  // Client context tags are ignored only after exact lookup, preserving literal
  // combo names such as "Claude [1m]" while allowing "Claude[500k]" to use "Claude".
  const baseModelStr = stripContextWindowSuffix(modelStr);
  if (baseModelStr && baseModelStr !== modelStr) {
    if (isReservedComboName(baseModelStr)) return null;
    combo = await getCombo(baseModelStr);
    if (combo) return combo;
  }

  // 2. NEW — check model-combo mappings table (pattern match)
  try {
    const { resolveComboForModel } = await import("@/lib/db/modelComboMappings");
    const mapped = await resolveComboForModel(baseModelStr || modelStr);
    if (mapped && (mapped as any).models?.length > 0) {
      return mapped;
    }
  } catch {
    // If the mappings table doesn't exist yet (pre-migration), continue gracefully
  }

  return null;
}

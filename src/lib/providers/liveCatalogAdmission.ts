/**
 * The admission rule of the live-catalog gate, shared by request dispatch
 * (`src/sse/services/model.ts::lookupModelMeta`) and the provider dashboard
 * (`mergeProviderModelListing` → "Not in live catalog" badge) so the two cannot drift.
 *
 * Both sides read the same catalog: `getActiveSyncedCatalog(providerId)` with its default
 * `includeCustomModels = true`, i.e. operator custom rows are part of the catalog and of
 * its authority decision. The dashboard receives that catalog's `authoritative` flag and
 * model ids and admission metadata from `GET /api/synced-available-models` (`liveCatalog`).
 */

import { isUnverifiedCheaperInferenceBatchVariant } from "@omniroute/open-sse/config/providers/registry/cheaperinference/modelPolicy";
import {
  claudeEffortLevelsFor,
  shouldExposeClaudeEffortVariants,
} from "@omniroute/open-sse/utils/claudeEffortVariants";
import { getRegisteredProviderEffortBaseModelId } from "@omniroute/open-sse/utils/registeredEffortVariants";

/** Authority + membership of the runtime live catalog for one provider. */
export type LiveCatalogGate = {
  authoritative: boolean;
  modelIds: readonly string[];
  chatVerifiedBatchModelIds?: readonly string[];
  disableThinkingLevelVariants?: boolean;
};

function readModelIds(ids: unknown[]): string[] {
  return ids.filter((id): id is string => typeof id === "string");
}

/** Parse the route's `liveCatalog`; a malformed value yields `undefined` (no server gate). */
export function readLiveCatalogGate(value: unknown): LiveCatalogGate | undefined {
  if (!value || typeof value !== "object") return undefined;
  const { authoritative, modelIds, chatVerifiedBatchModelIds, disableThinkingLevelVariants } =
    value as Partial<Record<keyof LiveCatalogGate, unknown>>;
  if (typeof authoritative !== "boolean" || !Array.isArray(modelIds)) return undefined;
  return {
    authoritative,
    modelIds: readModelIds(modelIds),
    ...(Array.isArray(chatVerifiedBatchModelIds)
      ? { chatVerifiedBatchModelIds: readModelIds(chatVerifiedBatchModelIds) }
      : {}),
    ...(typeof disableThinkingLevelVariants === "boolean" ? { disableThinkingLevelVariants } : {}),
  };
}

export type LiveCatalogAdmissionInput = {
  providerId: string;
  /** The id as requested (registered effort variants are resolved from it). */
  modelId: string;
  /** The id and effort after dispatch's literal, alias and declared-effort lookups. */
  resolvedModelId?: string;
  resolvedThinkingEffort?: string | null;
  authoritative: boolean;
  /** Membership test against the runtime catalog (custom rows included). */
  catalogContains: (modelId: string) => boolean;
  /** An operator custom model matches the (resolved) id. */
  customMatch: boolean;
  /**
   * A catalog row matches the (resolved) id. Dispatch passes its alias-aware match;
   * when omitted, plain membership of `modelId` is used.
   */
  syncedMatch?: boolean;
  /** Chat verification on dispatch's alias-aware match, when supplied. */
  supportedInApi?: boolean;
  /** Chat verification on a catalog row matched by its exact id. */
  catalogSupportsInApi?: (modelId: string) => boolean;
  /** The effective server flag, read only if an eligible generated variant is found. */
  disableThinkingLevelVariants?: () => boolean;
};

function admitsModelBeforeGeneratedEffort(input: LiveCatalogAdmissionInput): boolean {
  if (!input.authoritative) return true;
  if (input.customMatch) return true;
  if (input.syncedMatch ?? input.catalogContains(input.resolvedModelId ?? input.modelId)) {
    return true;
  }
  const effortBase = getRegisteredProviderEffortBaseModelId(input.providerId, input.modelId);
  return effortBase !== null && input.catalogContains(effortBase);
}

function resolveGeneratedClaudeEffortVariant(input: LiveCatalogAdmissionInput, modelId: string) {
  if (input.resolvedThinkingEffort) return null;
  const suffixStart = modelId.lastIndexOf("-");
  if (suffixStart <= 0) return null;

  const baseModelId = modelId.slice(0, suffixStart);
  const level = modelId.slice(suffixStart + 1);
  const bareBase = baseModelId.slice(baseModelId.lastIndexOf("/") + 1);
  if (
    input.catalogContains(baseModelId) &&
    shouldExposeClaudeEffortVariants({ id: `${input.providerId}/${baseModelId}` }) &&
    claudeEffortLevelsFor(input.providerId, bareBase).includes(level) &&
    !input.disableThinkingLevelVariants?.()
  ) {
    return { baseModelId, level };
  }
  return null;
}

/**
 * Apply the live catalog and chat admission rules. Generated Claude tiers are a
 * fallback after literal and declared-tier lookups. Dispatch can use the resolved
 * base and effort to hydrate its runtime metadata.
 */
export function liveCatalogAdmitsModel(
  input: LiveCatalogAdmissionInput,
  onGeneratedVariant?: (baseModelId: string, level: string) => void
): boolean {
  const modelId = input.resolvedModelId ?? input.modelId;
  const admitted = admitsModelBeforeGeneratedEffort(input);
  const variant = admitted ? null : resolveGeneratedClaudeEffortVariant(input, modelId);
  if (!admitted && !variant) return false;

  if (variant) onGeneratedVariant?.(variant.baseModelId, variant.level);
  const chatModelId = variant?.baseModelId ?? modelId;
  const supportedInApi = variant ? undefined : input.supportedInApi;
  return !isUnverifiedCheaperInferenceBatchVariant(input.providerId, {
    id: chatModelId,
    supportedInApi: supportedInApi ?? input.catalogSupportsInApi?.(chatModelId),
  });
}

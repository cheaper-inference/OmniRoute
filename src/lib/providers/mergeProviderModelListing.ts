import { GPT_6_3_ASTRA } from "@omniroute/open-sse/config/gpt62Models.ts";
/**
 * Pure merge of registry / synced / custom model rows for the provider detail
 * dashboard (and thus Test All targets). Server-confirmed authoritative catalogs
 * exclude retired static/imported rows while preserving operator-owned models.
 */

import { providerUsesAuthoritativeLiveCatalog } from "@omniroute/open-sse/config/providerRegistry";
import { appendSyncedEffortVariants } from "@omniroute/open-sse/utils/syncedEffortVariants";
import { ensureCursorAutoCatalogEntry } from "@/lib/providerModels/cursorAutoCatalog";
import { liveCatalogAdmitsModel, type LiveCatalogGate } from "@/lib/providers/liveCatalogAdmission";
import { mergeModelsWithCustomPrecedence } from "@/lib/providers/modelMetadataPrecedence";
import {
  isDiscoveryImportedCustomSource,
  providerIsCursor,
  providerUsesCuratedModelsOnly,
  providerUsesExclusiveSyncedListing,
} from "@/lib/providers/modelListingCapability";

export type ProviderListingModel = {
  id: string;
  name?: string;
  source?: string;
  [key: string]: unknown;
};

/** Apply the same membership rule to compatible/passthrough rows, including alias-only rows. */
export function filterUnavailableModelRows<T extends { modelId: string }>(
  rows: T[],
  syncedModels: Array<{ id?: string }>,
  customModels: Array<{ id?: string; source?: string }>,
  authoritative: boolean
): T[] {
  if (!authoritative) return rows;
  const allowed = new Set([
    ...syncedModels.map((model) => model.id),
    ...customModels.filter((model) => model.source !== "imported").map((model) => model.id),
  ]);
  return rows.filter((row) => allowed.has(row.modelId));
}

export type MergeProviderModelListingInput = {
  providerId: string;
  registryModels: Array<{ id: string; name?: string }>;
  syncedModels: Array<{ id: string; name?: string; [key: string]: unknown }>;
  customModels: Array<{ id: string; name?: string; source?: string; [key: string]: unknown }>;
  usesCuratedModelsOnly?: boolean;
  syncedCatalogAuthoritative?: boolean;
  /**
   * The runtime live-catalog gate (`liveCatalog` of GET /api/synced-available-models:
   * authority and admission metadata from `getActiveSyncedCatalog(providerId)` with custom rows).
   * Drives only the `liveCatalogMissing` flag — never which rows are listed.
   */
  liveCatalog?: LiveCatalogGate;
};

function normalizeCustomSource(source: unknown): "imported" | "custom" {
  return source === "imported" ? "imported" : "custom";
}

/**
 * The gate the `liveCatalogMissing` flag applies. The server's runtime gate wins; an
 * explicit non-authoritative listing without it fails open like dispatch does. Only
 * callers with no server state at all infer authority from a non-empty synced catalog.
 */
function resolveLiveCatalogGate(
  input: MergeProviderModelListingInput,
  synced: Array<{ id: string }>,
  custom: Array<{ id: string }>
): LiveCatalogGate {
  if (input.liveCatalog) return input.liveCatalog;
  if (input.syncedCatalogAuthoritative === false) return { authoritative: false, modelIds: [] };
  return {
    authoritative: synced.length > 0 && providerUsesAuthoritativeLiveCatalog(input.providerId),
    modelIds: [...synced, ...custom].map((model) => model.id),
  };
}

/**
 * Registry rows of the registry-first listing. Mirrors the runtime gate in
 * `src/sse/services/model.ts::lookupModelMeta` (same `liveCatalogAdmitsModel` rule, same
 * catalog): a built-in model the authoritative live catalog does not serve is rejected at
 * request time ("not available in the active live catalog"). Listing it unflagged made
 * the dashboard show (and Test All run) a model that can never succeed. The row stays
 * listed (registry-first merge is an upstream contract) but is flagged
 * `liveCatalogMissing` so the UI can warn. Custom rows stay explicit operator overrides.
 */
function buildBuiltInRows(
  input: MergeProviderModelListingInput,
  synced: MergeProviderModelListingInput["syncedModels"],
  custom: MergeProviderModelListingInput["customModels"]
): ProviderListingModel[] {
  const syncedById = new Map(synced.map((model) => [model.id, model]));
  const gate = resolveLiveCatalogGate(input, synced, custom);
  const catalogIds = new Set(gate.modelIds);
  const verifiedBatchIds = gate.chatVerifiedBatchModelIds
    ? new Set(gate.chatVerifiedBatchModelIds)
    : undefined;
  const customIds = new Set(custom.map((model) => model.id));
  const isServedByLiveCatalog = (modelId: string): boolean =>
    liveCatalogAdmitsModel({
      providerId: input.providerId,
      modelId,
      authoritative: gate.authoritative,
      catalogContains: (id) => catalogIds.has(id),
      customMatch: customIds.has(modelId),
      catalogSupportsInApi: (id) =>
        verifiedBatchIds?.has(id) ?? syncedById.get(id)?.supportedInApi === true,
      disableThinkingLevelVariants: () => gate.disableThinkingLevelVariants === true,
    });

  return input.registryModels.map((model) => ({
    ...model,
    ...(input.providerId === "codex" ? syncedById.get(model.id) : {}),
    source: "system",
    ...(isServedByLiveCatalog(model.id) ? {} : { liveCatalogMissing: true }),
  }));
}

// "manual" and "endpoint-override" rows enter the merge as stored, so a synthetic override of
// a discovered row keeps "imported" (#21284); whatever is left of them lists as "custom".
function customSourceForMerge(source: unknown): string {
  return source === "manual" || source === "endpoint-override"
    ? source
    : normalizeCustomSource(source);
}

function finishCustomSource(model: ProviderListingModel): ProviderListingModel {
  return model.source === "manual" || model.source === "endpoint-override"
    ? { ...model, source: "custom" }
    : model;
}

function dedupeById(models: ProviderListingModel[]): ProviderListingModel[] {
  const deduped = new Map<string, ProviderListingModel>();
  for (const m of models) {
    if (m.id && !deduped.has(m.id)) deduped.set(m.id, m);
  }
  return Array.from(deduped.values());
}

function visibleCodexModel(model: ProviderListingModel) {
  return (
    model.id !== GPT_6_3_ASTRA || (model.visibility !== "hide" && model.supportedInApi !== false)
  );
}

function codexVariants(models: ProviderListingModel[]) {
  return appendSyncedEffortVariants(
    models.filter(visibleCodexModel).map((model) => ({ ...model, owned_by: "codex" }))
  );
}

function visibleLiveAstra(model?: ProviderListingModel) {
  return model?.discoverySource === "live" && visibleCodexModel(model);
}

export function mergeProviderModelListing(
  input: MergeProviderModelListingInput
): ProviderListingModel[] {
  const curated =
    input.usesCuratedModelsOnly === true || providerUsesCuratedModelsOnly(input.providerId);
  const synced = curated ? [] : input.syncedModels.filter((m) => m?.id);
  // Curated only means "no upstream discovery endpoint" — the registry catalog is the
  // whole lineup and there is nothing to sync. It does NOT mean the operator may not add
  // ids by hand, so operator rows are kept for every provider (#18018); only rows a
  // discovery sync imported are dropped on a curated provider (#8451).
  const custom = input.customModels.filter(
    (m) => m?.id && !(curated && isDiscoveryImportedCustomSource(m.source))
  );

  const exclusive =
    !curated &&
    (input.syncedCatalogAuthoritative ??
      (providerUsesExclusiveSyncedListing(input.providerId) && synced.length > 0));

  if (exclusive) {
    const cursor = providerIsCursor(input.providerId);
    const registryById = new Map(input.registryModels.map((model) => [model.id, model]));
    const liveModels = synced.map((model) => ({
      ...(registryById.get(model.id) || {}),
      ...model,
      id: model.id,
      name: model.name || model.id,
      owned_by: cursor ? "cursor" : input.providerId,
      source: "imported",
    }));
    const withAuto =
      cursor && liveModels.length > 0 ? ensureCursorAutoCatalogEntry(liveModels) : liveModels;
    const liveIds = new Set(withAuto.map((model) => model.id));
    const normalizedCustom = custom
      .filter((model) => model.source !== "imported" || liveIds.has(model.id))
      .map((model) => ({
        ...model,
        id: model.id,
        name: model.name || model.id,
        source: customSourceForMerge(model.source),
      }));
    const exclusiveMerged = dedupeById(
      mergeModelsWithCustomPrecedence(withAuto, normalizedCustom)
    ).map(finishCustomSource);
    // Codex is exclusive since #15132, but the tier variants #13224 derives from the
    // account's own discovered reasoning levels are live data, not static aliases:
    // keep them, as /v1/models does.
    return input.providerId === "codex" ? codexVariants(exclusiveMerged) : exclusiveMerged;
  }

  const syncedById = new Map(synced.map((model) => [model.id, model]));
  const builtInModels = buildBuiltInRows(input, synced, custom).filter(
    (model) =>
      input.providerId !== "codex" ||
      model.id !== GPT_6_3_ASTRA ||
      visibleLiveAstra(syncedById.get(model.id))
  );
  const registryIds = new Set(builtInModels.map((model) => model.id));
  const syncedExtras = synced
    .filter((model) => model.id && !registryIds.has(model.id))
    .map((model) => ({
      ...model,
      id: model.id,
      name: model.name || model.id,
      source: "imported",
    }));
  const normalizedCustom = custom.map((model) => ({
    ...model,
    id: model.id,
    name: model.name || model.id,
    source: customSourceForMerge(model.source),
  }));

  const merged = dedupeById(
    mergeModelsWithCustomPrecedence([...builtInModels, ...syncedExtras], normalizedCustom)
  ).map(finishCustomSource);
  return input.providerId === "codex" ? codexVariants(merged) : merged;
}

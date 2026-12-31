"use client";
/**
 * CompatibleModelsSection — Issue #3501 Phase 1e
 *
 * Extracted from ProviderDetailPageClient.tsx. Renders the models panel for
 * compatible providers (OpenAI-compat, Anthropic-compat, CC-compat, OpenRouter).
 *
 * Never imports from ProviderDetailPageClient.
 */
import React, { useState, useCallback, useMemo } from "react";
import { filterUnavailableModelRows } from "@/lib/providers/mergeProviderModelListing";
import {
  sortModelsFreeFirst,
  isModelFreeBadge,
  stripProviderQualifier,
} from "@/shared/utils/freeModels";
import { Button, Input } from "@/shared/components";
import {
  matchesModelCatalogQuery,
  normalizeModelCatalogSource,
} from "@/shared/utils/modelCatalogSearch";
import { resolveManagedModelAlias } from "@/shared/utils/providerModelAliases";
import { useNotificationStore } from "@/store/notificationStore";
import {
  buildCompatMap,
  getDisplayModelAlias,
  providerText,
  resolveModelNoLogOverride,
  type CompatModelRow,
} from "../providerPageHelpers";
import { ModelVisibilityToolbar } from "./ModelRow";
import { filterServices, type ServiceCatalog } from "../../providerServiceCatalog";
import ServiceModelGroups from "./ServiceModelGroups";
import CompatibleModelImportModal from "./CompatibleModelImportModal";
import { useStrictFreeBadge } from "./useStrictFreeBadge";
import { useModelVisionOverrides } from "../hooks/useModelVisionOverrides";
import { useModelOutputOverrides } from "../hooks/useModelOutputOverrides";
import PassthroughModelRow, { type PassthroughModelRowProps } from "./PassthroughModelRow";
import { useProviderContextOverrides } from "../hooks/useProviderContextOverrides";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

export type CompatibleModelsSaveFlags = {
  normalizeToolCallId?: boolean;
  preserveDeveloperRole?: boolean;
  preserveOpenAIDeveloperRole?: boolean;
  isHidden?: boolean;
};

export interface CompatibleModelsSectionProps {
  services?: ServiceCatalog;
  providerStorageAlias: string;
  providerDisplayAlias: string;
  modelAliases: Record<string, string>;
  /** model id → combo names that reference it, for the "used in combo" badge. */
  comboUsage?: Record<string, string[]>;
  availableModels?: CompatModelRow[];
  syncedCatalogAuthoritative?: boolean;
  customModels?: CompatModelRow[];
  modelCompatOverrides?: Array<CompatModelRow & { id: string }>;
  fallbackModels?: CompatModelRow[];
  endpointAdapters?: Record<string, "available" | "unavailable" | "unknown">;
  allowImport: boolean;
  description: string;
  inputLabel: string;
  inputPlaceholder: string;
  copied?: string;
  onCopy: (text: string, key: string) => void;
  onSetAlias: (modelId: string, alias: string, providerStorageAlias?: string) => Promise<void>;
  onDeleteAlias: (alias: string) => void;
  connections: { id?: string; isActive?: boolean }[];
  isAnthropic?: boolean;
  onImportWithProgress: (connectionId: string) => Promise<void>;
  t: (key: string, values?: Record<string, unknown>) => string;
  effectiveModelNormalize: (alias: string) => boolean;
  effectiveModelPreserveDeveloper: (alias: string) => boolean;
  getUpstreamHeadersRecord: (modelId: string, protocol: string) => Record<string, string>;
  saveModelCompatFlags: (modelId: string, flags: CompatibleModelsSaveFlags) => Promise<void>;
  compatSavingModelId?: string;
  onModelsChanged?: () => void;
  isModelHidden: (modelId: string) => boolean;
  onToggleHidden: (modelId: string, hidden: boolean) => Promise<void>;
  onBulkToggleHidden: (modelIds: string[], hidden: boolean) => Promise<void>;
  bulkTogglePending?: boolean;
  togglingModelId?: string | null;
  onTestModel?: (modelId: string, fullModel: string) => Promise<void>;
  modelTestStatus?: Record<string, "ok" | "error" | "quota" | null>;
  testingModelId?: string | null;
  onTestAll?: (targets: Array<{ modelId: string; fullModel: string }>) => Promise<void>;
  testingAll?: boolean;
  testProgress?: { done: number; total: number } | null;
  autoHideFailed?: boolean;
  onAutoHideFailedChange?: (v: boolean) => void;
}

function resolveCompatibleEndpointInfo(params: {
  modelId: string;
  availableModels: CompatModelRow[];
  selected: CompatModelRow | undefined;
  fallbackModels: CompatModelRow[];
  onModelsChanged?: () => void;
  endpointAdapters: Record<string, "available" | "unavailable" | "unknown">;
}) {
  const { modelId, availableModels, selected, fallbackModels, onModelsChanged, endpointAdapters } =
    params;
  const discovered = availableModels.find((row) => row.id === modelId);
  const catalog = fallbackModels.find((row) => row.id === modelId);
  // Endpoint list and provenance come from the SAME row: mixing
  // a discovered list with a registry row's absent provenance
  // rendered a declared card as "Assumed".
  const endpointSource = selected?.supportedEndpoints?.length
    ? selected
    : discovered?.supportedEndpoints?.length
      ? discovered
      : catalog?.supportedEndpoints?.length
        ? catalog
        : undefined;
  return {
    supportedEndpoints: endpointSource?.supportedEndpoints,
    endpointCapabilitySource: endpointSource?.endpointCapabilitySource,
    discoveredEndpoints: discovered?.supportedEndpoints,
    resettable: Boolean(discovered && selected?.endpointCapabilitySource === "operator"),
    onChanged: onModelsChanged,
    adapterStatuses: endpointAdapters,
  };
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function CompatibleModelsSection({
  providerStorageAlias,
  providerDisplayAlias,
  modelAliases,
  comboUsage,
  availableModels = [],
  syncedCatalogAuthoritative = false,
  customModels = [],
  modelCompatOverrides,
  fallbackModels = [],
  endpointAdapters = {},
  description,
  inputLabel,
  inputPlaceholder,
  copied,
  onCopy,
  onSetAlias,
  onDeleteAlias,
  connections,
  isAnthropic,
  onImportWithProgress,
  t,
  effectiveModelNormalize,
  effectiveModelPreserveDeveloper,
  getUpstreamHeadersRecord,
  saveModelCompatFlags,
  compatSavingModelId,
  onModelsChanged,
  allowImport,
  isModelHidden,
  onToggleHidden,
  onBulkToggleHidden,
  bulkTogglePending,
  togglingModelId,
  onTestModel,
  modelTestStatus,
  testingModelId,
  onTestAll,
  testingAll,
  testProgress,
  autoHideFailed,
  onAutoHideFailedChange,
  services,
}: CompatibleModelsSectionProps) {
  const [newModel, setNewModel] = useState("");
  const [adding, setAdding] = useState(false);
  const [importing, setImporting] = useState(false);
  const [previewConnectionId, setPreviewConnectionId] = useState<string | null>(null);
  const [modelFilter, setModelFilter] = useState("");
  const [visibilityFilter, setVisibilityFilter] = useState<"all" | "visible" | "hidden">("all");
  const [freeFilter, setFreeFilter] = useState<"all" | "free" | "paid">("all");
  const [sortFreeFirst, setSortFreeFirst] = useState(false);

  const notify = useNotificationStore();
  const outputOverrides = useModelOutputOverrides(providerStorageAlias, t);
  const visionOverrides = useModelVisionOverrides(providerStorageAlias, t, onModelsChanged);

  // #14337: context-window overrides for rows that have no customModels entry
  // (GET returns them per provider; see useProviderContextOverrides).
  const { contextOverrides, savingContextModelId, saveContextWindowOverride } =
    useProviderContextOverrides(providerStorageAlias, t);
  const strictFreeBadge = useStrictFreeBadge();
  const customModelMap = useMemo(() => buildCompatMap(customModels), [customModels]);
  const compatOverrideMap = useMemo(
    () => buildCompatMap(modelCompatOverrides),
    [modelCompatOverrides]
  );

  const providerAliases = useMemo(
    () =>
      Object.entries(modelAliases).filter(([, model]: [string, any]) =>
        (model as string).startsWith(`${providerStorageAlias}/`)
      ),
    [modelAliases, providerStorageAlias]
  );

  const mergedModels = useMemo(() => {
    const prefix = `${providerStorageAlias}/`;
    const aliasByModelId = new Map<string, string>();
    const rows: Array<{
      modelId: string;
      alias: string | null;
      displayName: string;
      source: string;
      isFree: boolean;
      isHidden: boolean;
      noLog?: boolean;
      supportsVision?: boolean;
    }> = [];
    const seenModelIds = new Set<string>();

    for (const [alias, fullModel] of providerAliases) {
      const fmStr = fullModel as string;
      const modelId = fmStr.startsWith(prefix) ? fmStr.slice(prefix.length) : fmStr;
      const displayAlias = getDisplayModelAlias(modelId, alias as string);
      if (displayAlias) aliasByModelId.set(modelId, displayAlias);
    }

    const addModel = (model: CompatModelRow, source: string) => {
      if (!model?.id || seenModelIds.has(model.id)) return;
      rows.push({
        modelId: model.id,
        alias: aliasByModelId.get(model.id) || null,
        displayName: model.name || model.id,
        source,
        isFree: isModelFreeBadge(
          providerStorageAlias,
          {
            id: model.id,
            name: model.name,
            free: (model as { free?: unknown }).free,
            isFree: model.isFree,
          },
          { strict: strictFreeBadge }
        ),
        isHidden: isModelHidden(model.id),
        noLog: resolveModelNoLogOverride(model.id, customModelMap, compatOverrideMap, model.noLog),
        supportsVision: model.supportsVision,
      });
      seenModelIds.add(model.id);
    };

    for (const model of availableModels) {
      addModel(model, "imported");
    }

    for (const model of customModels) {
      addModel(
        model,
        normalizeModelCatalogSource(model.source) === "imported" ? "imported" : "custom"
      );
    }

    for (const model of fallbackModels) {
      addModel(model, "fallback");
    }

    for (const [alias, fullModel] of providerAliases) {
      const fmStr = fullModel as string;
      const modelId = fmStr.startsWith(prefix) ? fmStr.slice(prefix.length) : fmStr;
      if (!modelId || seenModelIds.has(modelId)) continue;
      const displayAlias = getDisplayModelAlias(modelId, alias as string);
      if (!displayAlias) continue;
      const customModel = customModelMap.get(modelId);
      rows.push({
        modelId,
        alias: displayAlias,
        displayName: displayAlias,
        source: customModel ? customModel.source || "custom" : "alias",
        isFree: isModelFreeBadge(
          providerStorageAlias,
          {
            id: modelId,
            name: customModel?.name || (alias as string) || "",
            free: (customModel as { free?: unknown } | undefined)?.free,
            isFree: customModel?.isFree,
          },
          { strict: strictFreeBadge }
        ),
        isHidden: isModelHidden(modelId),
        noLog: resolveModelNoLogOverride(modelId, customModelMap, compatOverrideMap),
        supportsVision: customModel?.supportsVision,
      });
      seenModelIds.add(modelId);
    }

    return filterUnavailableModelRows(
      rows,
      availableModels,
      customModels,
      syncedCatalogAuthoritative
    );
  }, [
    availableModels,
    syncedCatalogAuthoritative,
    customModelMap,
    compatOverrideMap,
    customModels,
    fallbackModels,
    isModelHidden,
    providerAliases,
    providerStorageAlias,
    strictFreeBadge,
  ]);

  const allModels = services
    ? mergedModels.filter((m) => services.isChat({ id: m.modelId }))
    : mergedModels;
  const serviceRows = filterServices(
    services,
    modelFilter,
    visibilityFilter,
    freeFilter,
    sortFreeFirst
  );
  const serviceCount = services?.rows.length ?? 0;
  const filteredModels = allModels.filter((model) => {
    const matchesQuery = matchesModelCatalogQuery(modelFilter, {
      modelId: model.modelId,
      modelName: model.displayName,
      alias: model.alias,
      source: model.source,
    });
    const matchesVisibility =
      visibilityFilter === "all"
        ? true
        : visibilityFilter === "visible"
          ? !model.isHidden
          : model.isHidden;
    const matchesFreeFilter =
      freeFilter === "all" ? true : freeFilter === "free" ? model.isFree : !model.isFree;
    return matchesQuery && matchesVisibility && matchesFreeFilter;
  });
  const displayModels = sortFreeFirst
    ? sortModelsFreeFirst(filteredModels, { isFree: (m) => m.isFree, key: (m) => m.modelId })
    : filteredModels;
  const activeCount = allModels.filter((model) => !model.isHidden).length;
  const hiddenFilteredCount = filteredModels.filter((model) => model.isHidden).length;
  const visibleFilteredCount = filteredModels.length - hiddenFilteredCount;

  const resolveAlias = useCallback(
    (modelId: string, workingAliases: Record<string, string>) =>
      resolveManagedModelAlias({
        modelId,
        fullModel: `${providerStorageAlias}/${modelId}`,
        providerDisplayAlias,
        existingAliases: workingAliases,
      }),
    [providerDisplayAlias, providerStorageAlias]
  );

  const handleAdd = async () => {
    if (!newModel.trim() || adding) return;
    const typedId = newModel.trim();
    const bareId = stripProviderQualifier(providerStorageAlias, typedId);
    // `openrouter/auto` is OpenRouter's own id, not `auto` with a pasted provider prefix.
    const modelId =
      providerStorageAlias === "openrouter" && !bareId.includes("/") ? typedId : bareId;
    const resolvedAlias = resolveAlias(modelId, modelAliases);
    if (!resolvedAlias) {
      notify.error(t("allSuggestedAliasesExist"));
      return;
    }

    setAdding(true);
    try {
      // Save to customModels DB FIRST - only create alias if this succeeds
      const customModelRes = await fetch("/api/provider-models", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider: providerStorageAlias,
          modelId,
          modelName: modelId,
          source: "manual",
        }),
      });

      if (!customModelRes.ok) {
        let errorData: { error?: { message?: string } } = {};
        try {
          errorData = await customModelRes.json();
        } catch (jsonError) {
          console.error("Failed to parse error response from custom model API:", jsonError);
        }
        throw new Error(errorData.error?.message || t("failedSaveCustomModel"));
      }

      // Only create alias after customModel is saved successfully, under the id the server
      // stored: it drops a compatible node's configured prefix from a pasted `<prefix>/<model>`.
      const { model } = await customModelRes.json();
      await onSetAlias(model.id, resolvedAlias, providerStorageAlias);
      setNewModel("");
      notify.success(t("modelAddedSuccess", { modelId }));
      onModelsChanged?.();
    } catch (error) {
      console.error("Error adding model:", error);
      notify.error(error instanceof Error ? error.message : t("failedAddModelTryAgain"));
    } finally {
      setAdding(false);
    }
  };

  const activeConnectionId = connections.find((conn) => conn.isActive !== false && conn.id)?.id;
  const useSelectiveImport = providerStorageAlias !== "openrouter";

  const handleImport = async () => {
    if (!allowImport || importing || !activeConnectionId) return;
    if (useSelectiveImport) {
      setPreviewConnectionId(activeConnectionId);
      return;
    }

    setImporting(true);
    try {
      await onImportWithProgress(activeConnectionId);
    } catch (error) {
      console.error("Error importing models:", error);
      notify.error(t("failedImportModelsTryAgain"));
    } finally {
      setImporting(false);
    }
  };

  const canImport = Boolean(activeConnectionId);

  // Handle delete: remove from both alias and customModels DB
  const handleDeleteModel = async (modelId: string, alias?: string | null) => {
    try {
      // Remove from customModels DB
      const res = await fetch(
        `/api/provider-models?provider=${encodeURIComponent(providerStorageAlias)}&model=${encodeURIComponent(modelId)}`,
        { method: "DELETE" }
      );
      if (!res.ok) {
        throw new Error(t("failedRemoveModelFromDatabase"));
      }
      // Also delete the alias
      if (alias) {
        await onDeleteAlias(alias);
      }
      notify.success(t("modelRemovedSuccess"));
      onModelsChanged?.();
    } catch (error) {
      console.error("Error deleting model:", error);
      notify.error(error instanceof Error ? error.message : t("failedDeleteModelTryAgain"));
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-text-muted">{description}</p>

      <div className="flex items-end gap-2 flex-wrap">
        <Input
          id="new-compatible-model-input"
          label={inputLabel}
          value={newModel}
          onChange={(e) => setNewModel(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder={inputPlaceholder}
          className="flex-1 min-w-[240px]"
        />
        <Button size="sm" icon="add" onClick={handleAdd} disabled={!newModel.trim() || adding}>
          {adding ? t("adding") : t("add")}
        </Button>
        {allowImport && (
          <Button
            size="sm"
            variant="secondary"
            icon="download"
            onClick={handleImport}
            disabled={!canImport || importing}
          >
            {useSelectiveImport
              ? providerText(t, "fetchModelsForImport", "Fetch models")
              : t(importing ? "importingModels" : "importFromModels")}
          </Button>
        )}
      </div>

      {allowImport && !canImport && (
        <p className="text-xs text-text-muted">{t("addConnectionToImport")}</p>
      )}

      {previewConnectionId && (
        <CompatibleModelImportModal
          connectionId={previewConnectionId}
          provider={providerStorageAlias}
          registeredIds={
            new Set([
              ...availableModels.map((model) => model.id),
              ...customModels.map((model) => model.id),
              ...fallbackModels.map((model) => model.id),
              ...providerAliases.map(([, target]) => target.slice(providerStorageAlias.length + 1)),
            ])
          }
          onClose={() => setPreviewConnectionId(null)}
          onModelsChanged={onModelsChanged}
          t={t}
        />
      )}

      {(allModels.length > 0 || serviceCount > 0) && (
        <div className="flex flex-col gap-3">
          <ModelVisibilityToolbar
            t={t}
            filterValue={modelFilter}
            onFilterChange={setModelFilter}
            activeCount={activeCount + (services?.activeCount ?? 0)}
            totalCount={allModels.length + serviceCount}
            onSelectAll={() =>
              onBulkToggleHidden(
                filteredModels.map((model) => model.modelId),
                false
              )
            }
            onDeselectAll={() =>
              onBulkToggleHidden(
                filteredModels.map((model) => model.modelId),
                true
              )
            }
            selectAllDisabled={hiddenFilteredCount === 0 || bulkTogglePending}
            deselectAllDisabled={visibleFilteredCount === 0 || bulkTogglePending}
            visibilityFilter={visibilityFilter}
            onVisibilityFilterChange={setVisibilityFilter}
            freeFilter={freeFilter}
            onFreeFilterChange={setFreeFilter}
            sortFreeFirst={sortFreeFirst}
            onSortFreeFirstChange={setSortFreeFirst}
            onTestAll={
              !visibleFilteredCount
                ? undefined
                : () => {
                    const targets = filteredModels
                      .filter((m) => !m.isHidden)
                      .map((m) => ({
                        modelId: m.modelId,
                        fullModel: `${providerDisplayAlias}/${m.modelId}`,
                      }));
                    return onTestAll?.(targets);
                  }
            }
            testingAll={testingAll}
            testProgress={testProgress}
            autoHideFailed={autoHideFailed}
            onAutoHideFailedChange={onAutoHideFailedChange}
          />
          {services && (
            <ServiceModelGroups
              controls={services.controls}
              provider={services.provider}
              rows={serviceRows}
              chatCount={displayModels.length}
              copied={copied}
              onCopy={onCopy}
              t={t}
            />
          )}
          <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
            {displayModels.map(
              ({
                modelId,
                alias,
                displayName,
                isHidden,
                noLog,
                source,
                isFree,
                supportsVision,
              }) => {
                const fullModel = `${providerDisplayAlias}/${modelId}`;
                return (
                  <PassthroughModelRow
                    key={`${providerStorageAlias}:${modelId}`}
                    modelId={modelId}
                    endpointInfo={resolveCompatibleEndpointInfo({
                      modelId,
                      availableModels,
                      selected: customModelMap.get(modelId),
                      fallbackModels,
                      onModelsChanged,
                      endpointAdapters,
                    })}
                    fullModel={fullModel}
                    alias={alias}
                    displayName={displayName}
                    source={source}
                    isFree={isFree}
                    isHidden={isHidden}
                    noLog={noLog}
                    combos={comboUsage?.[modelId]}
                    copied={copied}
                    onCopy={onCopy}
                    onDeleteAlias={
                      source === "custom" || source === "manual"
                        ? () => handleDeleteModel(modelId, alias)
                        : source === "alias" && alias
                          ? () => onDeleteAlias(alias)
                          : undefined
                    }
                    onSetAlias={(a) => onSetAlias(modelId, a, providerStorageAlias)}
                    t={t}
                    showDeveloperToggle={!isAnthropic}
                    effectiveModelNormalize={effectiveModelNormalize}
                    effectiveModelPreserveDeveloper={effectiveModelPreserveDeveloper}
                    getUpstreamHeadersRecord={(p) => getUpstreamHeadersRecord(modelId, p)}
                    saveModelCompatFlags={saveModelCompatFlags}
                    compatDisabled={compatSavingModelId === modelId}
                    onToggleHidden={onToggleHidden}
                    togglingHidden={togglingModelId === modelId}
                    onTestModel={onTestModel}
                    testStatus={modelTestStatus?.[modelId] || null}
                    testingModel={testingModelId === modelId}
                    provider={providerStorageAlias}
                    supportsVision={visionOverrides.overrides[modelId] ?? supportsVision}
                    visionOverride={visionOverrides.overrides[modelId]}
                    onSaveVisionOverride={visionOverrides.save}
                    savingVisionOverride={visionOverrides.savingModelId !== null}
                    maxOutputTokenOverride={outputOverrides.overrides[modelId] ?? null}
                    onSaveMaxOutputTokenOverride={outputOverrides.save}
                    savingOutputOverride={outputOverrides.savingModelId === modelId}
                    contextWindowOverride={contextOverrides[modelId] ?? null}
                    onSaveContextWindowOverride={saveContextWindowOverride}
                    savingContextOverride={savingContextModelId === modelId}
                  />
                );
              }
            )}
          </div>
          {filteredModels.length === 0 && !serviceRows.length && modelFilter && (
            <p className="py-2 text-sm text-text-muted">
              {providerText(t, "noModelsMatch", `No models match "${modelFilter}"`, {
                filter: modelFilter,
              })}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

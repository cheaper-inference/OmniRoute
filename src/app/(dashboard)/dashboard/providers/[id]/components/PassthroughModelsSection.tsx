"use client";
import { filterUnavailableModelRows } from "@/lib/providers/mergeProviderModelListing";
/**
 * PassthroughModelsSection — Issue #3501 Phase 1e
 *
 * Extracted from ProviderDetailPageClient.tsx. Renders the full "passthrough
 * models" panel for non-compatible providers (OpenRouter, etc.).
 *
 * Preserves the Bug #3610 fix intact:
 *   - autoHideFailed is threaded from the outer component (shared checkbox).
 *   - buildPassthroughTestBody / shouldSwitchToVisibleFilter come from the
 *     leaf helper providerPageHelpers.ts.
 *
 * Never imports from ProviderDetailPageClient.
 */
import React, { useState, useMemo } from "react";
import { Button, Input } from "@/shared/components";
import { generateUniqueModelAlias } from "./passthroughAlias.ts";
import {
  matchesModelCatalogQuery,
  normalizeModelCatalogSource,
} from "@/shared/utils/modelCatalogSearch";
import { useNotificationStore } from "@/store/notificationStore";
import {
  buildCompatMap,
  getDisplayModelAlias,
  providerText,
  recordTestAllOutcome,
  resolveModelNoLogOverride,
  type TestAllTally,
  testAllSummaryMessages,
  evaluateTestAllEntry,
  getProviderModelTestId,
  buildPassthroughTestBody,
  shouldSwitchToVisibleFilter,
  type CompatModelRow,
} from "../providerPageHelpers";
import { ModelVisibilityToolbar } from "./ModelRow";
import {
  sortModelsFreeFirst,
  isModelFreeBadge,
  stripProviderQualifier,
} from "@/shared/utils/freeModels";
import { filterServices, type ServiceCatalog } from "../../providerServiceCatalog";
import ServiceModelGroups from "./ServiceModelGroups";
import { useStrictFreeBadge } from "./useStrictFreeBadge";
import PassthroughModelRow from "./PassthroughModelRow";
import { useModelVisionOverrides } from "../hooks/useModelVisionOverrides";
import { useModelOutputOverrides } from "../hooks/useModelOutputOverrides";
import { useProviderContextOverrides } from "../hooks/useProviderContextOverrides";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

export type ModelCompatSavePatchPassthrough = {
  normalizeToolCallId?: boolean;
  preserveDeveloperRole?: boolean;
  preserveOpenAIDeveloperRole?: boolean;
};

export interface PassthroughModelsSectionProps {
  services?: ServiceCatalog;
  providerAlias: string;
  modelAliases: Record<string, string>;
  /** model id → combo names that reference it, for the "used in combo" badge. */
  comboUsage?: Record<string, string[]>;
  catalogModels?: CompatModelRow[];
  availableModels?: CompatModelRow[];
  syncedCatalogAuthoritative?: boolean;
  customModels?: CompatModelRow[];
  modelCompatOverrides?: Array<CompatModelRow & { id: string }>;
  endpointAdapters?: Record<string, "available" | "unavailable" | "unknown">;
  description: string;
  inputLabel: string;
  inputPlaceholder: string;
  copied?: string;
  onCopy: (text: string, key: string) => void;
  onSetAlias: (modelId: string, alias: string, providerAlias: string) => Promise<void>;
  onDeleteAlias: (alias: string) => void;
  t: (key: string, values?: Record<string, unknown>) => string;
  effectiveModelNormalize: (alias: string) => boolean;
  effectiveModelPreserveDeveloper: (alias: string) => boolean;
  getUpstreamHeadersRecord: (modelId: string, protocol: string) => Record<string, string>;
  saveModelCompatFlags: (modelId: string, flags: ModelCompatSavePatchPassthrough) => Promise<void>;
  compatSavingModelId?: string;
  isModelHidden: (modelId: string) => boolean;
  onToggleHidden: (modelId: string, hidden: boolean) => Promise<void>;
  onBulkToggleHidden: (modelIds: string[], hidden: boolean) => Promise<void>;
  bulkTogglePending?: boolean;
  togglingModelId?: string | null;
  onTestModel?: (modelId: string, fullModel: string) => Promise<void>;
  onModelsChanged?: () => void | Promise<void>;
  modelTestStatus?: Record<string, "ok" | "error" | "quota" | null>;
  /** Report a model's test-all result so the parent updates the green/red icon. */
  onModelTestStatusChange?: (modelId: string, status: "ok" | "error" | "quota") => void;
  testingModelId?: string | null;
  providerId: string;
  connectionId: string;
  modelTestProviderId?: string;
  modelTestAccountError?: string;
  /** Controlled from the outer component so both sections share one checkbox (#3610). */
  autoHideFailed?: boolean;
  onAutoHideFailedChange?: (v: boolean) => void;
}

function getDefaultModelAlias(model: CompatModelRow): string | null {
  const [firstAlias] = model.aliases || [];
  return typeof firstAlias === "string" && firstAlias.trim() ? firstAlias.trim() : null;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function PassthroughModelsSection({
  providerAlias,
  modelAliases,
  comboUsage,
  catalogModels = [],
  availableModels = [],
  syncedCatalogAuthoritative = false,
  customModels = [],
  modelCompatOverrides,
  endpointAdapters = {},
  description,
  inputLabel,
  inputPlaceholder,
  copied,
  onCopy,
  onSetAlias,
  onDeleteAlias,
  t,
  effectiveModelNormalize,
  effectiveModelPreserveDeveloper,
  getUpstreamHeadersRecord,
  saveModelCompatFlags,
  compatSavingModelId,
  isModelHidden,
  onToggleHidden,
  onBulkToggleHidden,
  bulkTogglePending,
  togglingModelId,
  onTestModel,
  onModelsChanged,
  modelTestStatus,
  onModelTestStatusChange,
  testingModelId,
  providerId,
  connectionId,
  modelTestProviderId = providerId,
  modelTestAccountError,
  // Bug #3610 fix 1: use the prop value when provided; fall back to local state only
  // when the outer component does not pass the prop (backward-compat / standalone use).
  autoHideFailed: autoHideFailedProp,
  onAutoHideFailedChange,
  services,
}: PassthroughModelsSectionProps) {
  const [newModel, setNewModel] = useState("");
  const [adding, setAdding] = useState(false);
  const [modelFilter, setModelFilter] = useState("");
  const [testingAll, setTestingAll] = useState(false);
  const [_testProgress, setTestProgress] = useState<{ done: number; total: number } | null>(null);
  const [localAutoHideFailed, setLocalAutoHideFailed] = useState(false);
  const autoHideFailed =
    autoHideFailedProp !== undefined ? autoHideFailedProp : localAutoHideFailed;
  const setAutoHideFailed = onAutoHideFailedChange ?? setLocalAutoHideFailed;
  const [visibilityFilter, setVisibilityFilter] = useState<"all" | "visible" | "hidden">("all");
  const [freeFilter, setFreeFilter] = useState<"all" | "free" | "paid">("all");
  const [sortFreeFirst, setSortFreeFirst] = useState(false);
  const notify = useNotificationStore();
  const strictFreeBadge = useStrictFreeBadge();
  const customModelMap = useMemo(() => buildCompatMap(customModels), [customModels]);
  const compatOverrideMap = useMemo(
    () => buildCompatMap(modelCompatOverrides),
    [modelCompatOverrides]
  );

  const handleTestAll = async () => {
    const modelsToTest = filteredModels.filter((m) => !m.isHidden);
    if (modelsToTest.length === 0) {
      notify.error(providerText(t, "noModelsToTest", "No models to test"));
      return;
    }
    setTestingAll(true);
    setTestProgress({ done: 0, total: modelsToTest.length });

    const tally: TestAllTally = { ok: 0, error: 0, skipped: 0 };
    let hiddenCount = 0;

    for (const model of modelsToTest) {
      const testModelId = getProviderModelTestId(
        model.modelId,
        model.modelId,
        providerId,
        modelTestProviderId
      );
      try {
        const result: {
          results?: Record<
            string,
            {
              status?: "ok" | "error" | "slow";
              rateLimited?: boolean;
              isTimeout?: boolean;
              skipped?: boolean;
              error?: string;
            }
          >;
        } = await fetch("/api/models/test-all", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          // Bug #3610 fix 2: pass autoHideFailed so the server persists the hide
          body: JSON.stringify(
            buildPassthroughTestBody({
              providerId: modelTestProviderId,
              connectionId,
              modelId: testModelId,
              autoHideFailed,
            })
          ),
        }).then((r) => r.json());

        const entry = result.results?.[testModelId];
        const outcome = evaluateTestAllEntry(entry, autoHideFailed);
        recordTestAllOutcome(tally, outcome, entry?.error);
        // A skipped probe never ran — neither healthy nor broken, so no status icon.
        if (!outcome.skipped) {
          // #9511: paint "quota" status for quota-exhausted models (amber badge),
          // "ok" for healthy, "error" for genuine failures.
          onModelTestStatusChange?.(model.modelId, outcome.isQuota ? "quota" : outcome.status);
        }
        if (outcome.shouldHide) {
          await onToggleHidden(model.modelId, true);
          hiddenCount++;
        }
      } catch (_e) {
        tally.error++;
        onModelTestStatusChange?.(model.modelId, "error");
      }
      setTestProgress((prev) => (prev ? { done: prev.done + 1, total: prev.total } : null));
    }

    for (const message of testAllSummaryMessages(t, tally)) {
      notify.info(message);
    }
    if (hiddenCount > 0) {
      notify.info(providerText(t, "testAllFailedHidden", "{count} hidden", { count: hiddenCount }));
      // Bug #3610 fix 3: switch to "visible" filter so hidden models disappear on-screen
      if (shouldSwitchToVisibleFilter({ autoHideFailed, hiddenCount })) {
        setVisibilityFilter("visible");
      }
    }
    setTestingAll(false);
    setTestProgress(null);
  };

  const testAll = modelTestAccountError ? () => notify.error(modelTestAccountError) : handleTestAll;

  const outputOverrides = useModelOutputOverrides(providerId, t);
  const visionOverrides = useModelVisionOverrides(providerId, t, onModelsChanged);
  const { contextOverrides, savingContextModelId, saveContextWindowOverride } =
    useProviderContextOverrides(providerId, t);

  const providerAliases = useMemo(
    () =>
      Object.entries(modelAliases).filter(([, model]: [string, any]) =>
        (model as string).startsWith(`${providerAlias}/`)
      ),
    [modelAliases, providerAlias]
  );

  const mergedModels = useMemo(() => {
    const prefix = `${providerAlias}/`;
    const aliasByModelId = new Map<string, string>();
    const fullModelByModelId = new Map<string, string>();
    const rows: Array<{
      modelId: string;
      fullModel: string;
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
      fullModelByModelId.set(modelId, fmStr);
    }

    const addModel = (model: CompatModelRow, source: string) => {
      if (!model?.id || seenModelIds.has(model.id)) return;
      const defaultAlias = getDefaultModelAlias(model);
      const fullModel =
        fullModelByModelId.get(model.id) || `${providerAlias}/${defaultAlias || model.id}`;
      rows.push({
        modelId: model.id,
        fullModel,
        alias: aliasByModelId.get(model.id) || defaultAlias,
        displayName: model.name || model.id,
        source,
        isFree: isModelFreeBadge(
          providerId,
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

    for (const model of catalogModels) {
      addModel(model, "system");
    }

    for (const model of customModels) {
      addModel(
        model,
        normalizeModelCatalogSource(model.source) === "imported" ? "imported" : "custom"
      );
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
        fullModel: fmStr,
        alias: displayAlias,
        displayName: displayAlias,
        source: customModel ? customModel.source || "custom" : "alias",
        isFree: isModelFreeBadge(
          providerId,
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
    catalogModels,
    customModelMap,
    compatOverrideMap,
    customModels,
    isModelHidden,
    providerAlias,
    providerAliases,
    providerId,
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

  const handleAdd = async () => {
    if (!newModel.trim() || adding) return;
    const typedId = newModel.trim();
    // Accept a pasted `<provider>/<model>`, but keep a listed id that begins with the
    // provider's own name (`poolside/laguna-…` on Poolside).
    const modelId = allModels.some((model) => model.modelId === typedId)
      ? typedId
      : stripProviderQualifier(providerId, typedId);

    // #1850: block re-adding the SAME model, but disambiguate DISTINCT models
    // that would otherwise collapse to the same last-segment alias (e.g.
    // enx/gpt-5.5 vs enx/codebuddy/gpt-5.5 → both "gpt-5.5").
    if (Object.values(modelAliases).includes(`${providerAlias}/${modelId}`)) {
      notify.warning(t("aliasExistsAlert", { alias: modelId }));
      return;
    }
    const defaultAlias = generateUniqueModelAlias(modelId, modelAliases);

    setAdding(true);
    try {
      await onSetAlias(modelId, defaultAlias, providerAlias);
      setNewModel("");
    } catch (error) {
      console.error("Error adding model:", error);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-text-muted">{description}</p>

      {/* Add new model */}
      <div className="flex items-end gap-2">
        <Input
          id="new-model-input"
          label={inputLabel}
          value={newModel}
          onChange={(e) => setNewModel(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder={inputPlaceholder}
          className="flex-1"
        />
        <Button size="sm" icon="add" onClick={handleAdd} disabled={!newModel.trim() || adding}>
          {adding ? t("adding") : t("add")}
        </Button>
      </div>

      {/* Models list */}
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
                filteredModels.map((m) => m.modelId),
                false
              )
            }
            onDeselectAll={() =>
              onBulkToggleHidden(
                filteredModels.map((m) => m.modelId),
                true
              )
            }
            selectAllDisabled={bulkTogglePending || filteredModels.length === 0}
            deselectAllDisabled={bulkTogglePending || filteredModels.length === 0}
            onTestAll={filteredModels.some((m) => !m.isHidden) ? testAll : undefined}
            testingAll={testingAll}
            visibilityFilter={visibilityFilter}
            onVisibilityFilterChange={setVisibilityFilter}
            autoHideFailed={autoHideFailed}
            onAutoHideFailedChange={setAutoHideFailed}
            freeFilter={freeFilter}
            onFreeFilterChange={setFreeFilter}
            sortFreeFirst={sortFreeFirst}
            onSortFreeFirstChange={setSortFreeFirst}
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
              ({ modelId, fullModel, alias, isHidden, noLog, source, isFree, supportsVision }) => {
                const discovered = availableModels.find((row) => row.id === modelId);
                const selected = customModelMap.get(modelId);
                const catalog = catalogModels.find((row) => row.id === modelId);
                const effectiveVision =
                  visionOverrides.overrides[modelId] ??
                  supportsVision ??
                  selected?.supportsVision ??
                  discovered?.supportsVision ??
                  catalog?.supportsVision;

                return (
                  <PassthroughModelRow
                    key={fullModel as string}
                    modelId={modelId}
                    fullModel={fullModel}
                    provider={providerId}
                    endpointInfo={(() => {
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
                        resettable: Boolean(
                          discovered && selected?.endpointCapabilitySource === "operator"
                        ),
                        onChanged: onModelsChanged,
                        adapterStatuses: endpointAdapters,
                      };
                    })()}
                    alias={alias}
                    source={source}
                    isFree={isFree}
                    isHidden={isHidden}
                    noLog={noLog}
                    combos={comboUsage?.[modelId]}
                    copied={copied}
                    onCopy={onCopy}
                    onDeleteAlias={
                      source === "alias" && alias ? () => onDeleteAlias(alias) : undefined
                    }
                    onSetAlias={(a) => onSetAlias(modelId, a, providerAlias)}
                    t={t}
                    showDeveloperToggle
                    effectiveModelNormalize={effectiveModelNormalize}
                    effectiveModelPreserveDeveloper={effectiveModelPreserveDeveloper}
                    getUpstreamHeadersRecord={(p) => getUpstreamHeadersRecord(modelId, p)}
                    saveModelCompatFlags={saveModelCompatFlags}
                    compatDisabled={compatSavingModelId === modelId}
                    onToggleHidden={onToggleHidden}
                    togglingHidden={togglingModelId === modelId}
                    onTestModel={onTestModel}
                    testStatus={modelTestStatus?.[modelId] ?? null}
                    testingModel={testingModelId === modelId}
                    supportsVision={effectiveVision}
                    visionOverride={visionOverrides.overrides[modelId]}
                    onSaveVisionOverride={visionOverrides.save}
                    savingVisionOverride={visionOverrides.savingModelId === modelId}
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

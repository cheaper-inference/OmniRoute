"use client";

import { visibleCodexModels } from "@/shared/constants/codexVariantVisibility";
import { useCodexVariantVisibility } from "../hooks/useCodexVariantVisibility";
import Icon from "@/shared/components/Icon";

/**
 * ProviderModelsSection — Issue #3501 Phase 1m
 *
 * Extracted from the renderModelsSection() inline function in
 * ProviderDetailPageClient. Receives all model/compat state + handlers
 * as props (from useModelImportHandlers, useModelVisibilityHandlers,
 * useModelCompatState, useProviderModels).
 *
 * Cycle-safe: no import from ProviderDetailPageClient.
 */

import { useMemo, useState } from "react";
import { ActionBar, AutoGrid, Button, Checkbox } from "@/shared/components";
import { matchesModelCatalogQuery } from "@/shared/utils/modelCatalogSearch";
import { sortModelsFreeFirst } from "@/shared/utils/freeModels";
import { useProviderModels as useProviderCatalog } from "../../hooks/useProviderModels";
import { useManagedServices } from "../../hooks/useManagedServices";
import {
  buildServiceCatalog,
  filterServices,
  type ServiceCatalog,
  type ServiceRow,
} from "../../providerServiceCatalog";
import ServiceModelGroups from "./ServiceModelGroups";
import { isModelFreeForProviderPage } from "../providerModelFreeFilter";
import {
  buildCompatMap,
  getDisplayModelAlias,
  providerText,
  resolveModelNoLogOverride,
  type CompatModelRow,
  type ProviderMessageTranslator,
} from "../providerPageHelpers";
import ModelRow, { ModelVisibilityToolbar } from "./ModelRow";
import ModelIntelligencePanel from "./ModelIntelligencePanel";
import { useStrictFreeBadge } from "./useStrictFreeBadge";
import PassthroughModelsSection from "./PassthroughModelsSection";
import CompatibleModelsSection from "./CompatibleModelsSection";
import { useProviderContextOverrides } from "../hooks/useProviderContextOverrides";
import { useModelOutputOverrides } from "../hooks/useModelOutputOverrides";
import { parseVisionOverrides, useModelVisionOverrides } from "../hooks/useModelVisionOverrides";
import type { ModelCompatSavePatch } from "../hooks/useModelVisibilityHandlers";

export interface ProviderModelsSectionProps {
  // Provider identity
  providerId: string;
  providerAlias: string;
  providerStorageAlias: string;
  providerDisplayAlias: string;
  providerInfo: {
    name?: string;
    passthroughModels?: boolean;
  } | null;

  // Provider-type flags
  isCcCompatible: boolean;
  isAnthropicCompatible: boolean;
  isAnthropicProtocolCompatible: boolean;
  isManagedAvailableModelsProvider: boolean;
  compatibleSupportsModelImport: boolean;
  allowModelImport: boolean;

  // Models data
  models: Array<{
    id: string;
    name?: string;
    source?: string;
    supportedEndpoints?: string[];
    endpointCapabilitySource?: string;
  }>;
  modelMeta: {
    customModels: any[];
    modelCompatOverrides?: any[];
    endpointAdapters?: Record<string, "available" | "unavailable" | "unknown">;
  };
  modelAliases: Record<string, string>;
  /** model id → combo names that reference it, for the "used in combo" badge. */
  comboUsage?: Record<string, string[]>;
  syncedAvailableModels: any[];
  syncedCatalogAuthoritative?: boolean;
  compatibleFallbackModels?: CompatModelRow[];

  // Clipboard
  copied: string | null;
  onCopy: (text: string, key?: string) => void;

  // Model alias handlers
  onSetAlias: (modelId: string, alias: string, providerAlias: string) => Promise<void>;
  onDeleteAlias: (alias: string) => Promise<void>;
  fetchProviderModelMeta: () => Promise<void>;

  // Connections
  connections: any[];
  selectedConnection?: { id?: string; provider?: string } | null;
  modelTestAccountError?: string;

  // Phase 1k: import handlers
  canImportModels: boolean;
  importingModels: boolean;
  handleImportModels: () => Promise<void>;
  isAutoSyncEnabled: boolean;
  togglingAutoSync: boolean;
  handleToggleAutoSync: () => Promise<void>;
  isAutoFetchModelsEnabled: boolean;
  togglingAutoFetchModels: boolean;
  handleToggleAutoFetchModels: () => Promise<void>;
  handleCompatibleImportWithProgress: (connectionId: string) => Promise<void>;

  // Phase 1l: visibility handlers
  compatSavingModelId: string | null;
  togglingModelId: string | null;
  bulkVisibilityAction: "select" | "deselect" | null;
  clearingModels: boolean;
  modelFilter: string;
  testingModelId: string | null;
  modelTestStatus: Record<string, "ok" | "error" | "quota">;
  onModelTestStatusChange: (modelId: string, status: "ok" | "error") => void;
  testingAll: boolean;
  testProgress: { done: number; total: number } | null;
  autoHideFailed: boolean;
  visibilityFilter: "all" | "visible" | "hidden";
  providerAliasEntries: [string, string][];
  setModelFilter: (v: string) => void;
  setAutoHideFailed: (v: boolean) => void;
  setVisibilityFilter: (v: "all" | "visible" | "hidden") => void;
  saveModelCompatFlags: (modelId: string, patch: ModelCompatSavePatch) => Promise<void>;
  handleToggleModelHidden: (providerKey: string, modelId: string, hidden: boolean) => Promise<void>;
  handleBulkToggleModelHidden: (
    providerKey: string,
    modelIds: string[],
    hidden: boolean
  ) => Promise<void>;
  handleClearAllModels: () => Promise<void>;
  onTestModel: (modelId: string, fullModel: string) => Promise<void>;
  handleTestAll: (targets: Array<{ modelId: string; fullModel: string }>) => Promise<void>;

  // Compat state (from useModelCompatState)
  effectiveModelNormalize: (modelId: string, protocol?: string) => boolean;
  effectiveModelPreserveDeveloper: (modelId: string, protocol?: string) => boolean;
  effectiveModelHidden: (modelId: string) => boolean;
  getUpstreamHeadersRecordForModel: (modelId: string, protocol: string) => Record<string, string>;

  // Translation
  t: ProviderMessageTranslator;
}

function useServiceCatalogRequest(
  providerId: string,
  providerAlias: string,
  display: string,
  connections: ProviderModelsSectionProps["connections"],
  refreshMeta: ProviderModelsSectionProps["fetchProviderModelMeta"]
) {
  const active = connections.filter(
    (c) => c.isActive !== false && (c.provider === providerId || c.provider === providerAlias)
  );
  const enabled = connections.length === 0 || active.length > 0;
  const provider = enabled ? providerId : "";
  const catalog = useProviderCatalog(provider, "services", active);
  return useManagedServices(provider, providerAlias, display, catalog, refreshMeta);
}

function getCatalogChatModels(
  models: ProviderModelsSectionProps["models"],
  services: ServiceCatalog,
  options: {
    syncedCatalogAuthoritative: boolean;
    allowModelImport: boolean;
    hideFixedReasoning: boolean;
  }
) {
  const { syncedCatalogAuthoritative, allowModelImport, hideFixedReasoning } = options;
  const chatModels = models.filter(services.isChat);
  if (syncedCatalogAuthoritative || !allowModelImport) return chatModels;

  // Keep local metadata for imported models and add only missing published models. A published
  // reasoning level of a listed model is not one more model to list or to test.
  const known = new Set(models.map((model) => model.id));
  const withoutLevels = visibleCodexModels([...models, ...services.chat], true);
  const listed = new Set(withoutLevels.map((model) => model.id));
  for (const model of services.chat) {
    if (known.has(model.id) || !listed.has(model.id)) continue;
    known.add(model.id);
    chatModels.push({ id: model.id, name: model.name, source: "system" });
  }
  // A scoped catalog refresh can reintroduce fixed variants hidden by the page toggle.
  return hideFixedReasoning ? visibleCodexModels(chatModels, true) : chatModels;
}

export default function ProviderModelsSection({
  providerId,
  providerAlias,
  providerStorageAlias,
  providerDisplayAlias,
  providerInfo,
  isCcCompatible,
  isAnthropicCompatible,
  isAnthropicProtocolCompatible,
  isManagedAvailableModelsProvider,
  compatibleSupportsModelImport,
  allowModelImport,
  models: unfilteredModels,
  modelMeta,
  modelAliases,
  comboUsage,
  syncedAvailableModels,
  syncedCatalogAuthoritative = false,
  compatibleFallbackModels,
  copied,
  onCopy,
  onSetAlias,
  onDeleteAlias,
  fetchProviderModelMeta,
  connections,
  selectedConnection,
  modelTestAccountError,
  canImportModels,
  importingModels,
  handleImportModels,
  isAutoSyncEnabled,
  togglingAutoSync,
  handleToggleAutoSync,
  isAutoFetchModelsEnabled,
  togglingAutoFetchModels,
  handleToggleAutoFetchModels,
  handleCompatibleImportWithProgress,
  compatSavingModelId,
  togglingModelId,
  bulkVisibilityAction,
  clearingModels,
  modelFilter,
  testingModelId,
  modelTestStatus,
  onModelTestStatusChange,
  testingAll,
  testProgress,
  autoHideFailed,
  visibilityFilter,
  providerAliasEntries,
  setModelFilter,
  setAutoHideFailed,
  setVisibilityFilter,
  saveModelCompatFlags,
  handleToggleModelHidden: toggleChat,
  handleBulkToggleModelHidden: toggleChatBatch,
  handleClearAllModels,
  onTestModel,
  handleTestAll,
  effectiveModelNormalize,
  effectiveModelPreserveDeveloper,
  effectiveModelHidden,
  getUpstreamHeadersRecordForModel,
  t,
}: ProviderModelsSectionProps) {
  const visibility = useCodexVariantVisibility(providerId);
  const models = visibility.hidden ? visibleCodexModels(unfilteredModels, true) : unfilteredModels;
  const codexFilter = providerId === "codex" && (
    <span className="flex items-center gap-2 text-sm">
      <Checkbox
        id="codex-hide-fixed-reasoning"
        checked={visibility.hidden}
        disabled={visibility.disabled}
        onChange={(event) => void visibility.save(event.target.checked)}
        label={providerText(
          t,
          "hideFixedCodexReasoning",
          "Hide models with fixed reasoning levels"
        )}
      />
      {visibility.error && (
        <span role="alert">
          {providerText(t, "codexVisibilityError", "Could not load or save model visibility.")}
        </span>
      )}
    </span>
  );
  const [freeFilter, setFreeFilter] = useState<"all" | "free" | "paid">("all");
  const [sortFreeFirst, setSortFreeFirst] = useState(false);
  const [showIntelligence, setShowIntelligence] = useState(false);
  const customModelMap = useMemo(
    () => buildCompatMap(modelMeta.customModels ?? []),
    [modelMeta.customModels]
  );
  const compatOverrideMap = useMemo(
    () => buildCompatMap(modelMeta.modelCompatOverrides ?? []),
    [modelMeta.modelCompatOverrides]
  );
  // #22041: the Free filter/sort/badge use the same display rule as the badge
  // elsewhere (isModelFreeBadge + the strict flag), not the routing decider.
  const strictFreeBadge = useStrictFreeBadge();
  const catalog = useServiceCatalogRequest(
    providerId,
    providerAlias,
    providerDisplayAlias,
    connections,
    fetchProviderModelMeta
  );
  // Chat handlers already refresh the parent metadata. A chat flag can also
  // hide a service (OpenRouter), so invalidate the scoped list on either write.
  const handleToggleModelHidden: typeof toggleChat = (...args) =>
    toggleChat(...args).finally(catalog.retry);
  const handleBulkToggleModelHidden: typeof toggleChatBatch = (...args) =>
    toggleChatBatch(...args).finally(catalog.retry);
  const grouped = useMemo(
    () =>
      buildServiceCatalog(
        providerId,
        providerAlias,
        providerDisplayAlias,
        connections,
        catalog.models,
        strictFreeBadge,
        [
          ...(compatibleFallbackModels ?? []),
          ...models,
          ...syncedAvailableModels,
          ...modelMeta.customModels,
        ]
      ),
    [
      providerId,
      providerAlias,
      providerDisplayAlias,
      connections,
      catalog.models,
      strictFreeBadge,
      compatibleFallbackModels,
      models,
      syncedAvailableModels,
      modelMeta.customModels,
    ]
  );
  const services = { ...grouped, controls: catalog };
  // Catalog rows only: the compatible/passthrough branches mount their own copy of
  // the hook, so skip the duplicate fetch here. The key is the CANONICAL provider
  // id — the one the capability resolver reads model_context_overrides by and the
  // PUT guard validates — not the storage alias.
  const isCatalogBranch = !isManagedAvailableModelsProvider && !providerInfo?.passthroughModels;
  const { contextOverrides, savingContextModelId, saveContextWindowOverride } =
    useProviderContextOverrides(providerId, t, { enabled: isCatalogBranch });
  // #23363: same "Vision capable" control as compatible rows, under the same
  // canonical provider id the Custom Models form and the runtime lookup use.
  // The checked state comes from modelMeta (same GET, refreshed after every
  // model edit, including Custom Models), so the hook is only used to save.
  const visionOverrides = useModelVisionOverrides(providerId, t, fetchProviderModelMeta, {
    enabled: false,
  });
  const outputOverrides = useModelOutputOverrides(providerId, t, { enabled: isCatalogBranch });
  const catalogVisionOverrides = useMemo(
    () =>
      parseVisionOverrides({
        models: modelMeta.customModels,
        modelCompatOverrides: modelMeta.modelCompatOverrides,
      }),
    [modelMeta.customModels, modelMeta.modelCompatOverrides]
  );
  const canConfigureAutoFetchModels = connections.some(
    (connection) => connection.isActive !== false && typeof connection.id === "string"
  );
  const autoFetchModelsToggle = canConfigureAutoFetchModels && (
    <Button
      size="sm"
      variant="outline"
      onClick={handleToggleAutoFetchModels}
      disabled={togglingAutoFetchModels}
      aria-pressed={isAutoFetchModelsEnabled}
      className="text-xs"
      title={providerText(
        t,
        "autoFetchModelsTooltip",
        "Fetch and cache upstream models when needed"
      )}
    >
      <Icon
        name={isAutoFetchModelsEnabled ? "toggle_on" : "toggle_off"}
        size={16}
        className={isAutoFetchModelsEnabled ? "text-success" : "text-text-muted"}
      />
      <span className="text-text-main">
        {providerText(t, "autoFetchModels", "Auto-fetch upstream models")}
      </span>
    </Button>
  );
  const autoSyncToggle = allowModelImport && compatibleSupportsModelImport && canImportModels && (
    <Button
      size="sm"
      variant="outline"
      onClick={handleToggleAutoSync}
      disabled={togglingAutoSync}
      aria-pressed={isAutoSyncEnabled}
      className="text-xs"
      title={t("autoSyncTooltip")}
    >
      <Icon
        name={isAutoSyncEnabled ? "toggle_on" : "toggle_off"}
        size={16}
        className={isAutoSyncEnabled ? "text-success" : "text-text-muted"}
      />
      <span className="text-text-main">{t("autoSync")}</span>
    </Button>
  );
  const modelDiscoveryControls = (
    <>
      {autoFetchModelsToggle}
      {autoSyncToggle}
    </>
  );

  const clearAllButton = (modelMeta.customModels.length > 0 ||
    providerAliasEntries.length > 0 ||
    syncedAvailableModels.length > 0 ||
    (modelMeta.modelCompatOverrides?.length ?? 0) > 0) && (
    <Button
      size="sm"
      variant="danger"
      icon="delete_sweep"
      onClick={handleClearAllModels}
      disabled={clearingModels}
      title={t("clearAllModels")}
      className="text-xs"
    >
      <span>{t("clearAllModels")}</span>
    </Button>
  );

  if (isManagedAvailableModelsProvider) {
    const description =
      providerId === "openrouter"
        ? t("openRouterAnyModelHint")
        : isCcCompatible
          ? t("ccCompatibleModelsDescription")
          : t("compatibleModelsDescription", {
              type: isAnthropicCompatible ? t("anthropic") : t("openai"),
            });
    const inputLabel = providerId === "openrouter" ? t("modelIdFromOpenRouter") : t("modelId");
    const inputPlaceholder =
      providerId === "openrouter"
        ? t("openRouterModelPlaceholder")
        : isCcCompatible
          ? "claude-sonnet-4-6"
          : isAnthropicCompatible
            ? t("anthropicCompatibleModelPlaceholder")
            : t("openaiCompatibleModelPlaceholder");

    return (
      <div>
        <ActionBar align="start" className="mb-4">
          {modelDiscoveryControls}
          {clearAllButton}
          {codexFilter}
        </ActionBar>
        <CompatibleModelsSection
          services={services}
          providerStorageAlias={providerStorageAlias}
          providerDisplayAlias={providerDisplayAlias}
          modelAliases={modelAliases}
          comboUsage={comboUsage}
          availableModels={syncedAvailableModels}
          syncedCatalogAuthoritative={syncedCatalogAuthoritative}
          customModels={modelMeta.customModels}
          modelCompatOverrides={modelMeta.modelCompatOverrides}
          fallbackModels={compatibleFallbackModels}
          endpointAdapters={modelMeta.endpointAdapters ?? {}}
          description={description}
          inputLabel={inputLabel}
          inputPlaceholder={inputPlaceholder}
          copied={copied}
          onCopy={onCopy}
          onSetAlias={onSetAlias}
          onDeleteAlias={onDeleteAlias}
          connections={connections}
          isAnthropic={isAnthropicProtocolCompatible}
          onImportWithProgress={handleCompatibleImportWithProgress}
          t={t}
          effectiveModelNormalize={effectiveModelNormalize}
          effectiveModelPreserveDeveloper={effectiveModelPreserveDeveloper}
          getUpstreamHeadersRecord={getUpstreamHeadersRecordForModel}
          saveModelCompatFlags={saveModelCompatFlags}
          compatSavingModelId={compatSavingModelId}
          onModelsChanged={fetchProviderModelMeta}
          allowImport={allowModelImport && compatibleSupportsModelImport}
          isModelHidden={effectiveModelHidden}
          onToggleHidden={(modelId, hidden) => handleToggleModelHidden(providerId, modelId, hidden)}
          onBulkToggleHidden={(modelIds, hidden) =>
            handleBulkToggleModelHidden(providerId, modelIds, hidden)
          }
          bulkTogglePending={bulkVisibilityAction !== null}
          togglingModelId={togglingModelId}
          onTestModel={onTestModel}
          modelTestStatus={modelTestStatus}
          testingModelId={testingModelId}
          onTestAll={handleTestAll}
          testingAll={testingAll}
          testProgress={testProgress}
          autoHideFailed={autoHideFailed}
          onAutoHideFailedChange={setAutoHideFailed}
        />
      </div>
    );
  }

  if (providerInfo?.passthroughModels) {
    const passthroughDescription =
      providerId === "openrouter"
        ? t("openRouterAnyModelHint")
        : providerId === "bedrock"
          ? t("bedrockModelsDescription")
          : t("passthroughModelsDescription", { provider: providerInfo?.name || providerId });
    const passthroughInputLabel =
      providerId === "openrouter" ? t("modelIdFromOpenRouter") : t("modelId");
    const passthroughInputPlaceholder =
      providerId === "openrouter"
        ? t("openRouterModelPlaceholder")
        : providerId === "bedrock"
          ? t("bedrockModelPlaceholder")
          : t("openaiCompatibleModelPlaceholder");

    return (
      <div>
        <ActionBar align="start" className="mb-4">
          {allowModelImport && (
            <Button
              size="sm"
              variant="secondary"
              icon="download"
              onClick={handleImportModels}
              disabled={!canImportModels || importingModels}
            >
              {importingModels ? t("importingModels") : t("importFromModels")}
            </Button>
          )}
          {modelDiscoveryControls}
          {clearAllButton}
          {codexFilter}
          {allowModelImport && !canImportModels && (
            <span className="text-xs text-text-muted">{t("addConnectionToImport")}</span>
          )}
        </ActionBar>
        <PassthroughModelsSection
          services={services}
          providerAlias={providerAlias}
          modelAliases={modelAliases}
          comboUsage={comboUsage}
          catalogModels={models}
          syncedCatalogAuthoritative={syncedCatalogAuthoritative}
          availableModels={syncedAvailableModels}
          customModels={modelMeta.customModels}
          modelCompatOverrides={modelMeta.modelCompatOverrides}
          endpointAdapters={modelMeta.endpointAdapters ?? {}}
          description={passthroughDescription}
          inputLabel={passthroughInputLabel}
          inputPlaceholder={passthroughInputPlaceholder}
          copied={copied}
          onCopy={onCopy}
          onSetAlias={onSetAlias}
          onDeleteAlias={onDeleteAlias}
          t={t}
          effectiveModelNormalize={effectiveModelNormalize}
          effectiveModelPreserveDeveloper={effectiveModelPreserveDeveloper}
          getUpstreamHeadersRecord={getUpstreamHeadersRecordForModel}
          saveModelCompatFlags={saveModelCompatFlags}
          compatSavingModelId={compatSavingModelId}
          isModelHidden={effectiveModelHidden}
          onToggleHidden={(modelId, hidden) => handleToggleModelHidden(providerId, modelId, hidden)}
          onBulkToggleHidden={(modelIds, hidden) =>
            handleBulkToggleModelHidden(providerId, modelIds, hidden)
          }
          bulkTogglePending={bulkVisibilityAction !== null}
          togglingModelId={togglingModelId}
          onTestModel={onTestModel}
          onModelsChanged={fetchProviderModelMeta}
          modelTestStatus={modelTestStatus}
          onModelTestStatusChange={onModelTestStatusChange}
          testingModelId={testingModelId}
          providerId={providerId}
          modelTestProviderId={selectedConnection?.provider}
          connectionId={selectedConnection?.id ?? ""}
          modelTestAccountError={modelTestAccountError}
          autoHideFailed={autoHideFailed}
          onAutoHideFailedChange={setAutoHideFailed}
        />
      </div>
    );
  }

  const importButton =
    allowModelImport || clearAllButton || codexFilter ? (
      <ActionBar align="start" className="mb-4">
        {allowModelImport && (
          <Button
            size="sm"
            variant="secondary"
            icon="download"
            onClick={handleImportModels}
            disabled={!canImportModels || importingModels}
          >
            {importingModels ? t("importingModels") : t("importFromModels")}
          </Button>
        )}
        {allowModelImport && modelDiscoveryControls}
        {clearAllButton}
        {codexFilter}
        {allowModelImport && !canImportModels && (
          <span className="text-xs text-text-muted">{t("addConnectionToImport")}</span>
        )}
      </ActionBar>
    ) : null;

  const chatModels = getCatalogChatModels(models, services, {
    syncedCatalogAuthoritative,
    allowModelImport,
    hideFixedReasoning: visibility.hidden,
  });
  const serviceRows = filterServices(
    services,
    modelFilter,
    visibilityFilter,
    freeFilter,
    sortFreeFirst
  );
  const totalCount = chatModels.length + services.rows.length;
  if (totalCount === 0) {
    return (
      <div>
        {importButton}
        <p className="text-sm text-text-muted">{t("noModelsConfigured")}</p>
      </div>
    );
  }

  const aliasByModelId = Object.entries(modelAliases).reduce<Record<string, string>>(
    (acc, [alias, fullModel]) => {
      const prefix = `${providerDisplayAlias}/`;
      if (fullModel.startsWith(prefix)) {
        const modelId = fullModel.slice(prefix.length);
        const displayAlias = getDisplayModelAlias(modelId, alias);
        if (displayAlias) acc[modelId] = displayAlias;
      }
      return acc;
    },
    {}
  );

  const modelsWithVisibility = chatModels.map((model) => ({
    ...model,
    isHidden: effectiveModelHidden(model.id),
    isFree: isModelFreeForProviderPage(
      providerId,
      { id: model.id, name: model.name, isFree: (model as any).isFree },
      strictFreeBadge
    ),
  }));
  const filteredModels = modelsWithVisibility.filter((model) => {
    const matchesQuery = matchesModelCatalogQuery(modelFilter, {
      modelId: model.id,
      modelName: model.name,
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
    ? sortModelsFreeFirst(filteredModels, { isFree: (m) => m.isFree, key: (m) => m.id })
    : filteredModels;
  const activeCount = modelsWithVisibility.filter((m) => !m.isHidden).length;
  const hiddenFilteredCount = filteredModels.filter((m) => m.isHidden).length;
  const visibleFilteredCount = filteredModels.length - hiddenFilteredCount;
  const testAllTargets = filteredModels
    .filter((m) => !m.isHidden)
    .map((m) => ({ modelId: m.id, fullModel: `${providerDisplayAlias}/${m.id}` }));

  const renderModel = (
    model: (typeof modelsWithVisibility)[number],
    onToggleHidden?: (modelId: string, hidden: boolean) => Promise<void>
  ) => (
    <ModelRow
      key={model.id}
      model={{
        ...model,
        noLog: resolveModelNoLogOverride(model.id, customModelMap, compatOverrideMap),
      }}
      endpointInfo={(() => {
        const discovered = syncedAvailableModels.find((row) => row.id === model.id);
        const operator = modelMeta.customModels.find((row) => row.id === model.id);
        // Endpoint metadata and its provenance travel together: taking them
        // from different rows reports a discovered list under a registry
        // row's (absent) provenance, which is how a declared Mistral card
        // still rendered as "Assumed". The operator row wins outright; then
        // the discovered row; the registry row only when it declares a list.
        const endpointSource = operator?.supportedEndpoints?.length
          ? operator
          : discovered?.supportedEndpoints?.length
            ? discovered
            : model.supportedEndpoints?.length
              ? model
              : undefined;
        return {
          supportedEndpoints: endpointSource?.supportedEndpoints,
          endpointCapabilitySource: endpointSource?.endpointCapabilitySource,
          discoveredEndpoints: discovered?.supportedEndpoints,
          resettable: Boolean(discovered && operator?.endpointCapabilitySource === "operator"),
          onChanged: fetchProviderModelMeta,
          adapterStatuses: modelMeta.endpointAdapters ?? {},
        };
      })()}
      fullModel={`${providerDisplayAlias}/${model.id}`}
      provider={providerId}
      alias={aliasByModelId[model.id]}
      combos={comboUsage?.[model.id]}
      copied={copied}
      onCopy={onCopy}
      onSetAlias={(a) => onSetAlias(model.id, a, providerDisplayAlias)}
      onDeleteAlias={
        aliasByModelId[model.id] ? () => onDeleteAlias(aliasByModelId[model.id]) : undefined
      }
      t={t}
      showDeveloperToggle
      effectiveModelNormalize={effectiveModelNormalize}
      effectiveModelPreserveDeveloper={effectiveModelPreserveDeveloper}
      getUpstreamHeadersRecord={(p) => getUpstreamHeadersRecordForModel(model.id, p)}
      saveModelCompatFlags={saveModelCompatFlags}
      compatDisabled={compatSavingModelId === model.id}
      onToggleHidden={onToggleHidden}
      togglingHidden={togglingModelId === model.id}
      onTestModel={onTestModel}
      testStatus={modelTestStatus[model.id] || null}
      testingModel={testingModelId === model.id}
      contextWindowOverride={contextOverrides[model.id] ?? null}
      onSaveContextWindowOverride={saveContextWindowOverride}
      savingContextOverride={savingContextModelId === model.id}
      maxOutputTokenOverride={outputOverrides.overrides[model.id] ?? null}
      onSaveMaxOutputTokenOverride={outputOverrides.save}
      savingOutputOverride={outputOverrides.savingModelId === model.id}
      isFree={model.isFree}
      visionOverride={catalogVisionOverrides[model.id]}
      onSaveVisionOverride={visionOverrides.save}
      savingVisionOverride={visionOverrides.savingModelId !== null}
    />
  );
  const toggleHidden = (modelId: string, hidden: boolean) =>
    handleToggleModelHidden(providerId, modelId, hidden);
  const renderServiceModel = (row: ServiceRow) => {
    const model = models.find(({ id }) => id === row.id);
    if (!model || services.isChat(model)) return null;
    // The group's own button hides the service, so its row does not offer the chat flag.
    const isHidden = row.management?.hidden ?? effectiveModelHidden(row.id);
    const toggle = row.management?.visibility ? undefined : toggleHidden;
    return renderModel({ ...model, isHidden, isFree: row.isFree }, toggle);
  };

  return (
    <div>
      {importButton}
      <ModelVisibilityToolbar
        t={t}
        filterValue={modelFilter}
        onFilterChange={setModelFilter}
        activeCount={activeCount + services.activeCount}
        totalCount={totalCount}
        onSelectAll={() =>
          handleBulkToggleModelHidden(
            providerId,
            filteredModels.map((model) => model.id),
            false
          )
        }
        onDeselectAll={() =>
          handleBulkToggleModelHidden(
            providerId,
            filteredModels.map((model) => model.id),
            true
          )
        }
        selectAllDisabled={hiddenFilteredCount === 0 || bulkVisibilityAction !== null}
        deselectAllDisabled={visibleFilteredCount === 0 || bulkVisibilityAction !== null}
        onTestAll={testAllTargets.length ? () => handleTestAll(testAllTargets) : undefined}
        testingAll={testingAll}
        testProgress={testProgress}
        visibilityFilter={visibilityFilter}
        onVisibilityFilterChange={setVisibilityFilter}
        autoHideFailed={autoHideFailed}
        onAutoHideFailedChange={setAutoHideFailed}
        freeFilter={freeFilter}
        onFreeFilterChange={setFreeFilter}
        sortFreeFirst={sortFreeFirst}
        onSortFreeFirstChange={setSortFreeFirst}
        onCompare={() => setShowIntelligence(true)}
        compareDisabled={chatModels.length === 0}
      />
      {/* The comparison panel takes the grid's place while it is open; the grid stays mounted
          (hidden) so per-row state survives closing the panel. */}
      {showIntelligence && (
        <ModelIntelligencePanel
          t={t}
          providerId={providerId}
          providerName={providerInfo?.name || providerId}
          onClose={() => setShowIntelligence(false)}
        />
      )}
      <div hidden={showIntelligence}>
        <ServiceModelGroups
          controls={services.controls}
          provider={providerId}
          rows={serviceRows}
          chatCount={displayModels.length}
          copied={copied}
          onCopy={onCopy}
          renderModel={renderServiceModel}
          t={t}
        >
          <AutoGrid>
            {displayModels.map((model) => renderModel(model, toggleHidden))}
            {filteredModels.length + serviceRows.length === 0 && modelFilter && (
              <p className="col-span-full text-sm text-text-muted py-2">
                {providerText(t, "noModelsMatch", `No models match "${modelFilter}"`, {
                  filter: modelFilter,
                })}
              </p>
            )}
          </AutoGrid>
        </ServiceModelGroups>
      </div>
    </div>
  );
}

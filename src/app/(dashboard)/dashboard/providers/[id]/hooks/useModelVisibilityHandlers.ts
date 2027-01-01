"use client";

/**
 * useModelVisibilityHandlers — Issue #3501 Phase 1l
 *
 * Owns model-visibility/compat state and handlers previously inline in
 * ProviderDetailPageClient:
 *  - State: compatSavingModelId, togglingModelId, bulkVisibilityAction,
 *           clearingModels, modelFilter, testingModelId, modelTestStatus,
 *           testingAll, testProgress, autoHideFailed, visibilityFilter
 *  - Derived: providerAliasEntries
 *  - Handlers: saveModelCompatFlags, handleToggleModelHidden,
 *              handleBulkToggleModelHidden, handleClearAllModels,
 *              onTestModel, handleTestAll
 *
 * onTestModel and handleTestAll share handleToggleModelHidden — kept in the
 * same hook to avoid cross-hook cycles.
 *
 * Cycle-safe: imports only from leaf modules. No import from
 * ProviderDetailPageClient.
 */

import { useState, useMemo } from "react";
import {
  formatProviderModelsErrorResponse,
  providerText,
  recordTestAllOutcome,
  type TestAllTally,
  testAllSummaryMessages,
  evaluateTestAllEntry,
  getProviderModelTestId,
  shouldSwitchToVisibleFilter,
  type ProviderMessageTranslator,
  type CompatByProtocolMap,
} from "../providerPageHelpers";
import type { NotificationStore } from "@/store/notificationStore";
import { extractApiErrorMessage } from "@/shared/http/apiErrorMessage";

type NotifyStore = NotificationStore;

// ──── types ──────────────────────────────────────────────────────────────────

/** Subset of ModelCompatSavePatch fields needed by this hook. */
export interface ModelCompatSavePatch {
  normalizeToolCallId?: boolean;
  preserveOpenAIDeveloperRole?: boolean;
  upstreamHeaders?: Record<string, string>;
  compatByProtocol?: CompatByProtocolMap;
  isHidden?: boolean;
  /** Per-model no-log flag; null unsets back to the logging default. */
  noLog?: boolean | null;
}

type ModelTestStatus = "ok" | "error" | "quota";
type ModelTestStatuses = Record<string, ModelTestStatus>;
const EMPTY_TEST_STATUSES: ModelTestStatuses = {};

export interface UseModelVisibilityHandlersParams {
  providerId: string;
  modelAliases: Record<string, string>;
  /** The computed custom-model map from useModelCompatState. */
  customMap: Map<string, unknown>;
  providerStorageAlias: string;
  fetchProviderModelMeta: () => Promise<void>;
  fetchAliases: () => Promise<void>;
  notify: NotifyStore;
  /** Kit confirmation dialog (`useConfirmDialog().requestConfirm`); resolves true on confirm. */
  requestConfirm: (message: string) => Promise<boolean>;
  t: ProviderMessageTranslator;
  formatProviderModelsErrorResponse?: typeof formatProviderModelsErrorResponse;
  /** The account selected in the model tests control. */
  selectedConnection: { id?: string; provider?: string } | null;
  modelTestAccountError?: string;
  /** The provider node (may be null). */
  providerNode: any;
}

export interface UseModelVisibilityHandlersReturn {
  compatSavingModelId: string | null;
  togglingModelId: string | null;
  bulkVisibilityAction: "select" | "deselect" | null;
  clearingModels: boolean;
  modelFilter: string;
  testingModelId: string | null;
  modelTestStatus: ModelTestStatuses;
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
  /** Apply a model's test-all result to the per-row status icon (used by the
   *  passthrough section, which runs its own test-all loop). */
  onModelTestStatusChange: (modelId: string, status: "ok" | "error" | "quota") => void;
}

// ──── hook ───────────────────────────────────────────────────────────────────

export function useModelVisibilityHandlers({
  providerId,
  modelAliases,
  customMap,
  providerStorageAlias,
  fetchProviderModelMeta,
  fetchAliases,
  notify,
  requestConfirm,
  t,
  selectedConnection,
  modelTestAccountError,
  providerNode,
}: UseModelVisibilityHandlersParams): UseModelVisibilityHandlersReturn {
  const [compatSavingModelId, setCompatSavingModelId] = useState<string | null>(null);
  const [togglingModelId, setTogglingModelId] = useState<string | null>(null);
  const [bulkVisibilityAction, setBulkVisibilityAction] = useState<"select" | "deselect" | null>(
    null
  );
  const [clearingModels, setClearingModels] = useState(false);
  const [modelFilter, setModelFilter] = useState("");
  const [testingModelId, setTestingModelId] = useState<string | null>(null);
  const [testStatusesByAccount, setTestStatusesByAccount] = useState<
    Record<string, ModelTestStatuses>
  >({});
  const modelTestConnectionId = selectedConnection?.id;
  const modelTestProviderId = selectedConnection?.provider || providerId;
  // A dashboard can group accounts that dispatch through different provider IDs.
  const getTestModelId = (modelId: string, fullModel: string) =>
    getProviderModelTestId(modelId, fullModel, providerId, modelTestProviderId);
  const testAccountKey = JSON.stringify([providerId, modelTestConnectionId]);
  const modelTestStatus = modelTestAccountError
    ? EMPTY_TEST_STATUSES
    : (testStatusesByAccount[testAccountKey] ?? EMPTY_TEST_STATUSES);
  const updateModelTestStatus = (modelId: string, status?: ModelTestStatus) => {
    setTestStatusesByAccount((previous) => {
      const accountStatuses = previous[testAccountKey];
      if (status) {
        return { ...previous, [testAccountKey]: { ...accountStatuses, [modelId]: status } };
      }
      const remaining = { ...accountStatuses };
      delete remaining[modelId];
      return { ...previous, [testAccountKey]: remaining };
    });
  };
  const [testingAll, setTestingAll] = useState(false);
  const [testProgress, setTestProgress] = useState<{ done: number; total: number } | null>(null);
  const [autoHideFailed, setAutoHideFailed] = useState(false);
  const [visibilityFilter, setVisibilityFilter] = useState<"all" | "visible" | "hidden">("all");

  const providerAliasEntries = useMemo(
    () =>
      Object.entries(modelAliases).filter(
        ([, model]) => typeof model === "string" && model.startsWith(`${providerStorageAlias}/`)
      ) as [string, string][],
    [modelAliases, providerStorageAlias]
  );

  const saveModelCompatFlags = async (modelId: string, patch: ModelCompatSavePatch) => {
    setCompatSavingModelId(modelId);
    try {
      const c = customMap.get(modelId) as Record<string, unknown> | undefined;
      let body: Record<string, unknown>;
      const hasNoLogPatch = Object.prototype.hasOwnProperty.call(patch, "noLog");
      const onlyCompatByProtocol =
        patch.compatByProtocol &&
        patch.normalizeToolCallId === undefined &&
        patch.preserveOpenAIDeveloperRole === undefined &&
        !("upstreamHeaders" in patch) &&
        !hasNoLogPatch;

      if (c) {
        if (onlyCompatByProtocol) {
          body = {
            provider: providerId,
            modelId,
            compatByProtocol: patch.compatByProtocol,
          };
        } else {
          body = {
            provider: providerId,
            modelId,
            modelName: (c.name as string) || modelId,
            source: (c.source as string) || "manual",
            apiFormat: (c.apiFormat as string) || "chat-completions",
            supportedEndpoints:
              Array.isArray(c.supportedEndpoints) && (c.supportedEndpoints as unknown[]).length
                ? c.supportedEndpoints
                : ["chat"],
            // Keep an unset flag unset (JSON drops undefined) so a provider-level
            // runtime default (mistral, #19338) is not pinned to false by an edit
            // of an unrelated compat flag.
            normalizeToolCallId:
              patch.normalizeToolCallId !== undefined
                ? patch.normalizeToolCallId
                : Object.prototype.hasOwnProperty.call(c, "normalizeToolCallId")
                  ? Boolean(c.normalizeToolCallId)
                  : undefined,
            preserveOpenAIDeveloperRole:
              patch.preserveOpenAIDeveloperRole !== undefined
                ? patch.preserveOpenAIDeveloperRole
                : Object.prototype.hasOwnProperty.call(c, "preserveOpenAIDeveloperRole")
                  ? Boolean(c.preserveOpenAIDeveloperRole)
                  : true,
          };
          if (patch.compatByProtocol) body.compatByProtocol = patch.compatByProtocol;
          if (hasNoLogPatch) body.noLog = patch.noLog;
        }
      } else {
        body = { provider: providerId, modelId, ...patch };
      }
      const res = await fetch("/api/provider-models", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const detail = await formatProviderModelsErrorResponse(res);
        notify.error(
          detail ? `${t("failedSaveCustomModel")} — ${detail}` : t("failedSaveCustomModel")
        );
        return;
      }
    } catch {
      notify.error(t("failedSaveCustomModel"));
      return;
    } finally {
      setCompatSavingModelId(null);
    }
    try {
      await fetchProviderModelMeta();
    } catch {
      /* refresh failure is non-critical — data was already saved */
    }
  };

  const handleToggleModelHidden = async (
    providerKey: string,
    modelId: string,
    hidden: boolean
  ): Promise<void> => {
    setTogglingModelId(modelId);
    try {
      const res = await fetch(
        `/api/provider-models?provider=${encodeURIComponent(providerKey)}&modelId=${encodeURIComponent(modelId)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          // #12172: this page manages only Chat models — scope the hide/unhide to
          // "chat" so it never suppresses an identically-ID'd model registered
          // under a different modality's registry (e.g. Image).
          body: JSON.stringify({ isHidden: hidden, modality: "chat" }),
        }
      );
      if (!res.ok) {
        const detail = await res.text().catch(() => "");
        notify.error(detail || t("failedSaveCustomModel"));
        return;
      }
      await Promise.all([fetchProviderModelMeta().catch(() => {}), fetchAliases().catch(() => {})]);
    } catch {
      notify.error(t("failedSaveCustomModel"));
    } finally {
      setTogglingModelId(null);
    }
  };

  const handleBulkToggleModelHidden = async (
    providerKey: string,
    modelIds: string[],
    hidden: boolean
  ): Promise<void> => {
    if (modelIds.length === 0) return;
    setBulkVisibilityAction(hidden ? "deselect" : "select");
    try {
      const res = await fetch(`/api/provider-models?provider=${encodeURIComponent(providerKey)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        // #12172: same "chat"-only scoping as the single-model toggle above.
        body: JSON.stringify({ isHidden: hidden, modelIds, modality: "chat" }),
      });
      if (!res.ok) {
        const detail = await res.text().catch(() => "");
        notify.error(detail || t("failedSaveCustomModel"));
        return;
      }
      await Promise.all([fetchProviderModelMeta().catch(() => {}), fetchAliases().catch(() => {})]);
    } catch {
      notify.error(t("failedSaveCustomModel"));
    } finally {
      setBulkVisibilityAction(null);
    }
  };

  const handleClearAllModels = async () => {
    if (clearingModels) return;
    if (!(await requestConfirm(t("clearAllModelsConfirm")))) return;
    setClearingModels(true);
    try {
      const targetProviders = Array.from(
        new Set([providerStorageAlias, providerId].filter(Boolean))
      );
      const responses = await Promise.all(
        targetProviders.map((targetProvider) =>
          fetch(`/api/provider-models?provider=${encodeURIComponent(targetProvider)}&all=true`, {
            method: "DELETE",
          })
        )
      );
      if (responses.every((res) => res.ok)) {
        // Also delete all aliases that belong to this provider
        await Promise.all(
          providerAliasEntries.map(([alias]) =>
            fetch(`/api/models/alias?alias=${encodeURIComponent(alias)}`, {
              method: "DELETE",
            }).catch(() => {})
          )
        );
        await fetchProviderModelMeta();
        await fetchAliases();
        notify.success(t("clearAllModelsSuccess"));
      } else {
        notify.error(t("clearAllModelsFailed"));
      }
    } catch {
      notify.error(t("clearAllModelsFailed"));
    } finally {
      setClearingModels(false);
    }
  };

  const onTestModel = async (modelId: string, fullModel: string) => {
    if (modelTestAccountError) {
      notify.error(modelTestAccountError);
      return;
    }
    setTestingModelId(modelId);
    updateModelTestStatus(modelId);
    try {
      const res = await fetch("/api/models/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          providerId: selectedConnection?.provider || providerNode?.id || providerId,
          modelId: getTestModelId(modelId, fullModel),
          connectionId: modelTestConnectionId,
        }),
      });
      const data = await res.json();
      if (res.ok && data.status === "ok") {
        notify.success(
          providerText(
            t,
            "testModelSuccess",
            `Model ${modelId} is working. Latency: ${data.latencyMs}ms`,
            {
              modelId,
              latencyMs: data.latencyMs,
            }
          )
        );
        updateModelTestStatus(modelId, "ok");
      } else if (data.skipped) {
        // A skipped probe never ran — neither healthy nor broken, so no status icon.
        notify.info(
          extractApiErrorMessage(data, providerText(t, "modelTestFailed", "Model test failed"))
        );
      } else {
        // extractApiErrorMessage coerces any object-shaped `error` (e.g. a Zod
        // format object) to a string so notify.error never hands the toast a
        // non-string child (React #31 → frozen page).
        notify.error(
          extractApiErrorMessage(data, providerText(t, "modelTestFailed", "Model test failed"))
        );
        updateModelTestStatus(modelId, "error");
      }
    } catch (err) {
      notify.error(providerText(t, "modelTestNetworkError", "Network error testing model"));
      updateModelTestStatus(modelId, "error");
    } finally {
      setTestingModelId(null);
    }
  };

  const handleTestAll = async (
    targets: Array<{ modelId: string; fullModel: string }>
  ): Promise<void> => {
    if (testingAll) return;
    if (modelTestAccountError) {
      notify.error(modelTestAccountError);
      return;
    }
    if (targets.length === 0) {
      notify.error(providerText(t, "noModelsToTest", "No models to test"));
      return;
    }
    setTestingAll(true);
    setTestProgress({ done: 0, total: targets.length });

    const tally: TestAllTally = { ok: 0, error: 0, skipped: 0 };
    let hiddenCount = 0;

    const CHUNK_SIZE = 3;
    for (let i = 0; i < targets.length; i += CHUNK_SIZE) {
      const chunk = targets.slice(i, i + CHUNK_SIZE);
      await Promise.all(
        chunk.map(async ({ modelId, fullModel }) => {
          const testModelId = getTestModelId(modelId, fullModel);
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
              body: JSON.stringify({
                providerId: modelTestProviderId,
                connectionId: modelTestConnectionId,
                modelIds: [testModelId],
              }),
            }).then((r) => r.json());

            const entry = result.results?.[testModelId];
            const outcome = evaluateTestAllEntry(entry, autoHideFailed);
            recordTestAllOutcome(tally, outcome, entry?.error);
            // A skipped probe never ran — neither healthy nor broken, so no status icon.
            if (!outcome.skipped) {
              // #9511: paint "quota" status for quota-exhausted models (amber badge),
              // "ok" for healthy, "error" for genuine failures.
              updateModelTestStatus(modelId, outcome.isQuota ? "quota" : outcome.status);
            }
            if (outcome.shouldHide) {
              // Hidden flag keyed by providerId — same as the manual eye toggle and the read
              // (fetchProviderModelMeta). providerStorageAlias wrote it under the alias while the
              // read looked under the canonical id, so auto-hide never reflected.
              await handleToggleModelHidden(providerId, modelId, true);
              hiddenCount++;
            }
          } catch (e) {
            tally.error++;
            updateModelTestStatus(modelId, "error");
          }
          setTestProgress((prev) => (prev ? { done: prev.done + 1, total: prev.total } : null));
        })
      );
    }

    for (const message of testAllSummaryMessages(t, tally)) {
      notify.info(message);
    }
    if (hiddenCount > 0) {
      notify.info(providerText(t, "testAllFailedHidden", "{count} hidden", { count: hiddenCount }));
      // Bug #4887: switch to "visible" so the models we just auto-hid disappear
      // on-screen — parity with PassthroughModelsSection (#3610). Without this,
      // failed models were hidden in the DB but stayed visible under the "All"
      // filter, so on GLM (and other OAuth providers using this hook's handleTestAll)
      // it looked like nothing was hidden.
      if (shouldSwitchToVisibleFilter({ autoHideFailed, hiddenCount })) {
        setVisibilityFilter("visible");
      }
    }
    setTestingAll(false);
    setTestProgress(null);
  };

  return {
    compatSavingModelId,
    togglingModelId,
    bulkVisibilityAction,
    clearingModels,
    modelFilter,
    testingModelId,
    modelTestStatus,
    testingAll,
    testProgress,
    autoHideFailed,
    visibilityFilter,
    providerAliasEntries,
    setModelFilter,
    setAutoHideFailed,
    setVisibilityFilter,
    saveModelCompatFlags,
    handleToggleModelHidden,
    handleBulkToggleModelHidden,
    handleClearAllModels,
    onTestModel,
    handleTestAll,
    onModelTestStatusChange: updateModelTestStatus,
  };
}

"use client";

import Icon from "@/shared/components/Icon";

import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@omniroute/ui-kit/button";
import { PageHeader } from "@omniroute/ui-kit/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@omniroute/ui-kit/tabs";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import { CardSkeleton } from "@/shared/components/Loading";
import Badge from "@/shared/components/Badge";
import IconChip from "@/shared/components/IconChip";
import { useNotificationStore } from "@/store/notificationStore";
import { useConfirmDialog } from "@/shared/hooks/useConfirmDialog";
import { getProviderDisplayName } from "@/lib/display/names";
import { compareTr, matchesSearch } from "@/shared/utils/turkishText";
import { extractApiErrorMessage } from "@/shared/http/apiErrorMessage";
import type { ProviderConnection } from "@/app/(dashboard)/dashboard/api-manager/components/ProviderConnectionPermissionList";
import {
  useApiKeyAccessForm,
  withClaudeCodeDefaultModel,
  type ApiKeyAccessData,
  type AccessEditorTab,
} from "./useApiKeyAccessForm";
import GeneralTab from "./tabs/GeneralTab";
import ModelsTab, { type Model, type ProviderGroup } from "./tabs/ModelsTab";
import CombosTab, { type ComboOption } from "./tabs/CombosTab";
import ConnectionsTab from "./tabs/ConnectionsTab";
import LimitsTab from "./tabs/LimitsTab";
import BehaviourTab from "./tabs/BehaviourTab";

const TABS: Array<{ id: AccessEditorTab; icon: string; labelKey: string }> = [
  { id: "general", icon: "tune", labelKey: "tabGeneral" },
  { id: "models", icon: "psychology", labelKey: "tabModels" },
  { id: "combos", icon: "hub", labelKey: "tabCombos" },
  { id: "connections", icon: "cable", labelKey: "tabConnections" },
  { id: "limits", icon: "speed", labelKey: "tabLimits" },
  { id: "behaviour", icon: "toggle_on", labelKey: "tabBehaviour" },
];

function useDebouncedValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debouncedValue;
}

interface ApiKeyAccessEditorFormProps {
  apiKey: ApiKeyAccessData;
  setApiKey: (key: ApiKeyAccessData) => void;
  allModels: Model[];
  modelsLoaded: boolean;
  allCombos: ComboOption[];
  allConnections: ProviderConnection[];
  activeTab: AccessEditorTab;
  switchTab: (tab: AccessEditorTab) => void;
}

function useAccessFormContext({
  apiKey,
  setApiKey,
  allModels,
  modelsLoaded,
  allCombos,
  allConnections,
  activeTab,
  switchTab,
}: ApiKeyAccessEditorFormProps) {
  const t = useTranslations("apiManager");
  const ts = useTranslations("settings");

  const tabListRef = useRef<HTMLDivElement | null>(null);
  const [searchModel, setSearchModel] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form management hook initialized with non-null apiKey
  const form = useApiKeyAccessForm(apiKey, t);

  const handleTabKeyDown = useAccessTabKeyboard(switchTab, tabListRef);
  const navigationConfirmDialog = useAccessNavigationGuard(form.isDirty, t);
  const { permissionModels, filteredModelsByProvider } = useAccessModelGroups(
    allModels,
    searchModel,
    t
  );
  const handleSave = useSaveAccessKey({
    apiKey,
    setApiKey,
    form,
    isSubmitting,
    setIsSubmitting,
    t,
  });
  return {
    apiKey,
    form,
    t,
    ts,
    tabListRef,
    activeTab,
    switchTab,
    handleTabKeyDown,
    isSubmitting,
    handleSave,
    permissionModels,
    filteredModelsByProvider,
    modelsLoaded,
    searchModel,
    setSearchModel,
    allCombos,
    allConnections,
    navigationConfirmDialog,
  };
}
function useAccessTabKeyboard(
  switchTab: ApiKeyAccessEditorFormProps["switchTab"],
  tabListRef: React.RefObject<HTMLDivElement | null>
) {
  // Keyboard navigation for tablist
  const handleTabKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
      let nextIndex = currentIndex;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        nextIndex = (currentIndex + 1) % TABS.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        nextIndex = (currentIndex - 1 + TABS.length) % TABS.length;
      } else if (e.key === "Home") {
        e.preventDefault();
        nextIndex = 0;
      } else if (e.key === "End") {
        e.preventDefault();
        nextIndex = TABS.length - 1;
      }

      if (nextIndex !== currentIndex) {
        const nextTab = TABS[nextIndex].id;
        switchTab(nextTab);
        const button = tabListRef.current?.querySelector<HTMLButtonElement>(`#tab-${nextTab}`);
        button?.focus();
      }
    },
    [switchTab, tabListRef]
  );

  return handleTabKeyDown;
}
function isModifiedAccessClick(e: MouseEvent): boolean {
  return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}

function isLeavingAccessPage(e: MouseEvent): boolean {
  // Modified or non-primary clicks open a new tab/window and never leave this page.
  if (e.defaultPrevented || e.button !== 0) return false;
  if (isModifiedAccessClick(e)) return false;
  const anchor = e.target instanceof Element ? e.target.closest("a") : null;
  if (!anchor || !anchor.href || anchor.hasAttribute("download")) return false;
  const linkTarget = anchor.getAttribute("target");
  if (linkTarget && linkTarget !== "_self") return false;
  if (anchor.origin !== window.location.origin) return false;
  // An in-page anchor (same path and query, only the hash differs) never leaves the page.
  const { pathname, search } = window.location;
  if (anchor.hash && anchor.pathname === pathname && anchor.search === search) return false;
  return true;
}
function useAccessNavigationGuard(isDirty: boolean, t: ReturnType<typeof useTranslations>) {
  const router = useRouter();
  const { requestConfirm, confirmDialog } = useConfirmDialog();
  // Dirty navigation guard (browser close / reload)
  useEffect(() => {
    if (!isDirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [isDirty]);

  // Dirty navigation guard (in-app link clicks)
  useEffect(() => {
    if (!isDirty) return;
    const handleDocumentClick = (e: MouseEvent) => {
      if (!isLeavingAccessPage(e)) return;
      const anchor = (e.target as Element).closest("a") as HTMLAnchorElement;
      // The kit dialog is asynchronous: hold the navigation and follow the link only once
      // the user confirms. Cancel leaves the user on the page with the edits intact.
      e.preventDefault();
      e.stopPropagation();
      const destination = `${anchor.pathname}${anchor.search}${anchor.hash}`;
      void requestConfirm(t("unsavedChangesWarning")).then((ok) => {
        if (ok) router.push(destination);
      });
    };
    document.addEventListener("click", handleDocumentClick, true);
    return () => document.removeEventListener("click", handleDocumentClick, true);
  }, [isDirty, t, requestConfirm, router]);

  return confirmDialog;
}
function useAccessModelGroups(
  allModels: Model[],
  searchModel: string,
  t: ReturnType<typeof useTranslations>
) {
  // Models provider grouping
  const permissionModels = useMemo(() => withClaudeCodeDefaultModel(allModels), [allModels]);
  const debouncedSearchModel = useDebouncedValue(searchModel, 150);

  const modelsByProvider = useMemo((): ProviderGroup[] => {
    const grouped: Record<string, Model[]> = {};
    for (const model of permissionModels) {
      const provider =
        getProviderDisplayName(model.owned_by) || model.owned_by || t("unknownProvider");
      if (!grouped[provider]) grouped[provider] = [];
      grouped[provider].push(model);
    }
    return Object.entries(grouped).sort((a, b) => compareTr(a[0], b[0]));
  }, [permissionModels, t]);

  const filteredModelsByProvider = useMemo((): ProviderGroup[] => {
    if (!debouncedSearchModel.trim()) return modelsByProvider;
    return modelsByProvider
      .map(([provider, models]): ProviderGroup => [
        provider,
        models.filter(
          (m) =>
            matchesSearch(m.id, debouncedSearchModel) ||
            matchesSearch(m.name || "", debouncedSearchModel) ||
            matchesSearch(provider, debouncedSearchModel)
        ),
      ])
      .filter(([, models]) => models.length > 0);
  }, [modelsByProvider, debouncedSearchModel]);

  return { permissionModels, filteredModelsByProvider };
}
function useSaveAccessKey({
  apiKey,
  setApiKey,
  form,
  isSubmitting,
  setIsSubmitting,
  t,
}: {
  apiKey: ApiKeyAccessData;
  setApiKey: ApiKeyAccessEditorFormProps["setApiKey"];
  form: ReturnType<typeof useApiKeyAccessForm>;
  isSubmitting: boolean;
  setIsSubmitting: React.Dispatch<React.SetStateAction<boolean>>;
  t: ReturnType<typeof useTranslations>;
}) {
  const { success: successToast, error: errorToast } = useNotificationStore();
  const keyUrl = `/api/keys/${encodeURIComponent(apiKey.id)}`;

  // The save already succeeded and the form is clean; a failed refresh only means the page
  // keeps showing what was just saved, so it must not surface as a save error.
  const refreshSavedKey = async () => {
    try {
      const res = await fetch(keyUrl, { cache: "no-store" });
      if (res.ok) setApiKey(await res.json());
    } catch (err) {
      console.warn("Could not refresh the API key after saving:", err);
    }
  };

  const handleSave = async () => {
    if (isSubmitting || form.hasErrors) return;

    setIsSubmitting(true);
    try {
      let saved = false;
      try {
        const res = await fetch(keyUrl, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form.buildPayload()),
        });
        if (res.ok) {
          saved = true;
          form.markClean();
          successToast(t("accessUpdatedSuccess"));
        } else {
          const errorData = await res.json();
          errorToast(extractApiErrorMessage(errorData, t("failedUpdateAccess")));
        }
      } catch (err) {
        console.error("Error saving API key access:", err);
        errorToast(t("failedUpdateAccess"));
      }
      if (saved) await refreshSavedKey();
    } finally {
      setIsSubmitting(false);
    }
  };

  return handleSave;
}

type AccessFormContext = ReturnType<typeof useAccessFormContext>;
function AccessGeneralPanelPanelContent({ context }: { context: AccessFormContext }) {
  const { apiKey, form } = context;
  return (
    <GeneralTab
      apiKey={apiKey}
      formState={form.formState}
      setName={form.setName}
      setIsActive={form.setIsActive}
      setIsBanned={form.setIsBanned}
      setExpiresAt={form.setExpiresAt}
      setManageEnabled={form.setManageEnabled}
      setMcpPermission={form.setMcpPermission}
      setMcpToolScope={form.setMcpToolScope}
      setSelfUsageEnabled={form.setSelfUsageEnabled}
      setSelfAccountQuotaEnabled={form.setSelfAccountQuotaEnabled}
      setAllowAllEndpoints={form.setAllowAllEndpoints}
      toggleEndpoint={form.toggleEndpoint}
      nameError={form.tabErrors.general[0]}
      errors={form.tabErrors.general}
    />
  );
}

function AccessModelsPanelPanelContent({ context }: { context: AccessFormContext }) {
  const {
    form,
    permissionModels,
    filteredModelsByProvider,
    modelsLoaded,
    searchModel,
    setSearchModel,
  } = context;
  return (
    <ModelsTab
      formState={form.formState}
      allModels={permissionModels}
      modelsByProvider={filteredModelsByProvider}
      modelsLoaded={modelsLoaded}
      searchModel={searchModel}
      onSearchChange={setSearchModel}
      setAllowAll={form.setAllowAll}
      setSelectedModels={form.setSelectedModels}
      toggleModel={form.toggleModel}
      selectAllModels={form.selectAllModels}
      deselectAllModels={form.deselectAllModels}
      blockClaudeCodeFamily={form.blockClaudeCodeFamily}
      setCatalogScope={form.setCatalogScope}
      setDisableNonPublicModels={form.setDisableNonPublicModels}
      setForcedModel={form.setForcedModel}
      errors={form.tabErrors.models}
    />
  );
}

function AccessCombosPanelPanelContent({ context }: { context: AccessFormContext }) {
  const { form, allCombos } = context;
  return (
    <CombosTab
      formState={form.formState}
      allCombos={allCombos}
      setAllowAllCombos={form.setAllowAllCombos}
      setSelectedCombos={form.setSelectedCombos}
      toggleCombo={form.toggleCombo}
      setAllowAutoCombos={form.setAllowAutoCombos}
      setAllowCcDiscoveryAliases={form.setAllowCcDiscoveryAliases}
      errors={form.tabErrors.combos}
    />
  );
}

function AccessConnectionsPanelPanelContent({ context }: { context: AccessFormContext }) {
  const { form, allConnections } = context;
  return (
    <ConnectionsTab
      formState={form.formState}
      allConnections={allConnections}
      setAllowAllConnections={form.setAllowAllConnections}
      setSelectedConnections={form.setSelectedConnections}
      togglePreferredConnection={form.togglePreferredConnection}
      movePreferredConnection={form.movePreferredConnection}
      clearPreferredConnections={form.clearPreferredConnections}
      errors={form.tabErrors.connections}
    />
  );
}

function AccessLimitsPanelPanelContent({ context }: { context: AccessFormContext }) {
  const { apiKey, form } = context;
  return (
    <LimitsTab
      keyId={apiKey.id}
      formState={form.formState}
      setMaxSessions={form.setMaxSessions}
      setThrottleDelayMs={form.setThrottleDelayMs}
      addRateLimit={form.addRateLimit}
      removeRateLimit={form.removeRateLimit}
      updateRateLimit={form.updateRateLimit}
      setScheduleEnabled={form.setScheduleEnabled}
      setScheduleFrom={form.setScheduleFrom}
      setScheduleUntil={form.setScheduleUntil}
      setScheduleDays={form.setScheduleDays}
      setScheduleTz={form.setScheduleTz}
      setUsageLimitEnabled={form.setUsageLimitEnabled}
      setDailyUsageLimitUsd={form.setDailyUsageLimitUsd}
      setWeeklyUsageLimitUsd={form.setWeeklyUsageLimitUsd}
      setFiveHourUsageLimitUsd={form.setFiveHourUsageLimitUsd}
      errors={form.tabErrors.limits}
    />
  );
}

function AccessBehaviourPanelPanelContent({ context }: { context: AccessFormContext }) {
  const { form } = context;
  return (
    <BehaviourTab
      formState={form.formState}
      setNoLog={form.setNoLog}
      setAutoResolve={form.setAutoResolve}
      setStreamDefaultMode={form.setStreamDefaultMode}
      setCompressionEnabled={form.setCompressionEnabled}
      setCompressionEngines={form.setCompressionEngines}
      setChaosModeEnabled={form.setChaosModeEnabled}
      setAllowUsageCommand={form.setAllowUsageCommand}
      setBypassProviderQuotaPolicyEnabled={form.setBypassProviderQuotaPolicyEnabled}
      errors={form.tabErrors.behaviour}
    />
  );
}

function AccessHeader({ context }: { context: AccessFormContext }) {
  const { apiKey, t } = context;
  return (
    <PageHeader
      compact
      breadcrumbs={
        <div className="flex items-center gap-2 text-xs text-text-muted">
          <Link
            href="/dashboard/api-manager"
            className="hover:text-primary transition-colors inline-flex items-center gap-1"
          >
            <Icon name="arrow_back" size={14} />
            {t("keyManagement")}
          </Link>
          <span>/</span>
          <span className="font-mono text-text-main truncate max-w-[200px]">{apiKey.name}</span>
          <span>/</span>
          <span>{t("accessBreadcrumb")}</span>
        </div>
      }
      title={t("accessEditorTitle", { name: apiKey.name })}
      description={t("accessEditorDesc")}
    />
  );
}

function AccessTabBar({ context }: { context: AccessFormContext }) {
  const { form, t, tabListRef, activeTab, switchTab, handleTabKeyDown } = context;
  return (
    <TabsList
      ref={tabListRef}
      aria-label={t("accessEditorTabsLabel")}
      className="overflow-x-auto scrollbar-none"
    >
      {TABS.map((tabDef, index) => {
        const isSelected = activeTab === tabDef.id;
        const errorCount = form.getTabErrorCount(tabDef.id);

        return (
          <TabsTrigger
            key={tabDef.id}
            value={tabDef.id}
            id={`tab-${tabDef.id}`}
            aria-controls={isSelected ? `panel-${tabDef.id}` : undefined}
            onClick={() => switchTab(tabDef.id)}
            onKeyDown={(e) => handleTabKeyDown(e, index)}
            className="gap-2 whitespace-nowrap"
          >
            <Icon name={tabDef.icon} size={18} />
            <span>{t(tabDef.labelKey)}</span>
            {/* The space keeps the label and the badge text apart in the accessible name;
                    white space between flex items is not rendered. */}
            {errorCount > 0 && " "}
            {errorCount > 0 && (
              <Badge size="sm" variant="error" title={t("errorBadgeLabel", { count: errorCount })}>
                <span aria-hidden="true">{errorCount}</span>
                <span className="sr-only">{t("errorBadgeLabel", { count: errorCount })}</span>
              </Badge>
            )}
          </TabsTrigger>
        );
      })}
    </TabsList>
  );
}

function AccessPanel({ context }: { context: AccessFormContext }) {
  const { activeTab, isSubmitting } = context;
  return (
    <TabsContent
      value={activeTab}
      id={`panel-${activeTab}`}
      aria-labelledby={`tab-${activeTab}`}
      className="focus:outline-none"
    >
      <Card className="p-6">
        {/* Locked while saving: the post-save refresh replaces the form state, so an edit
              made during the request would otherwise be dropped without notice. */}
        <fieldset
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="m-0 min-w-0 border-0 p-0"
        >
          {activeTab === "general" && <AccessGeneralPanelPanelContent context={context} />}

          {activeTab === "models" && <AccessModelsPanelPanelContent context={context} />}

          {activeTab === "combos" && <AccessCombosPanelPanelContent context={context} />}

          {activeTab === "connections" && <AccessConnectionsPanelPanelContent context={context} />}

          {activeTab === "limits" && <AccessLimitsPanelPanelContent context={context} />}

          {activeTab === "behaviour" && <AccessBehaviourPanelPanelContent context={context} />}
        </fieldset>
      </Card>
    </TabsContent>
  );
}

function AccessSaveBar({ context }: { context: AccessFormContext }) {
  const { form, t, ts, isSubmitting, handleSave } = context;
  return (
    <div className="sticky bottom-0 z-30 rounded-xl border border-border bg-surface/90 p-4 shadow-lg backdrop-blur-md">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {form.isDirty ? (
            <span className="flex items-center gap-1.5 text-xs font-medium text-warning">
              <span className="w-2 h-2 rounded-full bg-warning animate-pulse" />
              {t("unsavedChanges")}
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-xs text-text-muted">
              <Icon name="check_circle" size={16} className="text-success" />
              {ts("saved")}
            </span>
          )}

          {form.hasErrors && (
            <span className="flex items-center gap-1 text-xs text-error font-medium">
              <Icon name="error" size={16} />
              {t("fixValidationErrors")}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button
            type="button"
            variant="outline"
            onClick={form.resetForm}
            disabled={!form.isDirty || isSubmitting}
            className="flex-1 sm:flex-none"
          >
            {t("discardChanges")}
          </Button>
          <Button
            type="button"
            onClick={handleSave}
            disabled={!form.isDirty || isSubmitting || form.hasErrors}
            loading={isSubmitting}
            className="flex-1 sm:flex-none"
          >
            {isSubmitting ? <span>{ts("saving")}</span> : t("saveChanges")}
          </Button>
        </div>
      </div>
    </div>
  );
}
function ApiKeyAccessEditorForm(props: ApiKeyAccessEditorFormProps) {
  const context = useAccessFormContext(props);
  return (
    <div className="flex flex-col gap-6">
      <AccessHeader context={context} />
      <Tabs
        variant="underline"
        value={context.activeTab}
        onValueChange={(next) => context.switchTab(next as typeof context.activeTab)}
        className="flex flex-col gap-6"
      >
        <AccessTabBar context={context} />
        <AccessPanel context={context} />
      </Tabs>
      <AccessSaveBar context={context} />
      {context.navigationConfirmDialog}
    </div>
  );
}

function readAccessCombosResponse(response: Response) {
  return response.ok ? response.json() : Promise.resolve({ combos: [] });
}

async function loadAccessEditorModels({
  cancelled,
  setModelsLoaded,
  setAllModels,
}: {
  cancelled: () => boolean;
  setModelsLoaded: React.Dispatch<React.SetStateAction<boolean>>;
  setAllModels: React.Dispatch<React.SetStateAction<Model[]>>;
}) {
  setModelsLoaded(false);
  try {
    const res = await fetch("/v1/models");
    if (res.ok) {
      const data = await res.json();
      if (!cancelled()) {
        setAllModels(Array.isArray(data.data) ? data.data : []);
      }
      return;
    }

    const [fallbackRes, combosRes] = await Promise.all([
      fetch("/api/models?all=true"),
      fetch("/api/combos"),
    ]);
    if (cancelled()) return;
    if (fallbackRes.ok) {
      const [fallbackData, combosData] = await Promise.all([
        fallbackRes.json(),
        readAccessCombosResponse(combosRes),
      ]);
      const fallbackModels = Array.isArray(fallbackData.models) ? fallbackData.models : [];
      const comboModels = (Array.isArray(combosData.combos) ? combosData.combos : [])
        .filter(
          (combo: ComboOption) =>
            combo?.isActive !== false &&
            combo?.isHidden !== true &&
            typeof combo?.name === "string" &&
            combo.name.trim().length > 0
        )
        .map((combo: ComboOption) => ({
          id: combo.name,
          owned_by: "combo",
          name: combo.name,
        }));
      const modelEntries = fallbackModels
        .map((m: { fullModel?: string; provider?: string; model?: string; alias?: string }) => ({
          id: typeof m.fullModel === "string" ? m.fullModel : `${m.provider}/${m.model}`,
          owned_by: typeof m.provider === "string" ? m.provider : "unknown",
          name: typeof m.alias === "string" ? m.alias : m.model || m.fullModel,
        }))
        .filter((m: Model) => typeof m.id === "string" && m.id.length > 0);

      const seen = new Set<string>();
      setAllModels(
        [...comboModels, ...modelEntries].filter((m: Model) => {
          if (seen.has(m.id)) return false;
          seen.add(m.id);
          return true;
        })
      );
    }
  } catch (err) {
    console.error("Error fetching models:", err);
  } finally {
    if (!cancelled()) setModelsLoaded(true);
  }
}

async function loadAccessConnections(
  cancelled: () => boolean,
  setAllConnections: React.Dispatch<React.SetStateAction<ProviderConnection[]>>
) {
  try {
    const res = await fetch("/api/providers");
    if (res.ok && !cancelled()) {
      const data = await res.json();
      setAllConnections(data.connections || []);
    }
  } catch (err) {
    console.error("Error fetching connections:", err);
  }
}

function useAccessEditorData(apiKeyId: string, t: ReturnType<typeof useTranslations>) {
  // Remote data state
  const [apiKey, setApiKey] = useState<ApiKeyAccessData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [allModels, setAllModels] = useState<Model[]>([]);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [allCombos, setAllCombos] = useState<ComboOption[]>([]);
  const [allConnections, setAllConnections] = useState<ProviderConnection[]>([]);

  // Fetch initial data
  useEffect(() => {
    let cancelled = false;

    async function loadKey() {
      setLoading(true);
      setFetchError(null);
      setNotFound(false);

      try {
        const keyRes = await fetch(`/api/keys/${encodeURIComponent(apiKeyId)}`, {
          cache: "no-store",
        });
        if (cancelled) return;

        if (keyRes.status === 404) {
          setNotFound(true);
          return;
        }

        if (!keyRes.ok) {
          setFetchError(t("failedLoadKey"));
          return;
        }

        const keyData = await keyRes.json();
        if (cancelled) return;
        setApiKey(keyData);
      } catch (err) {
        if (cancelled) return;
        console.error("Error fetching API key:", err);
        setFetchError(t("failedLoadKey"));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    const fetchModels = () =>
      loadAccessEditorModels({ cancelled: () => cancelled, setModelsLoaded, setAllModels });
    async function fetchCombos() {
      try {
        const res = await fetch("/api/combos");
        if (res.ok && !cancelled) {
          const data = await res.json();
          const combos = Array.isArray(data.combos) ? data.combos : [];
          setAllCombos(
            combos.filter((c: ComboOption) => typeof c?.name === "string" && c.name.trim())
          );
        }
      } catch (err) {
        console.error("Error fetching combos:", err);
      }
    }

    const fetchConnections = () => loadAccessConnections(() => cancelled, setAllConnections);

    // The key and the model/combo/connection lists load in parallel (same as the old page);
    // only the key gates the loading state.
    void Promise.all([loadKey(), fetchModels(), fetchCombos(), fetchConnections()]);

    return () => {
      cancelled = true;
    };
  }, [apiKeyId, t]);

  return {
    apiKey,
    setApiKey,
    loading,
    notFound,
    fetchError,
    allModels,
    modelsLoaded,
    allCombos,
    allConnections,
  };
}

function AccessEditorLoading() {
  const tc = useTranslations("common");
  return (
    <div className="flex flex-col gap-6" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{tc("loading")}</span>
      <CardSkeleton />
      <CardSkeleton />
    </div>
  );
}
function useAccessEditorTab(tabParam: AccessEditorTab | null) {
  // Deep-linked tab
  const initialTab: AccessEditorTab =
    tabParam && TABS.some((tDef) => tDef.id === tabParam) ? tabParam : "general";
  const [localTab, setLocalTab] = useState<AccessEditorTab>(initialTab);
  const [prevTabParam, setPrevTabParam] = useState(tabParam);

  if (tabParam !== prevTabParam) {
    setPrevTabParam(tabParam);
    if (tabParam && TABS.some((tDef) => tDef.id === tabParam)) {
      setLocalTab(tabParam);
    }
  }

  const activeTab = localTab;

  const switchTab = useCallback((tab: AccessEditorTab) => {
    setLocalTab(tab);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", tab);
    window.history.replaceState({}, "", url.toString());
  }, []);

  return { activeTab, switchTab };
}
interface ApiKeyAccessEditorClientProps {
  apiKeyId: string;
}

export default function ApiKeyAccessEditorClient({ apiKeyId }: ApiKeyAccessEditorClientProps) {
  const t = useTranslations("apiManager");
  const searchParams = useSearchParams();

  const { activeTab, switchTab } = useAccessEditorTab(
    searchParams.get("tab") as AccessEditorTab | null
  );
  const {
    apiKey,
    setApiKey,
    loading,
    notFound,
    fetchError,
    allModels,
    modelsLoaded,
    allCombos,
    allConnections,
  } = useAccessEditorData(apiKeyId, t);
  if (loading) return <AccessEditorLoading />;
  // Not Found Gate
  if (notFound) {
    return (
      <Card className="flex flex-col items-center justify-center p-12 text-center gap-4">
        <IconChip tone="danger" size="lg" shape="circle">
          <Icon name="key_off" />
        </IconChip>
        <div className="flex flex-col gap-1">
          <h2 className="ci-heading" data-size="xl">
            {t("keyNotFound")}
          </h2>
          <p className="text-sm text-text-muted">{t("keyNotFoundDesc")}</p>
        </div>
        <Link href="/dashboard/api-manager" className={buttonVariants({ variant: "outline" })}>
          <Icon name="arrow_back" size={16} />
          {t("backToApiKeys")}
        </Link>
      </Card>
    );
  }

  // Error Gate
  if (fetchError || !apiKey) {
    return (
      <Card className="flex flex-col items-center justify-center p-12 text-center gap-4">
        <IconChip tone="danger" size="lg" shape="circle">
          <Icon name="error" />
        </IconChip>
        <div className="flex flex-col gap-1">
          <h2 className="ci-heading" data-size="xl">
            {fetchError || t("failedLoadKey")}
          </h2>
        </div>
        <Link href="/dashboard/api-manager" className={buttonVariants({ variant: "outline" })}>
          <Icon name="arrow_back" size={16} />
          {t("backToApiKeys")}
        </Link>
      </Card>
    );
  }

  return (
    <ApiKeyAccessEditorForm
      apiKey={apiKey}
      setApiKey={setApiKey}
      allModels={allModels}
      modelsLoaded={modelsLoaded}
      allCombos={allCombos}
      allConnections={allConnections}
      activeTab={activeTab}
      switchTab={switchTab}
    />
  );
}

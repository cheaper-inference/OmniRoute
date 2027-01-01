"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@omniroute/ui-kit/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@omniroute/ui-kit/table";
import { Field } from "@omniroute/ui-kit/field";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  EmptyState,
  Input,
  Modal,
  Select,
  Textarea,
} from "@/shared/components";
import Icon from "@/shared/components/Icon";
import SearchableSelectField from "@/shared/components/SearchableSelectField";
import { useConfirmDialog } from "@/shared/hooks/useConfirmDialog";
import { useProxyBatchOperations, type ProxyBatchAction } from "./useProxyBatchOperations";
import { ProxyStatusBadge } from "./ProxyStatusBadge";
import { ProxyHealthCell } from "./ProxyHealthCell";
import { ProxyBatchActions } from "./ProxyBatchActions";
import { ProxyCheckboxCell } from "./ProxyCheckboxCell";
import { PoolEgressObservation } from "./PoolEgressObservation";
import { PoolMemberEgressLines } from "./PoolMemberEgressLines";
import { PoolUpstreamRegimeLine } from "./PoolUpstreamRegimeLine";
import {
  parseBulkImportText,
  type ParsedProxyEntry,
  type ParseError,
} from "./parseBulkProxyImport";
import { POOL_STRATEGY_OPTIONS, isPoolStrategy, type PoolStrategy } from "./proxyStrategyOptions";
import type { ProxyItem } from "./proxyRegistryTypes";
import {
  BULK_IMPORT_PLACEHOLDER,
  EMPTY_FORM,
  isInactiveProxyStatus,
  type HealthInfo,
  type ProxyRegistryManagerProps,
  type TestResult,
  type UsageInfo,
} from "./proxyRegistryConstants";
import {
  loadAllProxyUsage,
  loadProxyHealth,
  loadProxyUsage,
  repairRelayResponseSchema,
  useProxyBulkImportLimit,
} from "./proxyRegistryData";
import Notice from "@/shared/components/Notice";
import { extractApiErrorMessage } from "@/shared/http/apiErrorMessage";

function RelayRecoveryActions({
  info,
  canRedeploy,
  rejected,
  busy,
  error,
  onRepair,
}: {
  info: NonNullable<ProxyItem["relayInfo"]>;
  canRedeploy: boolean;
  rejected: boolean;
  busy: boolean;
  error?: string;
  onRepair: () => void;
}) {
  const t = useTranslations("proxyRegistry");
  const pending = Boolean(info.deployment?.pending);
  const needsRepair = info.authMissing || pending || rejected;
  return (
    <>
      {(needsRepair || info.repairMode === "redeploy" || canRedeploy) && (
        <Button
          size="sm"
          variant="ghost"
          icon="build"
          onClick={onRepair}
          loading={busy}
          title={t("relayRepairTooltip")}
        >
          {needsRepair ? t("repair") : t("relayRedeploy")}
        </Button>
      )}
      {pending && (
        <Badge variant="warning" size="sm" className="ml-1">
          {t("relayDeploymentPending")}
        </Badge>
      )}
      {info.authMissing && (
        <Badge variant="warning" size="sm" className="ml-1">
          {info.authState === "undecryptable" ? t("relayAuthUnreadable") : t("relayAuthMissing")}
        </Badge>
      )}
      {error && (
        <span className="ml-1 text-3xs text-error" title={error}>
          {error}
        </span>
      )}
    </>
  );
}

function isRelayDeployEnabled(
  type: string,
  flags: { showCloudflareRelay: boolean; showVercelRelay: boolean; showDenoRelay: boolean }
) {
  return (
    (type === "cloudflare" && flags.showCloudflareRelay) ||
    (type === "vercel" && flags.showVercelRelay) ||
    (type === "deno" && flags.showDenoRelay)
  );
}

function resolvedRelayNotesField(
  formNotes: string,
  editingRelay: ProxyItem["relayInfo"] | undefined
): Record<string, string | null> {
  if (editingRelay?.isRelay && formNotes === (editingRelay.userNotes ?? "")) {
    return {};
  }
  return { notes: formNotes.trim() || null };
}

async function requestRelayRepair(
  item: ProxyItem,
  t: ReturnType<typeof useTranslations>
): Promise<{ status: "repaired" | "noop" | "redeploy" } | { status: "error"; message: string }> {
  const res = await fetch(`/api/settings/proxies/${item.id}/repair-relay`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: item.id }),
  });
  const parsed = repairRelayResponseSchema.safeParse(await res.json());
  const data = parsed.success ? parsed.data : {};
  if (!res.ok) {
    if (res.status === 409) return { status: "redeploy" };
    return { status: "error", message: data.error?.message || t("relayRepairFailed") };
  }
  return { status: data.repaired ? "repaired" : "noop" };
}

export default function ProxyRegistryManager({
  onRedeployRelay,
  showVercelRelay = false,
  showDenoRelay = false,
  showCloudflareRelay = false,
  onOpenVercelRelay,
  onOpenDenoRelay,
  registryRevision = 0,
  onOpenCloudflareRelay,
}: ProxyRegistryManagerProps = {}) {
  const t = useTranslations("proxyRegistry");
  const { requestConfirm, confirmDialog } = useConfirmDialog();
  const settingsT = useTranslations("settings");
  const [items, setItems] = useState<ProxyItem[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Shown inside the open dialog: `error` above is drawn on the page, behind it.
  const [dialogError, setDialogError] = useState<string | null>(null);
  // Changes when a dialog opens or is cancelled, which can happen with a request still in flight.
  const dialogSession = useRef(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const [usageById, setUsageById] = useState<Record<string, UsageInfo>>({});
  const [healthById, setHealthById] = useState<Record<string, HealthInfo>>({});
  const [testById, setTestById] = useState<Record<string, TestResult | null>>({});
  const [testingId, setTestingId] = useState<string | null>(null);
  const [repairingId, setRepairingId] = useState<string | null>(null);
  const [repairErrorById, setRepairErrorById] = useState<Record<string, string>>({});
  const [relayTested, setRelayTested] = useState<number | null>(null);
  const [relayAlive, setRelayAlive] = useState<number | null>(null);
  const [migrating, setMigrating] = useState(false);
  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulkSaving, setBulkSaving] = useState(false);
  const [bulkScope, setBulkScope] = useState("provider");
  const [bulkScopeIds, setBulkScopeIds] = useState("");
  const [bulkProxyId, setBulkProxyId] = useState("");

  // Proxy pool / rotation state (#6365) — a single scope can hold MULTIPLE
  // proxies and pick a rotation strategy that cycles egress IPs.
  const [poolOpen, setPoolOpen] = useState(false);
  const [poolScope, setPoolScope] = useState("provider");
  const [poolScopeId, setPoolScopeId] = useState("");
  const [poolStrategy, setPoolStrategy] = useState<PoolStrategy>("round-robin");
  const [poolMembers, setPoolMembers] = useState<string[]>([]);
  const [poolAddProxyId, setPoolAddProxyId] = useState("");
  const [poolLoading, setPoolLoading] = useState(false);
  const [poolLoaded, setPoolLoaded] = useState(false);
  const [poolSaving, setPoolSaving] = useState(false);
  const [bulkImportOpen, setBulkImportOpen] = useState(false);
  const [bulkImportText, setBulkImportText] = useState("");
  const [bulkImportParsed, setBulkImportParsed] = useState<ParsedProxyEntry[]>([]);
  const [bulkImportErrors, setBulkImportErrors] = useState<ParseError[]>([]);
  const [bulkImportSkipped, setBulkImportSkipped] = useState(0);
  const [bulkImportParsedOnce, setBulkImportParsedOnce] = useState(false);
  const [bulkImporting, setBulkImporting] = useState(false);
  const bulkImportLimit = useProxyBulkImportLimit(); // #13917
  const [bulkImportResult, setBulkImportResult] = useState<{
    created: number;
    updated: number;
    failed: number;
  } | null>(null);
  const showAnyRelay = showVercelRelay || showDenoRelay || showCloudflareRelay;
  const notesId = useId();
  const bulkScopeIdsId = useId();
  const bulkImportDescId = useId();

  const editingId = useMemo(() => form.id || "", [form.id]);
  const editingRelay = items.find((item) => item.id === editingId)?.relayInfo;

  const activeLoad = useRef<AbortController | null>(null);
  const loadFailure = t("errorLoadFailed");

  const load = useCallback(async () => {
    activeLoad.current?.abort();
    const controller = new AbortController();
    activeLoad.current = controller;
    const { signal } = controller;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/settings/proxies", { cache: "no-store", signal });
      const data = await res.json();
      if (signal.aborted) return;
      if (!res.ok || !Array.isArray(data?.items)) {
        setError(data?.error?.message || loadFailure);
        return;
      }
      const stats = data.relayProbeStats;
      if (stats && typeof stats.tested === "number" && typeof stats.alive === "number") {
        setRelayTested(stats.tested);
        setRelayAlive(stats.alive);
      }
      const loaded: ProxyItem[] = data.items;
      setItems(loaded);
      void loadProxyHealth(setHealthById, signal);
      void loadAllProxyUsage(loaded.map((p) => p.id).filter(Boolean), setUsageById, signal);
    } catch {
      if (!signal.aborted) setError(loadFailure);
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }, [loadFailure]);

  const visibleItems = useMemo(
    () =>
      statusFilter === "all"
        ? items
        : items.filter(
            ({ status }) => isInactiveProxyStatus(status) === (statusFilter === "inactive")
          ),
    [items, statusFilter]
  );
  const visibleIds = useMemo(() => visibleItems.map(({ id }) => id), [visibleItems]);

  // MUST stay after the `load` const — earlier use TDZ-crashes SSR (#5918 guard).
  const {
    selectedIds,
    setSelectedIds,
    autoTesting,
    batchAction,
    clearSelection,
    toggleSelectAll,
    toggleSelect,
    handleBatchAction: runBatchAction,
    handleAutoTestAll: hookHandleAutoTestAll,
  } = useProxyBatchOperations(load, visibleIds);

  const allSelected = visibleIds.length > 0 && selectedIds.size === visibleIds.length;

  const handleBatchAction = (action: ProxyBatchAction) =>
    runBatchAction(
      action,
      setError,
      t(action === "delete" ? "batchDeleteFailed" : "batchStatusFailed")
    );
  const singleProbe = useRef<{ id: string; controller: AbortController } | null>(null);
  const batchRecoveries = useRef<Set<string> | null>(null);
  const handleAutoTestAll = async () => {
    const recovered = new Set<string>();
    batchRecoveries.current = recovered;
    try {
      await hookHandleAutoTestAll(setError, (update) => {
        setTestById((previous) => {
          const results = typeof update === "function" ? update(previous) : update;
          if (!recovered.size) return results;
          const next = { ...results };
          for (const id of recovered) next[id] = previous[id] ?? null;
          return next;
        });
      });
    } finally {
      if (batchRecoveries.current === recovered) batchRecoveries.current = null;
    }
  };

  useEffect(() => {
    void load();
    return () => activeLoad.current?.abort();
  }, [load, registryRevision]);

  useEffect(() => {
    if (items.length > 0 && !bulkProxyId) {
      setBulkProxyId(items[0].id);
    }
  }, [items, bulkProxyId]);

  const startDialogSession = () => {
    dialogSession.current += 1;
    setDialogError(null);
  };

  /** Shows a failure in the dialog that sent the request, or on the page once that one is gone. */
  const dialogFailureReporter = () => {
    const session = dialogSession.current;
    return (message: string) =>
      session === dialogSession.current ? setDialogError(message) : setError(message);
  };

  const openCreate = () => {
    startDialogSession();
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (item: ProxyItem) => {
    startDialogSession();
    setForm({
      id: item.id,
      name: item.name || "",
      type: item.type || "http",
      host: item.host || "",
      port: String(item.port || 8080),
      username: "",
      password: "",
      region: item.region || "",
      notes: item.relayInfo?.isRelay ? (item.relayInfo.userNotes ?? "") : item.notes || "",
      status: item.status || "active",
      family: item.family || "auto",
    });
    setModalOpen(true);
  };

  const loadUsage = (proxyId: string) =>
    loadProxyUsage(proxyId, setUsageById, activeLoad.current?.signal);

  const probeInProgress = testingId !== null || autoTesting;
  const handleTestProxy = async (item: ProxyItem) => {
    if (probeInProgress) return;
    setTestingId(item.id);
    setTestById((prev) => ({ ...prev, [item.id]: null }));
    const controller = new AbortController();
    singleProbe.current = { id: item.id, controller };
    try {
      const res = await fetch("/api/settings/proxy/test", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          proxyId: item.id,
          proxy: {
            type: item.type || "http",
            host: item.host,
            port: String(item.port || 8080),
          },
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (controller.signal.aborted) return;
      if (!res.ok) {
        setTestById((prev) => ({
          ...prev,
          [item.id]: { success: false, error: data?.error?.message || t("failed") },
        }));
        return;
      }
      setTestById((prev) => ({ ...prev, [item.id]: { success: true, ...data } }));
    } catch (e: unknown) {
      if (controller.signal.aborted) return;
      setTestById((prev) => ({
        ...prev,
        [item.id]: {
          success: false,
          error: e instanceof Error ? e.message : t("failed"),
        },
      }));
    } finally {
      if (singleProbe.current?.controller === controller) {
        singleProbe.current = null;
        setTestingId(null);
      }
    }
  };

  const refreshRecovered = (id: string) => {
    batchRecoveries.current?.add(id);
    if (singleProbe.current?.id === id) {
      singleProbe.current.controller.abort();
      singleProbe.current = null;
      setTestingId(null);
    }
    setTestById((prev) => ({ ...prev, [id]: null }));
    void load();
  };

  const handleRepairRelay = async (item: ProxyItem) => {
    if (repairingId || !item.relayInfo?.isRelay) return;
    if (
      onRedeployRelay &&
      !isRelayDeployEnabled(item.type, { showCloudflareRelay, showVercelRelay, showDenoRelay })
    ) {
      setRepairErrorById((prev) => ({ ...prev, [item.id]: t("relayDeploymentDisabled") }));
      return;
    }
    const onRecovered = () => refreshRecovered(item.id);
    if (item.type === "cloudflare" && onRedeployRelay) {
      onRedeployRelay(item, onRecovered);
      return;
    }
    setRepairingId(item.id);
    setRepairErrorById((prev) => {
      const next = { ...prev };
      delete next[item.id];
      return next;
    });
    try {
      const outcome = await requestRelayRepair(item, t);
      if (outcome.status === "redeploy") {
        if (onRedeployRelay) onRedeployRelay(item, onRecovered);
        else
          setRepairErrorById((prev) => ({ ...prev, [item.id]: t("relayRepairRedeployRequired") }));
      } else if (outcome.status === "error") {
        setRepairErrorById((prev) => ({ ...prev, [item.id]: outcome.message }));
      } else if (outcome.status === "repaired") {
        onRecovered();
      }
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : t("relayRepairFailed");
      setRepairErrorById((prev) => ({ ...prev, [item.id]: message }));
    } finally {
      setRepairingId(null);
    }
  };

  const handleSave = async () => {
    if (!(form.name || "").trim() || !(form.host || "").trim()) {
      setDialogError(t("errorNameHostRequired"));
      return;
    }

    const reportFailure = dialogFailureReporter();
    setSaving(true);
    setDialogError(null);

    const normalizedUsername = (form.username || "").trim();

    const normalizedPassword = (form.password || "").trim();

    const payload: Record<string, unknown> = {
      ...(editingId ? { id: editingId } : {}),
      name: (form.name || "").trim(),
      type: form.type,
      host: (form.host || "").trim(),
      port: Number(form.port || 8080),
      region: (form.region || "").trim() || null,
      ...resolvedRelayNotesField(form.notes || "", editingRelay),
      status: form.status,
      family: form.family || "auto",
    };
    if (!editingId || normalizedUsername.length > 0) {
      payload.username = normalizedUsername;
    }
    if (!editingId || normalizedPassword.length > 0) {
      payload.password = normalizedPassword;
    }

    try {
      const res = await fetch("/api/settings/proxies", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        reportFailure(extractApiErrorMessage(data, t("errorSaveFailed")));
        return;
      }

      if (editingId) setTestById((prev) => ({ ...prev, [editingId]: null }));
      setModalOpen(false);
      setForm(EMPTY_FORM);
      await load();
    } catch (e: any) {
      reportFailure(e?.message || t("errorSaveFailed"));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/settings/proxies?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });

      if (res.ok) {
        await load();
        return;
      }

      const payload = await res.json().catch(() => ({}));
      const inUse = res.status === 409;
      if (inUse) {
        const pending = Boolean(items.find((item) => item.id === id)?.relayInfo?.deployment?.pending)
          || payload?.error?.details?.code === "relay_deployment_pending";
        if (pending && !(await requestConfirm(t("relayAbandonPendingConfirm")))) return;
        const ok = await requestConfirm(t("errorForceDeleteConfirm"));
        if (!ok) return;

        const forceRes = await fetch(`/api/settings/proxies?id=${encodeURIComponent(id)}&force=1${pending ? "&abandonPending=1" : ""}`, {
          method: "DELETE",
        });

        if (!forceRes.ok) {
          const forcePayload = await forceRes.json().catch(() => ({}));
          setError(forcePayload?.error?.message || t("errorDeleteFailed"));
          return;
        }

        await load();
        return;
      }

      setError(payload?.error?.message || t("errorDeleteFailed"));
    } catch (e: any) {
      setError(e?.message || t("errorDeleteFailed"));
    }
  };

  const handleMigrate = async () => {
    setMigrating(true);
    setError(null);
    try {
      const res = await fetch("/api/settings/proxies/migrate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ force: false }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error?.message || t("errorMigrateFailed"));
        return;
      }
      await load();
    } catch (e: any) {
      setError(e?.message || t("errorMigrateFailed"));
    } finally {
      setMigrating(false);
    }
  };

  const handleBulkAssign = async () => {
    setBulkSaving(true);
    setError(null);
    try {
      const scopeIds =
        bulkScope === "global"
          ? []
          : bulkScopeIds
              .split(/[\n,]/g)
              .map((part) => part.trim())
              .filter(Boolean);

      const res = await fetch("/api/settings/proxies/bulk-assign", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scope: bulkScope,
          scopeIds,
          proxyId: bulkProxyId || null,
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(payload?.error?.message || t("errorBulkFailed"));
        return;
      }

      setBulkOpen(false);
      setBulkScopeIds("");
      await load();
    } catch (e: any) {
      setError(e?.message || t("errorBulkFailed"));
    } finally {
      setBulkSaving(false);
    }
  };

  // ── Proxy pool / rotation (#6365) ──
  const poolQuery = useCallback(() => {
    const params = new URLSearchParams({ scope: poolScope });
    if (poolScope !== "global") params.set("scopeId", poolScopeId.trim());
    return params.toString();
  }, [poolScope, poolScopeId]);

  const loadPool = useCallback(async () => {
    if (poolScope !== "global" && !poolScopeId.trim()) {
      setError(t("poolScopeIdRequired"));
      return;
    }
    setPoolLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/settings/proxies/pool?${poolQuery()}`);
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(payload?.error?.message || t("poolLoadFailed"));
        return;
      }
      const members: Array<{ proxyId: string }> = Array.isArray(payload?.members)
        ? payload.members
        : [];
      setPoolMembers(members.map((m) => m.proxyId));
      setPoolStrategy(isPoolStrategy(payload?.strategy) ? payload.strategy : "round-robin");
      setPoolLoaded(true);
    } catch (e: any) {
      setError(e?.message || t("poolLoadFailed"));
    } finally {
      setPoolLoading(false);
    }
  }, [poolScope, poolScopeId, poolQuery, t]);

  const handlePoolAddMember = async () => {
    if (!poolAddProxyId) return;
    setPoolSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/settings/proxies/pool", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scope: poolScope,
          scopeId: poolScope === "global" ? null : poolScopeId.trim(),
          proxyId: poolAddProxyId,
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(payload?.error?.message || t("poolAddFailed"));
        return;
      }
      setPoolAddProxyId("");
      await loadPool();
      await load();
    } catch (e: any) {
      setError(e?.message || t("poolAddFailed"));
    } finally {
      setPoolSaving(false);
    }
  };

  const handlePoolRemoveMember = async (proxyId: string) => {
    setPoolSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/settings/proxies/pool", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scope: poolScope,
          scopeId: poolScope === "global" ? null : poolScopeId.trim(),
          proxyId,
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(payload?.error?.message || t("poolRemoveFailed"));
        return;
      }
      await loadPool();
      await load();
    } catch (e: any) {
      setError(e?.message || t("poolRemoveFailed"));
    } finally {
      setPoolSaving(false);
    }
  };

  const handlePoolStrategyChange = async (strategy: PoolStrategy) => {
    const previous = poolStrategy;
    setPoolStrategy(strategy);
    setError(null);
    try {
      const res = await fetch("/api/settings/proxies/pool", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scope: poolScope,
          scopeId: poolScope === "global" ? null : poolScopeId.trim(),
          strategy,
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setPoolStrategy(previous);
        setError(payload?.error?.message || t("poolStrategyFailed"));
      }
    } catch (e: any) {
      setPoolStrategy(previous);
      setError(e?.message || t("poolStrategyFailed"));
    }
  };

  const openPool = () => {
    setPoolMembers([]);
    setPoolLoaded(false);
    setPoolAddProxyId("");
    setPoolStrategy("round-robin");
    setPoolOpen(true);
  };

  const handleBulkImportParse = () => {
    const { entries, errors, skipped } = parseBulkImportText(bulkImportText);
    setBulkImportParsed(entries);
    setBulkImportErrors(errors);
    setBulkImportSkipped(skipped);
    setBulkImportParsedOnce(true);
    setBulkImportResult(null);
    setDialogError(null);
  };

  const handleBulkImportExecute = async () => {
    if (bulkImportParsed.length === 0) return;
    if (bulkImportParsed.length > bulkImportLimit) {
      setDialogError(t("bulkImportMaxExceeded", { max: bulkImportLimit }));
      return;
    }

    const reportFailure = dialogFailureReporter();
    setBulkImporting(true);
    setDialogError(null);
    setBulkImportResult(null);

    try {
      const payload = {
        items: bulkImportParsed.map((entry) => ({
          name: entry.name,
          type: entry.type,
          host: entry.host,
          port: entry.port,
          username: entry.username || undefined,
          password: entry.password || undefined,
          region: entry.region || null,
          notes: entry.notes || null,
          status: entry.status as "active" | "inactive" | undefined,
        })),
      };

      const res = await fetch("/api/settings/proxies/bulk-import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        reportFailure(extractApiErrorMessage(data, t("errorSaveFailed")));
        return;
      }

      setBulkImportResult({
        created: data.created || 0,
        updated: data.updated || 0,
        failed: data.failed || 0,
      });

      await load();
    } catch (e: any) {
      reportFailure(e?.message || t("errorSaveFailed"));
    } finally {
      setBulkImporting(false);
    }
  };

  const openBulkImport = () => {
    startDialogSession();
    setBulkImportText("");
    setBulkImportParsed([]);
    setBulkImportErrors([]);
    setBulkImportSkipped(0);
    setBulkImportParsedOnce(false);
    setBulkImportResult(null);
    setBulkImportOpen(true);
  };

  return (
    <>
      <Card className="p-6">
        <div className="mb-4 flex flex-col gap-3">
          <div className="w-full min-w-0">
            <h3 className="ci-heading" data-size="lg">
              {t("title")}
            </h3>
            <p className="text-sm text-text-muted">{t("description")}</p>
          </div>
          <div className="w-full border-t border-border" aria-hidden="true" />
          <div className="flex w-full flex-wrap items-center justify-end gap-2">
            <Select
              compact
              className="mr-auto"
              label={t("labelStatus")}
              aria-label={t("filterByStatus")}
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value);
                clearSelection();
              }}
            >
              <option value="all">{t("allStatuses")}</option>
              <option value="active">{t("statusActive")}</option>
              <option value="inactive">{t("statusInactive")}</option>
            </Select>
            <ProxyBatchActions
              selectedCount={loading ? 0 : selectedIds.size}
              autoTesting={autoTesting}
              testingOne={testingId !== null}
              batchAction={batchAction}
              onBatchAction={handleBatchAction}
              onAutoTestAll={handleAutoTestAll}
            />
            <Button
              size="sm"
              variant="secondary"
              icon="hub"
              onClick={openPool}
              data-testid="proxy-registry-open-pool"
            >
              {t("managePool")}
            </Button>
            {showAnyRelay && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    size="sm"
                    variant="secondary"
                    icon="rocket_launch"
                    iconRight="expand_more"
                    data-testid="proxy-registry-deploy-relay"
                  >
                    {settingsT("deployRelayButton")}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  {showVercelRelay && (
                    <DropdownMenuItem
                      icon={<Icon name="cloud_upload" size={16} />}
                      onSelect={() => onOpenVercelRelay?.()}
                    >
                      {settingsT("vercelRelayButton")}
                    </DropdownMenuItem>
                  )}
                  {showDenoRelay && (
                    <DropdownMenuItem
                      icon={<Icon name="terminal" size={16} />}
                      onSelect={() => onOpenDenoRelay?.()}
                    >
                      {settingsT("denoRelayButton")}
                    </DropdownMenuItem>
                  )}
                  {showCloudflareRelay && (
                    <DropdownMenuItem
                      icon={<Icon name="cloud" size={16} />}
                      onSelect={() => onOpenCloudflareRelay?.()}
                    >
                      {settingsT("cloudflareRelayButton")}
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  size="icon-sm"
                  variant="secondary"
                  icon="more_horiz"
                  aria-label={t("moreActions")}
                  data-testid="proxy-registry-more-actions"
                />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem
                  icon={<Icon name="upload_file" size={16} />}
                  onSelect={() => openBulkImport()}
                  data-testid="proxy-registry-open-bulk-import"
                >
                  {t("bulkImport")}
                </DropdownMenuItem>
                <DropdownMenuItem
                  icon={<Icon name="upload_file" size={16} />}
                  onSelect={() => handleMigrate()}
                  disabled={migrating}
                  data-testid="proxy-registry-import-legacy"
                >
                  {t("importLegacy")}
                </DropdownMenuItem>
                <DropdownMenuItem
                  icon={<Icon name="account_tree" size={16} />}
                  onSelect={() => setBulkOpen(true)}
                  data-testid="proxy-registry-open-bulk"
                >
                  {t("bulkAssign")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button
              size="sm"
              icon="add"
              onClick={openCreate}
              data-testid="proxy-registry-open-create"
            >
              {t("addProxy")}
            </Button>
          </div>
        </div>

        {error && (
          <Notice variant="critical" className="mb-3">
            {error}
          </Notice>
        )}
        {relayTested !== null && relayAlive !== null && (
          <Notice className="mb-3">
            {t("relayProbeSummary", { tested: relayTested, alive: relayAlive })}
          </Notice>
        )}

        {loading ? (
          <div className="text-sm text-text-muted" role="status">
            {t("loading")}
          </div>
        ) : visibleItems.length === 0 ? (
          <EmptyState icon="dns" title={t(items.length ? "noProxiesMatchStatus" : "noProxies")} />
        ) : (
          <Table scrollbarLabel={t("title")} scrollLabel={t("title")} variant="plain">
            <TableHeader>
              <TableRow>
                <TableHead className="w-8">
                  <Checkbox
                    checked={allSelected}
                    indeterminate={!allSelected && selectedIds.size > 0}
                    onChange={() => toggleSelectAll(allSelected)}
                    aria-label={t("selectAllProxies")}
                  />
                </TableHead>
                <TableHead>{t("tableName")}</TableHead>
                <TableHead>{t("tableEndpoint")}</TableHead>
                <TableHead>{t("tableStatus")}</TableHead>
                <TableHead>{t("tableHealth")}</TableHead>
                <TableHead>{t("tableUsage")}</TableHead>
                <TableHead>{t("tableActions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visibleItems.map((item) => {
                const health = healthById[item.id];
                return (
                  <TableRow key={item.id}>
                    <ProxyCheckboxCell
                      checked={selectedIds.has(item.id)}
                      onChange={(checked, extend) => toggleSelect(item.id, checked, extend)}
                      label={t("selectProxy", { name: item.name })}
                    />
                    <TableCell>
                      <div className="font-medium text-text-main">{item.name}</div>
                      {item.region && <div className="text-xs text-text-muted">{item.region}</div>}
                    </TableCell>
                    <TableCell className="font-mono text-xs text-text-muted">
                      {item.type}://{item.host}:{item.port}
                    </TableCell>
                    <TableCell>
                      <ProxyStatusBadge status={item.status} />
                    </TableCell>
                    <TableCell className="text-xs text-text-muted">
                      <ProxyHealthCell
                        testResult={testById[item.id] ?? undefined}
                        health={health ?? undefined}
                      />
                    </TableCell>
                    <TableCell className="text-xs text-text-muted">
                      {usageById[item.id] != null
                        ? t("assignmentsCount", { count: usageById[item.id].count })
                        : t("noData")}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          icon="speed"
                          onClick={() => void handleTestProxy(item)}
                          loading={testingId === item.id}
                          disabled={probeInProgress}
                        >
                          {t("test")}
                        </Button>
                        {item.relayInfo?.isRelay && (
                          <RelayRecoveryActions
                            info={item.relayInfo}
                            canRedeploy={Boolean(
                              item.type === "cloudflare" && showCloudflareRelay && onRedeployRelay
                            )}
                            rejected={testById[item.id]?.authStatus === "rejected"}
                            busy={repairingId === item.id}
                            error={repairErrorById[item.id]}
                            onRepair={() => void handleRepairRelay(item)}
                          />
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          icon="edit"
                          onClick={() => openEdit(item)}
                          disabled={probeInProgress}
                        >
                          {t("edit")}
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive-ghost"
                          icon="delete"
                          onClick={() => void handleDelete(item.id)}
                        >
                          {t("delete")}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => {
          if (!saving) setModalOpen(false);
        }}
        title={editingId ? t("modalEditTitle") : t("modalCreateTitle")}
        maxWidth="lg"
      >
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            handleSave();
          }}
          autoComplete="off"
          data-1p-ignore="true"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input
              label={t("labelName")}
              data-testid="proxy-registry-name-input"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            />
            <Select
              label={t("labelType")}
              disabled={editingRelay?.isRelay}
              value={form.type}
              onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value }))}
            >
              {editingRelay?.isRelay && <option value={form.type}>{form.type}</option>}
              <option value="http">HTTP</option>
              <option value="https">HTTPS</option>
              <option value="socks5">SOCKS5</option>
            </Select>
            <Select
              label={t("labelFamily")}
              hint={t("familyHint")}
              value={form.family}
              onChange={(e) => setForm((prev) => ({ ...prev, family: e.target.value }))}
            >
              <option value="auto">{t("familyAuto")}</option>
              <option value="ipv4">{t("familyIpv4")}</option>
              <option value="ipv6">{t("familyIpv6")}</option>
            </Select>
            <Input
              label={t("labelHost")}
              data-testid="proxy-registry-host-input"
              value={form.host}
              onChange={(e) => setForm((prev) => ({ ...prev, host: e.target.value }))}
            />
            <Input
              label={t("labelPort")}
              value={form.port}
              onChange={(e) => setForm((prev) => ({ ...prev, port: e.target.value }))}
            />
            <Input
              label={t("labelUsername")}
              disabled={editingRelay?.isRelay}
              value={form.username}
              autoComplete="off"
              data-1p-ignore="true"
              data-lpignore="true"
              placeholder={editingId ? t("usernamePlaceholderEdit") : ""}
              onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
            />
            <Input
              type="password"
              label={t("labelPassword")}
              disabled={editingRelay?.isRelay}
              value={form.password}
              autoComplete="new-password"
              data-1p-ignore="true"
              data-lpignore="true"
              placeholder={editingId ? t("passwordPlaceholderEdit") : ""}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
            />
            <Input
              label={t("labelRegion")}
              value={form.region}
              onChange={(e) => setForm((prev) => ({ ...prev, region: e.target.value }))}
            />
            <Select
              label={t("labelStatus")}
              value={form.status}
              onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
              data-testid="proxy-registry-status-select"
            >
              <option value="active">{t("statusActive")}</option>
              <option value="inactive">{t("statusInactive")}</option>
              {form.status === "dead" && <option value="dead">dead</option>}
            </Select>
          </div>

          <Field label={t("labelNotes")} htmlFor={notesId}>
            <Textarea
              id={notesId}
              value={form.notes}
              onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
              rows={3}
            />
          </Field>

          {dialogError && <Notice variant="critical">{dialogError}</Notice>}

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                startDialogSession();
                setModalOpen(false);
              }}
            >
              {t("cancel")}
            </Button>
            <Button size="sm" icon="save" onClick={handleSave} loading={saving}>
              {t("save")}
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={bulkOpen}
        onClose={() => {
          if (!bulkSaving) setBulkOpen(false);
        }}
        title={t("bulkProxyAssignment")}
        maxWidth="lg"
      >
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Select
              label={t("labelScope")}
              value={bulkScope}
              onChange={(e) => setBulkScope(e.target.value)}
            >
              <option value="global">{t("scopeGlobal")}</option>
              <option value="provider">{t("scopeProvider")}</option>
              <option value="account">{t("scopeAccount")}</option>
              <option value="combo">{t("scopeCombo")}</option>
            </Select>
            <SearchableSelectField
              label={t("labelProxy")}
              value={bulkProxyId}
              onValueChange={setBulkProxyId}
              options={[
                { value: "", label: t("clearAssignment"), alwaysVisible: true },
                ...items.map((item) => ({
                  value: item.id,
                  label: `${item.name} (${item.type}://${item.host}:${item.port})`,
                })),
              ]}
            />
          </div>

          {bulkScope !== "global" && (
            <Field label={t("bulkLabelScopeIds")} htmlFor={bulkScopeIdsId}>
              <Textarea
                id={bulkScopeIdsId}
                data-testid="proxy-registry-bulk-scopeids-input"
                rows={5}
                value={bulkScopeIds}
                onChange={(e) => setBulkScopeIds(e.target.value)}
                placeholder={t("bulkScopeIdsPlaceholder")}
              />
            </Field>
          )}

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
            <Button size="sm" variant="secondary" onClick={() => setBulkOpen(false)}>
              {t("cancel")}
            </Button>
            <Button
              size="sm"
              icon="done_all"
              onClick={handleBulkAssign}
              loading={bulkSaving}
              data-testid="proxy-registry-bulk-apply"
            >
              {t("bulkApply")}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Proxy Pool / Rotation Modal (#6365) */}
      <Modal
        isOpen={poolOpen}
        onClose={() => {
          if (!poolSaving && !poolLoading) setPoolOpen(false);
        }}
        title={t("poolTitle")}
        maxWidth="lg"
      >
        <div className="flex flex-col gap-3">
          <p className="text-sm text-text-muted">{t("poolDescription")}</p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Select
              label={t("labelScope")}
              value={poolScope}
              onChange={(e) => {
                setPoolScope(e.target.value);
                setPoolLoaded(false);
                setPoolMembers([]);
              }}
              data-testid="proxy-registry-pool-scope"
            >
              <option value="global">{t("scopeGlobal")}</option>
              <option value="provider">{t("scopeProvider")}</option>
              <option value="account">{t("scopeAccount")}</option>
              <option value="combo">{t("scopeCombo")}</option>
            </Select>
            {poolScope !== "global" && (
              <Input
                label={t("poolScopeIdLabel")}
                value={poolScopeId}
                onChange={(e) => {
                  setPoolScopeId(e.target.value);
                  setPoolLoaded(false);
                  setPoolMembers([]);
                }}
                placeholder={t("poolScopeIdPlaceholder")}
                data-testid="proxy-registry-pool-scopeid"
              />
            )}
          </div>

          <div>
            <Button
              size="sm"
              variant="secondary"
              icon="search"
              onClick={loadPool}
              loading={poolLoading}
              data-testid="proxy-registry-pool-load"
            >
              {t("poolLoad")}
            </Button>
          </div>

          {poolLoaded && (
            <>
              <Select
                label={t("poolStrategyLabel")}
                hint={t("poolStrategyHint")}
                value={poolStrategy}
                onChange={(e) =>
                  handlePoolStrategyChange(e.target.value as "round-robin" | "random" | "sticky")
                }
                data-testid="proxy-registry-pool-strategy"
              >
                {POOL_STRATEGY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {t(opt.labelKey)}
                  </option>
                ))}
              </Select>

              <div>
                <p className="text-sm font-medium mb-1">
                  {t("poolMembersLabel", { count: poolMembers.length })}
                </p>
                <PoolEgressObservation query={poolQuery()} />
                <PoolMemberEgressLines query={poolQuery()} />
                {poolScope === "provider" && poolScopeId.trim() !== "" && (
                  <PoolUpstreamRegimeLine provider={poolScopeId.trim()} />
                )}
                {poolMembers.length === 0 ? (
                  <div className="text-sm text-text-muted px-3 py-2 rounded border border-border bg-bg-subtle">
                    {t("poolNoMembers")}
                  </div>
                ) : (
                  <div className="flex flex-col gap-1" data-testid="proxy-registry-pool-members">
                    {poolMembers.map((proxyId) => {
                      const proxy = items.find((it) => it.id === proxyId);
                      return (
                        <div
                          key={proxyId}
                          className="flex items-center justify-between gap-2 px-3 py-2 rounded border border-border bg-bg-subtle"
                        >
                          <span className="min-w-0 break-all text-sm">
                            {proxy
                              ? `${proxy.name} (${proxy.type}://${proxy.host}:${proxy.port})`
                              : proxyId}
                          </span>
                          <Button
                            size="sm"
                            variant="secondary"
                            icon="delete"
                            onClick={() => handlePoolRemoveMember(proxyId)}
                            loading={poolSaving}
                          >
                            {t("poolRemove")}
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 pt-2 border-t border-border sm:flex-row sm:items-end">
                <SearchableSelectField
                  label={t("poolAddLabel")}
                  className="flex-1"
                  value={poolAddProxyId}
                  onValueChange={setPoolAddProxyId}
                  data-testid="proxy-registry-pool-add-select"
                  options={[
                    { value: "", label: t("poolSelectProxy"), alwaysVisible: true },
                    ...items
                      .filter(
                        (item) =>
                          !poolMembers.includes(item.id) &&
                          (item.status ?? "").toLowerCase() !== "dead"
                      )
                      .map((item) => ({
                        value: item.id,
                        label: `${item.name} (${item.type}://${item.host}:${item.port})`,
                      })),
                  ]}
                />
                <Button
                  size="sm"
                  icon="add"
                  onClick={handlePoolAddMember}
                  loading={poolSaving}
                  disabled={!poolAddProxyId}
                  data-testid="proxy-registry-pool-add"
                >
                  {t("poolAddMember")}
                </Button>
              </div>
            </>
          )}

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
            <Button size="sm" variant="secondary" onClick={() => setPoolOpen(false)}>
              {t("close")}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Bulk Import Modal */}
      <Modal
        isOpen={bulkImportOpen}
        onClose={() => {
          if (!bulkImporting) setBulkImportOpen(false);
        }}
        title={t("bulkImportTitle")}
        maxWidth="xl"
      >
        <div className="flex flex-col gap-4">
          <p className="text-sm text-text-muted" id={bulkImportDescId}>
            {t("bulkImportDescription")}
          </p>

          <Textarea
            aria-labelledby={bulkImportDescId}
            data-testid="proxy-registry-bulk-import-textarea"
            mono
            className="leading-relaxed placeholder:whitespace-pre-wrap"
            rows={14}
            value={bulkImportText}
            placeholder={BULK_IMPORT_PLACEHOLDER}
            onChange={(e) => {
              setBulkImportText(e.target.value);
              setBulkImportParsedOnce(false);
              setBulkImportResult(null);
            }}
            spellCheck={false}
          />

          {/* Parse button */}
          <div className="flex flex-wrap items-center gap-3">
            <Button
              size="sm"
              variant="secondary"
              icon="search"
              onClick={handleBulkImportParse}
              data-testid="proxy-registry-bulk-import-parse"
            >
              {t("bulkImportParse")}
            </Button>

            {bulkImportParsedOnce && (
              <div className="flex flex-wrap items-center gap-3 text-xs" role="status">
                <span className="text-success">
                  {t("bulkImportParsed", { count: bulkImportParsed.length })}
                </span>
                <span className="text-text-muted">
                  {t("bulkImportSkipped", { count: bulkImportSkipped })}
                </span>
                {bulkImportErrors.length > 0 && (
                  <span className="text-error">
                    {t("bulkImportParseErrors", { count: bulkImportErrors.length })}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Parse errors */}
          {bulkImportErrors.length > 0 && (
            <div className="max-h-28 overflow-y-auto rounded border border-error/30 bg-error-bg p-2">
              {bulkImportErrors.map((err, idx) => (
                <div key={idx} className="text-xs text-error">
                  {t("bulkImportErrorLine", { line: err.line, reason: t(err.reason as any) })}
                </div>
              ))}
            </div>
          )}

          {/* Preview table */}
          {bulkImportParsedOnce && bulkImportParsed.length > 0 && (
            <Table
              scrollbarLabel={t("bulkImportTitle")}
              maxHeight="12rem"
              scrollLabel={t("bulkImportTitle")}
              density="compact"
            >
              <TableHeader>
                <TableRow>
                  <TableHead>{t("tableName")}</TableHead>
                  <TableHead>{t("labelType")}</TableHead>
                  <TableHead>{t("labelHost")}</TableHead>
                  <TableHead>{t("labelPort")}</TableHead>
                  <TableHead>{t("labelUsername")}</TableHead>
                  <TableHead>{t("labelRegion")}</TableHead>
                  <TableHead>{t("labelStatus")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bulkImportParsed.map((entry, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="text-text-main">{entry.name}</TableCell>
                    <TableCell>
                      <Badge size="sm">{entry.type}</Badge>
                    </TableCell>
                    <TableCell className="font-mono text-text-muted">{entry.host}</TableCell>
                    <TableCell className="font-mono text-text-muted">{entry.port}</TableCell>
                    <TableCell className="text-text-muted">{entry.username || "—"}</TableCell>
                    <TableCell className="text-text-muted">{entry.region || "—"}</TableCell>
                    <TableCell className="text-text-muted">
                      <span className={entry.status === "active" ? "text-success" : undefined}>
                        {entry.status === "active" && t("statusActive")}
                        {entry.status === "inactive" && t("statusInactive")}
                        {!entry.status && "—"}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

          {/* No valid entries warning */}
          {bulkImportParsedOnce &&
            bulkImportParsed.length === 0 &&
            bulkImportErrors.length === 0 && (
              <div className="text-sm text-warning" role="status">
                {t("bulkImportNoValidEntries")}
              </div>
            )}

          {/* Import result */}
          {bulkImportResult && (
            <Notice variant="success">
              {t("bulkImportSuccess", {
                created: bulkImportResult.created,
                updated: bulkImportResult.updated,
                failed: bulkImportResult.failed,
              })}
            </Notice>
          )}

          {dialogError && <Notice variant="critical">{dialogError}</Notice>}

          {/* Actions */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                startDialogSession();
                setBulkImportOpen(false);
              }}
            >
              {t("cancel")}
            </Button>
            <Button
              size="sm"
              icon="upload"
              onClick={handleBulkImportExecute}
              loading={bulkImporting}
              disabled={!bulkImportParsedOnce || bulkImportParsed.length === 0}
              data-testid="proxy-registry-bulk-import-execute"
            >
              {bulkImporting
                ? t("bulkImportImporting")
                : bulkImportParsed.length > 0
                  ? t("bulkImportImport", { count: bulkImportParsed.length })
                  : t("bulkImport")}
            </Button>
          </div>
        </div>
      </Modal>
      {confirmDialog}
    </>
  );
}

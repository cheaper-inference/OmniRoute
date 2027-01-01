"use client";

import { useTranslations } from "next-intl";

import {
  startTransition,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useOptimistic,
  useRef,
} from "react";
import {
  parseQuotaData,
  formatQuotaLabel,
  formatCountdown,
  normalizePlanTier,
  buildProviderLimitsResolvedPlans,
  calculatePercentage,
  matchesProviderFilter,
  buildProviderOptions,
  compareQuotaConnections,
  quotaStatusLevel,
  acceptQuotaObservation,
  beginAppServerResetObservation,
  pruneAppServerCacheFloors,
  type AppServerCacheFloors,
} from "./utils";
import { ToggleChip } from "@omniroute/ui-kit/toggle-chip";
import Button from "@/shared/components/Button";
import Icon from "@/shared/components/Icon";
import { Spinner } from "@/shared/components/Loading";
import Card from "@/shared/components/Card";
import ProviderFilter from "./ProviderFilter";
import { parseProviderFilter } from "./providerFilterStorage";
import { CardSkeleton } from "@/shared/components/Loading";
import { pickDisplayValue } from "@/shared/utils/maskEmail";
import {
  supportsProviderQuota,
  isProviderQuotaVisible,
} from "@/shared/utils/providerQuotaVisibility";
import {
  isAnthropicCompatibleProvider,
  isOpenAICompatibleProvider,
} from "@/shared/constants/providers";
import { useProviderNodeMap } from "@/lib/display/useProviderNodeMap";
import useEmailPrivacyStore from "@/store/emailPrivacyStore";
import { useNotificationStore } from "@/store/notificationStore";

import { useQuotaVisibility } from "./useQuotaVisibility";
import QuotaCutoffModal from "./QuotaCutoffModal";
import QuotaCardGrid from "./QuotaCardGrid";
import QuotaLayoutPicker, { useQuotaLayout } from "./QuotaLayoutPicker";
import HealthStats from "./HealthStats";
import { readLimitsPreference } from "./providerOrder";
import {
  displayAccount,
  matchesDisplayFilter,
  DISPLAY_KINDS,
  type DisplayFilter,
} from "./availabilityDisplay";
import { useAvailability } from "./useAvailability";
import {
  useConfirmedAvailabilityChange,
  useReenableQuotaChecks,
  useSaveQuotaWindowThresholds,
} from "./useConfirmedAvailabilityChange";
import { getQuotaCheckOptOutState } from "@/lib/providers/quotaPreflightOptOut";
import { useCachedQuotaPolling } from "./useCachedQuotaPolling";
import { useQuotaClock } from "./useQuotaClock";
import { useAutomaticQuotaRequests } from "./useAutomaticQuotaRequests";
import CodexResetCreditsModal from "./CodexResetCreditsModal";
import { useVisibleQuotaData } from "./useVisibleQuotaData";
import { useCodexResetCreditRedemption } from "./useCodexResetCreditRedemption";
import { useQuotaWindowAlerts } from "./useQuotaWindowAlerts";
import {
  buildQuotaProviderLabels,
  canonicalQuotaProviderGroup,
  PROVIDER_ORDER,
  TIER_FILTERS,
} from "./constants";
import { formatAutoRefreshCountdown } from "./formatters";
import { translateUsageOrFallback, type UsageTranslationValues } from "./i18nFallback";
import { compareTr } from "@/shared/utils/turkishText";
import { fetchWithTimeout } from "@/shared/utils/fetchTimeout";
import { extractApiErrorMessage } from "@/shared/http/apiErrorMessage";
import {
  ConnectionsAuthError,
  emptyQuotaCardKeys,
  fetchDashboardConnections,
} from "./fetchConnections";

// Bound the two first-paint requests so a stalled connection cannot wedge
// `initialLoading` on `true` and freeze the quota page on its skeleton forever
// (same infinite-skeleton class as the providers page). A `try/catch` degrades a
// *rejection* to a default, but only a timeout/abort can rescue a `fetch()` that
// never settles (browser connection-pool starvation under the RSC prefetch storm).
const PROVIDER_LIMITS_FETCH_TIMEOUT_MS = 20_000;

const LS_PURCHASE_FILTER = "omniroute:limits:purchaseFilter";
const LS_STATUS_FILTER = "omniroute:limits:statusFilter";
const LS_ENV_FILTER = "omniroute:limits:envFilter";
const LS_PROVIDER_FILTER = "omniroute:limits:providerFilter";

const MIN_FETCH_INTERVAL_MS = 30000;

type PurchaseTypeKey = "all" | "oauth-free" | "oauth-sub" | "apikey";
type StatusKey = "all" | "critical" | "alert" | "ok" | "empty" | "paused";

const PURCHASE_TYPES: Array<{ key: PurchaseTypeKey; labelKey: string; fallback: string }> = [
  { key: "all", labelKey: "purchaseAll", fallback: "All" },
  { key: "oauth-sub", labelKey: "purchaseOauthSub", fallback: "Subscription" },
  { key: "oauth-free", labelKey: "purchaseOauthFree", fallback: "OAuth Free" },
  { key: "apikey", labelKey: "purchaseApiKey", fallback: "API Key" },
];

function getPurchaseType(authType: string | undefined, tierKey: string): PurchaseTypeKey {
  if (authType === "apikey") return "apikey";
  if (authType === "oauth") {
    if (tierKey === "free" || tierKey === "unknown") return "oauth-free";
    return "oauth-sub";
  }
  return "oauth-free";
}

function getSoonestResetMs(quotas: any[] | undefined): number {
  if (!quotas || quotas.length === 0) return Number.POSITIVE_INFINITY;
  const now = Date.now();
  let soonest = Number.POSITIVE_INFINITY;
  for (const q of quotas) {
    if (!q?.resetAt) continue;
    const ts = new Date(q.resetAt).getTime();
    if (Number.isFinite(ts) && ts > now && ts < soonest) soonest = ts;
  }
  return soonest;
}

function shouldAutoRefreshQuota(provider: string, cached: any): boolean {
  const quotas = cached?.quotas;
  if (!Array.isArray(quotas) || quotas.length === 0) return true;
  if (provider !== "antigravity" && provider !== "agy") return false;

  return quotas.some(
    (q: any) =>
      q &&
      typeof q.modelKey === "string" &&
      q.modelKey.startsWith("gemini-") &&
      !q.isCredits &&
      q.quotaSource !== "retrieveUserQuota"
  );
}

const getQuotaBarWidthClass = (pct: number) => {
  if (pct <= 10) return "w-[10%]";
  if (pct <= 20) return "w-1/5";
  if (pct <= 30) return "w-[30%]";
  if (pct <= 40) return "w-2/5";
  if (pct <= 50) return "w-1/2";
  if (pct <= 60) return "w-3/5";
  if (pct <= 70) return "w-[70%]";
  if (pct <= 80) return "w-4/5";
  if (pct <= 90) return "w-[90%]";
  return "w-full";
};

const QUOTA_TONE_CLASSES = {
  critical: "bg-error text-error",
  alert: "bg-warning text-warning",
  ok: "bg-success text-success",
} as const;

const getQuotaToneClasses = (pct: number) => QUOTA_TONE_CLASSES[quotaStatusLevel(pct)];

function preserveQuotaEntries<T>(
  next: Record<string, T>,
  previous: Record<string, T>,
  retained: string[]
): Record<string, T> {
  const preserved = retained.filter((id) => Object.hasOwn(previous, id));
  return { ...next, ...Object.fromEntries(preserved.map((id) => [id, previous[id]])) };
}

async function requestQuota(connectionId: string) {
  const response = await fetch(`/api/usage/${connectionId}`);
  if (response.ok) return { data: await response.json() };
  const errorData = await response.json().catch(() => ({}));
  const errorMsg = extractApiErrorMessage(errorData, response.statusText);
  if (response.status === 404) return { notFound: true };
  // The guard refuses with an object: the dashboard session ended, and the account is fine.
  if (response.status === 401 && typeof errorData?.error === "object") return { error: errorMsg };
  if (response.status === 401) {
    const error = /re-?authenticat|sign in|log in/i.test(errorMsg)
      ? errorMsg
      : `${errorMsg} — re-authenticate this account.`;
    return { error };
  }
  throw new Error(`HTTP ${response.status}: ${errorMsg}`);
}
function passesQuotaStatusFilter(
  conn: any,
  statusFilter: DisplayFilter,
  availabilityAccounts: Record<string, any>
) {
  if (statusFilter === "all") return true;
  const account = availabilityAccounts[conn.id];
  return !!account && matchesDisplayFilter(displayAccount(account), statusFilter);
}
function matchesVisibleQuotaConnection(
  conn: any,
  providerFilter: string[],
  tierFilter: string,
  purchaseTypeFilter: PurchaseTypeKey,
  statusFilter: DisplayFilter,
  envFilter: string,
  tierByConnection: Record<string, { key?: string }>,
  purchaseTypeByConnection: Record<string, PurchaseTypeKey>,
  availabilityAccounts: Record<string, any>
) {
  if (!matchesProviderFilter(conn, providerFilter)) return false;
  const tierKey = tierByConnection[conn.id]?.key || "unknown";
  if (tierFilter !== "all" && tierKey !== tierFilter) return false;
  if (purchaseTypeFilter !== "all" && purchaseTypeByConnection[conn.id] !== purchaseTypeFilter)
    return false;
  if (!passesQuotaStatusFilter(conn, statusFilter, availabilityAccounts)) return false;
  if (envFilter !== "all") {
    const tag = (conn.providerSpecificData?.tag as string | undefined)?.trim() || "";
    if (tag !== envFilter) return false;
  }
  return true;
}

interface ProviderLimitsProps {
  showFilters?: boolean;
  autoRefreshInterval?: number;
  /** Comma-separated provider ids; "all" clears the filter. */
  providerFilterFromUrl?: string;
  onProviderFilterChange?: (value: string) => void;
}

function useProviderFilter(
  connections: ReadonlyArray<{ provider?: unknown }>,
  providerFromUrl?: string,
  onChange?: (value: string) => void
) {
  const [savedProviderFilter, setSavedProviderFilter] = useState<string[]>(() =>
    typeof window === "undefined"
      ? []
      : parseProviderFilter(readLimitsPreference(LS_PROVIDER_FILTER)).map(
          canonicalQuotaProviderGroup
        )
  );
  const providerOptions = useMemo(
    () => buildProviderOptions(connections, compareTr),
    [connections]
  );
  const linkedProviders = useMemo(
    () =>
      providerFromUrl
        ? providerFromUrl.split(",").filter((id) => providerOptions.includes(id))
        : null,
    [providerFromUrl, providerOptions]
  );
  // The address changes only when the navigation ends; until then, show the latest choice.
  const [providerFilter, showProviderFilter] = useOptimistic(
    linkedProviders ?? savedProviderFilter
  );

  const handleSetProviderFilter = useCallback(
    (value: string[]) =>
      startTransition(() => {
        showProviderFilter(value);
        setSavedProviderFilter(value);
        try {
          localStorage.setItem(LS_PROVIDER_FILTER, value.length ? JSON.stringify(value) : "all");
        } catch {
          /* ignore */
        }
        onChange?.(value.join(",") || "all");
      }),
    [onChange, showProviderFilter]
  );

  return {
    providerFilter,
    providerOptions,
    handleSetProviderFilter,
  };
}

/** Toggle chip for the quota filters (purchase type / tier / env): the kit ToggleChip. */
function FilterChip({
  active,
  onClick,
  count,
  children,
}: {
  active: boolean;
  onClick: () => void;
  /** Accounts behind the filter; part of the chip's accessible name. */
  count: number;
  children: React.ReactNode;
}) {
  return (
    <ToggleChip size="sm" pressed={active} count={count} onClick={onClick}>
      {children}
    </ToggleChip>
  );
}

/**
 * SIWC exposes usage management in ChatGPT settings, not a quota polling API; automatic
 * requests also wait until a live request is allowed.
 */
function skipsQuotaFetch(
  provider: string,
  automatic: boolean | undefined,
  canRequestLive: () => boolean
): boolean {
  return provider === "chatgpt" || (automatic === true && !canRequestLive());
}

export default function ProviderLimits({
  showFilters = true,
  autoRefreshInterval = 0,
  providerFilterFromUrl,
  onProviderFilterChange,
}: ProviderLimitsProps) {
  const { now: clockNow, refresh: refreshClock } = useQuotaClock();
  const t = useTranslations("usage");
  const tr = useCallback(
    (key: string, fallback: string, values?: UsageTranslationValues) =>
      translateUsageOrFallback(t, key, fallback, values),
    [t]
  );
  const emailsVisible = useEmailPrivacyStore((s) => s.emailsVisible);
  const notify = useNotificationStore();
  const [connections, setConnections] = useState<any[]>([]);
  const [togglingActiveId, setTogglingActiveId] = useState<string | null>(null);
  const [quotaData, setQuotaData] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [activeConfirmations, setActiveConfirmations] = useState<
    Record<string, { isActive: boolean; confirmedAt: string }>
  >({});
  const {
    accounts: availabilityAccounts,
    refreshAvailability,
    summaryFailed,
  } = useAvailability(connections, quotaData, errors, activeConfirmations);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<Record<string, string>>({});
  const [refreshingAll, setRefreshingAll] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [authRequired, setAuthRequired] = useState(false);
  const [tierFilter, setTierFilter] = useState("all");
  const { quotaVisibility, handleHideQuota, handleShowQuota } = useQuotaVisibility(tr, notify);

  const [purchaseTypeFilter, setPurchaseTypeFilter] = useState<PurchaseTypeKey>(() => {
    if (typeof window === "undefined") return "all";
    const saved = readLimitsPreference(LS_PURCHASE_FILTER) as PurchaseTypeKey;
    return saved && PURCHASE_TYPES.some((p) => p.key === saved) ? saved : "all";
  });
  const [statusFilter, setStatusFilter] = useState<DisplayFilter>(() => {
    try {
      const saved = localStorage.getItem(LS_STATUS_FILTER) as DisplayFilter;
      return ["all", "critical", "alert", ...DISPLAY_KINDS].includes(saved) ? saved : "all";
    } catch {
      return "all";
    }
  });
  const [envFilter, setEnvFilter] = useState<string>(() => {
    if (typeof window === "undefined") return "all";
    return readLimitsPreference(LS_ENV_FILTER);
  });
  const { layoutMode, selectLayout } = useQuotaLayout();
  const { canRequestLive, scheduleLiveRetry } = useAutomaticQuotaRequests(layoutMode);

  const lastFetchTimeRef = useRef<Record<string, number>>({});
  const appServerCacheFloorsRef = useRef<AppServerCacheFloors>(new Map());
  const staleProbeRef = useRef<Record<string, number>>({});
  const lastRefreshAllAtRef = useRef<number>(Date.now());
  const autoRefreshIntervalMs = autoRefreshInterval > 0 ? autoRefreshInterval * 1000 : 0;
  const [autoRefreshClock, setAutoRefreshClock] = useState(() => Date.now());
  const [cutoffModalConn, setCutoffModalConn] = useState<any | null>(null);
  const [cutoffModalWindows, setCutoffModalWindows] = useState<any[]>([]);
  const [providerWindowDefaults, setProviderWindowDefaults] = useState<
    Record<string, Record<string, number>>
  >({});
  const [globalThresholdDefault, setGlobalThresholdDefault] = useState<number>(98);
  // Only a custom (compatible) provider needs a node name; skip the request otherwise.
  const hasCustomProvider = connections.some(
    ({ provider }) =>
      isOpenAICompatibleProvider(provider) || isAnthropicCompatibleProvider(provider)
  );
  const nodeMap = useProviderNodeMap(hasCustomProvider);
  const providerLabels = useMemo(
    () =>
      buildQuotaProviderLabels(
        connections.map(({ provider }) => provider),
        nodeMap
      ),
    [connections, nodeMap]
  );
  const providerIconUrls = useMemo(() => {
    const urls: Record<string, string> = {};
    for (const [id, node] of nodeMap) {
      const iconUrl = typeof node.iconUrl === "string" ? node.iconUrl.trim() : "";
      if (iconUrl) urls[id] = iconUrl;
    }
    return urls;
  }, [nodeMap]);

  useEffect(() => {
    let alive = true;
    fetch("/api/providers/quota-windows")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!alive || !data) return;
        setProviderWindowDefaults(data.defaults?.providerWindowDefaults || {});
        if (typeof data.defaults?.globalThresholdPercent === "number") {
          setGlobalThresholdDefault(data.defaults.globalThresholdPercent);
        }
      })
      .catch(() => {
        /* fail silent — modal still works with empty defaults */
      });
    return () => {
      alive = false;
    };
  }, []);

  const fetchConnections = useCallback(async (signal?: AbortSignal) => {
    try {
      const list = await fetchDashboardConnections(PROVIDER_LIMITS_FETCH_TIMEOUT_MS, {
        method: "GET",
        cache: "no-store",
        signal,
      });
      if (signal?.aborted) return null;
      pruneAppServerCacheFloors(
        appServerCacheFloorsRef.current,
        new Set(list.map((conn) => conn.id))
      );
      setAuthRequired(false);
      setConnections(list);
      return list;
    } catch (error) {
      if (!signal?.aborted) setAuthRequired(error instanceof ConnectionsAuthError);
      return null;
    }
  }, []);

  const confirmAvailabilityChange = useConfirmedAvailabilityChange(
    fetchConnections,
    refreshAvailability
  );
  const saveQuotaWindowThresholds = useSaveQuotaWindowThresholds(confirmAvailabilityChange);
  const reenableQuotaChecks = useReenableQuotaChecks(confirmAvailabilityChange);
  const beginAppServerReset = useCallback(
    (connectionId: string) =>
      beginAppServerResetObservation(appServerCacheFloorsRef.current, connectionId),
    []
  );
  const resetCreditRedemption = useCodexResetCreditRedemption(
    tr,
    setErrors,
    setQuotaData,
    setLastRefreshedAt,
    confirmAvailabilityChange,
    beginAppServerReset
  );
  // Opt-in toasts for low quota windows and reset credits about to expire.
  useQuotaWindowAlerts({ quotaSnapshot: quotaData, connections, emailsVisible });

  // Only the active field is confirmed by this write; all other runtime evidence is retained.
  const handleToggleActive = useCallback(
    async (connectionId: string, nextActive: boolean) => {
      setTogglingActiveId(connectionId);
      try {
        const res = await fetch(`/api/providers/${connectionId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isActive: nextActive }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setConnections((previous) =>
          previous.map((c) => (c.id === connectionId ? { ...c, isActive: nextActive } : c))
        );
        const confirmedAt = new Date().toISOString();
        setActiveConfirmations((previous) => ({
          ...previous,
          [connectionId]: { isActive: nextActive, confirmedAt },
        }));
        void refreshAvailability();
        notify.success(
          nextActive
            ? tr("accountActivated", "Account activated")
            : tr("accountDeactivated", "Account deactivated")
        );
      } catch {
        notify.error(tr("toggleActiveFailed", "Failed to update account status"));
      } finally {
        setTogglingActiveId(null);
      }
    },
    [notify, tr, refreshAvailability]
  );

  const applyCachedQuotaState = useCallback(
    (connectionList: any[], caches: Record<string, any>) => {
      const nextQuotaData: Record<string, any> = {};
      const nextLastRefreshedAt: Record<string, string> = {};
      const retained: string[] = [];

      for (const conn of connectionList) {
        const cached = caches?.[conn.id];
        if (
          !acceptQuotaObservation(appServerCacheFloorsRef.current, conn.id, conn.provider, cached)
        ) {
          retained.push(conn.id);
          continue;
        }
        if (!cached) continue;

        nextQuotaData[conn.id] = {
          quotas: parseQuotaData(conn.provider, cached),
          plan: cached.plan || null,
          message: cached.message || null,
          raw: cached,
        };

        if (cached.fetchedAt) {
          nextLastRefreshedAt[conn.id] = cached.fetchedAt;
        }
      }

      setQuotaData((previous) => preserveQuotaEntries(nextQuotaData, previous, retained));
      setLastRefreshedAt((previous) =>
        preserveQuotaEntries(nextLastRefreshedAt, previous, retained)
      );
    },
    []
  );

  const fetchCachedProviderLimits = useCallback(async (signal?: AbortSignal) => {
    try {
      const response = await fetchWithTimeout("/api/usage/provider-limits", {
        timeoutMs: PROVIDER_LIMITS_FETCH_TIMEOUT_MS,
        method: "GET",
        cache: "no-store",
        signal,
      });
      if (!response.ok) throw new Error("Failed");
      const data = await response.json();
      return data.caches || {};
    } catch {
      return null;
    }
  }, []);
  useCachedQuotaPolling(fetchConnections, fetchCachedProviderLimits, applyCachedQuotaState);

  const fetchQuota = useCallback(
    async (
      connectionId: string,
      provider: string,
      options: { force?: boolean; automatic?: boolean } = {}
    ) => {
      if (skipsQuotaFetch(provider, options.automatic, canRequestLive)) return;
      const force = options?.force === true;
      const now = Date.now();
      const lastFetch = lastFetchTimeRef.current[connectionId] || 0;
      if (!force && now - lastFetch < MIN_FETCH_INTERVAL_MS) {
        return;
      }
      lastFetchTimeRef.current[connectionId] = now;

      setLoading((prev) => ({ ...prev, [connectionId]: true }));
      setErrors((prev) => ({ ...prev, [connectionId]: null }));
      try {
        const result = await requestQuota(connectionId);
        if (result.notFound) return;
        if (result.error) {
          setQuotaData((prev) => ({
            ...prev,
            [connectionId]: { ...(prev[connectionId] || { quotas: [] }), message: result.error },
          }));
          setErrors((prev) => ({ ...prev, [connectionId]: result.error }));
          return;
        }
        const data = result.data;
        if (!acceptQuotaObservation(appServerCacheFloorsRef.current, connectionId, provider, data))
          return;
        const parsedQuotas = parseQuotaData(provider, data);

        const hasStaleAfterReset = parsedQuotas.some((q: any) => q?.staleAfterReset === true);
        if (hasStaleAfterReset && canRequestLive()) {
          const lastProbeAt = staleProbeRef.current[connectionId] || 0;
          if (Date.now() - lastProbeAt >= MIN_FETCH_INTERVAL_MS) {
            staleProbeRef.current[connectionId] = Date.now();
            scheduleLiveRetry(() => {
              fetchQuota(connectionId, provider, { force: true, automatic: true }).catch(() => {});
            });
          }
        }

        setQuotaData((prev) => ({
          ...prev,
          [connectionId]: {
            quotas: parsedQuotas,
            plan: data.plan || null,
            message: data.message || null,
            raw: data,
            stale: data._stale ? { since: data._staleSince, reason: data._staleReason } : null,
          },
        }));
        setLastRefreshedAt((prev) => ({
          ...prev,
          [connectionId]: new Date().toISOString(),
        }));
      } catch (error: any) {
        setErrors((prev) => ({
          ...prev,
          [connectionId]: error.message || "Failed to fetch quota",
        }));
      } finally {
        setLoading((prev) => ({ ...prev, [connectionId]: false }));
      }
    },
    [canRequestLive, scheduleLiveRetry]
  );

  const refreshProvider = useCallback(
    async (connectionId: string, provider: string) => {
      refreshClock();
      await fetchQuota(connectionId, provider, { force: true });
      await Promise.all([fetchConnections(), refreshAvailability()]);
    },
    [fetchQuota, fetchConnections, refreshAvailability, refreshClock]
  );

  const refreshingAllRef = useRef(false);
  const refreshAll = useCallback(
    async (automatic = false) => {
      if (automatic && !canRequestLive()) return;
      if (refreshingAllRef.current) return;
      refreshingAllRef.current = true;
      refreshClock();
      const now = Date.now();
      lastRefreshAllAtRef.current = now;
      setAutoRefreshClock(now);
      setRefreshingAll(true);
      try {
        const response = await fetch("/api/usage/provider-limits", { method: "POST" });
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          const errorMsg = errorData.error || response.statusText;
          throw new Error(errorMsg);
        }

        const data = await response.json();
        const [connectionList] = await Promise.all([fetchConnections(), refreshAvailability()]);
        applyCachedQuotaState(connectionList, data.caches || {});
        setErrors(data.errors || {});
      } catch (error) {
        console.error("Error refreshing all:", error);
      } finally {
        refreshingAllRef.current = false;
        setRefreshingAll(false);
      }
    },
    [applyCachedQuotaState, fetchConnections, refreshAvailability, canRequestLive, refreshClock]
  );

  useEffect(() => {
    if (autoRefreshIntervalMs <= 0) return;

    const tick = () => setAutoRefreshClock(Date.now());
    tick();

    const timer = window.setInterval(tick, 1000);
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") tick();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [autoRefreshIntervalMs]);

  useEffect(() => {
    if (layoutMode === "overview" || autoRefreshIntervalMs <= 0) return;
    if (document.visibilityState !== "visible") return;
    if (refreshingAllRef.current) return;
    if (autoRefreshClock - lastRefreshAllAtRef.current >= autoRefreshIntervalMs) {
      void refreshAll(true);
    }
  }, [layoutMode, autoRefreshClock, autoRefreshIntervalMs, refreshAll]);

  useEffect(() => {
    const init = async () => {
      setInitialLoading(true);
      const [connectionList, caches] = await Promise.all([
        fetchConnections(),
        fetchCachedProviderLimits(),
      ]);
      applyCachedQuotaState(connectionList || [], caches || {});
      setInitialLoading(false);
    };
    init().catch(() => {
      setInitialLoading(false);
    });
  }, [applyCachedQuotaState, fetchCachedProviderLimits, fetchConnections]);

  const filteredConnections = useMemo(
    () =>
      connections.filter(
        (conn) =>
          isProviderQuotaVisible(conn) &&
          (conn.provider === "chatgpt" || supportsProviderQuota(conn.provider, conn)) &&
          (conn.authType === "oauth" || conn.authType === "apikey")
      ),
    [connections]
  );

  const sortedConnections = useMemo(() => {
    return [...filteredConnections].sort((a, b) =>
      compareQuotaConnections(a, b, {
        providerOrder: PROVIDER_ORDER,
        providerLabels,
        compare: compareTr,
      })
    );
  }, [filteredConnections, providerLabels]);
  const visibleQuotaData = useVisibleQuotaData(sortedConnections, quotaData);

  const resolvedPlanByConnection = useMemo(
    () => buildProviderLimitsResolvedPlans(sortedConnections, quotaData),
    [sortedConnections, quotaData]
  );

  const tierByConnection = useMemo(() => {
    const out: Record<string, ReturnType<typeof normalizePlanTier>> = {};
    for (const conn of sortedConnections) {
      out[conn.id] = normalizePlanTier(resolvedPlanByConnection[conn.id], conn.provider);
    }
    return out;
  }, [sortedConnections, resolvedPlanByConnection]);

  const tierCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: sortedConnections.length,
      enterprise: 0,
      team: 0,
      business: 0,
      ultra: 0,
      pro: 0,
      plus: 0,
      lite: 0,
      free: 0,
      unknown: 0,
    };
    for (const conn of sortedConnections) {
      const tierKey = tierByConnection[conn.id]?.key || "unknown";
      counts[tierKey] = (counts[tierKey] || 0) + 1;
    }
    return counts;
  }, [sortedConnections, tierByConnection]);

  const purchaseTypeByConnection = useMemo(() => {
    const out: Record<string, PurchaseTypeKey> = {};
    for (const conn of sortedConnections) {
      const tierKey = tierByConnection[conn.id]?.key || "unknown";
      out[conn.id] = getPurchaseType(conn.authType, tierKey);
    }
    return out;
  }, [sortedConnections, tierByConnection]);

  const statusByConnection = useMemo(
    () =>
      Object.fromEntries(
        sortedConnections.map((conn) => [conn.id, availabilityAccounts[conn.id]?.status || "empty"])
      ),
    [sortedConnections, availabilityAccounts]
  );

  const purchaseTypeCounts = useMemo(() => {
    const counts: Record<PurchaseTypeKey, number> = {
      all: sortedConnections.length,
      "oauth-sub": 0,
      "oauth-free": 0,
      apikey: 0,
    };
    for (const conn of sortedConnections) {
      const key = purchaseTypeByConnection[conn.id];
      if (key && key !== "all") counts[key] = (counts[key] || 0) + 1;
    }
    return counts;
  }, [sortedConnections, purchaseTypeByConnection]);

  // Unique env tags from connections.providerSpecificData.tag — drives the
  // env chip filter. If no tag is set on any connection, the row hides.
  const envTags = useMemo(() => {
    const tags = new Set<string>();
    for (const conn of sortedConnections) {
      const tag = (conn.providerSpecificData?.tag as string | undefined)?.trim();
      if (tag) tags.add(tag);
    }
    return [...tags].sort((a, b) => compareTr(a, b));
  }, [sortedConnections]);

  const envCounts = useMemo(() => {
    const counts: Record<string, number> = { all: sortedConnections.length };
    for (const conn of sortedConnections) {
      const tag = (conn.providerSpecificData?.tag as string | undefined)?.trim() || "";
      if (!tag) continue;
      counts[tag] = (counts[tag] || 0) + 1;
    }
    return counts;
  }, [sortedConnections]);

  const { providerFilter, providerOptions, handleSetProviderFilter } = useProviderFilter(
    sortedConnections,
    providerFilterFromUrl,
    onProviderFilterChange
  );

  const visibleConnections = useMemo(() => {
    const filtered = sortedConnections.filter((conn) =>
      matchesVisibleQuotaConnection(
        conn,
        providerFilter,
        tierFilter,
        purchaseTypeFilter,
        statusFilter,
        envFilter,
        tierByConnection,
        purchaseTypeByConnection,
        availabilityAccounts
      )
    );

    // Provider rank stays the outer sort key so each group keeps its fixed
    // slot (mirrors dashboard/providers determinism); "critical first, then
    // alert, then ok, then empty; tiebreak by soonest reset" only orders
    // accounts inside their own provider group.
    const statusRank: Record<StatusKey, number> = {
      critical: 0,
      alert: 1,
      ok: 2,
      empty: 3,
      paused: 4,
      all: 5,
    };
    return [...filtered].sort((a, b) =>
      compareQuotaConnections(a, b, {
        providerOrder: PROVIDER_ORDER,
        providerLabels,
        compare: compareTr,
        accountCompare: (x, y) => {
          const sx = statusRank[statusByConnection[x.id] || "empty"];
          const sy = statusRank[statusByConnection[y.id] || "empty"];
          if (sx !== sy) return sx - sy;
          const rx = getSoonestResetMs(visibleQuotaData[x.id]?.quotas);
          const ry = getSoonestResetMs(visibleQuotaData[y.id]?.quotas);
          return rx - ry;
        },
      })
    );
  }, [
    sortedConnections,
    providerLabels,
    tierByConnection,
    tierFilter,
    purchaseTypeFilter,
    purchaseTypeByConnection,
    statusFilter,
    availabilityAccounts,
    statusByConnection,
    envFilter,
    providerFilter,
    visibleQuotaData,
  ]);

  // Auto-fetch LIVE quota on open for visible connections that have no cached
  // quota yet (e.g. a Codex account whose access_token expired — its per-connection
  // live fetch refreshes the token serialized/cascade-safe and surfaces real quota).
  // Scoped to what's on screen and to the entries actually missing data (the ones
  // that already have cache render instantly and are not re-fetched), and runs once
  // per page open so it never loops on the quotaData it writes.
  const autoLiveFetchedRef = useRef(false);
  useEffect(() => {
    if (layoutMode === "overview") return;
    if (initialLoading || autoLiveFetchedRef.current || visibleConnections.length === 0) return;
    autoLiveFetchedRef.current = true;
    for (const conn of visibleConnections) {
      const cached = quotaData[conn.id];
      if (shouldAutoRefreshQuota(conn.provider, cached)) {
        void fetchQuota(conn.id, conn.provider, { force: true, automatic: true }).catch(() => {});
      }
    }
  }, [layoutMode, initialLoading, visibleConnections, quotaData, fetchQuota]);

  const handleSetPurchaseFilter = useCallback((value: PurchaseTypeKey) => {
    setPurchaseTypeFilter(value);
    try {
      localStorage.setItem(LS_PURCHASE_FILTER, value);
    } catch {
      /* ignore */
    }
  }, []);

  const handleSetStatusFilter = useCallback((value: DisplayFilter) => {
    setStatusFilter(value);
    try {
      localStorage.setItem(LS_STATUS_FILTER, value);
    } catch {
      /* ignore */
    }
  }, []);

  const handleSetEnvFilter = useCallback((value: string) => {
    setEnvFilter(value);
    try {
      localStorage.setItem(LS_ENV_FILTER, value);
    } catch {
      /* ignore */
    }
  }, []);

  const renderInlineQuotaSummary = (quotas: any[]) => {
    if (!quotas || quotas.length === 0) return null;
    return (
      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-3xs text-text-muted">
        {quotas.slice(0, 3).map((q, index) => {
          const pct = q.unlimited
            ? 100
            : Math.round(q.remainingPercentage ?? calculatePercentage(q.used, q.total));
          const cd = formatCountdown(q.resetAt, clockNow);
          const tone = getQuotaToneClasses(pct);
          return (
            <span
              key={`${q.name || "quota"}-${q.modelKey || ""}-${index}`}
              className="inline-flex items-center gap-1"
              title={q.displayName || formatQuotaLabel(q.name)}
            >
              <span className={`tabular-nums ${tone.split(" ")[1]}`}>
                {q.unlimited ? "∞" : `${pct}%`}
              </span>
              {!q.unlimited && (
                <span className="h-1 w-14 rounded-sm bg-border/60 overflow-hidden">
                  <span
                    className={`block h-full ${tone.split(" ")[0]} ${getQuotaBarWidthClass(pct)}`}
                  />
                </span>
              )}
              {cd ? <span>{`⏱ ${cd}`}</span> : null}
            </span>
          );
        })}
      </div>
    );
  };

  if (initialLoading) {
    return (
      <div className="flex flex-col gap-4">
        <CardSkeleton />
        <CardSkeleton />
      </div>
    );
  }

  if (sortedConnections.length === 0) {
    const emptyCard = emptyQuotaCardKeys(authRequired);
    return (
      <Card padding="lg">
        <div className="text-center py-12">
          <Icon name="cloud_off" size={64} className="opacity-15" />
          <h3 className="ci-heading mt-4" data-size="lg">
            {t(emptyCard.title)}
          </h3>
          <p className="mt-2 text-sm text-text-muted max-w-[400px] mx-auto">{t(emptyCard.hint)}</p>
        </div>
      </Card>
    );
  }

  const cutoffOptOut = cutoffModalConn
    ? getQuotaCheckOptOutState(cutoffModalConn.providerSpecificData)
    : null;

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <h2 className="ci-heading m-0" data-size="lg">
            {t("providerLimits")}
          </h2>
          <span className="text-[13px] text-text-muted">
            {t("accountsCount", { count: visibleConnections.length })}
            {visibleConnections.length !== sortedConnections.length &&
              ` ${t("filteredFromCount", { count: sortedConnections.length })}`}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <QuotaLayoutPicker value={layoutMode} onChange={selectLayout} />
          <Button
            variant="outline"
            size="sm"
            onClick={() => void refreshAll()}
            disabled={refreshingAll}
            className="gap-1.5 text-[13px]"
            title={
              autoRefreshIntervalMs > 0 ? tr("autoRefreshing", "Auto-refreshing") : t("refreshAll")
            }
          >
            {refreshingAll ? (
              <Spinner decorative size="sm" />
            ) : (
              <Icon name={autoRefreshIntervalMs > 0 ? "schedule" : "refresh"} size={16} />
            )}
            {refreshingAll
              ? tr("refreshing", "Refreshing")
              : autoRefreshIntervalMs > 0
                ? `${tr("autoRefreshing", "Auto-refreshing")} ${formatAutoRefreshCountdown(
                    Math.max(
                      0,
                      autoRefreshIntervalMs - (autoRefreshClock - lastRefreshAllAtRef.current)
                    )
                  )}`
                : t("refreshAll")}
          </Button>
        </div>
      </div>

      {showFilters && (
        <>
          {/* Summary stats — clickable status filter */}
          <HealthStats
            accounts={sortedConnections
              .map((c) => availabilityAccounts[c.id])
              .filter(Boolean)
              .map((a) => displayAccount(a))}
            value={statusFilter}
            onChange={handleSetStatusFilter}
          />

          {/* Purchase Type filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="ci-eyebrow mr-1" data-size="2xs" data-weight="medium">
              {tr("filterPurchaseTypeLabel", "Type")}
            </span>
            {PURCHASE_TYPES.map((type) => {
              const count = purchaseTypeCounts[type.key] || 0;
              if (type.key !== "all" && count === 0) return null;
              const active = purchaseTypeFilter === type.key;
              return (
                <FilterChip
                  key={type.key}
                  active={active}
                  count={count}
                  onClick={() => handleSetPurchaseFilter(type.key)}
                >
                  {tr(type.labelKey, type.fallback)}
                </FilterChip>
              );
            })}
          </div>

          {/* Tier filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="ci-eyebrow mr-1" data-size="2xs" data-weight="medium">
              {tr("filterTierLabel", "Tier")}
            </span>
            {TIER_FILTERS.map((tier) => {
              if (tier.key !== "all" && !tierCounts[tier.key]) return null;
              const active = tierFilter === tier.key;
              return (
                <FilterChip
                  key={tier.key}
                  active={active}
                  count={tierCounts[tier.key] || 0}
                  onClick={() => setTierFilter(tier.key)}
                >
                  {t(tier.labelKey)}
                </FilterChip>
              );
            })}
          </div>

          {/* Keep the reset available even if selected providers disappear. */}
          {(providerOptions.length > 1 || providerFilter.length > 0) && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="ci-eyebrow mr-1" data-size="2xs" data-weight="medium">
                {tr("filterProviderLabel", "Provider")}
              </span>
              <ProviderFilter
                options={providerOptions}
                value={providerFilter}
                onChange={handleSetProviderFilter}
                labels={providerLabels}
                allLabel={tr("filterProviderAll", "All providers")}
                ariaLabel={tr("filterProviderAriaLabel", "Filter quota providers")}
              />
            </div>
          )}

          {/* Env filter — only renders when at least one connection has a tag */}
          {envTags.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="ci-eyebrow mr-1" data-size="2xs" data-weight="medium">
                {tr("filterEnvLabel", "Env")}
              </span>
              {(["all", ...envTags] as string[]).map((tag) => {
                const count = envCounts[tag] || 0;
                const active = envFilter === tag;
                const label = tag === "all" ? tr("filterEnvAll", "All") : tag;
                return (
                  <FilterChip
                    key={tag}
                    active={active}
                    count={count}
                    onClick={() => handleSetEnvFilter(tag)}
                  >
                    {label}
                  </FilterChip>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Provider groups */}
      <div className="flex flex-col gap-3">
        {visibleConnections.length === 0 && (
          <div className="py-6 px-4 text-center text-text-muted text-[13px] rounded-lg border border-border bg-surface">
            {t("noAccountsForTierFilter")}{" "}
            <strong>
              {(() => {
                const tier = TIER_FILTERS.find((tier) => tier.key === tierFilter);
                return t(tier?.labelKey ?? "tierUnknown");
              })()}
            </strong>
            .
          </div>
        )}

        <QuotaCardGrid
          connections={visibleConnections}
          accounts={availabilityAccounts}
          summaryFailed={summaryFailed}
          quotaData={visibleQuotaData}
          loading={loading}
          errors={errors}
          lastRefreshedAt={lastRefreshedAt}
          emailsVisible={emailsVisible}
          providerLabels={providerLabels}
          providerIconUrls={providerIconUrls}
          now={clockNow}
          renderInlineQuotaSummary={(quota) => renderInlineQuotaSummary(quota.quotas)}
          onRefresh={refreshProvider}
          onOpenCutoff={(conn) => {
            const windows = (visibleQuotaData[conn.id]?.quotas || []).filter(
              (q: any) => q && typeof q.name === "string" && !q.isCredits
            );
            setCutoffModalWindows(windows);
            setCutoffModalConn(conn);
          }}
          onOpenResetCredits={resetCreditRedemption.openCodexResetCredits}
          onToggleActive={handleToggleActive}
          togglingActiveId={togglingActiveId}
          quotaVisibility={quotaVisibility}
          onHideQuota={handleHideQuota}
          onShowQuota={handleShowQuota}
          redeemingResetCreditId={resetCreditRedemption.redeemingResetCreditId}
          loadingResetCreditsId={resetCreditRedemption.loadingResetCreditsId}
          compact={layoutMode === "compact"}
          overview={layoutMode === "overview"}
        />
      </div>

      {resetCreditRedemption.resetCreditPicker && (
        <CodexResetCreditsModal
          isOpen={true}
          credits={resetCreditRedemption.resetCreditPicker.credits}
          availableCount={resetCreditRedemption.resetCreditPicker.availableCount}
          loading={resetCreditRedemption.redeemingResetCreditId !== null}
          provider={resetCreditRedemption.resetCreditPicker.provider}
          onClose={resetCreditRedemption.closeResetCreditPicker}
          onRedeem={resetCreditRedemption.redeemCodexResetCredit}
        />
      )}

      {cutoffModalConn && (
        <QuotaCutoffModal
          isOpen={!!cutoffModalConn}
          onClose={() => {
            setCutoffModalConn(null);
            setCutoffModalWindows([]);
          }}
          connectionId={cutoffModalConn.id}
          connectionName={
            pickDisplayValue(
              [cutoffModalConn.name, cutoffModalConn.displayName, cutoffModalConn.email],
              emailsVisible,
              cutoffModalConn.provider
            ) || cutoffModalConn.provider
          }
          provider={cutoffModalConn.provider}
          windows={cutoffModalWindows.map((q: any) => ({
            key: q.name,
            displayName: q.displayName || formatQuotaLabel(q.name),
          }))}
          current={cutoffModalConn.quotaWindowThresholds || null}
          providerDefaults={providerWindowDefaults[cutoffModalConn.provider] || {}}
          globalDefaultPercent={globalThresholdDefault}
          quotaPreflightDisabled={cutoffOptOut?.quotaPreflightDisabled}
          limitPolicyDisabled={cutoffOptOut?.limitPolicyDisabled}
          onReenableQuotaChecks={
            cutoffOptOut?.hasAnyOptOut
              ? async () => {
                  const connId = cutoffModalConn.id;
                  const patch = cutoffOptOut.reenablePatch;
                  await reenableQuotaChecks(connId, patch);
                  setCutoffModalConn((prev: any) => {
                    if (!prev || prev.id !== connId) return prev;
                    const nextPsd = { ...(prev.providerSpecificData || {}) };
                    for (const [key, value] of Object.entries(patch)) {
                      if (value === null) delete nextPsd[key];
                      else nextPsd[key] = value;
                    }
                    return { ...prev, providerSpecificData: nextPsd };
                  });
                }
              : undefined
          }
          onSave={async (patch) => {
            const connId = cutoffModalConn.id;
            await saveQuotaWindowThresholds(connId, patch);
            setCutoffModalConn((prev: any) => {
              if (!prev || prev.id !== connId) return prev;
              if (patch === null) return { ...prev, quotaWindowThresholds: null };
              const next = { ...(prev.quotaWindowThresholds || {}) };
              for (const [k, v] of Object.entries(patch)) {
                if (v === null) delete next[k];
                else next[k] = v;
              }
              const nextPsd = { ...(prev.providerSpecificData || {}) };
              if (
                Object.values(patch).some((v) => typeof v === "number") &&
                Object.keys(next).length > 0 &&
                nextPsd.quotaPreflightEnabled === false
              ) {
                delete nextPsd.quotaPreflightEnabled;
              }
              return {
                ...prev,
                quotaWindowThresholds: Object.keys(next).length === 0 ? null : next,
                providerSpecificData: nextPsd,
              };
            });
          }}
        />
      )}
    </div>
  );
}

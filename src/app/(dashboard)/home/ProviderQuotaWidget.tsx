"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Icon from "@/shared/components/Icon";
import { Spinner } from "@/shared/components/Loading";
import Card from "@/shared/components/Card";
import ProviderIcon from "@/shared/components/ProviderIcon";
import { useNotificationStore } from "@/store/notificationStore";
import { supportsProviderQuota } from "@/shared/utils/providerQuotaVisibility";
import { pickDisplayValue } from "@/shared/utils/maskEmail";
import { packPages, samePaging, type QuotaPaging } from "./quotaPaging";
import useEmailPrivacyStore from "@/store/emailPrivacyStore";
import QuotaMiniBar from "../dashboard/usage/components/ProviderLimits/QuotaMiniBar";
import {
  antigravityGroupVisibilityRow,
  antigravityQuotaBelongsToGroup,
  resolveAntigravityQuotaGroups,
} from "../dashboard/usage/components/ProviderLimits/AntigravityQuotaGroups";
import { PROVIDER_LABEL } from "../dashboard/usage/components/ProviderLimits/constants";
import { translateUsageOrFallback } from "../dashboard/usage/components/ProviderLimits/i18nFallback";
import { QuotaCreditRow } from "../dashboard/usage/components/ProviderLimits/parts/QuotaCardExpanded";
import { parseQuotaData } from "../dashboard/usage/components/ProviderLimits/quotaParsing";
import { useQuotaVisibility } from "../dashboard/usage/components/ProviderLimits/useQuotaVisibility";
import {
  ConnectionsAuthError,
  fetchDashboardConnections,
} from "../dashboard/usage/components/ProviderLimits/fetchConnections";
import {
  filterQuotasByVisibility,
  formatCountdown,
  formatQuotaLabel,
  getBarColor,
  getHiddenQuotaRows,
  getQuotaRemainingPercentage,
} from "../dashboard/usage/components/ProviderLimits/utils";

const PRIMARY_QUOTA_COUNT = 3;

type Connection = {
  id: string;
  provider: string;
  authType?: string;
  isActive?: boolean;
  name?: string;
  displayName?: string;
  email?: string;
  providerSpecificData?: unknown;
};

type QuotaData = Record<string, any>;

interface ProviderQuotaWidgetProps {
  autoRefreshInterval?: number;
  compact?: boolean;
  showAllQuotas?: boolean;
  /** Fill the height of the parent and scroll the providers inside, one whole page at a time. */
  fillHeight?: boolean;
}

function formatUpdatedAt(updatedAt: number | null): string | null {
  if (!updatedAt) return null;
  const date = new Date(updatedAt);
  const isToday = date.toDateString() === new Date().toDateString();
  return date.toLocaleString([], {
    ...(isToday ? {} : { month: "short", day: "numeric" }),
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

/** Oldest stored reading among the accounts on the card, which covers all of them. */
function oldestReadingAt(connections: Connection[], caches: QuotaData): number | null {
  const times = connections
    .map(({ id }) => Date.parse(caches[id]?.fetchedAt ?? ""))
    .filter(Number.isFinite);
  return times.length > 0 ? Math.min(...times) : null;
}

function formatAutoRefreshCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

/** Splits the quota rows of an account by what its operator hid on the Usage page. */
function splitQuotaRows({ id, provider }: Connection, cache: any) {
  const scope = { connectionId: id, provider };
  const rows = parseQuotaData(provider, cache);
  // Usage hides Antigravity by model group, and this card lists the rows of each group.
  const hiddenGroups = (
    provider === "antigravity" || provider === "agy"
      ? resolveAntigravityQuotaGroups(cache?.quotaGroups, rows)
      : []
  ).filter(
    (group) =>
      getHiddenQuotaRows(scope, [antigravityGroupVisibilityRow(group)], cache?.quotaVisibility)
        .length > 0
  );
  return {
    visibleRows: filterQuotasByVisibility(scope, rows, cache?.quotaVisibility).filter(
      (row) => !hiddenGroups.some((group) => antigravityQuotaBelongsToGroup(row, group))
    ),
    hiddenRows: [
      ...getHiddenQuotaRows(scope, rows, cache?.quotaVisibility),
      ...hiddenGroups.map(antigravityGroupVisibilityRow),
    ],
  };
}

function RefreshGlyph({ refreshing, scheduled }: { refreshing: boolean; scheduled: boolean }) {
  if (refreshing) return <Spinner decorative size="sm" />;
  return <Icon name={scheduled ? "schedule" : "refresh"} size={16} />;
}

function QuotaRow({ quota }: { quota: any }) {
  const t = useTranslations("usage");
  const percentage = Math.round(getQuotaRemainingPercentage(quota));
  const colors = getBarColor(percentage);
  const label = quota.displayName || formatQuotaLabel(quota.name) || quota.name;
  const reset = formatCountdown(quota.resetAt);

  if (quota.isCredits) return <QuotaCreditRow quota={quota} />;

  if (quota.isResetCredits) {
    const amount = Number(quota.creditCount ?? quota.remaining ?? 0).toLocaleString(undefined, {
      maximumFractionDigits: 2,
    });
    return (
      <div className="flex min-w-0 items-center justify-between gap-3 py-1.5">
        <span className="min-w-0 truncate text-xs font-medium text-text-main">{label}</span>
        <span
          className="shrink-0 text-xs font-semibold tabular-nums"
          style={{ color: colors.text }}
        >
          {amount}
        </span>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-1 py-1.5" title={quota.modelKey || quota.name}>
      <div className="flex items-center justify-between gap-3">
        <span className="min-w-0 truncate text-xs font-medium text-text-main">{label}</span>
        <span
          className="shrink-0 text-xs font-semibold tabular-nums"
          style={{ color: colors.text }}
        >
          {quota.unlimited
            ? "∞"
            : translateUsageOrFallback(t, "percentLeft", `${percentage}% left`, {
                pct: percentage,
              })}
        </span>
      </div>
      {!quota.unlimited && <QuotaMiniBar percent={percentage} label={label} />}
      {reset && <span className="text-3xs text-text-muted">⏱ {reset}</span>}
    </div>
  );
}

function ConnectionQuotas({
  connection,
  cache,
  showAll = false,
}: {
  connection: Connection;
  cache: any;
  showAll?: boolean;
}) {
  const t = useTranslations("usage");
  const [showOptional, setShowOptional] = useState(false);
  const { visibleRows: quotas, hiddenRows } = useMemo(
    () => splitQuotaRows(connection, cache),
    [cache, connection]
  );
  const primaryQuotas = quotas.slice(0, PRIMARY_QUOTA_COUNT);
  const optionalQuotas = quotas.slice(PRIMARY_QUOTA_COUNT);
  const optionalVisible = showAll || showOptional;
  const emailsVisible = useEmailPrivacyStore((state) => state.emailsVisible);
  const rawLabel = pickDisplayValue(
    [connection.name, connection.displayName, connection.email],
    true
  );
  const accountLabel = !emailsVisible && rawLabel.includes("@") ? "" : rawLabel;

  return (
    <div className="min-w-0">
      {accountLabel && <p className="mb-1 text-xs text-text-muted truncate">{accountLabel}</p>}
      {quotas.length === 0 ? (
        <p className="py-1.5 text-xs italic text-text-muted">
          {cache?.message ||
            (hiddenRows.length > 0
              ? `${t("hiddenQuotaRowsLabel")} ${hiddenRows
                  .map((quota) => quota.displayName || formatQuotaLabel(quota.name))
                  .join(", ")}`
              : t("noQuotaData"))}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
          {primaryQuotas.map((quota, index) => (
            <div
              key={`${quota.name}-${quota.modelKey || ""}-${index}`}
              className="border-b border-border/40"
            >
              <QuotaRow quota={quota} />
            </div>
          ))}
          {optionalVisible &&
            optionalQuotas.map((quota, index) => (
              <div
                key={`${quota.name}-${quota.modelKey || ""}-${index}`}
                className="border-b border-border/40"
              >
                <QuotaRow quota={quota} />
              </div>
            ))}
        </div>
      )}
      {!showAll && optionalQuotas.length > 0 && (
        <Button
          variant="outline"
          size="sm"
          icon={showOptional ? "expand_less" : "expand_more"}
          aria-expanded={showOptional}
          onClick={() => setShowOptional((current) => !current)}
          className="mt-2 h-7 min-h-7 px-2 text-2xs"
        >
          {showOptional
            ? t("showLessQuotas")
            : t("showMoreQuotas", { count: optionalQuotas.length })}
        </Button>
      )}
    </div>
  );
}

interface ProviderGroupListProps {
  groups: Array<[string, Connection[]]>;
  quotaData: QuotaData;
  showAllQuotas: boolean;
  fillHeight: boolean;
  label: string;
}

/** Measures the provider sections and packs them into whole pages while `fillHeight` is on. */
function useQuotaPaging({ groups, quotaData, showAllQuotas, fillHeight }: ProviderGroupListProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);
  const [paging, setPaging] = useState<QuotaPaging | null>(null);

  useLayoutEffect(() => {
    const container = scrollRef.current;
    if (!fillHeight || !container) return;
    const measure = () => {
      const heights = sectionRefs.current
        .slice(0, groups.length)
        .map((node) => node?.getBoundingClientRect().height ?? 0);
      const next = packPages(heights, container.clientHeight);
      setPaging((current) => (current && samePaging(current, next) ? current : next));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    sectionRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [fillHeight, groups, quotaData, showAllQuotas]);

  return { scrollRef, sectionRefs, paging: fillHeight ? paging : null };
}

function ProviderGroupList(props: ProviderGroupListProps) {
  const { groups, quotaData, showAllQuotas, fillHeight, label } = props;
  const { scrollRef, sectionRefs, paging } = useQuotaPaging(props);
  const sectionClass = (index: number) => {
    if (!fillHeight) return "";
    const border = index < groups.length - 1 ? "border-b border-border" : "";
    return `${border} ${paging?.pageStarts[index] ? "snap-start" : ""}`;
  };

  return (
    <div
      ref={scrollRef}
      className={
        fillHeight
          ? "min-h-0 flex-1 basis-0 snap-y snap-mandatory overflow-y-auto overscroll-contain"
          : "divide-y divide-border"
      }
      tabIndex={fillHeight ? 0 : undefined}
      aria-label={fillHeight ? label : undefined}
    >
      {groups.map(([provider, providerConnections], index) => (
        <section
          key={provider}
          ref={(node) => {
            sectionRefs.current[index] = node;
          }}
          style={paging?.spacers[index] ? { marginBottom: paging.spacers[index] } : undefined}
          className={`grid grid-cols-1 gap-2 px-4 py-3 ${sectionClass(index)}`}
        >
          <div className="flex min-w-0 items-center gap-2">
            <ProviderIcon providerId={provider} size={18} />
            <div className="min-w-0">
              <h3 className="truncate text-sm text-text-main">
                {PROVIDER_LABEL[provider] || provider}
              </h3>
              <p className="text-xs text-text-muted">
                {providerConnections.length}{" "}
                {providerConnections.length === 1 ? "account" : "accounts"}
              </p>
            </div>
          </div>
          <div className="space-y-4">
            {providerConnections.map((connection) => (
              <ConnectionQuotas
                key={connection.id}
                connection={connection}
                cache={quotaData[connection.id]}
                showAll={showAllQuotas}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default function ProviderQuotaWidget({
  autoRefreshInterval = 0,
  compact = false,
  showAllQuotas = false,
  fillHeight = false,
}: ProviderQuotaWidgetProps) {
  const t = useTranslations("usage");
  const tr = useCallback(
    (key: string, fallback: string) => translateUsageOrFallback(t, key, fallback),
    [t]
  );
  const [connections, setConnections] = useState<Connection[]>([]);
  const [quotaCaches, setQuotaCaches] = useState<QuotaData>({});
  const { quotaVisibility } = useQuotaVisibility(tr, useNotificationStore());
  const quotaData = useMemo<QuotaData>(
    () =>
      Object.fromEntries(
        Object.entries(quotaCaches).map(([id, cache]) => [id, { ...cache, quotaVisibility }])
      ),
    [quotaCaches, quotaVisibility]
  );
  const [loading, setLoading] = useState(true);
  const [authRequired, setAuthRequired] = useState(false);
  const [refreshingAll, setRefreshingAll] = useState(false);
  const refreshingAllRef = useRef(false);
  // State (not a ref): the countdown renders it, and refs cannot be read during
  // render nor initialized with Date.now() (purity rule).
  const [lastRefreshAllAt, setLastRefreshAllAt] = useState(() => Date.now());
  const autoRefreshIntervalMs = autoRefreshInterval > 0 ? autoRefreshInterval * 1000 : 0;
  const [autoRefreshClock, setAutoRefreshClock] = useState(() => Date.now());

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [connectionList, quotasResponse] = await Promise.all([
        fetchDashboardConnections<Connection>().then(
          (list) => {
            setAuthRequired(false);
            return list;
          },
          (error) => {
            setAuthRequired(error instanceof ConnectionsAuthError);
            return [] as Connection[];
          }
        ),
        fetch("/api/usage/provider-limits"),
      ]);
      const quotaResponseData = quotasResponse.ok ? await quotasResponse.json() : {};
      const relevant = connectionList.filter(
        (connection) =>
          connection.isActive !== false &&
          supportsProviderQuota(connection.provider, connection) &&
          (connection.authType === "oauth" || connection.authType === "apikey")
      );
      setConnections(relevant);
      setQuotaCaches(quotaResponseData.caches || {});
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void (async () => {
      await loadData();
    })();
  }, [loadData]);

  const refreshAll = useCallback(async () => {
    if (refreshingAllRef.current) return;
    refreshingAllRef.current = true;
    const now = Date.now();
    setLastRefreshAllAt(now);
    setAutoRefreshClock(now);
    setRefreshingAll(true);
    try {
      const response = await fetch("/api/usage/provider-limits", { method: "POST" });
      if (!response.ok) throw new Error("Failed to refresh provider quotas");
      const data = await response.json();
      setQuotaCaches(data.caches || {});
    } catch (error) {
      console.error("ProviderQuotaWidget refreshAll error:", error);
    } finally {
      refreshingAllRef.current = false;
      setRefreshingAll(false);
    }
  }, []);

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
    if (autoRefreshIntervalMs <= 0) return;
    if (document.visibilityState !== "visible") return;
    if (refreshingAllRef.current) return;

    if (autoRefreshClock - lastRefreshAllAt >= autoRefreshIntervalMs) {
      void (async () => {
        await refreshAll();
      })();
    }
  }, [autoRefreshClock, lastRefreshAllAt, autoRefreshIntervalMs, refreshAll]);

  const providerGroups = useMemo(() => {
    const groups = new Map<string, Connection[]>();
    for (const connection of connections) {
      const group = groups.get(connection.provider) || [];
      group.push(connection);
      groups.set(connection.provider, group);
    }
    return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [connections]);

  const updatedLabel = formatUpdatedAt(oldestReadingAt(connections, quotaCaches));

  return (
    <Card
      padding="none"
      className={
        fillHeight
          ? "relative flex h-full min-h-[22rem] w-full flex-col overflow-hidden"
          : "w-full overflow-hidden"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface/60 px-4 py-3">
        <div className="flex items-center gap-2">
          <Icon name="account_balance" size={20} className="text-primary" />
          <div>
            <h2 className="text-base text-text-main">{tr("providerQuota", "Provider Quota")}</h2>
            {updatedLabel && (
              <p className="text-xs text-text-muted">
                {tr("updatedShort", "Updated")} {updatedLabel}
              </p>
            )}
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={refreshAll}
          disabled={loading || refreshingAll}
          className="gap-1.5 text-xs"
        >
          <RefreshGlyph refreshing={refreshingAll} scheduled={autoRefreshIntervalMs > 0} />
          {refreshingAll
            ? tr("refreshing", "Refreshing")
            : autoRefreshIntervalMs > 0
              ? `${tr("autoRefreshing", "Auto-refreshing")} ${formatAutoRefreshCountdown(
                  Math.max(0, autoRefreshIntervalMs - (autoRefreshClock - lastRefreshAllAt))
                )}`
              : tr("forceRefresh", "Refresh now")}
        </Button>
      </div>

      {loading ? (
        <div role="status" className="flex items-center gap-2 px-4 py-8 text-sm text-text-muted">
          <Spinner decorative size="sm" />
          {tr("loadingQuotas", "Loading...")}
        </div>
      ) : providerGroups.length === 0 ? (
        <div className="px-4 py-8 text-center text-sm text-text-muted">
          {authRequired
            ? tr("quotaAuthRequired", "Authentication required - sign in to the dashboard")
            : tr("noProviders", "No Providers Connected")}
        </div>
      ) : compact ? (
        /* Compact mode: 3-column card grid, flat across all connections */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 p-4">
          {connections.map((connection) => (
            <div key={connection.id} className="border border-border rounded-lg p-3 bg-bg-subtle">
              <div className="flex items-center gap-2 mb-2">
                <ProviderIcon providerId={connection.provider} size={16} />
                <span className="text-xs font-semibold text-text-main truncate">
                  {PROVIDER_LABEL[connection.provider] || connection.provider}
                </span>
              </div>
              <ConnectionQuotas
                connection={connection}
                cache={quotaData[connection.id]}
                showAll={showAllQuotas}
              />
            </div>
          ))}
        </div>
      ) : (
        <ProviderGroupList
          groups={providerGroups}
          quotaData={quotaData}
          showAllQuotas={showAllQuotas}
          fillHeight={fillHeight}
          label={tr("providerQuota", "Provider Quota")}
        />
      )}
    </Card>
  );
}

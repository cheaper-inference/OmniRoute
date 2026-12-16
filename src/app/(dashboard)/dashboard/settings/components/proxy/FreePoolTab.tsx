"use client";
import { useState, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import { DataTableShell } from "@omniroute/ui-kit/data-table-shell";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@omniroute/ui-kit/table";
import { TableLoadingState } from "@omniroute/ui-kit/table-loading";
import { Button, EmptyState, Input, NumberInput, Pager, Select } from "@/shared/components";
import { useResetTimeout } from "@/shared/hooks/useResetTimeout";
import { fieldNumber, fieldText } from "../numberFieldText";
import SourceToggleBar, {
  type SourceId,
  ALL_SOURCE_IDS,
  loadDisabledSources,
  saveDisabledSources,
} from "./SourceToggleBar";
import FreeProxyRow, { type FreeProxyRowData } from "./FreeProxyRow";

type FreePoolStats = {
  total: number;
  inPool: number;
  avgQuality: number | null;
  lastSyncAt: string | null;
};

const PER_PAGE = 50;

function freePoolParams(
  disabledSources: ReadonlySet<SourceId>,
  filterProtocol: string,
  filterCountry: string,
  minQuality: string,
  page: number
) {
  const params = new URLSearchParams();
  const enabledSources = ALL_SOURCE_IDS.filter((s) => !disabledSources.has(s));
  if (enabledSources.length < ALL_SOURCE_IDS.length) {
    params.set("sources", enabledSources.join(","));
  }
  if (filterProtocol) params.set("protocol", filterProtocol);
  if (filterCountry) params.set("country", filterCountry);
  if (minQuality) params.set("minQuality", minQuality);
  params.set("limit", String(PER_PAGE));
  params.set("offset", String((page - 1) * PER_PAGE));
  return params;
}

export default function FreePoolTab() {
  const t = useTranslations("settings");
  const translateOrFallback = (
    key: string,
    fallback: string,
    values?: Record<string, string | number>
  ) => (typeof t.has === "function" && !t.has(key) ? fallback : t(key, values));
  const tc = useTranslations("common");
  const [proxies, setProxies] = useState<FreeProxyRowData[]>([]);
  const [stats, setStats] = useState<FreePoolStats | null>(null);
  const [disabledSources, setDisabledSources] = useState<Set<SourceId>>(new Set());
  const [filterProtocol, setFilterProtocolRaw] = useState("");
  const [filterCountry, setFilterCountryRaw] = useState("");
  const [minQuality, setMinQualityRaw] = useState("");
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [addingIds, setAddingIds] = useState<Set<string>>(new Set());
  const [bulkProgress, setBulkProgress] = useState<string | null>(null);
  const { schedule, clear } = useResetTimeout();
  // #5595: per-source sync errors so a "Total: 0" result is never silent.
  const [syncErrors, setSyncErrors] = useState<Record<string, string[]> | null>(null);
  // Pagination state
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  // Load persisted disabled-sources from localStorage on mount
  useEffect(() => {
    const saved = loadDisabledSources();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage hydration, runs once
    if (saved) setDisabledSources(saved);
  }, []);
  // Wrapper setters that also reset page to 1
  const setFilterProtocol = (v: string) => {
    setFilterProtocolRaw(v);
    setPage(1);
  };
  const setFilterCountry = (v: string) => {
    setFilterCountryRaw(v);
    setPage(1);
  };
  const setMinQuality = (v: string) => {
    setMinQualityRaw(v);
    setPage(1);
  };

  const [revision, setRevision] = useState(0);
  const refresh = () => setRevision((value) => value + 1);

  const loadData = useCallback(
    async (signal: AbortSignal) => {
      const options = { cache: "no-store", signal } as const;
      setLoading(true);
      try {
        const params = freePoolParams(
          disabledSources,
          filterProtocol,
          filterCountry,
          minQuality,
          page
        );
        const [proxiesRes, statsRes] = await Promise.all([
          fetch(`/api/settings/free-proxies?${params.toString()}`, options),
          fetch("/api/settings/free-proxies/stats", options),
        ]);
        if (proxiesRes.ok) {
          const body = await proxiesRes.json();
          if (signal.aborted) return;
          const payload = body?.data ?? body;
          setProxies(payload.proxies ?? payload.items ?? []);
          setTotal(payload.total ?? 0);
        }
        if (statsRes.ok) {
          const data = await statsRes.json();
          if (signal.aborted) return;
          setStats(data.stats || null);
        }
      } catch {
        // Keep the last successful page if the request was cancelled or unavailable.
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    },
    [disabledSources, filterProtocol, filterCountry, minQuality, page]
  );

  useEffect(() => {
    const controller = new AbortController();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- refresh the current filters after a write
    void loadData(controller.signal);
    return () => controller.abort();
  }, [loadData, revision]);

  const handleSync = async () => {
    setSyncing(true);
    setSyncErrors(null);
    try {
      const enabledSources = ALL_SOURCE_IDS.filter((s) => !disabledSources.has(s));
      const body = enabledSources.length < ALL_SOURCE_IDS.length ? { sources: enabledSources } : {};
      const res = await fetch("/api/settings/free-proxies/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => null);
      if (data?.results) {
        const errors: Record<string, string[]> = {};
        for (const [source, result] of Object.entries(
          data.results as Record<string, { errors?: string[] }>
        )) {
          if (Array.isArray(result?.errors) && result.errors.length > 0) {
            errors[source] = result.errors;
          }
        }
        if (Object.keys(errors).length > 0) setSyncErrors(errors);
      } else if (!res.ok) {
        setSyncErrors(data?.errors ?? null);
      }
      refresh();
    } catch {}
    setSyncing(false);
  };

  const handleAddToPool = async (id: string) => {
    setAddingIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    try {
      const res = await fetch(`/api/settings/free-proxies/${id}/add-to-pool`, {
        method: "POST",
      });
      if (!res.ok || (await res.json()).success !== true) return;
      setSelected((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      refresh();
    } catch {
      // Keep the row available for a retry if the write could not be confirmed.
    } finally {
      setAddingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  };

  const handleToggleSource = (source: SourceId) => {
    setDisabledSources((prev) => {
      const next = new Set(prev);
      if (next.has(source)) next.delete(source);
      else next.add(source);
      saveDisabledSources(next);
      return next;
    });
  };

  const handleToggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleBulkAdd = async (ids: string[]) => {
    if (!ids.length) return;
    clear();
    setBulkProgress(t("proxyFreePoolTesting"));
    try {
      const res = await fetch("/api/settings/free-proxies/bulk-add-to-pool", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids }),
      });
      const data = await res.json();
      setBulkProgress(
        t("proxyFreePoolBulkResult", {
          succeeded: data.succeeded ?? 0,
          failed: data.failed ?? 0,
        })
      );
      refresh();
      setSelected(new Set());
    } catch {}
    schedule(() => setBulkProgress(null), 4000);
  };

  const notInPoolProxies = proxies.filter((p) => !p.inPool);
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };

  const columnLabels = [
    translateOrFallback("proxyFreePoolSource", "Source"),
    translateOrFallback("proxyFreePoolHostPort", "Host:Port"),
    translateOrFallback("proxyFreePoolType", "Type"),
    translateOrFallback("proxyFreePoolCountry", "Country"),
    translateOrFallback("proxyFreePoolQuality", "Quality"),
    translateOrFallback("proxyFreePoolLatency", "Latency"),
  ];

  return (
    <div className="space-y-4">
      <DataTableShell
        filterAlignment="end"
        filters={
          <div className="flex w-full flex-wrap items-center gap-3">
            <SourceToggleBar disabledSources={disabledSources} onToggle={handleToggleSource} />
            <Select
              native
              compact
              value={filterProtocol}
              onChange={(e) => setFilterProtocol(e.target.value)}
              aria-label={translateOrFallback("proxyFreePoolFilterProtocol", "Filter by protocol")}
              options={[
                { value: "", label: translateOrFallback("proxyFreePoolProtocol", "Protocol") },
                ...["http", "https", "socks4", "socks5"].map((p) => ({
                  value: p,
                  label: p.toUpperCase(),
                })),
              ]}
              className="w-32"
            />
            <Input
              type="text"
              placeholder={translateOrFallback(
                "proxyFreePoolCountryPlaceholder",
                "Country (e.g. US)"
              )}
              value={filterCountry}
              onChange={(e) => setFilterCountry(e.target.value.toUpperCase().slice(0, 2))}
              className="w-32"
              aria-label={translateOrFallback("proxyFreePoolFilterCountry", "Filter by country")}
            />
            <NumberInput
              placeholder={translateOrFallback("proxyFreePoolMinQualityPlaceholder", "Min quality")}
              value={fieldNumber(minQuality)}
              onValueChange={(value) => setMinQuality(fieldText(value))}
              min={0}
              max={100}
              className="w-32"
              aria-label={translateOrFallback(
                "proxyFreePoolMinQualityLabel",
                "Minimum quality score"
              )}
            />
            <Button
              size="sm"
              variant="secondary"
              icon="sync"
              onClick={handleSync}
              disabled={syncing}
            >
              {syncing
                ? translateOrFallback("syncing", "Syncing...")
                : translateOrFallback("proxyFreePoolSyncAll", "Sync all")}
            </Button>
          </div>
        }
        pagination={
          totalPages > 1 ? (
            <Pager
              className="p-2"
              page={page}
              pageCount={totalPages}
              onPageChange={handlePageChange}
            />
          ) : undefined
        }
      >
        <div className="flex flex-col gap-3 px-3 pt-3 empty:hidden">
          {stats && (
            <div className="text-xs text-text-muted flex gap-4 flex-wrap">
              <span>
                {translateOrFallback("proxyFreePoolTotal", "Total")}: {stats.total}
              </span>
              <span>
                {translateOrFallback("proxyFreePoolInPool", "In pool")}: {stats.inPool}
              </span>
              {stats.avgQuality != null && (
                <span>
                  {translateOrFallback("proxyFreePoolAvgQuality", "Average quality")}:{" "}
                  {stats.avgQuality}
                </span>
              )}
              {stats.lastSyncAt && (
                <span suppressHydrationWarning>
                  {translateOrFallback("lastSync", "Last sync")}:{" "}
                  {new Date(stats.lastSyncAt).toLocaleTimeString()}
                </span>
              )}
            </div>
          )}

          {syncErrors && (
            <div
              className="text-xs text-error flex flex-col gap-1"
              role="alert"
              data-testid="free-pool-sync-errors"
            >
              {Object.entries(syncErrors).map(([src, errs]) => (
                <span key={src}>
                  {src}: {errs.join("; ")}
                </span>
              ))}
            </div>
          )}

          {selected.size > 0 && (
            <div className="flex flex-wrap items-center gap-2 p-2 bg-bg-subtle rounded border border-border">
              <span className="text-xs" role="status">
                {translateOrFallback("proxyFreePoolSelected", `${selected.size} selected`, {
                  count: selected.size,
                })}
              </span>
              <Button
                size="sm"
                variant="primary"
                onClick={() => handleBulkAdd(Array.from(selected))}
              >
                {translateOrFallback("proxyFreePoolAddSelected", "Add selected to pool")}
              </Button>
              {bulkProgress && (
                <span className="text-xs text-text-muted" role="status">
                  {bulkProgress}
                </span>
              )}
            </div>
          )}

          {notInPoolProxies.length > 0 && selected.size === 0 && (
            <div className="flex justify-end">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => handleBulkAdd(notInPoolProxies.slice(0, 100).map((p) => p.id))}
              >
                {translateOrFallback("proxyFreePoolAddVisible", "Add all visible to pool")}
              </Button>
            </div>
          )}
        </div>

        {loading ? (
          <TableLoadingState label={translateOrFallback("loading", "Loading...")} />
        ) : proxies.length === 0 ? (
          <EmptyState
            icon="public"
            title={translateOrFallback(
              "proxyFreePoolEmpty",
              "No proxies found. Click Sync all to fetch from sources."
            )}
          />
        ) : (
          <Table
            scrollbarLabel={translateOrFallback("freePoolTab", "Free pool")}
            scrollLabel={translateOrFallback("freePoolTab", "Free pool")}
          >
            <TableHeader>
              <TableRow>
                <TableHead className="w-8" />
                {columnLabels.map((label) => (
                  <TableHead key={label}>{label}</TableHead>
                ))}
                <TableHead>
                  <span className="sr-only">{tc("actions")}</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {proxies.map((p) => (
                <FreeProxyRow
                  key={p.id}
                  proxy={p}
                  selected={selected.has(p.id)}
                  onToggleSelect={handleToggleSelect}
                  onAddToPool={handleAddToPool}
                  adding={addingIds.has(p.id)}
                />
              ))}
            </TableBody>
          </Table>
        )}
      </DataTableShell>

      {/* Per-page summary */}
      <div className="text-center text-xs text-text-muted">
        {total > 0
          ? t("proxyFreePoolPageSummary", { page, totalPages, total })
          : t("proxyFreePoolTotalSummary", { total })}
      </div>
    </div>
  );
}

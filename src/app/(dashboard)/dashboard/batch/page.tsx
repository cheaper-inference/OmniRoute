"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useTranslations } from "next-intl";
import { Alert } from "@omniroute/ui-kit/alert";
import { PageHeader } from "@omniroute/ui-kit/page-header";
import Icon from "@/shared/components/Icon";
import { Spinner } from "@/shared/components/Loading";
import Button from "@/shared/components/Button";
import BatchListTab from "./BatchListTab";
import type { FileRecord } from "@/lib/db/files";
import type { BatchRecord } from "@/lib/db/batches";
import { mapBatchApiToRecord, mapFileApiToRecord } from "./batch-utils";
import BatchConceptCard from "./components/BatchConceptCard";
import NewBatchWizard from "./components/NewBatchWizard";

// ── Batch-capable providers (D16) ─────────────────────────────────────────────

const BATCH_SUPPORTED = ["openai", "anthropic", "gemini"];
const MODEL_DEFAULTS: Record<string, string[]> = {
  openai: ["gpt-6-luna"],
  anthropic: ["claude-3-5-sonnet-20241022", "claude-3-5-haiku-20241022"],
  gemini: ["gemini-2.5-flash", "gemini-2.5-pro"],
};
const PROVIDER_NAMES: Record<string, string> = {
  openai: "OpenAI",
  anthropic: "Anthropic",
  gemini: "Gemini",
};

function mergeRefreshedRecords<T extends { id: string; createdAt: number }>(
  previous: T[],
  incoming: T[]
): T[] {
  const records = new Map(previous.map((record) => [record.id, record]));
  for (const record of incoming) records.set(record.id, record);
  return Array.from(records.values()).sort(
    (a, b) => b.createdAt - a.createdAt || b.id.localeCompare(a.id) // technical sort: ASCII is intentional
  );
}

function batchPageUrl(limit: number, append: boolean | undefined, lastId: string | null) {
  return `/api/v1/batches?limit=${limit}` + (append && lastId ? `&after=${lastId}` : "");
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function BatchPage() {
  const t = useTranslations("common");
  const [batches, setBatches] = useState<BatchRecord[]>([]);
  const [files, setFiles] = useState<FileRecord[]>([]);
  const [batchesTotal, setBatchesTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [showWizard, setShowWizard] = useState(false);
  const [createdBanner, setCreatedBanner] = useState<string | null>(null);
  const [providers, setProviders] = useState<Array<{ id: string; name: string; models: string[] }>>(
    []
  );

  // Auto-dismiss "batch created" banner after 5s (A-6)
  useEffect(() => {
    if (!createdBanner) return;
    const id = setTimeout(() => setCreatedBanner(null), 5000);
    return () => clearTimeout(id);
  }, [createdBanner]);

  const [batchesHasMore, setBatchesHasMore] = useState(false);
  const [batchesLastId, setBatchesLastId] = useState<string | null>(null);
  const bottomRefBatches = useRef<HTMLDivElement>(null);
  const refreshTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isFetchingRef = useRef(false);
  const fetchDataRef = useRef<typeof fetchData | null>(null);

  const fetchData = useCallback(
    async (isBackground = false, opts: { appendBatches?: boolean; limit?: number } = {}) => {
      if (isFetchingRef.current) return;
      if (!isBackground) setLoading(true);
      if (opts.appendBatches) setLoadingMore(true);
      isFetchingRef.current = true;
      const limit = opts.limit ?? 20;

      function applyBatchPage(data: {
        data?: unknown[];
        has_more?: boolean;
        last_id?: string | null;
        total_count?: number;
      }) {
        const mapped = (data.data || []).map(mapBatchApiToRecord);
        const append = opts.appendBatches;
        if (isBackground && !append) {
          // A refresh updates loaded records without advancing the pagination cursor.
          setBatches((prev) => mergeRefreshedRecords(prev, mapped));
        } else {
          setBatches(append ? (prev) => [...prev, ...mapped] : mapped);
          setBatchesHasMore(Boolean(data.has_more));
          setBatchesLastId(data.last_id || null);
        }
        setBatchesTotal(data.total_count || 0);
      }
      try {
        const batchUrl = batchPageUrl(limit, opts.appendBatches, batchesLastId);
        const filesUrl = `/api/v1/files?limit=${limit}`;

        const [batchesRes, filesRes] = await Promise.all([fetch(batchUrl), fetch(filesUrl)]);

        if (batchesRes.ok) applyBatchPage(await batchesRes.json());

        if (filesRes.ok) {
          const data = await filesRes.json();
          const mapped = (data.data || []).map(mapFileApiToRecord);
          if (isBackground) {
            setFiles((prev) => mergeRefreshedRecords(prev, mapped));
          } else {
            setFiles(mapped);
          }
        }
      } catch (error) {
        console.error("[BatchPage] fetchData threw", error);
      } finally {
        isFetchingRef.current = false;
        if (!isBackground) setLoading(false);
        if (opts.appendBatches) setLoadingMore(false);
      }
    },
    [batchesLastId]
  );

  // Keep fetchData ref in sync
  useEffect(() => {
    fetchDataRef.current = fetchData;
  }, [fetchData]);

  // Track loadingMore in a ref for use in observer callback
  const loadingMoreRef = useRef(loadingMore);
  useEffect(() => {
    loadingMoreRef.current = loadingMore;
  }, [loadingMore]);

  // Fetch available batch-capable providers on mount (D16).
  // Intersects /api/providers with BATCH_SUPPORTED list.
  // Falls back to hardcoded list if route errors or returns empty.
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/providers");
        if (res.ok) {
          const data = (await res.json()) as {
            connections: Array<{ provider: string; is_active?: boolean }>;
          };
          const connected = new Set(
            (data.connections ?? [])
              .filter((c) => BATCH_SUPPORTED.includes(c.provider))
              .map((c) => c.provider)
          );
          if (connected.size > 0) {
            setProviders(
              Array.from(connected).map((id) => ({
                id,
                name: PROVIDER_NAMES[id] ?? id,
                models: MODEL_DEFAULTS[id] ?? [],
              }))
            );
            return;
          }
        }
      } catch (e) {
        console.error("[BatchPage] providers fetch error", e);
      }
      // Fallback: hardcoded list per D16
      setProviders(
        BATCH_SUPPORTED.map((id) => ({
          id,
          name: PROVIDER_NAMES[id] ?? id,
          models: MODEL_DEFAULTS[id] ?? [],
        }))
      );
    };
    void load();
  }, []);

  // Initial fetch + 30s polling (D10). Pauses when tab is hidden.
  useEffect(() => {
    const scheduleRefresh = () => {
      refreshTimeoutRef.current = setTimeout(async () => {
        if (!document.hidden) {
          await fetchDataRef.current?.(true);
        }
        scheduleRefresh();
      }, 30_000);
    };

    // Initial fetch (with loading indicator)
    fetchDataRef.current?.();
    // Schedule background refreshes
    scheduleRefresh();

    return () => {
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
        refreshTimeoutRef.current = null;
      }
    };
  }, []);

  // Pause/resume polling on visibility change (D10)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (refreshTimeoutRef.current) {
          clearTimeout(refreshTimeoutRef.current);
          refreshTimeoutRef.current = null;
        }
      } else if (!refreshTimeoutRef.current) {
        // Resume polling
        const scheduleRefresh = () => {
          refreshTimeoutRef.current = setTimeout(async () => {
            if (!document.hidden) {
              await fetchDataRef.current?.(true);
            }
            scheduleRefresh();
          }, 30_000);
        };
        scheduleRefresh();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // IntersectionObserver for infinite scroll on batches
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && batchesHasMore && !loadingMoreRef.current) {
          fetchDataRef.current?.(true, { appendBatches: true });
        }
      },
      { threshold: 0.1 }
    );

    if (bottomRefBatches.current) {
      observer.observe(bottomRefBatches.current);
    }

    return () => observer.disconnect();
  }, [batchesHasMore]);

  const batchesCount = batches.length;

  return (
    <div className="flex flex-col gap-6">
      {/* Stable outcome-oriented header (replaces the collapsible card as primary orientation) */}
      <div className="flex flex-col gap-4">
        <PageHeader
          compact
          title={t("batchConceptTitle")}
          description={t("batchHeaderSubtitle")}
          actions={
            <Button icon="add" onClick={() => setShowWizard(true)}>
              {t("batchListNewButton")}
            </Button>
          }
        />

        {/* Three-step strip */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 rounded-lg bg-surface border border-border px-3 py-2">
            <span className="font-medium text-sm text-text-main">{t("batchStep1")}</span>
            <span className="text-xs text-text-muted hidden sm:inline">{t("batchStep1Desc")}</span>
          </div>
          <Icon name="chevron_right" className="text-text-muted" />
          <div className="flex items-center gap-1.5 rounded-lg bg-surface border border-border px-3 py-2">
            <span className="font-medium text-sm text-text-main">{t("batchStep2")}</span>
            <span className="text-xs text-text-muted hidden sm:inline">{t("batchStep2Desc")}</span>
          </div>
          <Icon name="chevron_right" className="text-text-muted" />
          <div className="flex items-center gap-1.5 rounded-lg bg-surface border border-border px-3 py-2">
            <span className="font-medium text-sm text-text-main">{t("batchStep3")}</span>
            <span className="text-xs text-text-muted hidden sm:inline">{t("batchStep3Desc")}</span>
          </div>
        </div>
      </div>

      {/* Deeper explanation (optional, collapsible) */}
      <BatchConceptCard />

      {/* "Batch created" success banner (A-6) — auto-dismiss 5s */}
      {createdBanner && (
        <Alert
          variant="success"
          icon={<Icon name="check_circle" size={16} />}
          title={t("batchListBatchCreated", { id: createdBanner })}
          dismissLabel={t("batchListBatchCreatedDismiss")}
          onDismiss={() => setCreatedBanner(null)}
        />
      )}

      {/* Toolbar: auto-refresh indicator + Refresh. "New batch" lives only in the page
          header, which is always rendered (#19620 visual pass: it used to appear twice). */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <span className="text-xs text-text-muted flex items-center gap-1">
          {loading ? (
            <Spinner decorative size="xs" />
          ) : (
            <Icon name="sync" size={14} className="animate-pulse" />
          )}
          {t("batchListAutoRefresh")}
        </span>
        <Button
          variant="outline"
          icon="refresh"
          onClick={() => fetchData(false)}
          disabled={loading}
        >
          {loading ? t("batchListRefreshing") : t("batchListRefresh")}
        </Button>
      </div>

      {/* Batch list + infinite scroll sentinel */}
      <div className="flex flex-col gap-6">
        <BatchListTab
          batches={batches}
          files={files}
          batchesTotal={batchesTotal}
          loading={loading}
          onRefresh={() => fetchData(false)}
        />
        {loadingMore && batchesCount > 0 && (
          <div className="text-center text-sm">{t("batchPageLoadingMore")}</div>
        )}
        <div ref={bottomRefBatches} className="h-10" />
      </div>

      {/* New batch wizard */}
      {showWizard && (
        <NewBatchWizard
          onClose={() => setShowWizard(false)}
          onCreated={(id) => {
            setShowWizard(false);
            setCreatedBanner(id);
            void fetchData(false);
          }}
          availableProviders={providers}
        />
      )}
    </div>
  );
}

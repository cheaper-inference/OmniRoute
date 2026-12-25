"use client";

import { useCallback, useEffect, useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { Card } from "@/shared/components";
import { fmtCompact } from "@/shared/utils/formatting";
import { computeLogTps, formatLogRate } from "@/shared/utils/logTps";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@omniroute/ui-kit/table";

/**
 * Home-page "Recent Requests" panel — the live request feed that sits beside the
 * Provider Topology graph (parity with 9Router's Usage view).
 *
 * ## Data source
 * Fed by POLLING `GET /api/usage/call-logs?limit=N` every ~3s, NOT by the live
 * WebSocket. The WS is used elsewhere for the in-flight beam (it emits
 * `request.started` and, since the stuck-latch fix, `request.completed`/`request.failed`),
 * but its payload carries no tokens/latency/status and no persisted history — so it
 * can't back a "recent requests" table on its own. The call-logs endpoint merges the
 * in-memory active/completed entries with persisted rows and returns them newest-first
 * (active on top), which is exactly this feed.
 *
 * The poll is gated by `enabled` (the same `showProviderTopologyOnHome` flag that
 * gates the topology section) AND page visibility, so a backgrounded tab pauses.
 */

const POLL_INTERVAL_MS = 3000;
// Rows shown after client-side filtering of connection-test rows.
const RECENT_LIMIT = 20;
// Fetch a wider window than we display so filtering out connection-test rows
// (a burst of "Test connection" clicks) can't starve the feed below RECENT_LIMIT.
const FETCH_LIMIT = 60;

type CallLogRow = {
  id?: string;
  timestamp?: string;
  status?: number;
  model?: string;
  provider?: string;
  providerDisplay?: string | null;
  path?: string;
  sourceFormat?: string | null;
  targetFormat?: string | null;
  tokens?: { in?: number; out?: number; cacheRead?: number | null; reasoning?: number | null };
  generationMs?: number | null;
  error?: string | null;
  active?: boolean;
  completed?: boolean;
};

/**
 * Connection tests write real `call_logs` rows (provider "Test connection" button →
 * `/api/providers/[id]/test`) with fixed markers: model `connection-test`, path
 * `/api/providers/test`, sourceFormat/targetFormat `test`. Those are health probes,
 * not user traffic, so they must not clutter the Recent Requests feed (matching how
 * 9Router keeps its Usage list to real calls). Drop any row carrying a test marker.
 */
function isConnectionTestRow(row: CallLogRow): boolean {
  return (
    row.model === "connection-test" ||
    row.sourceFormat === "test" ||
    row.targetFormat === "test" ||
    row.path === "/api/providers/test"
  );
}

type RequestState = "active" | "error" | "ok";

function requestState(row: CallLogRow): RequestState {
  if (row.active || row.status === 0) return "active";
  if (row.error || (typeof row.status === "number" && row.status >= 400)) return "error";
  return "ok";
}

function timeAgo(timestamp: string | undefined, nowMs: number): string {
  if (!timestamp) return "";
  const then = Date.parse(timestamp);
  if (!Number.isFinite(then)) return "";
  const diff = Math.max(0, Math.floor((nowMs - then) / 1000));
  if (diff < 60) return `${diff}s`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  return `${Math.floor(diff / 86400)}d`;
}

function cacheHitRate(tokens: CallLogRow["tokens"]): number | null {
  const input = tokens?.in;
  const cacheRead = tokens?.cacheRead;
  if (cacheRead == null || input == null || input <= 0) return null;
  // The call log's input total already includes cache reads.
  return Math.min(1, cacheRead / input);
}

const STATE_DOT: Record<RequestState, string> = {
  active: "bg-primary animate-pulse",
  error: "bg-error",
  ok: "bg-success",
};

export default function HomeRecentRequests({ enabled = true }: { enabled?: boolean }) {
  const t = useTranslations("home");
  const format = useFormatter();
  const [rows, setRows] = useState<CallLogRow[]>([]);
  const [loaded, setLoaded] = useState(false);
  // A ticking clock so the relative "When" column updates without re-fetching.
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (!enabled) return;
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, [enabled]);

  const load = useCallback(async (signal: AbortSignal) => {
    try {
      const res = await fetch(`/api/usage/call-logs?limit=${FETCH_LIMIT}&excludeTests=1`, {
        cache: "no-store",
        signal,
      });
      if (!res.ok) return;
      const data = await res.json();
      if (signal.aborted) return;
      const filtered = Array.isArray(data)
        ? (data as CallLogRow[]).filter((row) => !isConnectionTestRow(row)).slice(0, RECENT_LIMIT)
        : [];
      setRows(filtered);
      setLoaded(true);
    } catch (error) {
      const isAbort = error instanceof DOMException && error.name === "AbortError";
      if (!isAbort) console.error("Failed to load recent requests:", error);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let controller: AbortController | null = null;

    const tick = async () => {
      // Pause polling while the tab is backgrounded; resume on next tick.
      if (document.visibilityState === "visible") {
        const currentController = new AbortController();
        controller = currentController;
        await load(currentController.signal);
        if (controller === currentController) controller = null;
      }
      if (!cancelled) timeoutId = setTimeout(tick, POLL_INTERVAL_MS);
    };

    tick();
    return () => {
      cancelled = true;
      if (timeoutId) clearTimeout(timeoutId);
      controller?.abort();
    };
  }, [enabled, load]);

  return (
    <Card
      padding="sm"
      className="flex min-w-0 flex-col overflow-hidden h-[300px] lg:h-0 lg:min-h-full"
    >
      <div className="pb-2 mb-1 border-b border-border shrink-0">
        <span className="text-xs font-semibold uppercase tracking-wide text-text-muted">
          {t("recentRequests")}
        </span>
      </div>

      {loaded && rows.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-sm text-text-muted">
          {t("recentRequestsEmpty")}
        </div>
      ) : (
        // The card has a fixed height and this flex item takes what the heading leaves: the kit
        // table fills it (`fill`), scrolls its rows inside its own container (a named tab stop
        // while it overflows) and pins the header row.
        <div className="min-h-0 flex-1">
          <Table
            fill
            variant="plain"
            density="compact"
            className="min-w-0"
            scrollbarLabel={t("recentRequests")}
            scrollLabel={t("recentRequests")}
          >
            <TableHeader>
              <TableRow>
                <TableHead className="w-2" />
                <TableHead>{t("recentRequestsModel")}</TableHead>
                <TableHead numeric>{t("recentRequestsTokensWithCache")}</TableHead>
                <TableHead numeric>{t("recentRequestsCacheHitRate")}</TableHead>
                <TableHead numeric>{t("recentRequestsOutputRate")}</TableHead>
                <TableHead numeric>{t("recentRequestsWhen")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row, i) => {
                const state = requestState(row);
                const cacheRead = row.tokens?.cacheRead;
                const hitRate = cacheHitRate(row.tokens);
                const outputRate = computeLogTps(
                  row.tokens?.out,
                  row.tokens?.reasoning,
                  null,
                  null,
                  row.generationMs ?? 0
                );
                return (
                  <TableRow key={row.id || i}>
                    <TableCell>
                      <span className={`block size-1.5 rounded-full ${STATE_DOT[state]}`} />
                    </TableCell>
                    <TableCell className="max-w-[140px] truncate font-mono" title={row.model || ""}>
                      {row.model || "—"}
                    </TableCell>
                    <TableCell numeric>
                      <span className="text-primary">{fmtCompact(row.tokens?.in)}↑</span>{" "}
                      <span className="text-info" title={t("recentRequestsCacheReadTokens")}>
                        {cacheRead == null ? "—" : `${fmtCompact(cacheRead)}↺`}
                      </span>{" "}
                      <span className="text-success">{fmtCompact(row.tokens?.out)}↓</span>
                    </TableCell>
                    <TableCell numeric className="text-info">
                      {hitRate === null ? "—" : format.number(hitRate, { style: "percent" })}
                    </TableCell>
                    <TableCell numeric className="text-text-muted">
                      {formatLogRate(outputRate)}
                    </TableCell>
                    <TableCell numeric className="text-text-muted">
                      {state === "active" ? (
                        <span className="text-primary">•••</span>
                      ) : (
                        timeAgo(row.timestamp, nowMs)
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </Card>
  );
}

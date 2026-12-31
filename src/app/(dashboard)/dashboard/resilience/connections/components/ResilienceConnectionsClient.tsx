"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useTranslations } from "next-intl";
import type { ResilienceConnectionsResponse } from "@/types/resilience";
import { Alert } from "@omniroute/ui-kit/alert";
import Button from "@/shared/components/Button";
import EmptyState from "@/shared/components/EmptyState";
import { LocalOnlyNotice } from "@/shared/components/LocalOnlyNotice";
import { useLocalOnlyBlocked } from "@/shared/hooks/useLocalOnlyAccess";
import { detectLocalOnlyRejection } from "@/shared/utils/localOnlyAccess";
import ConnectionsTable from "./ConnectionsTable";
import BreakerTimeline from "./BreakerTimeline";

const POLL_INTERVAL_MS = 30000;
const CONNECTIONS_API_PATH = "/api/resilience/connections";

/**
 * The connections API is a local-only route. A session that cannot reach it gets the notice
 * straight away (no loading state, no request); otherwise the poller below runs and hands
 * over to the notice if the server rejects it as local-only.
 */
export default function ResilienceConnectionsClient() {
  const localOnly = useLocalOnlyBlocked(CONNECTIONS_API_PATH);
  return localOnly ? <LocalOnlyNotice /> : <ResilienceConnectionsPoller />;
}

function classifyPollFailure(error: unknown, timedOut: boolean) {
  if ((error as { name?: unknown } | null)?.name !== "AbortError") return "network";
  return timedOut ? "timeout" : "cancelled";
}

function ResilienceConnectionsPoller() {
  const t = useTranslations("resilienceConnections");
  const tc = useTranslations("common");
  const [data, setData] = useState<ResilienceConnectionsResponse | null>(null);
  const [windowMs, setWindowMs] = useState(3600000);
  const [pollError, setPollError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [stopReason, setStopReason] = useState<"none" | "rejected">("none");
  const [retryCount, setRetryCount] = useState(0);
  const stoppedRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);

  const fetchData = useCallback(async (ws: number) => {
    if (stoppedRef.current) return; // permanent stop after 404/403
    if (document.hidden) return; // pause on tab hidden
    // Abort any in-flight request before starting a new one
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    // Timeout: prevent hanging request from killing the polling chain
    let timedOut = false;
    const timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 25000); // < 30s poll interval
    try {
      const res = await fetch(`${CONNECTIONS_API_PATH}?windowMs=${ws}`, {
        cache: "no-store",
        signal: controller.signal,
      });
      if (controller.signal.aborted) return; // guard: window switch cancelled this request
      if (res.status === 404 || res.status === 403) {
        stoppedRef.current = true;
        // Local-only rejection: the wrapper swaps this poller for the notice.
        if (await detectLocalOnlyRejection(res, CONNECTIONS_API_PATH)) return;
        setStopReason("rejected"); // explicit reason for UI
        setPollError(true);
        setLoading(false); // exit loading so pollError banner is visible
        return;
      }
      if (!res.ok) {
        setPollError(true); // surface 5xx as error (not "No connections")
        setLoading(false);
        return;
      }
      const json = await res.json();
      if (controller.signal.aborted) return; // guard against stale response
      // Capture receive time for client-side countdown (immune to clock skew).
      // Spread to avoid mutating the parsed JSON object.
      setData({ ...json, receivedAt: Date.now() } as ResilienceConnectionsResponse);
      setLoading(false);
      setPollError(false); // clear error on successful fetch
    } catch (err) {
      const failure = classifyPollFailure(err, timedOut);
      // Ignore superseded polls. Timeouts share the network error UI but stay silent.
      if (failure === "cancelled") return;
      setPollError(true);
      setLoading(false);
      if (failure === "timeout") return;
      console.warn(
        "[ResilienceConnectionsClient] fetch error:",
        err instanceof Error ? err.message : String(err)
      );
    } finally {
      clearTimeout(timeoutId);
    }
  }, []);

  const pollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pollGenRef = useRef(0);

  // Retry handler: reset stopped state, trigger effect restart (defined before use in errorBanner)
  const handleRetry = () => {
    stoppedRef.current = false;
    setStopReason("none"); // reset reason on retry
    setRetryCount((c) => c + 1); // triggers useEffect cleanup + restart
  };

  useEffect(() => {
    if (stoppedRef.current) return;
    const gen = ++pollGenRef.current; // generation counter: stale chains self-terminate
    const poll = async () => {
      await fetchData(windowMs);
      if (gen !== pollGenRef.current) return; // stale chain: stop rescheduling
      if (stoppedRef.current) return;
      pollTimerRef.current = setTimeout(poll, POLL_INTERVAL_MS);
    };
    poll();
    return () => {
      // pollGenRef is a mutable counter (not a DOM node); cleanup intentionally
      // bumps it so the captured `gen` goes stale and in-flight chains self-terminate.
      // eslint-disable-next-line react-hooks/exhaustive-deps
      pollGenRef.current++; // invalidate any in-flight chain
      abortRef.current?.abort();
      if (pollTimerRef.current) clearTimeout(pollTimerRef.current);
    };
  }, [windowMs, fetchData, retryCount]); // retryCount restarts chain on retry

  // Resume on tab visible
  useEffect(() => {
    const onVis = () => {
      if (!document.hidden && !stoppedRef.current) fetchData(windowMs);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [windowMs, fetchData]);

  // Cleanup abort on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const errorBanner = pollError ? (
    <Alert
      // Re-keyed on the stop reason: a dismissed banner re-appears when the state changes.
      key={stopReason}
      variant="critical"
      dismissLabel={tc("close")}
      description={stopReason !== "none" ? t("pollErrorStopped") : t("pollErrorTransient")}
      actions={
        <Button variant="secondary" size="sm" icon="refresh" onClick={handleRetry}>
          {t("retry")}
        </Button>
      }
    />
  ) : null;

  if (pollError && !data) return errorBanner;
  if (loading && !data)
    return (
      <EmptyState icon="shield" title={t("loading.title")} description={t("loading.description")} />
    );
  if (!data)
    return (
      <EmptyState icon="shield" title={t("empty.title")} description={t("empty.description")} />
    );
  // Show degradation banner above empty state when sources failed
  if (data.connections.length === 0 && data.meta.degraded.length === 0)
    return (
      <EmptyState icon="shield" title={t("empty.title")} description={t("empty.description")} />
    );

  return (
    <>
      {errorBanner}
      <div className="flex flex-wrap gap-4 text-xs text-text-muted">
        <span>
          {t("summary.total", { count: data.meta.totalConnections })}
          {data.meta.countsCapped ? ` (${t("summary.capped")})` : ""}
        </span>
        <span>{t("summary.coolingDown", { count: data.meta.coolingDownCount })}</span>
        <span>{t("summary.unhealthyBreakers", { count: data.meta.unhealthyBreakerCount })}</span>
      </div>
      {data.meta.degraded.length > 0 && (
        <Alert
          key={data.meta.degraded.join(",")}
          variant="warning"
          dismissLabel={tc("close")}
          description={t("degraded.message", {
            sources: data.meta.degraded.map((s) => t(`degraded.source.${s}`)).join(", "),
          })}
        />
      )}
      <div className="text-xs text-text-muted">{t("pollingNote")}</div>
      <ConnectionsTable
        connections={data.connections}
        receivedAt={data.receivedAt ?? 0}
        degraded={data.meta.degraded}
      />
      <BreakerTimeline breakers={data.breakers} onWindowChange={setWindowMs} />
    </>
  );
}

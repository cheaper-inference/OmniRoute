"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { PageHeader } from "@omniroute/ui-kit/page-header";
import FreeBudgetCard, {
  FreeBudgetPlaceholder,
} from "@/app/(dashboard)/dashboard/usage/components/FreeBudgetCard";
import { showStarUnlockCard, StarUnlockCard } from "@/shared/components/StarUnlockCard";
import type { FreeTierSummary } from "@/shared/types/freeTierSummary";
import { FreeTierHeadline, getFreeTierHeadlineLabels } from "./FreeTierHeadline";
import { FreeTierSourceLine } from "./FreeTierSourceLine";
import { LiveUpdatesBanner, requestRadarSync } from "./LiveUpdatesBanner";
import { resolveFreeTierSourceState, type RadarStatusSnapshot } from "./freeTierSourceState";

interface FreeTierSnapshot {
  summary: FreeTierSummary;
  radarStatus: RadarStatusSnapshot;
  nowMs: number;
}

async function loadSummary(signal: AbortSignal): Promise<FreeTierSummary> {
  const response = await fetch("/api/free-tier/summary", { signal, cache: "no-store" });
  if (!response.ok) throw new Error("Could not load the free-tier summary");
  const summary: FreeTierSummary | null = await response.json();
  if (!summary) throw new Error("The free-tier summary is empty");
  return summary;
}

async function loadRadarStatus(signal: AbortSignal): Promise<RadarStatusSnapshot> {
  try {
    const response = await fetch("/api/radar/status", { signal, cache: "no-store" });
    const body = response.status === 200 ? await response.json().catch(() => null) : null;
    return { httpStatus: response.status, body };
  } catch {
    return { httpStatus: 0, body: null };
  }
}

export default function FreeTiersPage() {
  const tSidebar = useTranslations("sidebar");
  const t = useTranslations("freeBudget");
  const [snapshot, setSnapshot] = useState<FreeTierSnapshot | "error" | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    Promise.all([loadSummary(signal), loadRadarStatus(signal)])
      .then(([summary, radarStatus]) => {
        if (!signal.aborted) setSnapshot({ summary, radarStatus, nowMs: Date.now() });
      })
      .catch(() => {
        // A refresh can fail while a previously loaded catalog is still usable.
        if (!signal.aborted) setSnapshot((previous) => previous ?? "error");
      });
    return () => controller.abort();
  }, [loadAttempt]);

  function reload() {
    setLoadAttempt((attempt) => attempt + 1);
  }

  function retry() {
    setSnapshot(null);
    reload();
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader compact title={tSidebar("costsFreeTiers")} />
      {snapshot && snapshot !== "error" ? (
        <FreeTiersContent snapshot={snapshot} reload={reload} />
      ) : (
        <FreeBudgetPlaceholder
          state={snapshot === "error" ? "error" : "loading"}
          labels={{ loading: t("loading"), loadFailed: t("loadFailed"), retry: t("retry") }}
          onRetry={retry}
        />
      )}
    </div>
  );
}

function FreeTiersContent({
  snapshot,
  reload,
}: {
  snapshot: FreeTierSnapshot;
  reload: () => void;
}) {
  const t = useTranslations("freeBudget");
  const locale = useLocale();
  const [refreshing, setRefreshing] = useState(false);
  const [justUnlocked, setJustUnlocked] = useState(false);
  const { summary, radarStatus, nowMs } = snapshot;
  const star = radarStatus.body?.star;
  const sourceState = resolveFreeTierSourceState({ source: summary.source, radarStatus });

  async function refresh() {
    setRefreshing(true);
    await requestRadarSync();
    reload();
    setRefreshing(false);
  }

  function handleUnlocked() {
    setJustUnlocked(true);
    if (sourceState.canRefresh) void refresh();
    else reload();
  }

  return (
    <>
      <LiveUpdatesBanner visible={sourceState.showConsent} onActivated={reload} />
      <FreeTierSourceLine
        state={sourceState}
        source={summary.source}
        locale={locale}
        refreshing={refreshing}
        onRefresh={refresh}
      />
      <FreeTierHeadline
        summary={summary}
        locale={locale}
        labels={getFreeTierHeadlineLabels(t)}
        unlockCard={
          showStarUnlockCard(star, justUnlocked) ? (
            <StarUnlockCard
              key={star.login ?? "authorization"}
              state={star.state}
              enforceAfter={star.enforceAfter}
              login={star.login}
              onUnlocked={handleUnlocked}
            />
          ) : undefined
        }
      />
      <p className="text-sm text-text-muted">{t("live.decideNote")}</p>
      <FreeBudgetCard data={summary} nowMs={nowMs} />
    </>
  );
}

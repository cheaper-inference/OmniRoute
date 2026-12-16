"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { PageHeader } from "@omniroute/ui-kit/page-header";

import { filterVisiblePromotions } from "@/lib/radar/promotionsCompute";
import type { RadarPromotion } from "@/lib/radar/promotionsSchema";
import Button from "@/shared/components/Button";
import { Card } from "@/shared/components";
import {
  showStarUnlockCard,
  StarUnlockCard,
  type RadarStarStatus,
} from "@/shared/components/StarUnlockCard";
import { PromotionCard } from "./components/PromotionCard";

interface PromotionsMeta {
  version: string;
  fetchedAt: string;
}

async function loadStarStatus() {
  const response = await fetch("/api/radar/status", { cache: "no-store" });
  if (!response.ok) return undefined;
  const body: { star?: RadarStarStatus } = await response.json();
  return body.star ?? null;
}

function useRadarPromotions() {
  const [promotions, setPromotions] = useState<RadarPromotion[]>([]);
  const [meta, setMeta] = useState<PromotionsMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [flagOff, setFlagOff] = useState(false);
  const [failed, setFailed] = useState(false);
  const [star, setStar] = useState<RadarStarStatus | null>(null);

  const loadPromotions = useCallback(async () => {
    const [response, status] = await Promise.all([
      fetch("/api/radar/promotions"),
      loadStarStatus().catch(() => undefined),
    ]);
    if (status !== undefined) setStar(status);
    if (response.status === 404) {
      setFlagOff(true);
      return;
    }
    if (!response.ok) throw new Error("promotions_load_failed");
    const body = (await response.json()) as {
      promotions?: RadarPromotion[];
      meta?: PromotionsMeta | null;
    };
    setPromotions(Array.isArray(body.promotions) ? body.promotions : []);
    setMeta(body.meta ?? null);
  }, []);

  const syncAndLoad = useCallback(async () => {
    setRefreshing(true);
    setFailed(false);
    try {
      try {
        const response = await fetch("/api/radar/promotions/sync", { method: "POST" });
        if (response.status === 404) {
          setFlagOff(true);
          return;
        }
        if (!response.ok) throw new Error("promotions_sync_failed");
        const { status } = (await response.json()) as { status?: string };
        if (!["updated", "stale", "opt_out", "star_required"].includes(status ?? ""))
          setFailed(true);
      } catch {
        setFailed(true);
      }
      // A failed sync can still serve the last local cache.
      await loadPromotions();
    } catch {
      setFailed(true);
    } finally {
      setRefreshing(false);
    }
  }, [loadPromotions]);

  useEffect(() => {
    async function load(): Promise<void> {
      try {
        const response = await fetch("/api/radar/settings");
        if (response.status === 404) {
          setFlagOff(true);
          return;
        }
        if (!response.ok) throw new Error("settings_load_failed");
        const settings = (await response.json()) as { optIn?: boolean };
        if (settings.optIn === true) await syncAndLoad();
        else await loadPromotions();
      } catch {
        setFailed(true);
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, [loadPromotions, syncAndLoad]);

  return { promotions, meta, loading, refreshing, flagOff, failed, star, syncAndLoad };
}

export default function RadarPromotionsPage() {
  const t = useTranslations("radarOffersPage");
  const locale = useLocale();
  const { promotions, meta, loading, refreshing, flagOff, failed, star, syncAndLoad } =
    useRadarPromotions();
  const [justUnlocked, setJustUnlocked] = useState(false);
  const visiblePromotions = filterVisiblePromotions(promotions, new Date());

  if (flagOff) notFound();
  const locked = star?.state === "locked";

  function handleUnlocked() {
    setJustUnlocked(true);
    void syncAndLoad();
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        compact
        breadcrumbs={
          <Link
            href="/dashboard/radar"
            className="text-sm text-text-muted hover:text-text-main transition-colors"
          >
            ← {t("backToRadar")}
          </Link>
        }
        title={t("title")}
        description={t("subtitle")}
        actions={
          <Button
            variant="outline"
            onClick={() => void syncAndLoad()}
            disabled={loading || refreshing}
          >
            {refreshing ? t("refreshing") : t("refresh")}
          </Button>
        }
      />
      <p className="text-sm text-text-muted">{t("weeklyUpdates")}</p>
      {failed && (
        <p role="alert" className="rounded-lg bg-error/10 p-3 text-sm text-error">
          {t("loadFailed")}
        </p>
      )}
      {showStarUnlockCard(star, justUnlocked) && (
        <StarUnlockCard
          key={star.login ?? "authorization"}
          state={star.state}
          enforceAfter={star.enforceAfter}
          login={star.login}
          onUnlocked={handleUnlocked}
        />
      )}
      {!locked &&
        (loading ? (
          <div className="flex min-h-48 items-center justify-center text-text-muted">
            {t("loading")}
          </div>
        ) : visiblePromotions.length === 0 ? (
          <Card>
            <p className="py-8 text-center text-text-muted">{t("empty")}</p>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visiblePromotions.map((promotion) => (
              <PromotionCard key={`${promotion.provider}:${promotion.id}`} promotion={promotion} />
            ))}
          </div>
        ))}
      {!locked && meta && (
        <p className="text-xs text-text-muted">
          {meta.version} · {new Date(meta.fetchedAt).toLocaleString(locale)}
        </p>
      )}
    </div>
  );
}

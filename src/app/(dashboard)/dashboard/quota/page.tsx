"use client";

import { useState, useEffect, Suspense } from "react";
import { useTranslations } from "next-intl";
import { useRouter, useSearchParams } from "next/navigation";
import { z } from "zod";
import { PageHeader } from "@omniroute/ui-kit/page-header";
import { CardSkeleton } from "@/shared/components";
import ProviderLimits from "../usage/components/ProviderLimits";
import DailyCreditCheckIn from "./DailyCreditCheckIn";

interface QuotaRefreshSettings {
  autoRefreshProviderQuota?: unknown;
  autoRefreshProviderQuotaInterval?: unknown;
}

const providerQuerySchema = z.string().min(1);

function QuotaProviderLimits({ autoRefreshInterval }: { autoRefreshInterval: number }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const provider = providerQuerySchema.safeParse(searchParams.get("provider")).data;

  function replaceProvider(value: string) {
    const url = new URL(window.location.href);
    if (value === "all") url.searchParams.delete("provider");
    else url.searchParams.set("provider", value);
    router.replace(`${url.pathname}${url.search}${url.hash}`, { scroll: false });
  }

  return (
    <ProviderLimits
      autoRefreshInterval={autoRefreshInterval}
      providerFilterFromUrl={provider}
      onProviderFilterChange={replaceProvider}
    />
  );
}

export default function QuotaPage() {
  const tSidebar = useTranslations("sidebar");
  const tHeader = useTranslations("header");
  const [autoRefreshEnabled, setAutoRefreshEnabled] = useState(false);
  const [autoRefreshInterval, setAutoRefreshInterval] = useState(180);

  useEffect(() => {
    fetch("/api/settings")
      .then<QuotaRefreshSettings>((r) => (r.ok ? r.json() : {}))
      .then((data) => {
        if (typeof data.autoRefreshProviderQuota === "boolean") {
          setAutoRefreshEnabled(data.autoRefreshProviderQuota);
        }
        if (typeof data.autoRefreshProviderQuotaInterval === "number") {
          setAutoRefreshInterval(data.autoRefreshProviderQuotaInterval);
        }
      })
      .catch(() => {
        /* keep defaults */
      });
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        compact
        title={tSidebar("providerQuota")}
        description={tHeader("limitsDescription")}
      />
      <DailyCreditCheckIn />
      <Suspense fallback={<CardSkeleton />}>
        <QuotaProviderLimits autoRefreshInterval={autoRefreshEnabled ? autoRefreshInterval : 0} />
      </Suspense>
    </div>
  );
}

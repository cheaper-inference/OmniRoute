"use client";

/**
 * useProviderDailyUsage — data hook for #4009's request-count-by-provider-date table.
 * Split out of RequestCountByProviderDateTable to keep that container under the
 * max-lines-per-function complexity gate.
 */

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useDisplayTimeZone } from "@/shared/hooks/useDisplayTimeZone";
import { readFetchErrorMessage } from "@/shared/utils/fetchError";
import type { ProviderDailyUsageRow } from "./RequestCountTable";

export function useProviderDailyUsage(
  range: string,
  dateFilter: string,
  sharedRows?: ProviderDailyUsageRow[]
) {
  const tCommon = useTranslations("common");
  const timeZone = useDisplayTimeZone();
  const useSharedRows = sharedRows !== undefined && !dateFilter;
  const params = new URLSearchParams({ timeZone });
  if (dateFilter) params.set("date", dateFilter);
  else params.set("range", range);
  const query = params.toString();
  const [result, setResult] = useState<{
    query: string;
    rows: ProviderDailyUsageRow[];
    error: string | null;
  } | null>(null);

  useEffect(() => {
    if (useSharedRows) return;
    const controller = new AbortController();
    const { signal } = controller;
    setResult(null);
    const fetchRows = async () => {
      try {
        const res = await fetch(`/api/usage/requests-by-provider-date?${query}`, { signal });
        if (!res.ok) throw new Error(await readFetchErrorMessage(res, tCommon("error")));
        const data = await res.json();
        if (!signal.aborted) {
          setResult({ query, rows: Array.isArray(data.rows) ? data.rows : [], error: null });
        }
      } catch (err) {
        if (!signal.aborted) {
          setResult({ query, rows: [], error: (err as Error).message });
        }
      }
    };
    void fetchRows();
    return () => controller.abort();
  }, [query, tCommon, useSharedRows]);

  if (useSharedRows) return { rows: sharedRows ?? [], loading: false, error: null };
  const current = result?.query === query ? result : null;
  return { rows: current?.rows ?? [], loading: !current, error: current?.error ?? null };
}

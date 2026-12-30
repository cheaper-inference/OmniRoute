"use client";

import { useEffect, useMemo, useState } from "react";

import useEmailPrivacyStore from "@/store/emailPrivacyStore";
import { maskEmailLikeValue } from "@/shared/utils/maskEmail";
import type { AgentSessionReportFacets } from "@/lib/db/agentSessionReports";
import type { AgentSessionReport } from "@/lib/usage/agentSessionReports";

import { toReportQuery, type ReportFilterState } from "./reportFilters";

class HttpError extends Error {
  constructor(readonly status: number) {
    super(`HTTP ${status}`);
  }
}

/** An account's label can be its email, which follows the dashboard's email privacy setting. */
function maskLabels<T extends { label: string | null }>(rows: T[]): T[] {
  return rows.map((row) => (row.label ? { ...row, label: maskEmailLikeValue(row.label) } : row));
}

async function loadJson<T>(path: string, query: string, signal: AbortSignal): Promise<T> {
  const res = await fetch(`${path}?${query}`, { signal });
  if (!res.ok) throw new HttpError(res.status);
  return res.json();
}

/** The report and the dropdown facets for the current filters. */
export function useReportData(filters: ReportFilterState, refreshToken: number) {
  const [result, setResult] = useState<{
    key: string;
    report?: AgentSessionReport;
    signedOut?: boolean;
  } | null>(null);
  const [facets, setFacets] = useState<AgentSessionReportFacets | null>(null);

  const query = useMemo(() => toReportQuery(filters).toString(), [filters]);
  const requestKey = `${query}#${refreshToken}`;

  useEffect(() => {
    const controller = new AbortController();
    loadJson<AgentSessionReport>("/api/reports/summary", query, controller.signal)
      .then((report) => setResult({ key: requestKey, report }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        const signedOut = error instanceof HttpError && error.status === 401;
        setResult({ key: requestKey, signedOut });
      });
    return () => controller.abort();
  }, [query, requestKey]);

  useEffect(() => {
    const controller = new AbortController();
    loadJson<AgentSessionReportFacets>("/api/reports/facets", query, controller.signal)
      .then(setFacets)
      .catch(() => {
        // Keep the previous options; the report itself surfaces load failures.
      });
    return () => controller.abort();
  }, [query, refreshToken]);

  const emailsVisible = useEmailPrivacyStore((state) => state.emailsVisible);
  const loaded = result?.report;
  const report = useMemo(() => {
    if (!loaded || emailsVisible) return loaded;
    const { breakdowns } = loaded;
    return {
      ...loaded,
      breakdowns: { ...breakdowns, accounts: maskLabels(breakdowns.accounts) },
    };
  }, [loaded, emailsVisible]);
  const shownFacets = useMemo(
    () =>
      !facets || emailsVisible
        ? facets
        : { ...facets, accounts: maskLabels(facets.accounts ?? []) },
    [facets, emailsVisible]
  );

  const loading = result?.key !== requestKey;
  return {
    query,
    loading,
    report,
    failed: !loading && !report,
    signedOut: !loading && result?.signedOut === true,
    facets: shownFacets,
  };
}

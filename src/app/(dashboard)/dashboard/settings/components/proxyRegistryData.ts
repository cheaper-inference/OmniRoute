import { useEffect, useState } from "react";
import { z } from "zod";
import {
  PROXY_BULK_IMPORT_LIMIT_DEFAULT,
  resolveProxyBulkImportLimit,
} from "@/shared/constants/proxyBulkImport";
import type { HealthInfo, UsageInfo } from "./proxyRegistryConstants";

type SetState<T> = (value: T | ((previous: T) => T)) => void;
type Assignment = { scope: string; scopeId: string | null };

function uniqueAssignments(assignments: Assignment[]) {
  const seen = new Set<string>();
  return assignments.filter((assignment) => {
    const key = `${assignment.scope}:${assignment.scopeId ?? ""}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function toUsageInfo(data: { items?: unknown; apiKeyCount?: unknown } | null): UsageInfo {
  const assignments = uniqueAssignments(Array.isArray(data?.items) ? data.items : []);
  const apiKeyCount = typeof data?.apiKeyCount === "number" ? data.apiKeyCount : 0;
  return { count: assignments.length + apiKeyCount, assignments };
}

export async function loadProxyHealth(
  setHealthById: SetState<Record<string, HealthInfo>>,
  signal?: AbortSignal
) {
  try {
    const response = await fetch("/api/settings/proxies/health?hours=24", {
      cache: "no-store",
      signal,
    });
    const data = await response.json().catch(() => ({}));
    if (signal?.aborted || !response.ok) return;
    const entries = Array.isArray(data?.items) ? data.items : [];
    setHealthById(Object.fromEntries(entries.map((entry: HealthInfo) => [entry.proxyId, entry])));
  } catch {
    // Ignore health-loading errors in the UI.
  }
}

export async function loadAllProxyUsage(
  proxyIds: string[],
  setUsageById: SetState<Record<string, UsageInfo>>,
  signal?: AbortSignal
) {
  if (!proxyIds.length) return;
  try {
    const results = await Promise.all(
      proxyIds.map((id) =>
        fetch(`/api/settings/proxies/assignments?proxyId=${encodeURIComponent(id)}`, {
          cache: "no-store",
          signal,
        })
          .then((response) => (response.ok ? response.json() : null))
          .then((data) => [id, toUsageInfo(data)] as [string, UsageInfo])
          .catch(() => [id, { count: 0, assignments: [] }] as [string, UsageInfo])
      )
    );
    if (!signal?.aborted) setUsageById(Object.fromEntries(results));
  } catch {
    // Ignore usage-loading errors in the UI.
  }
}

export const repairRelayResponseSchema = z.object({
  repaired: z.boolean().optional(),
  mode: z.enum(["noop", "recovered", "redeploy"]).optional(),
  error: z.object({ message: z.string() }).optional(),
});

export async function loadProxyUsage(
  proxyId: string,
  setUsageById: SetState<Record<string, UsageInfo>>,
  signal?: AbortSignal
) {
  try {
    const response = await fetch(
      `/api/settings/proxies/assignments?proxyId=${encodeURIComponent(proxyId)}`,
      { cache: "no-store", signal }
    );
    const data = await response.json().catch(() => ({}));
    if (signal?.aborted || !response.ok) return;
    setUsageById((previous) => ({ ...previous, [proxyId]: toUsageInfo(data) }));
  } catch {
    // Ignore usage-loading errors in the UI.
  }
}

/**
 * #13917: the bulk-import ceiling is an operator setting, so the pre-flight check
 * in the UI has to read the same number the API enforces rather than hardcode 100.
 *
 * Lives here rather than in ProxyRegistryManager for the reason the file-size
 * baseline records for #13581: that component is frozen, so anything that can sit
 * outside it should. Only the call site is irreducible.
 *
 * A failed or slow settings read leaves the default in place, which is exactly the
 * previous behaviour — and the server still enforces the real limit either way, so
 * this value is a courtesy to the operator, never the boundary.
 */
export function useProxyBulkImportLimit(): number {
  const [limit, setLimit] = useState(PROXY_BULK_IMPORT_LIMIT_DEFAULT);
  useEffect(() => {
    let cancelled = false;
    void fetch("/api/settings")
      .then((r) => (r.ok ? r.json() : null))
      .then((cfg) => {
        if (cfg && !cancelled) setLimit(resolveProxyBulkImportLimit(cfg.proxyBulkImportLimit));
      })
      .catch(() => {
        /* keep the default; the server still enforces the real limit */
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return limit;
}

import { useCallback, useState } from "react";
import { z } from "zod";

export type ProxyBatchAction = "active" | "inactive" | "delete";

const batchResponseSchema = z.object({
  error: z.object({ message: z.string().optional() }).optional(),
  results: z.array(z.object({ id: z.string(), success: z.boolean() })).optional(),
});

interface AutoTestResult {
  proxyId: string;
  host: string;
  port: number;
  alive: boolean;
  latencyMs: number | null;
  error?: string;
}

async function postProxyBatch(endpoint: string, batch: string[], action: ProxyBatchAction) {
  const response = await fetch(`/api/settings/proxies/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(
      action === "delete" ? { ids: batch, force: true } : { ids: batch, status: action }
    ),
  });
  const parsed = batchResponseSchema.safeParse(await response.json());
  return { ok: response.ok, data: parsed.success ? parsed.data : undefined };
}

function collectSucceededIds(
  batch: string[],
  data: z.infer<typeof batchResponseSchema> | undefined,
  completedIds: Set<string>
) {
  const successfulIds = new Set(
    data?.results?.filter((result) => result.success).map((result) => result.id)
  );
  for (const id of batch) {
    if (successfulIds.has(id)) completedIds.add(id);
  }
}

async function requestProxyBatches(
  ids: string[],
  action: ProxyBatchAction,
  completedIds: Set<string>,
  fallbackError: string
) {
  const deleting = action === "delete";
  const endpoint = deleting ? "batch-delete" : "batch-activate";
  // Match the two routes' request schemas when the selection exceeds one request.
  const limit = deleting ? 100 : 500;

  try {
    for (let offset = 0; offset < ids.length; offset += limit) {
      const batch = ids.slice(offset, offset + limit);
      const { ok, data } = await postProxyBatch(endpoint, batch, action);
      if (!ok) return data?.error?.message || fallbackError;
      collectSucceededIds(batch, data, completedIds);
    }
    return completedIds.size === ids.length ? null : fallbackError;
  } catch {
    return fallbackError;
  }
}

export function useProxyBatchOperations(load: () => Promise<void>, visibleIds: string[]) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [anchorId, setAnchorId] = useState<string | null>(null);
  const [previousVisibleIds, setPreviousVisibleIds] = useState(visibleIds);
  const [batchAction, setBatchAction] = useState<ProxyBatchAction | null>(null);
  const [autoTesting, setAutoTesting] = useState(false);

  if (visibleIds !== previousVisibleIds) {
    // Reconcile before rendering so a proxy that leaves the filter also loses its selection.
    const visible = new Set(visibleIds);
    setPreviousVisibleIds(visibleIds);
    setSelectedIds(new Set([...selectedIds].filter((id) => visible.has(id))));
    if (anchorId !== null && !visible.has(anchorId)) setAnchorId(null);
  }

  const clearSelection = () => {
    setSelectedIds(new Set());
    setAnchorId(null);
  };

  const toggleSelectAll = (allSelected: boolean) => {
    setSelectedIds(new Set(allSelected ? [] : visibleIds));
    setAnchorId(null);
  };

  const toggleSelect = (id: string, checked: boolean, extend: boolean) => {
    const index = visibleIds.indexOf(id);
    if (index === -1) return;
    const anchorIndex = extend && anchorId !== null ? visibleIds.indexOf(anchorId) : -1;
    const start = anchorIndex === -1 ? index : Math.min(index, anchorIndex);
    const end = Math.max(index, anchorIndex);

    setSelectedIds((previous) => {
      const next = new Set(previous);
      for (const rowId of visibleIds.slice(start, end + 1)) {
        if (checked) next.add(rowId);
        else next.delete(rowId);
      }
      return next;
    });
    setAnchorId(id);
  };

  // #6246: bulk enable/disable — the only automated path that writes proxy
  // status (an explicit operator action). Health probes are read-only by default.
  const handleBatchAction = async (
    action: ProxyBatchAction,
    setError: (msg: string | null) => void,
    fallbackError: string
  ) => {
    if (batchAction !== null) return;
    const ids = visibleIds.filter((id) => selectedIds.has(id));
    if (ids.length === 0) return;

    setBatchAction(action);
    setError(null);
    const completedIds = new Set<string>();
    try {
      const error = await requestProxyBatches(ids, action, completedIds, fallbackError);
      setSelectedIds((previous) => new Set([...previous].filter((id) => !completedIds.has(id))));
      setAnchorId(null);
      await load();
      if (error) setError(error);
    } finally {
      setBatchAction(null);
    }
  };

  const handleAutoTestAll = useCallback(
    async (
      setError: (msg: string | null) => void,
      setTestById: React.Dispatch<
        React.SetStateAction<
          Record<
            string,
            {
              success: boolean;
              publicIp?: string;
              latencyMs?: number | null;
              error?: string;
            } | null
          >
        >
      >
    ) => {
      setAutoTesting(true);
      try {
        const res = await fetch("/api/settings/proxies/auto-test", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({}),
        });
        const data: { error?: { message?: string }; results?: AutoTestResult[] } = await res
          .json()
          .catch(() => ({}));
        if (res.ok && data?.results) {
          const newTestResults: Record<
            string,
            {
              success: boolean;
              publicIp?: string;
              latencyMs?: number | null;
              error?: string;
            } | null
          > = {};
          for (const r of data.results) {
            newTestResults[r.proxyId] = {
              success: r.alive,
              publicIp: r.alive ? r.host : undefined,
              latencyMs: r.latencyMs,
              error: r.error,
            };
          }
          setTestById((prev) => ({ ...prev, ...newTestResults }));
        } else if (data?.error?.message) {
          setError(data.error.message);
        }
        await load();
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Auto-test failed");
      } finally {
        setAutoTesting(false);
      }
    },
    [load]
  );

  return {
    selectedIds,
    setSelectedIds,
    autoTesting,
    batchAction,
    clearSelection,
    toggleSelectAll,
    toggleSelect,
    handleBatchAction,
    handleAutoTestAll,
  };
}

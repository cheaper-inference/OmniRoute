"use client";
import { useCallback, useEffect, useState } from "react";
import {
  errorKey,
  readJson,
  type Effective,
  type Group,
  type GroupRule,
  type PeopleFilter,
  type PersonRow,
} from "./helpers";

/** GET a JSON resource; `reload` re-reads it and `error` is an i18n error key ("" when fine). */
function useResource<T>(url: string | null) {
  const [data, setData] = useState<T | undefined>();
  const [error, setError] = useState("");
  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();
    readJson<T>(url, { signal: controller.signal })
      .then((result) => {
        if (controller.signal.aborted) return;
        setData(result);
        setError("");
      })
      .catch((e) => {
        if (!controller.signal.aborted) setError(errorKey(e));
      });
    return () => controller.abort();
  }, [url]);
  /** Re-reads now and resolves once the new data is in state. */
  const reload = useCallback(async () => {
    if (!url) return;
    try {
      setData(await readJson<T>(url));
      setError("");
    } catch (e) {
      setError(errorKey(e));
    }
  }, [url]);
  // Keeps showing the previous page while a new one loads; `loading` is only the first load.
  return { data, loading: data === undefined && !error, error, reload };
}

export function useGroupRules() {
  const res = useResource<{ rules: GroupRule[]; groups: Group[] }>("/api/budget-rules/rules");
  return {
    rules: res.data?.rules ?? [],
    groups: res.data?.groups ?? [],
    loading: res.loading,
    error: res.error,
    reload: res.reload,
  };
}

export function usePeople(params: {
  search: string;
  status: PeopleFilter;
  page: number;
  pageSize: number;
}) {
  const query = new URLSearchParams({
    status: params.status,
    page: String(params.page),
    pageSize: String(params.pageSize),
  });
  if (params.search) query.set("search", params.search);
  const res = useResource<{ rows: PersonRow[]; total: number }>(
    `/api/budget-rules/people?${query.toString()}`
  );
  return {
    rows: res.data?.rows ?? [],
    total: res.data?.total ?? 0,
    loading: res.loading,
    error: res.error,
    reload: res.reload,
  };
}

export function useEffectiveBudget(keyId: string) {
  return useResource<Effective>(`/api/budget-rules/effective/${encodeURIComponent(keyId)}`);
}

function send(url: string, method: string, body: unknown) {
  return readJson<Record<string, unknown>>(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

const MAX_IDS_PER_REQUEST = 500;

function chunkIds(ids: string[]): string[][] {
  const parts: string[][] = [];
  for (let i = 0; i < ids.length; i += MAX_IDS_PER_REQUEST) {
    parts.push(ids.slice(i, i + MAX_IDS_PER_REQUEST));
  }
  return parts;
}

export const budgetApi = {
  createRule: (body: { groupId: string; kind: string; period: string; amountUsd: number }) =>
    send("/api/budget-rules/rules", "POST", body),
  updateRule: (id: string, body: { amountUsd: number; period: string }) =>
    send(`/api/budget-rules/rules/${encodeURIComponent(id)}`, "PATCH", body),
  deleteRule: (id: string) =>
    readJson(`/api/budget-rules/rules/${encodeURIComponent(id)}`, { method: "DELETE" }),
  /** The API accepts 500 people per request; a larger selection is sent in several. */
  setOverrides: async (body: { keyIds: string[] } & Record<string, unknown>) => {
    const merged: { updated: number; skipped: Array<{ keyId: string; reason: string }> } = {
      updated: 0,
      skipped: [],
    };
    for (const keyIds of chunkIds(body.keyIds)) {
      const part = (await send("/api/budget-rules/overrides", "POST", { ...body, keyIds })) as {
        updated: number;
        skipped: Array<{ keyId: string; reason: string }>;
      };
      merged.updated += part.updated;
      merged.skipped.push(...part.skipped);
    }
    return merged;
  },
  /** Resolves to a truthy result, because `useWrite().run` reads an empty result as a failure. */
  removeOverrides: async (ruleIds: string[]) => {
    for (const part of chunkIds(ruleIds)) {
      await send("/api/budget-rules/overrides", "DELETE", { ruleIds: part });
    }
    return { removed: ruleIds.length };
  },
};

/** Runs one write with a pending flag and an i18n error key; resolves to the result or null. */
export function useWrite() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function run<T>(work: () => Promise<T>): Promise<T | null> {
    if (pending) return null;
    setPending(true);
    setError("");
    try {
      return await work();
    } catch (e) {
      setError(errorKey(e));
      return null;
    } finally {
      setPending(false);
    }
  }
  return { pending, error, setError, run };
}

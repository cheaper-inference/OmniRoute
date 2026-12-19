"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useMemoryResource<T>(url: string, refreshIntervalMs = 0) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isError, setIsError] = useState<boolean>(false);
  const mounted = useRef(true);

  const fetchOnce = useCallback(async (): Promise<void> => {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`status_${res.status}`);
      const data = (await res.json()) as T;
      if (mounted.current) {
        setData(data);
        setIsError(false);
      }
    } catch {
      if (mounted.current) setIsError(true);
    } finally {
      if (mounted.current) setIsLoading(false);
    }
  }, [url]);

  useEffect(() => {
    mounted.current = true;
    void (async () => {
      await fetchOnce();
    })();
    if (!refreshIntervalMs || refreshIntervalMs <= 0) {
      return () => {
        mounted.current = false;
      };
    }
    const id = setInterval(() => {
      void fetchOnce();
    }, refreshIntervalMs);
    return () => {
      mounted.current = false;
      clearInterval(id);
    };
  }, [fetchOnce, refreshIntervalMs]);

  return { data, isLoading, isError, mutate: fetchOnce };
}

"use client";

import type { MemoryEngineStatus } from "@/shared/schemas/memory";

import { useMemoryResource } from "./useMemoryResource";

export interface UseEngineStatusResult {
  status: MemoryEngineStatus | null;
  isLoading: boolean;
  isError: boolean;
  mutate: () => Promise<void>;
}

/**
 * Lightweight engine-status fetcher with periodic polling.
 * Avoids the swr dependency (not installed in this project) while keeping a
 * compatible mutate()/loading/error surface for callers.
 */
export function useEngineStatus(refreshIntervalMs = 5000): UseEngineStatusResult {
  const {
    data: status,
    isLoading,
    isError,
    mutate,
  } = useMemoryResource<MemoryEngineStatus>("/api/memory/engine-status", refreshIntervalMs);
  return { status, isLoading, isError, mutate };
}

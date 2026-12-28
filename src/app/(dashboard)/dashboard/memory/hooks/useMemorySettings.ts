"use client";

import { useCallback } from "react";
import type { MemorySettingsExtended } from "@/shared/schemas/memory";

import { useMemoryResource } from "./useMemoryResource";

export interface UseMemorySettingsResult {
  settings: MemorySettingsExtended | null;
  isLoading: boolean;
  isError: boolean;
  mutate: () => Promise<void>;
  save: (updates: Partial<MemorySettingsExtended>) => Promise<boolean>;
}

/**
 * Lightweight settings fetcher + saver.
 * Avoids the swr dependency (not installed in this project) while keeping a
 * compatible mutate()/save() surface for callers.
 */
export function useMemorySettings(): UseMemorySettingsResult {
  const {
    data: settings,
    isLoading,
    isError,
    mutate: fetchOnce,
  } = useMemoryResource<MemorySettingsExtended>("/api/settings/memory");

  const save = useCallback(
    async (updates: Partial<MemorySettingsExtended>): Promise<boolean> => {
      try {
        const res = await fetch("/api/settings/memory", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        });
        if (!res.ok) return false;
        await fetchOnce();
        return true;
      } catch {
        return false;
      }
    },
    [fetchOnce]
  );

  return { settings, isLoading, isError, mutate: fetchOnce, save };
}

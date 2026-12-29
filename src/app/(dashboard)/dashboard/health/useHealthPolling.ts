"use client";

import { useEffect } from "react";

export function useHealthPolling(load: () => Promise<void>, intervalMs: number) {
  useEffect(() => {
    void load();
    const timer = setInterval(() => void load(), intervalMs);
    return () => clearInterval(timer);
  }, [load, intervalMs]);
}

"use client";

import { useEffect, useEffectEvent, useState } from "react";

export function useInitialSettings(apply: (data: Record<string, unknown>) => void) {
  const [loading, setLoading] = useState(true);
  const onLoaded = useEffectEvent(apply);
  useEffect(() => {
    let cancelled = false;
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        onLoaded(data);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return loading;
}

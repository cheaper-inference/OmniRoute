"use client";

import { useCallback, useEffect, useRef } from "react";

export function useResetTimeout() {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(true);

  const clear = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const schedule = useCallback(
    (callback: () => void, delay: number) => {
      // A save request can finish after the component has unmounted.
      if (!mountedRef.current) return;

      clear();
      timeoutRef.current = setTimeout(() => {
        timeoutRef.current = null;
        callback();
      }, delay);
    },
    [clear]
  );

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      clear();
    };
  }, [clear]);

  return { schedule, clear };
}

"use client";

import { useCallback, useSyncExternalStore } from "react";

// The server has no localStorage. Reconcile visibility after hydration.
const getServerSnapshot = () => true;

export function useBannerDismissal(storageKey: string, eventName: string) {
  const subscribe = useCallback(
    (callback: () => void) => {
      window.addEventListener(eventName, callback);
      return () => window.removeEventListener(eventName, callback);
    },
    [eventName]
  );

  const visible = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return !localStorage.getItem(storageKey);
      } catch {
        return true;
      }
    },
    getServerSnapshot
  );

  const dismiss = () => {
    try {
      localStorage.setItem(storageKey, "true");
    } catch {
      // Storage may be disabled. Keep the existing visibility fallback.
    }
    // A storage event does not fire in the writing tab.
    window.dispatchEvent(new Event(eventName));
  };

  return { visible, dismiss };
}

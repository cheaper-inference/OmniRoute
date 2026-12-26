"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type {
  ApiKeyUsageLimitPayload,
  ApiKeyUsageLimitSavePayload,
} from "./components/ApiKeyUsageLimitCard";

export function useApiKeyUsageLimits(selectedApiKeyId: string | null) {
  const [payload, setPayload] = useState<ApiKeyUsageLimitPayload | null>(null);
  const [loading, setLoading] = useState(false);
  // An answer for a key that is no longer selected is dropped. The card would show that key's
  // limits, and Save would write them to the selected one.
  const selectedRef = useRef(selectedApiKeyId);

  const load = useCallback(async () => {
    const isSelected = () => selectedRef.current === selectedApiKeyId;
    if (!isSelected()) return;
    if (!selectedApiKeyId) {
      setPayload(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(
        `/api/keys/${encodeURIComponent(selectedApiKeyId)}/usage-limits`
      );
      if (!response.ok) throw new Error("Failed to load API key usage limits");
      const next = (await response.json()) as ApiKeyUsageLimitPayload;
      if (isSelected()) setPayload(next);
    } catch {
      if (isSelected()) setPayload(null);
    } finally {
      if (isSelected()) setLoading(false);
    }
  }, [selectedApiKeyId]);

  const save = useCallback(
    async (next: ApiKeyUsageLimitSavePayload) => {
      if (!selectedApiKeyId) return;
      const response = await fetch(`/api/keys/${encodeURIComponent(selectedApiKeyId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      if (!response.ok) throw new Error("Failed to save API key usage limits");
      await load();
    },
    [load, selectedApiKeyId]
  );

  useEffect(() => {
    selectedRef.current = selectedApiKeyId;
    // Async continuation — the compiler rejects a sync call to a setter-capturing
    // callback from the effect body (react-hooks/set-state-in-effect).
    void (async () => {
      await load();
    })();
  }, [load, selectedApiKeyId]);

  return { payload, loading, save };
}

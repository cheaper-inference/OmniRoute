"use client";

import { useEffect, useState } from "react";
import { useResetTimeout } from "@/shared/hooks/useResetTimeout";

export function useTabSettings<T extends object>(
  endpoint: string,
  initial: T,
  options: { toPayload?: (config: T) => object; useSavedResponse?: boolean } = {}
) {
  const { schedule } = useResetTimeout();
  const [config, setConfig] = useState(initial);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");
  useEffect(() => {
    fetch(endpoint)
      .then((res) => res.json())
      .then((data) => {
        setConfig(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [endpoint]);

  const save = async (updates: Partial<T>) => {
    const newConfig = { ...config, ...updates };
    setConfig(newConfig);
    setSaving(true);
    setStatus("");
    try {
      const res = await fetch(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(options.toPayload ? options.toPayload(newConfig) : newConfig),
      });
      if (res.ok) {
        if (options.useSavedResponse) setConfig(await res.json());
        setStatus("saved");
        schedule(() => setStatus(""), 2000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setSaving(false);
    }
  };

  return { config, loading, saving, status, save };
}

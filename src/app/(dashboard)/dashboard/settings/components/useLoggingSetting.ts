import { useEffect, useState } from "react";

export function useLoggingSetting<K extends "debugMode" | "logToolSources">(
  field: K,
  initial: boolean
) {
  const [checked, setChecked] = useState(initial);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadSettings() {
      setLoading(true);
      try {
        const res = await fetch("/api/settings", { cache: "no-store" });
        if (res.ok && mounted) {
          const data = await res.json();
          setChecked(data[field] === true);
        }
      } catch {
        // Leave the current switch state in place if settings cannot be loaded.
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadSettings();
    return () => {
      mounted = false;
    };
  }, [field]);

  const save = async (patch: Record<K, boolean>) => {
    const previousValue = checked;
    setChecked(patch[field]);
    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (!res.ok) setChecked(previousValue);
    } catch (err) {
      setChecked(previousValue);
      console.error(`Failed to update ${field}:`, err);
    }
  };

  return { checked, loading, save };
}
